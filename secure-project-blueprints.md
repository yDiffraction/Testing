# Secure Project Blueprints for AI-Driven Development (Web + Android)

**Research date:** 2026-07-14

**Goal:** Find blueprints/boilerplates/platforms that skip the repeatable startup work (auth, database, billing, project structure) for building **many web and Android app projects with AI in parallel** — with an emphasis on either:

1. **Built-in safety precautions** so AI coding agents can't easily create security issues, or
2. **Centralized security models** (e.g. Postgres Row Level Security, declarative auth rules) where all access control lives in one auditable place, so security review is fast even across many projects.

No code was written for this research — it is a catalog of options with links.

---

## TL;DR — the shortlist

| Need | Best fits |
|---|---|
| Web SaaS, RLS-centric, AI-agent-ready | **MakerKit** (Supabase + RLS + pgTAP tests), **supastarter** (ships AGENTS.md / Claude Code setup) |
| Free/open-source web starter | **Wasp Open SaaS**, **Razikus supabase-nextjs-template** (includes Expo mobile app), **Basejump** |
| "Security in one language, one place" alternative to RLS | **Convex** (TypeScript functions are the only data path), **ZenStack** (policies in the schema), **AWS Amplify Gen 2** (deny-by-default rules in TypeScript) |
| Android (cross-platform, fastest) | **Expo/React Native + Supabase** kits (MakerKit RN, NativeLaunch, Expo Boilerplate) or **Flutter** kits (ApparenceKit, ShipFlutter) |
| Android (native Kotlin) | No mature commercial kits — official Supabase/Firebase Compose samples + community starters |
| Guardrails so AI can't ship holes | **Supabase Security Advisor (Splinter)** + **pgTAP RLS tests in CI** + **Semgrep MCP/Guardian** + security-focused CLAUDE.md/AGENTS.md rules |

Recommended combo for "many projects at once": pick **one** blueprint per platform (one web, one mobile), standardize on **Supabase with RLS** (or Convex if you prefer all-TypeScript), and bolt the **same reusable guardrail pipeline** (section 6) onto every repo. The blueprint solves the repeatable start; the pipeline makes security failures machine-detectable instead of review-dependent.

---

## 1. Web SaaS boilerplates with auth + database built in

### Supabase-based (security = Postgres RLS, centralized in the database)

