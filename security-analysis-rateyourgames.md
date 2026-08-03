# Security Analysis — rateyourgames.duckdns.org (Gamebox)

**Target:** https://rateyourgames.duckdns.org/games
**Date:** 2026-07-21
**Type:** Authorized assessment (owner-requested), non-destructive. Includes an
authenticated pass using an owner-provided throwaway test account.
**Stack observed:** Next.js (App Router, server actions) behind Caddy reverse proxy, HTTP/2 + HTTP/3, dynamic DNS (DuckDNS) pointing directly at origin.

> **Scope note:** No DDoS/DoS attack was performed — doing so would harm the live
> service. DDoS is assessed by *configuration and resilience* only. No source code
> was available in this repo, so testing was black-box against the live site.
> Authenticated flows were tested with a throwaway test account (`abc`) provided by
> the owner — see "Authenticated testing". A single clearly-labeled test review was
> created and then deleted; no lasting test data remains.

---

## Summary

| # | Finding | Severity |
|---|---------|----------|
| 1 | No rate limiting on API/auth (brute-force + app-layer DoS) | **High** |
| 2 | No CDN/WAF in front of origin; origin IP directly exposed (DDoS) | **High** |
| 3 | Missing HSTS header (SSL-strip / downgrade) | Medium |
| 4 | No clickjacking protection (X-Frame-Options / frame-ancestors) on login | Medium |
| 5 | No Content-Security-Policy (XSS defense-in-depth) | Medium |
| 6 | No CAPTCHA / anti-automation on registration + weak password accepted (`123456`) | Medium |
| 7 | Public username enumeration via `/users` directory | Low–Medium |
| 8 | Missing X-Content-Type-Options / Referrer-Policy / Permissions-Policy | Low |
| 9 | `x-powered-by: Next.js` version/tech disclosure | Info |

**No SQL injection was found.** The primary user-input surface (`/api/games/search`)
uses parameterized full-text search, and the game-detail pages fetch data
server-side with no injectable client endpoint.

---

## What was tested and is SOLID (no action needed)

- **SQL injection — NOT vulnerable.** Probed `/api/games/search?q=` with `'`, `''`,
  `' OR '1'='1`, `'--`, `' AND '1'='2`, `UNION SELECT`, `%`/`_` wildcards, and a
  control test with a nonsense base token. Injection payloads did **not** return the
  full table; a nonsense token + `OR '1'='1` returned **0** results (a concatenated
  SQL query would have returned everything). No `500`s or DB errors. Behavior is
  consistent with a parameterized tokenized full-text search.
- **Path traversal / null byte / integer overflow** on `/games/{id}` — all handled
  gracefully with `404`, no `500`/stack traces.
- **Input length validation** — a 5 KB `q` value is rejected with `400`.
- **No source maps** exposed (`*.js.map` → 404).
- **No sensitive files** exposed (`/.env`, `/.git/config` → 404).
- **No CORS misconfiguration** — no `Access-Control-Allow-Origin` reflected for a
  foreign `Origin`.
- **HTTP → HTTPS** redirect present (`308`).
- **Auth uses Next.js server actions** with encrypted action references (not a
  blindly fuzzable REST endpoint).
- **Public profile pages** (`/users/tim`) do not leak email/role/password.

---

## Findings & remediation

### 1. No rate limiting — brute-force + application-layer DoS (High)
25 rapid requests to `/api/games/search` all returned `200`; **zero `429`s**. There
is no throttling on the public API, and no evidence of throttling/lockout on the
login server action. Combined with the public username list (finding 7), this makes
credential brute-forcing and password spraying practical, and lets a single client
hammer the search backend.
**Fix:** Add rate limiting at the edge (Caddy `rate_limit` handler) and/or in the
app (per-IP + per-account). Enforce login attempt lockout/backoff. Rate-limit
registration and search per IP.

### 2. Origin directly exposed — DDoS resilience (High)
DuckDNS resolves directly to the origin, with Caddy terminating TLS on what appears
to be a single host and **no CDN/WAF** in front. A volumetric or app-layer flood
would likely take the site down, and the origin IP is directly reachable.
**Fix:** Put the site behind a CDN/proxy with DDoS protection (e.g. Cloudflare —
free tier covers this), keep the origin IP secret / firewall it to only accept
traffic from the CDN, and enable bot/rate protections there. Add `fail2ban` on the
host as a backstop.

### 3. Missing HSTS (Medium)
No `Strict-Transport-Security` header. The `http://` → `https://` redirect can be
intercepted on a user's first visit (SSL stripping).
**Fix (Caddy):** `header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"`

### 4. No clickjacking protection (Medium)
No `X-Frame-Options` and no CSP `frame-ancestors`. The login page can be framed by a
malicious site (clickjacking / UI redress against the login form).
**Fix:** `header X-Frame-Options "DENY"` and/or CSP `frame-ancestors 'none'`.