- **[MakerKit](https://makerkit.dev/)** ([Next.js + Supabase Turbo](https://makerkit.dev/react-saas-boilerplate)) — Paid. Teams, members, role-based permissions, invitations and per-account billing are modeled in the Postgres schema and **enforced with Row Level Security, not bolted on in application code**. Ships [pgTAP database tests](https://makerkit.dev/docs/next-supabase-turbo/development/database-tests) so RLS policies are tested in CI, plus AGENTS.md files throughout the repo so Claude Code / Cursor extend existing patterns instead of guessing. Also publishes an [RLS best-practices guide](https://makerkit.dev/blog/tutorials/supabase-rls-best-practices). Strongest single answer to your "RLS + AI safety" requirement.
- **[supastarter](https://supastarter.dev/)** ([Next.js + Supabase](https://supastarter.dev/nextjs-supabase-boilerplate)) — Paid. Next.js/Nuxt/TanStack Start variants; organizations, roles, invitations out of the box. Explicitly markets itself as a [Claude Code boilerplate](https://supastarter.dev/claude-code-boilerplate): every kit includes **AGENTS.md + .cursorrules documenting structure, conventions, commands and guardrails** for AI agents.
- **[Razikus/supabase-nextjs-template](https://github.com/Razikus/supabase-nextjs-template)** — **Free/MIT.** Production-ready Next.js 15 + Supabase with authentication, user management, file storage and **secure RLS policies included**, plus a complete **React Native + Expo mobile app template** — one free repo covering both your web and Android tracks.
- **[Basejump](https://usebasejump.com/)** — **Free/open source.** Supabase-native starter: accounts/teams, customizable **roles & permissions implemented as Supabase RLS policies**, Stripe billing. Also maintains the widely used [pgTAP test helpers for RLS](https://usebasejump.com/blog/testing-on-supabase-with-pgtap) (see section 6).
- **[NextBase](https://github.com/imbhargav5/nextbase-nextjs-supabase-starter)** — Free starter (paid pro version). Next.js 16 + Supabase + Tailwind; bundles the auth, RLS, and caching patterns you'd otherwise derive from scratch; tested (Jest/Playwright).
- **[Vercel official Supabase starter](https://vercel.com/templates/next.js/supabase)** — Free, minimal. Cookie-based Supabase auth wired correctly for the App Router. Good baseline when you want the smallest correct starting point rather than a full SaaS kit. See also [Supabase's own Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs).
- **Directories to mine for more:** [starterindex.com — 62 Next.js + Supabase kits](https://starterindex.com/nextjs+supabase-boilerplates), [Buildkits Supabase category](https://www.buildkits.dev/categories/supabase), [awesome-supabase list](https://github.com/lyqht/awesome-supabase), [Lovable's boilerplate guide](https://lovable.dev/guides/best-saas-boilerplate-templates), [supastarter's 2026 comparison](https://supastarter.dev/best-saas-boilerplate-2026), [MakerKit's 2026 comparison](https://makerkit.dev/blog/saas/best-nextjs-saas-boilerplate).

### Non-Supabase web boilerplates (auth via Clerk/Better Auth, DB via ORM)

- **[Wasp Open SaaS](https://github.com/wasp-lang/open-saas)** ([opensaas.sh](https://opensaas.sh/)) — **100% free/open source.** React + Node.js + Prisma on the [Wasp framework](https://wasp.sh/). Auth (email, Google, GitHub, Slack, MS), payments (Stripe/Polar), background jobs, email, S3 uploads. **"AI-ready with tailored AGENTS.md, skills, and Claude Code plugin."** Wasp's declarative config gives AI agents guardrails and much less boilerplate to get wrong (see section 4).
- **[ixartz/SaaS-Boilerplate](https://github.com/ixartz/SaaS-Boilerplate)** — **Free/MIT.** Next.js + Clerk auth + multi-tenancy + roles/permissions + Drizzle ORM + Vitest/Playwright + Sentry. Security posture comes from Clerk (managed auth) plus strong test/CI scaffolding rather than RLS.
- **[harperaa/secure-vibe-coding-OS](https://github.com/harperaa/secure-vibe-coding-OS)** — **Free.** Explicitly a "more secure Next.js starter kit" built for AI-assisted ("vibe") coding: Next.js 15 + Clerk auth/billing + **Convex** database. Comes from a security masterclass (Dr. Allen Harper); the point of the stack is that Clerk + Convex remove the classes of mistakes AI usually makes (hand-rolled auth, raw SQL).
- **[Boilerplate-Stack](https://boilerplate-stack.com/en-US)** — Paid. Next.js kit that ships `.claude/`, `AGENTS.md` and `.cursor/rules/` in the box so AI tools understand the codebase from the first prompt.
- **[VibeReady](https://vibeready.sh/ai-saas-boilerplate/)** — Paid AI-SaaS boilerplate with built-in AI framework and agent-oriented docs.
- **[vibecodekit (croffasia)](https://github.com/croffasia/vibecodekit)** — Free. Vue.js AI-first starter with pre-configured Claude Code rules ("senior dev patterns").
- **[humanstack/vibe-coding-template](https://github.com/humanstack/vibe-coding-template)** — Free. Next.js + FastAPI full-stack template optimized for AI agents (code-context files, fewer tokens).
- Background reading on what these kits should contain: [What is an AI SaaS boilerplate?](https://www.saasbymonday.io/blog/what-is-an-ai-saas-boilerplate), [Best AI SaaS boilerplate 2026 guide](https://www.saasbymonday.io/blog/best-ai-saas-boilerplate-in-2026-complete-guide), [How to build a SaaS quickly in 2026 (boilerplate + AI agents)](https://makerkit.dev/blog/saas/how-to-build-saas-quickly), [How AI coding agents choose your boilerplate](https://dev.to/huangyongshan46a11y/how-ai-coding-agents-will-choose-your-saas-boilerplate-in-2026-and-how-to-win-3g4j).

---

## 2. Android / mobile blueprints

### React Native / Expo + Supabase (same RLS security model as your web apps)

- **[MakerKit React Native + Supabase kit](https://makerkit.dev/docs/react-native-supabase)** — Paid. Same vendor and same Supabase/RLS conventions as their web kit → one security model across web and Android.
- **[Razikus/supabase-nextjs-template](https://github.com/Razikus/supabase-nextjs-template)** — Free; the included Expo app shares the web project's Supabase backend and RLS policies.
- **[Expo Boilerplate](https://expoboilerplate.com/en)** — Paid. Supabase Auth (email, Google, Apple, GitHub, Facebook, magic link, phone) + RevenueCat subscriptions/paywalls + Postgres or Firestore.
- **[NativeLaunch](https://nativelaunch.dev/expo-supabase-template)** — Paid. Typed Supabase schema, auth, secure API layer, analytics, UI components wired together.
- **[ExpoStarter](https://www.expostarter.com/)** — Paid. Supabase auth + storage + course material.
- Official docs if you want a minimal base instead: [Supabase + Expo quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native), [Expo social auth guide](https://supabase.com/docs/guides/auth/quickstarts/with-expo-react-native-social-auth), [Expo's Supabase guide](https://docs.expo.dev/guides/using-supabase/). Directory: [starterindex Expo+Supabase kits](https://starterindex.com/expo+supabase-boilerplates).

### Flutter (compiles to Android + iOS + web)

- **[ApparenceKit](https://apparencekit.dev/)** — Paid (~$200). CLI-generated production app with **Firebase or Supabase auto-configured**: auth, RevenueCat subscriptions, push notifications, onboarding, analytics, CI/CD. Provider-agnostic LLM chat template (OpenAI/Claude/Gemini). [Supabase variant](https://apparencekit.dev/supabase-flutter-boilerplate/), [35+ feature templates](https://apparencekit.dev/flutter-templates/).
- **[ShipFlutter](https://boilerplatehunt.com/item/shipflutter)** — Paid (~$99). Firebase-first: anonymous/email/social auth, Firestore, Functions, Crashlytics, FCM; RevenueCat + LemonSqueezy monetization; Vertex AI/Gemini wired in. [Comparison vs ApparenceKit](https://apparencekit.dev/alternatives/shipflutter/), [independent review](https://starterpick.com/guides/shipflutter-review-2026).
- **[flutter_supabase_starter_template (miljepetrovic)](https://github.com/miljepetrovic/flutter_supabase_starter_template)** — Free. Flutter + Supabase with magic-link auth and FCM notifications via Supabase Edge Functions.
- Directory: [BoilerplateVault Flutter category](https://boilerplatevault.com/categories/frameworks/flutter).

### Native Android (Kotlin / Jetpack Compose)

The native ecosystem has **no mature commercial "SaaS kit" equivalent** — if you're building many apps fast with AI, cross-platform kits above are the pragmatic choice. Native starting points:

- **[Supabase official Kotlin/Compose tutorial](https://supabase.com/docs/guides/getting-started/tutorials/with-kotlin)** and **[hieuwu/product-sample-supabase-kt](https://github.com/hieuwu/product-sample-supabase-kt)** — Compose sample with Supabase auth, storage, OAuth best practices.
- **[atick-faisal/Jetpack-Android-Starter](https://github.com/atick-faisal/Jetpack-Android-Starter)** — Free. Clean-architecture Compose starter with production-ready Firebase auth (Google Sign-In), Firestore, Analytics, Crashlytics.
- **[Google's Firebase + Compose pathway](https://developers.google.com/learn/pathways/firebase-android-jetpack)** — official MVVM + Firebase Auth/Firestore patterns.

---

## 3. Centralized-security backends ("all important data handled in one place")

These are the platform choices that make security **auditable in one place**, independent of which boilerplate you pick. For many parallel AI projects, this is the property that matters most: you (or a checker tool) review one policy file / one schema per project instead of every line of AI-generated code.

| Platform | Where security lives | Notes for AI-driven work |
|---|---|---|
| **[Supabase](https://supabase.com/)** (Postgres) | [Row Level Security policies](https://supabase.com/docs/guides/database/postgres/row-level-security) **inside the database engine** | Enforced even if AI-written app code is wrong or data is accessed via third-party tools. Auto-generated REST API + auth included. Built-in [Security Advisor](https://supabase.com/docs/guides/database/database-advisors) flags missing/weak RLS; email alerts on tables created without RLS; project-level "enable RLS on new tables" toggle; MCP server lets your AI agent run the security scan itself. |
| **[Convex](https://www.convex.dev/)** | TypeScript **query/mutation functions in the managed runtime** — clients can only call these functions, never touch tables directly | ["Why choose Convex"](https://stack.convex.dev/why-choose-convex-database-for-backend), [vs Supabase](https://www.convex.dev/compare/supabase), [vs Firebase](https://stack.convex.dev/convex-vs-firebase-a-developer-s-complete-guide). Business logic + access control in one language and often one file; very AI-legible; no SQL injection surface; end-to-end types mean an AI agent gets compile errors instead of runtime holes. |
| **[Firebase](https://firebase.google.com/)** | [Security Rules](https://firebase.google.com/docs/rules/unit-tests) per service (Firestore/Storage), a declarative DSL | Rules are **unit-testable against the local emulator** ([guide](https://firebase.google.com/docs/firestore/security/test-rules-emulator), [emulator setup](https://firebase.google.com/docs/rules/emulator-setup), [quickstart-testing samples](https://firebaseopensource.com/projects/firebase/quickstart-testing/unit-test-security-rules/readme/)) — a strong AI-guardrail: make agents write rule tests. App Check adds client attestation. Comparison context: [Supabase vs Firebase 2026 (Bytebase)](https://www.bytebase.com/blog/supabase-vs-firebase/), [aimadetools comparison](https://www.aimadetools.com/blog/supabase-vs-firebase/) — "Supabase enforces auth inside the database engine; Firebase enforces it per service." |
| **[AWS Amplify Gen 2](https://docs.amplify.aws/react/build-a-backend/data/customize-authz/)** | **Deny-by-default authorization rules in one TypeScript schema file** (`amplify/data/resource.ts`) | `.authorization()` modifiers for public / owner / group / private access; owner fields auto-populated. Data model + authz in one reviewable file. [Concepts](https://docs.amplify.aws/react/how-amplify-works/concepts/), [data modeling](https://docs.amplify.aws/react/build-a-backend/data/data-modeling/). |
| **[Nhost](https://northflank.com/blog/supabase-alternative)** | Postgres + **Hasura GraphQL permission system** (role-based, column/row level, defined declaratively) | Closest architecture to Supabase with GraphQL; permissions centralized in Hasura metadata. |
| **[Appwrite](https://blog.elest.io/supabase-vs-appwrite-vs-pocketbase-which-open-source-backend-for-your-next-app/)** | Per-collection/document **permission system in the platform** | Open-source, first-class self-hosting, SOC 2 on paid cloud tiers; set permissions early — retrofitting is painful. |
| **[PocketBase](https://www.opensourcealternative.to/project/pocketbase)** | **API rules per collection** in a single Go binary (SQLite) | Great for many small apps (one file per backend); its own docs advise caution for production-critical apps pre-v1.0. |
| **[ZenStack](https://zenstack.dev/)** (on Prisma) | **Access policies declared in the schema** (`@@allow`/`@@deny` in ZModel); runtime-enforced via an "enhanced" Prisma client | The schema becomes the single source of truth for data model + authorization + validation — including **field-level** read/write control. Explicitly positioned as an app-layer alternative to Supabase RLS ([overview](https://zenstack.dev/blog/prisma-auth), [modeling authz](https://zenstack.dev/blog/model-authz), [multi-tenancy patterns](https://zenstack.dev/blog/multi-tenant), [with Better-Auth](https://zenstack.dev/blog/better-auth)). Works inside any Prisma-based boilerplate. |

---

## 4. Full-stack frameworks that structurally reduce what AI can get wrong

- **[Wasp](https://wasp.sh/)** ([GitHub](https://github.com/wasp-lang/wasp)) — "Batteries-included full-stack framework for the AI era." Auth, RPC, jobs, email, end-to-end type safety declared in a high-level config instead of hand-written; [built for vibe coding](https://wasp.sh/vibe-coding) — the declarative spec gives AI agents clear guardrails and far less security-sensitive boilerplate to write. Free; pairs with Open SaaS (section 1).
- **[RedwoodSDK](https://rwsdk.com/)** — React + TypeScript + Cloudflare with minimal framework "noise"; pitch is "simplicity for humans is clarity for AI." Type-safe routing/SQL.
- These matter because *less generated code = less attack surface*: the framework owns auth/session/CSRF plumbing, so the AI only writes business logic.

---

## 5. Why guardrails are needed: known failure modes of AI + BaaS

- Studies cited by [StackHawk](https://www.stackhawk.com/blog/4-best-practices-for-ai-code-security-a-developers-guide/) and [Veracode](https://www.veracode.com/blog/secure-ai-code-generation-in-practice/) put vulnerability rates in AI-generated code around **27%+**, including SQL injection-class flaws.
- **CVE-2025-48757**: 303 endpoints across 170 Lovable-built apps (~10% of those analyzed) had Supabase tables readable by unauthenticated requests with the public anon key ([Lovable security breakdown](https://vibeappscanner.com/lovable-security), [byteiota report](https://byteiota.com/supabase-security-flaw-170-apps-exposed-by-missing-rls/)).
- **The `USING (true)` trap**: an RLS policy of `USING (true)` passes both Supabase's existence check and Lovable's pre-publish scan while leaving the table world-readable — scanners verify RLS *exists*, not that it's *correct* ([analysis](https://vibeappscanner.com/supabase-row-level-security), [first-hand account](https://ptkd.com/journal/lovable-dev-supabase-rls-is-enabled-but-data-is-public)).
- **RLS fails silently**: wrong policies don't error — they just return wrong rows, so untested policies ship ([dev.to write-up](https://dev.to/munaf-khatri/rls-fails-silently-heres-how-to-actually-test-your-supabase-policies-p6m)). This is exactly why the testing tools below exist.
- General guidance: [Snyk's guardrails for AI coding assistants](https://snyk.io/blog/build-fast-stay-secure-guardrails-for-ai-coding-assistants/) and [cheat sheet](https://snyk.io/lp/ai-code-guardrails-cheatsheet/), [Bishop Fox's 15-guardrail checklist](https://bishopfox.com/resources/security-guardrails-ai-code-checklist), [Endor Labs on Cursor security](https://www.endorlabs.com/learn/cursor-security), [Beagle Security on vibe-coding safety](https://beaglesecurity.com/blog/article/using-ai-generated-code-safely.html), [Supabase RLS security checklist 2026](https://unicoconnect.com/blogs/supabase-rls-security-checklist), [Supabase security retro 2025](https://supabase.com/blog/supabase-security-2025-retro).

---

## 6. Guardrail tooling to bolt onto every project (the reusable "safety layer")

### Database-policy verification (Supabase/Postgres)

- **[Supabase Security Advisor / database linter](https://supabase.com/docs/guides/database/database-advisors)** — built-in; powered by **Splinter**, an open-source Postgres security linter. Flags tables without RLS, weak policies, unsafe views, exposed functions; sends email alerts; **available via Supabase's MCP server so your AI agent can scan and fix from inside the coding session**.
- **[pgTAP RLS testing](https://supabase.com/docs/guides/local-development/testing/overview)** — unit-test policies in SQL; run in CI with `supabase test db` in a GitHub Action ([advanced guide](https://supabase.com/docs/guides/local-development/testing/pgtap-extended), [worked example](https://blair-devmode.medium.com/testing-row-level-security-rls-policies-in-postgresql-with-pgtap-a-supabase-example-b435c1852602)).
- **[Basejump supabase_test_helpers](https://usebasejump.com/blog/testing-on-supabase-with-pgtap)** — utilities (create users, switch roles) that make pgTAP RLS tests short enough that you can require AI agents to write them for every table.
- **[rlsautotest](https://github.com/unitautogen/rlsautotest)** — reads RLS policies from the catalog and **auto-generates pgTAP tests + seed data**: per table/command/identity access matrix, plus a **CI gate that fails the build on any leak or unprotected table**. Very well suited to running identically across many projects.
- **[VibeAppScanner](https://vibeappscanner.com/supabase-row-level-security)** — external scanner focused on vibe-coded Supabase apps (catches the `USING (true)` class of issues the built-in scans miss).

### Firebase equivalent

- **[Rules unit testing with the emulator](https://firebase.google.com/docs/rules/unit-tests)** (`@firebase/rules-unit-testing`, mocked auth) — make writing/passing rule tests a required step in your AI workflow; [TDD approach](https://eliteionic.com/tutorials/using-tdd-to-test-deploy-firestore-security-rules/).

### Static analysis / CI scanning (any stack)

- **[Semgrep](https://semgrep.dev/)** — SAST + secrets + dependency scanning. **[Semgrep Guardian](https://semgrep.dev/blog/2026/introducing-semgrep-guardian-real-time-security-for-ai-written-code/)** is purpose-built to scan AI-generated code as it's written; official partner of **Cursor and Claude Code** via an open-source **MCP server** (real-time, preflight, and CI via GitHub Actions with PR comments and merge blocking). Free for ≤10 contributors/10 private repos; Community Edition fully free/open source.
- **[Snyk](https://snyk.io/blog/build-fast-stay-secure-guardrails-for-ai-coding-assistants/)** — IDE/agent-integrated scanning of code as it's created.
- **GitHub CodeQL + secret scanning** — free for public repos; the GitHub MCP server exposes secret scanning to agents.
- **[tortastudios/python-ai-guardrails-template](https://github.com/tortastudios/python-ai-guardrails-template)** — free template showing the pattern for Python: bandit (hardcoded secrets, weak crypto), pip-audit (CVEs), type/test/complexity enforcement, **build fails on violations**. Copy the pattern per stack.

### Agent-side rules (cheap, reusable across every repo)

- **Security-focused CLAUDE.md / AGENTS.md / .cursorrules** — encode "always parameterized queries, never hardcode secrets, every new table gets RLS + a pgTAP test, OWASP Top 10" as repo rules the agent reads every session ([overview of the file convention](https://roadmap.sh/vibe-coding/tutorial), [secure vibe coding rules roundup](https://snehbavarva.medium.com/secure-vibe-coding-in-2026-the-files-prompts-and-rules-of-use-and-research-e821021ee908), [AppSecEngineer on AI secure-coding guidelines](https://www.appsecengineer.com/blog/ai-generated-code-needs-its-own-secure-coding-guidelines)).
- **[VibeSec Claude skill](https://github.com/BehiSecc/VibeSec-Skill)** — free skill for `.claude/skills` that steers Claude toward secure code (claims coverage of 60–70% of common vulnerability classes).
- **Claude Code's built-in `/security-review`** — run a security review of pending changes before every merge (available as a skill in Claude Code).
- Org-level practices: dependency allowlists + SBOMs, pre-approved least-privilege IaC templates ([Particle41 guide](https://particle41.com/insights/preventing-ai-code-security-vulnerabilities/)).

---

## 7. Suggested setups for "many projects at once"

**Option A — Supabase-everywhere (maximum centralization, one security model):**
MakerKit (or free: Razikus template + Basejump) for web · MakerKit RN / Razikus Expo app for Android · security = RLS only · guardrails = Supabase Security Advisor (via MCP, so the agent self-checks) + rlsautotest/pgTAP CI gate + Semgrep MCP + shared security CLAUDE.md. Auditing any project = reading its `policies.sql` and its green pgTAP run.

**Option B — All-TypeScript (Convex/Clerk, no SQL for AI to break):**
secure-vibe-coding-OS or a Convex starter for web · Expo + Convex for Android · security = Convex functions + Clerk; no direct table access exists · guardrails = TypeScript compiler + Semgrep + code review of the functions directory only.

**Option C — Declarative framework (least generated code):**
Wasp + Open SaaS (free, AGENTS.md + Claude Code plugin included) · Flutter/ApparenceKit or Expo for Android · security = framework-owned auth + Prisma (optionally ZenStack policies in the schema) · guardrails = Semgrep + shared rules files.

**Cross-cutting caution:** whatever you pick, do **not** trust "RLS enabled" indicators or builder pre-publish scans (section 5) — require policy *tests*, not policy *existence*, as the CI gate on every project.

---

## Appendix: everything found, one line each

**Web kits:** [MakerKit](https://makerkit.dev/) · [supastarter](https://supastarter.dev/) · [Razikus supabase-nextjs-template](https://github.com/Razikus/supabase-nextjs-template) · [Basejump](https://usebasejump.com/) · [NextBase](https://github.com/imbhargav5/nextbase-nextjs-supabase-starter) · [Vercel Supabase starter](https://vercel.com/templates/next.js/supabase) · [Open SaaS](https://github.com/wasp-lang/open-saas) · [ixartz SaaS-Boilerplate](https://github.com/ixartz/SaaS-Boilerplate) · [secure-vibe-coding-OS](https://github.com/harperaa/secure-vibe-coding-OS) · [Boilerplate-Stack](https://boilerplate-stack.com/en-US) · [VibeReady](https://vibeready.sh/ai-saas-boilerplate/) · [vibecodekit](https://github.com/croffasia/vibecodekit) · [humanstack vibe-coding-template](https://github.com/humanstack/vibe-coding-template) · [salmandotweb nextjs-supabase-boilerplate](https://github.com/salmandotweb/nextjs-supabase-boilerplate) · [supanext-boilerplate](https://github.com/Bippitee/supanext-boilerplate)

**Mobile kits:** [MakerKit RN+Supabase](https://makerkit.dev/docs/react-native-supabase) · [Expo Boilerplate](https://expoboilerplate.com/en) · [NativeLaunch](https://nativelaunch.dev/expo-supabase-template) · [ExpoStarter](https://www.expostarter.com/) · [ApparenceKit](https://apparencekit.dev/) · [ShipFlutter](https://starterpick.com/guides/shipflutter-review-2026) · [flutter_supabase_starter_template](https://github.com/miljepetrovic/flutter_supabase_starter_template) · [product-sample-supabase-kt](https://github.com/hieuwu/product-sample-supabase-kt) · [Jetpack-Android-Starter](https://github.com/atick-faisal/Jetpack-Android-Starter)

**Platforms:** [Supabase](https://supabase.com/) · [Convex](https://www.convex.dev/) · [Firebase](https://firebase.google.com/) · [AWS Amplify Gen 2](https://docs.amplify.aws/react/build-a-backend/data/customize-authz/) · [Nhost](https://nhost.io/) · [Appwrite](https://appwrite.io/) · [PocketBase](https://pocketbase.io/) · [ZenStack](https://zenstack.dev/) · [Wasp](https://wasp.sh/) · [RedwoodSDK](https://rwsdk.com/)

**Guardrails:** [Supabase Security Advisor/Splinter](https://supabase.com/docs/guides/database/database-advisors) · [pgTAP testing](https://supabase.com/docs/guides/local-development/testing/overview) · [Basejump test helpers](https://usebasejump.com/blog/testing-on-supabase-with-pgtap) · [rlsautotest](https://github.com/unitautogen/rlsautotest) · [VibeAppScanner](https://vibeappscanner.com/) · [Firebase rules unit testing](https://firebase.google.com/docs/rules/unit-tests) · [Semgrep / Guardian / MCP](https://semgrep.dev/) · [Snyk](https://snyk.io/) · [python-ai-guardrails-template](https://github.com/tortastudios/python-ai-guardrails-template) · [VibeSec skill](https://github.com/BehiSecc/VibeSec-Skill) · [Bishop Fox checklist](https://bishopfox.com/resources/security-guardrails-ai-code-checklist) · [Snyk cheat sheet](https://snyk.io/lp/ai-code-guardrails-cheatsheet/)