### 5. No Content-Security-Policy (Medium)
No CSP header. If a stored/reflected XSS exists (e.g. in review text or usernames —
untested), there is no defense-in-depth to contain it.
**Fix:** Add a CSP starting in report-only mode, then enforce
(`default-src 'self'`, tightened `script-src`, `frame-ancestors 'none'`,
`base-uri 'self'`, `object-src 'none'`).

### 6. No CAPTCHA / anti-automation on registration + weak password accepted (Medium)
The register form is username + password only, with no CAPTCHA (no reCAPTCHA/hCaptcha/
Turnstile) and no visible anti-automation, so mass automated account creation is
possible. Confirmed in the authenticated pass: the account logs in with the password
`123456`, so there is **no effective password policy**.
**Fix:** Add a CAPTCHA/Turnstile to register (and to login after N failures),
rate-limit account creation per IP, enforce a server-side minimum password
length/complexity, and screen new/changed passwords against a breached-password list
(HaveIBeenPwned range API).

### 7. Public username enumeration (Low–Medium)
`/users` publicly lists every account's username (`tim`, `rapha`, `danielito`,
`nilineva`, `tom_so`, …). This hands attackers a ready target list for finding 1.
**Fix:** This may be intended (a social/reviews site). If so, mitigate by ensuring
login does not reveal which half (user vs. password) was wrong, and lean on rate
limiting + lockout. Otherwise gate the directory behind auth.

### 8. Missing hardening headers (Low)
Absent: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
**Fix (Caddy):**
```
header {
    X-Content-Type-Options "nosniff"
    Referrer-Policy "strict-origin-when-cross-origin"
    Permissions-Policy "camera=(), microphone=(), geolocation=()"
    -X-Powered-By
    -Server
}
```

### 9. Tech/version disclosure (Info)
`x-powered-by: Next.js` and `via: 1.1 Caddy` reveal the stack. Low impact; strip to
reduce fingerprinting (see the `-X-Powered-By` above; set Next.js
`poweredByHeader: false`).

---

## Authenticated testing (test account `abc`)

Performed with an owner-provided throwaway account. **Results are overwhelmingly
positive** — the application logic is well-built; the gaps are all at the
infrastructure/hardening layer (findings 1–9).

- **Session cookie — SECURE.** On login the app sets
  `gamebox_session=<opaque 32-byte random token>; Path=/; Secure; HttpOnly;
  SameSite=lax; Priority=high` with a ~30-day expiry. All the right flags are
  present, and the token is opaque (not a JWT leaking data). ✔
- **Stored XSS — NOT vulnerable.** Posted a review whose body contained
  `<img src=x onerror=…>`, `<svg/onload=…>`, and `"><b>` breakouts. The output is
  correctly HTML-escaped in both the rendered HTML (`&lt;img …`) and the RSC stream
  (`<img`). No `dangerouslySetInnerHTML` / raw-markdown injection. ✔
- **CSRF — protected.** A state-changing server-action POST sent with a foreign
  `Origin: https://evil.example` was rejected (`500`), i.e. Next.js enforces the
  Origin/Host check; combined with `SameSite=lax` this is solid CSRF defense. The
  same request same-origin succeeds. ✔
- **IDOR / broken access control on reviews — NOT exploitable.** The review
  create/edit/delete server actions expose **no `reviewId`** to the client — the only
  client-controlled field is `gameId`, and operations are scoped server-side to
  `(session user, gameId)`. There is no object identifier to tamper with, so a user
  cannot edit or delete another user's review. ✔
- **Error handling — no leak.** Rejected/invalid actions return a generic
  `Internal Server Error` with no stack trace or framework internals. ✔ (Minor: a
  clean `403` would be tidier than `500` for the CSRF/Origin rejection.)

**One reinforced finding:** the account authenticates with password `123456` — one of
the most common breached passwords. This confirms finding 6: **there is no (or too
weak a) server-side password policy.** Enforce a minimum length/complexity and screen
against a breached-password list (e.g. HaveIBeenPwned k-anonymity API) at registration
and password change.

## Still NOT tested (optional deeper follow-up)

- **Password reset / account recovery flow** (didn't exercise it).
- **Admin / moderation endpoints** — whether any exist and how they're authorized
  (none observed as the `abc` low-priv user).
- **Review body length limits / rating range validation** (potential minor
  DoS / data-integrity — not exercised to avoid further live-site writes).
- **Concurrent-session / session-fixation / logout invalidation** behavior.

---

## Quick-win checklist (priority order)
1. Front the origin with Cloudflare (or similar) — covers DDoS + adds WAF + rate limiting. **(1, 2)**
2. Add rate limiting + login lockout in Caddy/app. **(1)**
3. Add the security-header block to Caddy: HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; strip X-Powered-By. **(3, 4, 5, 8, 9)**
4. Add CAPTCHA/Turnstile to register (and login after failures). **(6)**
5. Follow up with an authenticated review of stored XSS / CSRF / IDOR.
