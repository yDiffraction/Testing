# Software Business Ideas for a 3-Person Team

**Research date:** 2026-07-14
**Method:** 7 parallel web-research agents, each mining a different *demand signal* instead of generic "business idea" searches: (1) complaint mining, (2) hated incumbents, (3) abandonware & shutdowns, (4) regulation-driven demand, (5) boring vertical niches, (6) new platform/ecosystem gaps, (7) prosumer hobbies with money. Every idea below traces back to real evidence found during the search (forum threads, reviews, deadlines, press coverage) — not speculation.

**Ratings** (1–5): **M** = market potential · **F** = feasibility for 3 devs · **C** = competition risk, where **5 = low risk / open field** and 1 = crowded.

---

## Top Picks Across All Angles

| Idea | Angle | M | F | C | Why it stands out |
|---|---|---|---|---|---|
| Cross-Border E-Invoice Format Bridge (#28) | Regulation | 4 | 4 | 3 | Hard legal deadlines (DE 2026/27, FR 2026), >50% of SMEs unprepared, incumbents priced for enterprise |
| Compliance Passport for supplier questionnaires (#29) | Regulation | 4 | 4 | 3 | NIS2/DORA/LkSG push obligations onto small suppliers; "answer once, reuse everywhere" barely exists |
| FieldPocket — field service for 1–10-tech shops (#9) | Hated incumbents | 4 | 4 | 3 | ServiceTitan disclaims the segment *in writing*; documented data-export lock-in anger |
| Verein Membership & SEPA Dues SaaS (#23) | Boring verticals | 4 | 4 | 3 | ~600k German Vereine, volunteer-run, fragmented dated competition |
| MCP Observability with user/session attribution (#37) | Platform gaps | 4 | 4 | 3 | Young exploding ecosystem; existing tools are dev-only, not production |
| Instant Quoting Calculator for machine job shops (#21) | Boring verticals | 4 | 3 | 3 | Practitioners report 20–30 h quoting cycles, spreadsheet-native workflow |
| COI Renewal Tracker for small GCs (#24) | Boring verticals | 4 | 4 | 3 | "Single expired certificate can trigger six-figure liability"; incumbents enterprise-only |
| Local-first raw-DNA interpreter for 23andMe diaspora (#49) | Abandonware | 4 | 3 | 3 | ~15M orphaned users, state AGs told people to export & leave |

---

## Angle 1 — Complaint Mining
*Direct "I would pay for this" / "why does this not exist" expressions on HN, Reddit, and industry forums.*

### 1. "Unbloated Postman" — Minimal API Client
Lightweight REST/GraphQL client: request building, environment variables, history — nothing else. No AI sidebar, no team paywall, no Electron bloat, no forced login.
- **Audience:** Backend/API developers (HN, r/webdev).
- **Evidence:** HN "Ask HN: What developer tool do you wish existed in 2026?" (Dec 2025) — explicit request for an "unbloated easy to use postman."
- **Competition:** Heavy — Postman, Insomnia, Bruno, Hoppscotch, Thunder Client; Bruno already owns the lightweight niche.
- **Ratings:** M 3 · F 5 · C 2

### 2. Ephemeral SSH Sandbox-as-a-Service
`ssh demo@service.com` spins up a throwaway container pre-loaded with a chosen image; destroyed the moment the session ends. For technical interviews, support demos, one-off "let me show you" sessions.
- **Audience:** Dev-tool teams, technical recruiters, support engineers.
- **Evidence:** Same HN thread — verbatim request for exactly this ("spin up a lxc container... when I exit the ssh session, it terminates"); no direct match exists (Coder/Gitpod are IDE-first, not SSH-first).
- **Competition:** Light — adjacent players solve a different problem shape.
- **Ratings:** M 3 · F 4 · C 4

### 3. Diff-Aware CI Test Selector
CI plugin that inspects PR diffs and uses static analysis (+ optional LLM) to propose the minimal set of test suites to run, cutting CI time on monorepos.
- **Audience:** Platform/DevEx engineers at mid-size companies.
- **Evidence:** HN request for an "LLM to analyze changes and propose the set of test suites that is relevant."
- **Competition:** Launchable, Trunk.io, Nx "affected" exist but skew enterprise; a cheap simple version for small teams is open.
- **Ratings:** M 4 · F 3 · C 2

### 4. No-Lock-In PSA/Ticketing for Micro-MSPs (under 10 techs)
Stripped-down ticketing + time tracking + simple billing for MSPs too small for ConnectWise; month-to-month pricing, no multi-year contracts.
- **Audience:** Owner-operator MSPs (r/msp).
- **Evidence:** Documented pattern of ConnectWise multi-year commitments, renewal price escalation, months-long configuration; community itself says the sub-5-tech tier is underserved.
- **Competition:** Crowded — HaloPSA, SuperOps, Syncro, DeskDay, ITFlow; needs a sharp wedge (radically simpler onboarding).
- **Ratings:** M 4 · F 3 · C 2

### 5. Self-Managed HOA Admin Tool
Dues collection, violation tracking with photo evidence, automated notices for volunteer HOA boards — replacing the spreadsheet + paper-check + email patchwork.
- **Audience:** Volunteer boards/treasurers of small self-managed associations.
- **Evidence:** "Every volunteer board hits the same wall: spreadsheets, paper checks, scattered emails stop working"; a 525-home HOA described replacing a fully spreadsheet-based violation process.
- **Competition:** Moderate — existing tools criticized for complexity for older/less technical members.
- **Ratings:** M 3 · F 4 · C 3

### 6. CRM Data-Hygiene Layer for Real Estate Agents
Not another CRM — a bolt-on that plugs into Follow Up Boss/kvCORE etc., continuously de-duplicates, verifies, and refreshes stale contacts, flagging dead numbers/emails.
- **Audience:** Individual realtors and small brokerages (r/realtors).
- **Evidence:** Recurring complaint that "data rot makes any CRM useless"; the community's conclusion — "the tool is almost never the problem" — means agents want their existing CRM fixed, not replaced.
- **Competition:** Light — competitors sell full CRM replacements; hygiene-only add-on is uncontested.
- **Ratings:** M 3 · F 4 · C 4

### 7. Self-Serve Expat Tax Filing Software (US persons abroad)
Guided tax-prep for American expats with US investment accounts: FBAR/FATCA, foreign-earned-income exclusion, dual-country obligations.
- **Audience:** US citizens abroad with US brokerage/retirement accounts.
- **Evidence:** HN "Ask HN: What do you wish existed?" (Oct 2025) — explicit request; gap between consumer DIY software and expensive CPA firms.
- **Competition:** Greenback, MyExpatTaxes exist but are service-heavy/CPA-assisted; caution — tax-correctness liability is a real risk for 3 people.
- **Ratings:** M 3 · F 2 · C 3

### 8. Dispatch-Lite for Micro Trucking Fleets (5–20 trucks)
Stripped-down dispatch and load tracking for carriers who've outgrown spreadsheets but find full TMSs so complex their dispatchers revert to Excel.
- **Audience:** Small trucking company owners/dispatchers.
- **Evidence:** Industry commentary: spreadsheets "become really confusing at scale" past 10–15 trucks, while "many TMSs are too complicated, causing dispatch teams to stop using them."
- **Competition:** Moderate — Toro TMS, Motive built/priced for larger fleets.
- **Ratings:** M 3 · F 4 · C 3

---

## Angle 2 — Hated Incumbents
*Existing software with captive, furious audiences — attack one pain point, not the whole suite.*

### 9. FieldPocket — Field Service Software ServiceTitan Refuses to Serve
Flat-priced, no-contract scheduling/dispatch/invoicing for 1–10-person HVAC/plumbing/electrical shops, with guaranteed one-click data export.
- **Audience:** Solo trade operators and small contractor shops.
- **Evidence:** r/HVAC, r/plumbing, r/electricians report $250–500/tech/month, $5k–50k implementation fees, forced contracts, and needing *lawyers* to export their own data; ServiceTitan's own BBB response says it's "not optimized for companies with 3 or fewer technicians."
- **Competition:** Housecall Pro, Jobber, ServiceFusion — but they're drifting upmarket and drawing the same bloat complaints.
- **Ratings:** M 4 · F 4 · C 3

### 10. Boutique Studio OS — Mindbody Alternative for Single-Location Studios
Booking/payments/member management for single-location yoga/pilates/martial-arts studios: no marketplace commissions, full data portability.
- **Audience:** Independent boutique fitness/wellness studio owners.
- **Evidence:** 88 Reddit threads analyzed show real spend often $1,000+/month vs. advertised $139–599, "non-existent or AI-routed" support, "old school" UI, cancellation friction.
- **Competition:** Actively contested — Vibefam, Gymdesk, WellnessLiving, Glofox, Kilo already circling.
- **Ratings:** M 3 · F 4 · C 2

### 11. IndieStorage — Modern Software for Independent Self-Storage Owners
Cloud-native facility management (tenant portal, gate access, billing, owner mobile app) for independents frustrated with SiteLink post-merger.
- **Audience:** Owner-operators of 1–5 facilities (most US facilities are independent, not REIT chains).
- **Evidence:** Self-Storage Talk / SiteLink forum: "Absolutely Disgusted with new Sitelink Employees — TERRIBLE CUSTOMER SERVICE"; support "vanished" after the SparEfoot merger.
- **Competition:** Storable (SiteLink + StorEdge) dominates; sales cycle is relationship-driven and slow.
- **Ratings:** M 3 · F 4 · C 3

### 12. BoardBase — Software for Small, Self-Managed HOAs
Dead-simple dues, accounting, and e-voting for volunteer-run HOAs priced out of platforms built for large associations. (Overlaps with #5 — two agents independently found this pain, which strengthens the signal.)
- **Audience:** Self-managed HOAs/condo associations under ~100 units.
- **Evidence:** Capterra/G2 reviews: "a lot of HOA software out there is way too expensive for small neighborhoods"; missing e-voting; broken Android apps.
- **Competition:** PayHOA, HOA Start, Easy HOA already target this — validated but not empty.
- **Ratings:** M 3 · F 4 · C 3

### 13. FlatFee — Practice Management for Subscription/Flat-Fee Law Firms
Case management + client portal + billing designed natively around flat-fee and subscription retainers — Clio's billing engine is built for hourly work.
- **Audience:** Solo/small (1–5 attorney) firms in immigration, estate planning, family law.
- **Evidence:** Clio reviews consistently flag "how difficult it is to bill flat-fee clients"; declining support quality.
- **Competition:** MyCase, PracticePanther, Smokeball crowd the general space, but none is flat-fee-native — a real gap inside a saturated category.
- **Ratings:** M 3 · F 3 · C 3

### 14. QuickTakeoff — Standalone Digital Takeoff Tool for Small GCs
Fast digital takeoff/estimating for one or two trades (e.g. drywall, electrical rough-in) for small GCs who don't want Procore's full "construction OS."
- **Audience:** GCs and specialty subs under 20 employees doing manual takeoffs.
- **Evidence:** r/Construction and r/estimating describe Procore's takeoff engine as "clunky," "built to check a box," with opaque pricing.
- **Competition:** PlanSwift, Bluebeam, STACK — real, but none has solved "too complex for a 5-person GC."
- **Ratings:** M 3 · F 3 · C 3

### 15. SmallChurch — ChMS for Congregations Fleeing Breeze
People database + giving + check-in for churches under ~300 members, timed to catch post-acquisition churn from Breeze/Tithely.
- **Audience:** Small-church administrators and pastors.
- **Evidence:** r/churchtech: "Tithely is not investing in Breeze's future"; support response slipped to 2–3 days vs. same-day at Planning Center.
- **Competition:** Planning Center, ChMeetings, Subsplash, Gracely — crowded, but the churn moment is unusually concrete and timely.
- **Ratings:** M 3 · F 4 · C 2

### 16. FairFee Daycare — Transparent Per-Child Billing for Childcare Centers
Attendance, billing, parent communication with radically simple flat pricing — countering Brightwheel's per-room/per-child pricing complaints.
- **Audience:** Independent daycare/preschool directors (1–3 locations).
- **Evidence:** Documented switching away from Brightwheel citing pricing opacity, support frustration, interface complaints.
- **Competition:** Procare, Brightwheel, HiMama, Kangarootime — one of the most crowded categories found.
- **Ratings:** M 3 · F 4 · C 2

---

## Angle 3 — Abandonware & Shutdowns
*Products killed or ruined in 2024–2026; their orphaned users are searching for replacements right now.*

### 17. ReadNest — Read-It-Later for the Pocket Diaspora
Mozilla killed Pocket July 2025 (data deleted Nov 2025). Clean save-and-read app with proper browser extension, offline sync, one-click Pocket CSV import.
- **Audience:** Pocket had tens of millions of installs; target the power-reader/researcher subset.
- **Evidence:** TechCrunch/Vice coverage plus 6+ "best Pocket alternatives" SEO roundups in 2025–26 — a direct proxy for sustained search demand.
- **Competition:** Saturated — Instapaper, Raindrop.io, Wallabag, Matter, Readwise Reader.
- **Ratings:** M 3 · F 5 · C 2

### 18. Third-Party Sonos Controller Done Right
Sonos's 2024 app rewrite shipped broken (lost alarms, queue management, local library); 2025 patches only partially fixed it. A polished, paid controller via Sonos's local/UPnP APIs restoring power-user features.
- **Audience:** Hundreds of thousands of vocal home-theater/audiophile Sonos owners.
- **Evidence:** TechRadar reported "hundreds of thousands" searching for alternatives; hobbyist apps (Sonoshaus, Hello Atmos, Kyuu) appearing — nobody has commercialized.
- **Competition:** Only free/hobbyist apps; main risk is Sonos fixing its own app and closing the window. Unofficial-API maintenance burden is real.
- **Ratings:** M 4 · F 3 · C 3

### 19. Simple, Fairly-Priced Evernote Replacement
Bending Spoons hiked Evernote to ~$99–250/yr and capped free at 50 notes. An Evernote-shaped notes app (not Notion databases, not Obsidian local files) with a web clipper and generous pricing.
- **Audience:** Evernote claims ~225M registered users; US/JP traffic fell 10–15% in 2025 — a measurable exodus.
- **Evidence:** Evernote's own forums + MacPowerUsers documented 70%+ renewal jumps; a cottage industry of "best alternatives" articles catches the traffic.
- **Competition:** Most crowded idea in this angle — Notion, Obsidian, Joplin, Apple Notes, OneNote absorb defectors.
- **Ratings:** M 3 · F 4 · C 2

### 20. Managed Turnkey Jellyfin Hosting for Plex Refugees
Plex paywalled remote streaming (Apr 2025) and hiked the lifetime pass $120→$250. Jellyfin is the free alternative but requires Docker/reverse-proxy/port-forwarding skills. One-click managed Jellyfin = the Plex experience without the fees or headache.
- **Audience:** The subset of Plex's large base unwilling to self-host but wanting out.
- **Evidence:** Geeky Gadgets, HowToGeek, Hostbor documented the backlash and pointed readers at Jellyfin.
- **Competition:** A few small VPS providers, none dominant — genuine white space, tempered by FOSS-community skepticism of monetization.
- **Ratings:** M 3 · F 4 · C 3

### 21. Local-First Bridge for Chamberlain MyQ Refugees
Chamberlain cut third-party API access (Home Assistant integration removed Dec 2023). A polished local-control bridge (software + ESP32 firmware) restoring cloud-independent control via Home Assistant/HomeKit.
- **Audience:** Small but intensely engaged smart-home tinkerer segment.
- **Evidence:** Home Assistant's own removal announcement; sustained community anger ("hostile to its customers").
- **Competition:** ratgdo already solves this free among hobbyists; would need to out-polish a beloved free option. Requires hardware.
- **Ratings:** M 2 · F 2 · C 3

### 22. Privacy-First Local Raw-DNA Interpreter for the 23andMe Diaspora
23andMe filed Chapter 11 (Mar 2025); ~15M customers' data entered bankruptcy sale; state AGs urged users to export and delete. A local-first, no-cloud-upload app interpreting exported raw SNP data on-device against public reference databases, marketed on the privacy guarantee 23andMe couldn't offer.
- **Audience:** Up to ~15M former customers; anyone who now distrusts cloud genetic data.
- **Evidence:** Heavy 2025 press (NPR, MIT Tech Review, Harvard Gazette); California AG explicitly told consumers to take their data and leave.
- **Competition:** Nebula Genomics, SelfDecode, Promethease-style tools; needs bioinformatics + legal care around health-adjacent claims.
- **Ratings:** M 4 · F 3 · C 3

### 23. Dead-Simple Trigger-Action Automation (IFTTT Squeeze)
IFTTT's free plan shrank to 3 applets; non-technical users are pushed toward developer tools (Zapier, n8n) they can't use. A genuinely simple consumer "if this then that."
- **Audience:** Consumer home-automation dabblers (size unclear).
- **Evidence:** Moderate/anecdotal — steady "IFTTT alternatives" content, but no single viral backlash event.
- **Competition:** Very crowded — Zapier, Make, n8n, Apple Shortcuts, Google/Alexa routines.
- **Ratings:** M 2 · F 4 · C 2

### 24. Skype-Simple Video Calling for the "Forced onto Teams" Crowd
Microsoft killed Skype May 2025 and funneled everyone to Teams — overwhelming for older/less-technical users who only wanted "click a name, see grandma's face." A deliberately minimal, large-button video-calling app for that demographic.
- **Audience:** Skype's long tail of non-business, older users; overlaps with senior digital-inclusion markets.
- **Evidence:** Shutdown coverage lists alternatives that all assume tech-comfortable users — nobody targets this segment.
- **Competition:** FaceTime/WhatsApp/Zoom technically serve it but aren't purpose-built; the demographic resists paying — hard to monetize.
- **Ratings:** M 2 · F 5 · C 2

*Also evaluated and rejected by the research: Terraform→OpenTofu and Redis→Valkey (vacuum already filled by Linux-Foundation-backed forks), Google Domains (requires ICANN accreditation), Insteon/Wink (stale, pre-2024), Duolingo backlash (not a product shutdown). Promethease and Omnivore flagged as unverified follow-ups.*

---

## Angle 4 — Regulation-Driven Demand
*New laws with hard deadlines create guaranteed buyers. EU/Germany focus.*

### 25. Cross-Border E-Invoice Format Bridge
Translation/routing layer letting a small B2B company issue/receive legally valid e-invoices in every format its customers' countries demand (XRechnung/ZUGFeRD, Factur-X, PEPPOL BIS, FatturaPA, Chorus Pro…).
- **Audience:** EU SMEs (10–250 employees) doing cross-border B2B trade.
- **Evidence:** German issuance deadline end-2026 (end-2027 under €800k); France 2026; ZGV e.V. warned of an implementation bottleneck; >50% of SMEs unprepared, ~28% have done nothing.
- **Competition:** Domestic tools (sevdesk, easybill) are single-country; PEPPOL platforms (Pagero, Storecove) priced for enterprises. The multi-format SME slot is open.
- **Ratings:** M 4 · F 4 · C 3

### 26. Compliance Passport — Vendor-Questionnaire Autopilot (NIS2/DORA/LkSG)
A shared, verifiable compliance profile small suppliers fill once and hand to every large customer demanding a security/due-diligence questionnaire, instead of re-answering 40–80 questions per buyer.
- **Audience:** Small B2B vendors selling to regulated enterprises.
- **Evidence:** BSI estimates ~30,000 German entities in NIS2 scope, only ~11,500 registered by the Mar 2026 deadline; documented "questionnaire fatigue" severe enough that a free standardized baseline was published to stop duplicate work.
- **Competition:** Vanta/Drata/3rdRisk serve the *buyer* side; the supplier side of "answer once, reuse everywhere" is nearly empty at SME prices.
- **Ratings:** M 4 · F 4 · C 3

### 27. EAA Source-Fix & Evidence Suite for Small E-Commerce (anti-overlay)
Shopify/WooCommerce-native tool that finds and fixes real WCAG 2.1 AA violations in theme/source code, then generates the accessibility statement and audit trail — explicitly *not* an overlay widget.
- **Audience:** Small e-commerce brands selling into the EU.
- **Evidence:** EAA in force since June 28, 2025, no grace period; French advocacy groups sent legal notices within days; overlay industry collapsing (FTC $1M fine Apr 2025; overlays now cited as evidence of non-compliance in ~25% of lawsuits).
- **Competition:** TestParty, Netkodo exist — but the discredited-overlay collapse leaves room for a credible source-fix-first entrant at SME pricing.
- **Ratings:** M 4 · F 3 · C 3

### 28. GPSR All-in-One for Micro Sellers (Etsy/Amazon/Shopify)
Bundles EU Responsible Person appointment with auto-generated technical documentation, labels, and risk assessments, wired into marketplace listings via API — compliance in an afternoon for a one-person maker business.
- **Audience:** Micro sellers (1–10 people) of physical goods into the EU.
- **Evidence:** GPSR in force Dec 2024; Etsy can suspend EU sales for non-compliance and shipped its own tooling Apr 2025; multiple RP-only services (Cert-Rep, EaseCert) confirm willingness to pay.
- **Competition:** Several RP services, but none deeply integrated as all-in-one at micro-seller prices.
- **Ratings:** M 3 · F 4 · C 3

### 29. VSME / Supplier ESG Questionnaire Engine
Lightweight data-collection tool helping a small supplier answer the sustainability questionnaires sent downstream by large CSRD-obligated customers, outputting VSME-standard answers.
- **Audience:** SME suppliers (20–250 employees) to CSRD-obligated enterprises.
- **Evidence:** CSRD still forces large companies to collect Scope 3 / supply-chain data from SME suppliers; SMEs "rarely have anyone whose job title includes sustainability."
- **Competition:** Sweep, Dcycle, Normative target large companies; the narrow "answer my customer's questionnaire" tool is less contested.
- **Ratings:** M 4 · F 3 · C 3

### 30. CRA SBOM & Vulnerability-Reporting Copilot for Small IoT Makers
Generates/maintains machine-readable SBOMs and automates the 24-hour ENISA vulnerability-reporting workflow under the Cyber Resilience Act, sized for small hardware shops.
- **Audience:** Small IoT/embedded vendors (3–50 people) selling into the EU.
- **Evidence:** CRA reporting live Sept 11, 2026; full SBOM compliance Dec 2027 — effectively requiring readiness a year early, catching small manufacturers off guard.
- **Competition:** Anchore, Finite State are enterprise DevSecOps — real whitespace at the low end.
- **Ratings:** M 3 · F 3 · C 4

### 31. DORA Register-of-Information Tool for Small ICT Providers
Purpose-built Register of Information + incident-reporting tool for the small ICT vendors serving EU financial institutions (not the banks themselves).
- **Audience:** Small software/ICT vendors (10–100 people) with bank/insurer customers.
- **Evidence:** DORA fully applicable since Jan 2025; inaccurate RoI submissions are the leading cause of supervisory letters; existing platforms "built for SOC 2 first, bolted DORA on."
- **Competition:** GRC-suite modules target the regulated entities; a lean vendor-side tool is a narrower niche.
- **Ratings:** M 3 · F 4 · C 3

### 32. EU AI Act "Lite" — AI Inventory & Annex IV Docs for Non-Tech SMEs
Dead-simple AI-tool inventory + risk classifier + documentation generator for ordinary SMEs using off-the-shelf AI, not AI-native startups.
- **Audience:** Non-tech SMEs without a compliance function.
- **Evidence:** High-risk obligations phase in Dec 2027 / Aug 2028; explicit EU "SME guide" push.
- **Competition:** The most crowded regulation niche found — Legalithm (free through 2028), Themio, EuroComply and others already target SMEs. Whitespace is thin.
- **Ratings:** M 3 · F 4 · C 2

### 33. Micro-Business GoBD E-Invoice Inbox & Archive
Minimal "receive, validate, GoBD-compliant archive" tool for German freelancers/Kleinunternehmer who must legally receive and store e-invoices but don't want accounting software.
- **Audience:** German freelancers and micro-businesses.
- **Evidence:** Legal duty since Jan 2025 — but free tools (Papierkram, Accountable) already cover it.
- **Competition:** Very crowded and commoditized — weakest regulation idea, included for completeness.
- **Ratings:** M 3 · F 5 · C 2

---

## Angle 5 — Boring Vertical Niches
*Unsexy industries still run on paper, fax, and Excel. One painful workflow each — not an ERP.*

### 34. Rx Slip & Case-Status Digitizer for Dental Labs
Turns a clinic's paper/fax prescription slip into a structured digital case, tracks it through lab production stages, gives the referring clinic a status link.
- **Audience:** ~7,000 independent US dental labs (5–30 employees), thousands more in Europe.
- **Evidence:** 34% of paper Rx slips arrive missing/illegible fields; status checks span "at least three platforms," turning 30-second lookups into 15–20 minutes.
- **Competition:** TrazaLab, Lab to Dent, Magic Touch target this directly.
- **Ratings:** M 3 · F 4 · C 2

### 35. Lightweight Batch & Tank Scheduler for Nano/Micro Breweries
Tank scheduling, brew logs, batch records, simple COGS for breweries too small for brewery ERPs.
- **Audience:** Nano/micro breweries (<~5,000 bbl/yr); thousands in the US alone.
- **Evidence:** ProBrewer threads show pros using BeerSmith 2 ("really sucks for professional brewing"), Access databases, and OpenOffice spreadsheets; Ekos starts at $99/mo, pricing out the smallest.
- **Competition:** Ekos and Ollie serve mid-size; the nano segment is underserved.
- **Ratings:** M 3 · F 4 · C 3

### 36. Seasonal Slip & Contract Manager for Independent Marinas
Slip assignment and seasonal contracts with boat-size/draft matching, renewals, and double-booking prevention.
- **Audience:** Small/mid independent marinas (<~300 slips), thousands in the US and coastal Europe.
- **Evidence:** A review of 37 small-mid marinas found 61%+ struggled with double bookings and delayed responses, "losing thousands in seasonal revenue."
- **Competition:** Dockwa, DockMaster, Marina Master skew toward larger marinas/networks.
- **Ratings:** M 3 · F 4 · C 2

### 37. Feed-Chart & Board-Billing Digitizer for Boarding Stables
Replaces the barn whiteboard (feeding/turnout instructions) and manual board-fee invoicing with a digital chart plus automated recurring billing — deliberately not a full equine platform.
- **Audience:** Small/mid boarding stables (10–100 horses); large long-tail in US and Europe.
- **Evidence:** "Many boarding barns still operate with spreadsheets for billing, whiteboards for feed, PDFs for contracts, group texts for communication"; switching saves 5–10 h/week and recovers forgotten charges.
- **Competition:** BarnManager, StableSecretary, Stablebuzz are full-featured and pricier; room for a stripped-down feed+billing wedge.
- **Ratings:** M 3 · F 4 · C 3

### 38. Instant Parametric Quoting Calculator for Machine Job Shops
Replaces the home-grown Excel quoting spreadsheets machine shops build: material, features, machine/tooling rates, setup time in — quote out in minutes.
- **Audience:** Small CNC/machine job shops (<50 employees); tens of thousands in US/Europe.
- **Evidence:** Practical Machinist threads: quoting a 130-part assembly took 20–30 hours; owners build "very complex spreadsheets" of rates just to quote in minutes.
- **Competition:** JobBOSS, E2, Paperless Parts are full shop-floor ERPs; a quoting-only wedge is comparatively open.
- **Ratings:** M 4 · F 3 · C 3

### 39. Digital Inspection & Compliance Log for Scaffolding Rental
QR-tag component tracking plus mandatory inspection-interval logging and digital sign-off.
- **Audience:** Small/mid scaffolding and access-equipment rental companies — smaller niche, high willingness to pay (compliance-driven).
- **Evidence:** An incident with no inspection record "can void your public liability policy entirely"; off-the-shelf rental systems "don't handle scaffolding's inventory complexity or safety compliance."
- **Competition:** Scaffa (UK), CloudScaff, Smart Scaffolder — room for a US/region-specific entrant.
- **Ratings:** M 2 · F 4 · C 2

### 40. Modern Membership & SEPA Dues SaaS for European Vereine
Clean member database + automated SEPA dues collection for amateur sports/social clubs, positioned against free-but-dated open-source tools and treasurer-built Excel/Access setups.
- **Audience:** Germany alone has ~600,000 registered Vereine, most volunteer-run.
- **Evidence:** Forum threads show treasurers fighting Excel imports into legacy software, version-compatibility crashes, and a cottage industry of free "Vereinsverwaltung" Excel templates because nothing simpler exists.
- **Competition:** JVerein (dated UX), Vereinsflieger, ClubDesk — moderate, but the market is enormous and fragmented by region/language.
- **Ratings:** M 4 · F 4 · C 3

### 41. Lightweight COI Renewal Tracker for Small GCs & Property Managers
Ingests subcontractor certificates of insurance, tracks expirations, auto-chases renewals — without enterprise risk-management bloat.
- **Audience:** Small GCs and property managers with dozens (not hundreds) of subs.
- **Evidence:** Manual/Excel COI tracking "fails at scale"; "a single expired certificate can trigger six-figure liability."
- **Competition:** myCOI, Certificial, Vertafore target enterprise risk teams; small GCs are priced out.
- **Ratings:** M 4 · F 4 · C 3

### 42. BEO & Quoting Tool for Solo Caterers and Personal Chefs
Stripped-down banquet-event-order and quoting tool for one-person catering operations "seriously tired of the excel form."
- **Audience:** Solo/small caterers (1–5 staff); a very large long tail under the mid-market software.
- **Evidence:** Documented spreadsheet failures: "clients change headcounts, kitchens print old BEO versions, staff get double-booked, invoices are delayed."
- **Competition:** Caterease, CaterZen, Perfect Venue priced for venues and multi-staff ops, not solos.
- **Ratings:** M 3 · F 4 · C 2

---

## Angle 6 — New Platform & Ecosystem Gaps
*Young ecosystems (2024–2026) where demand outruns tooling; a small first mover can own a category.*

### 43. MCP Contract Testing / Schema-Drift CI Gate
CLI/CI action that snapshots an MCP server's tool schemas, descriptions, and example calls, diffing on every PR — catching JSON-schema breaks, "logic drift," and "language breaks" (description wording changes that alter tool selection).
- **Audience:** Teams building/maintaining MCP servers, especially with external consumers.
- **Evidence:** Schema drift called "the silent killer of MCP deployments"; devs report tools "broke silently — the new dependency hell"; the MCP spec itself ships breaking changes with "no semantic signal."
- **Competition:** MCP Inspector is manual/single-dev with no CI or history; Buf/Pact don't understand description-as-contract semantics.
- **Ratings:** M 3 · F 5 · C 4

### 44. Production MCP Observability with User/Session Attribution
Collector/proxy in front of production MCP servers correlating every tool call to the initiating user, conversation, and agent identity, with retry/failure visibility and historical search.
- **Audience:** Platform/security teams running MCP in production.
- **Evidence:** Existing logs "do not automatically answer MCP-specific questions" — an API log shows the CRM was called, not that an agent did it on behalf of a specific user in a specific conversation; a "Wireshark for MCP" Show HN got traction precisely because nothing filled the gap.
- **Competition:** mcpsnoop (new, proxy-only), generic APM lacks MCP semantics; Obot building the enterprise version — target mid-market/self-hosted.
- **Ratings:** M 4 · F 4 · C 3

### 45. Synthetic Uptime & Drift Monitoring for Third-Party MCP Servers
"Pingdom for MCP" — continuous outside-in checks against the external MCP servers your agents depend on, alerting on drift, downtime, latency before silent breaks reach production.
- **Audience:** Companies whose agents depend on third-party/community MCP servers they don't control (registry grew 1,200 → 9,400+ entries in ~18 months).
- **Evidence:** "REST failures are loud... MCP failures are quiet, giving you a confident wrong answer"; no dedicated third-party monitoring product found.
- **Competition:** Essentially none purpose-built; nearest analogues aren't MCP-aware.
- **Ratings:** M 3 · F 4 · C 4

### 46. MCP Server Trust & Vetting Layer (Signing + Continuous Scanning)
"npm audit + Sigstore for MCP" — automated security/quality scoring and cryptographic signing before servers enter an org's approved registry; re-scans on every version bump.
- **Audience:** Platform/security teams adopting many MCP servers.
- **Evidence:** 2026 audit: 25% of public MCP servers have zero auth, 53% use long-lived static keys, only 18% implement scoping; CVE-2026-32211 (Azure MCP) shows real exploitation; best-practice guides tell teams to do this manually because no product does it.
- **Competition:** Glama's curation is directory-level, not continuous attestation + enforcement.
- **Ratings:** M 4 · F 3 · C 3

### 47. MCP Least-Privilege Runtime Gateway
Drop-in gateway swapping static API keys for short-lived, per-agent scoped tokens with per-tool policy and identity-attributed logging — below the enterprise IAM price/complexity tier.
- **Audience:** Mid-market teams currently pasting static keys into MCP config files.
- **Evidence:** 53% of servers expose credentials via hard-coded config; non-human identities outnumber humans 25–50:1; only 15% of orgs feel confident preventing NHI attacks.
- **Competition:** Okta/SailPoint/Astrix target enterprises broadly; risk of absorption into their MCP support over time.
- **Ratings:** M 4 · F 3 · C 2

### 48. Agent Action Audit & Compliance Evidence Layer
Turns raw agent/MCP tool-call logs into human-readable, auditor-ready evidence packages ("what did this agent do, on whose behalf, why") for SOC2/ISO reviews of AI deployments.
- **Audience:** Compliance/security leaders deploying agents in regulated or enterprise-sales contexts.
- **Evidence:** "For any serious enterprise deployment you need both audit trails and guardrails, but the audit trail is foundational"; orgs can't answer basic "who/what did this" for agent identities.
- **Competition:** Guardrail platforms (Arthur.ai) cover runtime enforcement; evidence packaging is less commoditized.
- **Ratings:** M 3 · F 3 · C 3

### 49. Headless CI Harness for Local-LLM Tool-Calling Reliability
CI-native harness that runs standardized tool-calling evals against local models (Ollama/LM Studio/vLLM) headlessly, so local-first agent teams can gate releases like cloud-LLM teams do.
- **Audience:** Teams building privacy-sensitive/on-device agent products.
- **Evidence:** Local-LLM agentic tooling is "where cloud LLM tool calling was in early 2024"; LM Studio has no headless mode ("automating server startup in CI/CD is awkward"); Ollama's OpenAI compatibility is partial.
- **Competition:** promptfoo/DeepEval/Braintrust aren't specialized for local-runtime quirks — real but narrow niche.
- **Ratings:** M 2 · F 4 · C 4

### 50. Smart-Glasses Agent Middleware (BaaS for AI Wearables)
Hosted middleware for Meta Wearables Device Access Toolkit / Android XR apps: continuous audio streaming, bandwidth-aware frame sampling (720p/30fps Bluetooth cap), model routing — so small teams don't rebuild the plumbing per app.
- **Audience:** Indie devs building for Meta Ray-Ban/Android XR-class glasses (SDK only opened to third parties Dec 2025).
- **Evidence:** Meta's own docs say developers must "initiate a continuous audio stream... and send camera images to their own AI model of choice, at their own cost" — Meta confirmed the gaps.
- **Competition:** No dedicated middleware vendor found; high platform risk (Meta could ship it natively).
- **Ratings:** M 3 · F 3 · C 3

### 51. Drop-In x402 Metering/Paywall SDK for Indie MCP Servers
"Stripe Checkout for MCP tools" — a few-lines middleware wrapping MCP tool handlers with x402-based per-call micropayments and usage dashboards, for the long tail of unmonetized community servers.
- **Audience:** Indie devs publishing MCP servers to public registries (9,400+, mostly free).
- **Evidence:** x402 processed ~165M agent transactions in its first months; Coinbase's roadmap describes an x402-MCP server "in active development" — demand confirmed, easy indie product not yet shipped.
- **Competition:** Enterprise agent-billing platforms take 3–6 months to integrate — too heavy for indies; risk of Coinbase shipping the official version.
- **Ratings:** M 3 · F 4 · C 2

---

## Angle 7 — Prosumer Hobbies with Money
*Passion niches convert well and tolerate subscriptions; found via community forums, not market reports.*

### 52. Etsy/Small-Batch 3D Print Farm Ops Suite
Order-to-inventory-to-margin tracker for solo/small 3D-print sellers: auto-pull marketplace orders, true margin per SKU (material + power + labor + fees), visual print queue.
- **Audience:** Etsy/marketplace print sellers and small farms; tens of thousands, often $500–5,000/mo in material spend.
- **Evidence:** People literally *buy spreadsheets* for this (paid Etsy templates like "PrintFarm Dashboard"); 3DPrintForce cites sellers with big spreadsheets and still-wrong margin numbers.
- **Competition:** 3DPrintForce is established ("6,200+ print farms"); room for a cheaper, narrower solo-seller tool.
- **Ratings:** M 4 · F 4 · C 2

### 53. Reef Tank Parameter & Dosing Tracker
Fast logging of alkalinity/calcium/magnesium/nitrate/pH etc., dosing schedules, trend graphs, drift alerts — replacing notebooks and clunky apps that keep expensive coral alive.
- **Audience:** Reef/saltwater hobbyists; tanks and dosing gear run into thousands of dollars; Reef2Reef has tens of thousands of members.
- **Evidence:** Recurring "Best App for Tank Tracking" threads; a Reef2Reef "App Development" thread where hobbyists co-designed a wishlist app — a direct build-request signal.
- **Competition:** Fragmented — Aquarium Note, AquaticLog, ReefBay; none dominant.
- **Ratings:** M 3 · F 5 · C 2

### 54. Lesson/Boarding Barn Billing & Care Log
Package-based lesson billing with rollover credits plus daily care logging — the specific gap incumbent barn software leaves. (Overlaps with #37; two agents independently found stable-management pain — strong signal.)
- **Audience:** Boarding/lesson barn owners and trainers.
- **Evidence:** Spreadsheet admin eats 2.5–3 h/day (~60 h/month); medication-tracking copy-paste errors; users flag that Equo can't do package billing, forcing a parallel spreadsheet.
- **Competition:** BarnManager, BarnBeacon, Equo — moderately crowded; the billing-package gap is the defensible wedge.
- **Ratings:** M 4 · F 3 · C 3

### 55. RV/Vanlife Maintenance & Trip-Cost Log
No-frills service history, mileage-based maintenance intervals, and per-trip cost tracking — data over decoration.
- **Audience:** Large, growing RV/vanlife community; vehicles $30k–150k+ with ongoing budgets.
- **Evidence:** RV Forum thread shows owners defaulting to Google Sheets for reliability; RV LIFE Maintenance criticized because "information being tracked was secondary to the aesthetic design."
- **Competition:** RV LIFE, Fuelly — the form-over-function complaint plus spreadsheet loyalty signals room for a leaner competitor.
- **Ratings:** M 3 · F 5 · C 3

### 56. Board Game Collection & Play Tracker (BGG Companion)
Fast, modern, mobile-first companion using BoardGameGeek's data/API for collection management, play logging, and stats — patching the official app's UX without fighting BGG's network effects.
- **Audience:** Board game collectors; collections commonly worth hundreds to thousands of dollars, heavy Kickstarter spend.
- **Evidence:** BGG's official app widely described as "fiddly"; a cottage industry of third-party apps already patches BGG's gaps — the incumbent underserves its own users.
- **Competition:** BGG's network effects are undisplaceable; several small third-party apps exist. Position as companion, not replacement.
- **Ratings:** M 4 · F 4 · C 2

### 57. Amateur Astronomy Observation Log
Modern, standardized observation logbook (targets, conditions, equipment, session notes) replacing dated software and Notion/spreadsheet workarounds.
- **Audience:** Amateur astronomers/astrophotographers; smaller community, high per-person spend ($1k–10k+ gear).
- **Evidence:** Stargazers Lounge notes Observation Manager's steep learning curve; recurring unresolved Cloudy Nights threads; explicit complaint about no standard observation file format.
- **Competition:** Observation Manager, SkySafari, Deep-Sky Planner — dated/complex; room for a modern entrant.
- **Ratings:** M 3 · F 4 · C 3

### 58. Beekeeping Hive Inspection & Treatment Log
Per-hive inspections, queen status, mite counts/treatments, and regional apiary-registration compliance records.
- **Audience:** Backyard and semi-commercial beekeepers; real per-hive spend plus regulatory record-keeping duties in many regions.
- **Evidence:** Beesource forum app-shopping threads; incumbent HiveTracks had documented crash/reliability complaints; new entrant Beesly shows the category is still contested.
- **Competition:** HiveTracks, Beesly and others iterating — crowded relative to niche size.
- **Ratings:** M 2 · F 4 · C 2

### 59. Climbing Gym Route-Setting Tracker
Digital route-setting log for gym setting teams: plan sessions, log problems with photos, tag grade/wall/color/setter, coordinate resets — replacing notebooks and spreadsheets.
- **Audience:** Thousands of climbing gyms globally (B2B sale — fewer units, higher willingness to pay).
- **Evidence:** Climbing Business Journal frames the current default as "notebooks, spreadsheets or memory."
- **Competition:** Vertical-Life bundles routesetting into a broader gym-ops suite — entrenched but bundled, not standalone.
- **Ratings:** M 3 · F 4 · C 2

---

## Master Rating Table (all 59 ideas)

| # | Idea | Angle | M | F | C |
|---|---|---|---|---|---|
| 1 | Unbloated Postman | Complaints | 3 | 5 | 2 |
| 2 | Ephemeral SSH sandbox | Complaints | 3 | 4 | 4 |
| 3 | Diff-aware CI test selector | Complaints | 4 | 3 | 2 |
| 4 | Micro-MSP PSA/ticketing | Complaints | 4 | 3 | 2 |
| 5 | Self-managed HOA admin | Complaints | 3 | 4 | 3 |
| 6 | Realtor CRM data-hygiene layer | Complaints | 3 | 4 | 4 |
| 7 | Expat tax software | Complaints | 3 | 2 | 3 |
| 8 | Micro trucking dispatch-lite | Complaints | 3 | 4 | 3 |
| 9 | FieldPocket (small trades field service) | Incumbents | 4 | 4 | 3 |
| 10 | Boutique Studio OS (fitness) | Incumbents | 3 | 4 | 2 |
| 11 | IndieStorage (self-storage) | Incumbents | 3 | 4 | 3 |
| 12 | BoardBase (small HOA) | Incumbents | 3 | 4 | 3 |
| 13 | FlatFee (flat-fee legal billing) | Incumbents | 3 | 3 | 3 |
| 14 | QuickTakeoff (construction) | Incumbents | 3 | 3 | 3 |
| 15 | SmallChurch (ChMS) | Incumbents | 3 | 4 | 2 |
| 16 | FairFee Daycare | Incumbents | 3 | 4 | 2 |
| 17 | ReadNest (Pocket replacement) | Abandonware | 3 | 5 | 2 |
| 18 | Third-party Sonos controller | Abandonware | 4 | 3 | 3 |
| 19 | Simple Evernote replacement | Abandonware | 3 | 4 | 2 |
| 20 | Managed Jellyfin hosting | Abandonware | 3 | 4 | 3 |
| 21 | MyQ local-control bridge | Abandonware | 2 | 2 | 3 |
| 22 | Local raw-DNA interpreter (23andMe) | Abandonware | 4 | 3 | 3 |
| 23 | Simple consumer automation (IFTTT) | Abandonware | 2 | 4 | 2 |
| 24 | Skype-simple video calling | Abandonware | 2 | 5 | 2 |
| 25 | Cross-border e-invoice bridge | Regulation | 4 | 4 | 3 |
| 26 | Compliance Passport (questionnaires) | Regulation | 4 | 4 | 3 |
| 27 | EAA source-fix suite (e-commerce) | Regulation | 4 | 3 | 3 |
| 28 | GPSR all-in-one (micro sellers) | Regulation | 3 | 4 | 3 |
| 29 | VSME/ESG questionnaire engine | Regulation | 4 | 3 | 3 |
| 30 | CRA SBOM copilot (small IoT) | Regulation | 3 | 3 | 4 |
| 31 | DORA RoI tool (small ICT vendors) | Regulation | 3 | 4 | 3 |
| 32 | EU AI Act lite (non-tech SMEs) | Regulation | 3 | 4 | 2 |
| 33 | GoBD e-invoice inbox/archive | Regulation | 3 | 5 | 2 |
| 34 | Dental lab Rx digitizer | Verticals | 3 | 4 | 2 |
| 35 | Nano-brewery batch scheduler | Verticals | 3 | 4 | 3 |
| 36 | Marina slip & contract manager | Verticals | 3 | 4 | 2 |
| 37 | Stable feed-chart & billing | Verticals | 3 | 4 | 3 |
| 38 | Job-shop instant quoting | Verticals | 4 | 3 | 3 |
| 39 | Scaffolding inspection log | Verticals | 2 | 4 | 2 |
| 40 | Verein membership & SEPA dues | Verticals | 4 | 4 | 3 |
| 41 | COI renewal tracker | Verticals | 4 | 4 | 3 |
| 42 | Solo-caterer BEO tool | Verticals | 3 | 4 | 2 |
| 43 | MCP contract testing CI gate | Platform gaps | 3 | 5 | 4 |
| 44 | Production MCP observability | Platform gaps | 4 | 4 | 3 |
| 45 | Third-party MCP uptime monitoring | Platform gaps | 3 | 4 | 4 |
| 46 | MCP trust & vetting layer | Platform gaps | 4 | 3 | 3 |
| 47 | MCP least-privilege gateway | Platform gaps | 4 | 3 | 2 |
| 48 | Agent audit evidence layer | Platform gaps | 3 | 3 | 3 |
| 49 | Local-LLM CI eval harness | Platform gaps | 2 | 4 | 4 |
| 50 | Smart-glasses middleware | Platform gaps | 3 | 3 | 3 |
| 51 | x402 paywall SDK for MCP | Platform gaps | 3 | 4 | 2 |
| 52 | 3D print farm ops suite | Hobbies | 4 | 4 | 2 |
| 53 | Reef tank tracker | Hobbies | 3 | 5 | 2 |
| 54 | Barn billing & care log | Hobbies | 4 | 3 | 3 |
| 55 | RV maintenance & trip-cost log | Hobbies | 3 | 5 | 3 |
| 56 | Board game tracker (BGG companion) | Hobbies | 4 | 4 | 2 |
| 57 | Astronomy observation log | Hobbies | 3 | 4 | 3 |
| 58 | Beekeeping hive log | Hobbies | 2 | 4 | 2 |
| 59 | Climbing gym route-setting tracker | Hobbies | 3 | 4 | 2 |

---

## Cross-Cutting Observations

1. **Independently duplicated signals are the strongest validation.** Two agents found small-HOA pain (#5, #12) and two found boarding-stable pain (#37, #54) without knowing about each other — those niches' pain is loud enough to surface from any direction.
2. **Regulation ideas have the most predictable buyers** — a legal deadline is demand you can put on a calendar. The e-invoice bridge (#25) and questionnaire tools (#26, #29) also benefit from a structural pattern: regulations aimed at big companies cascade contractually onto small suppliers who get no tooling.
3. **The MCP/agent ecosystem is the clearest greenfield** — most "competition" found is single-developer OSS or directory-level curation, not funded products. Highest upside, but also highest platform risk (Anthropic/Coinbase/IAM vendors could absorb any layer).
4. **Vertical and hobby niches trade market size for defensibility** — smaller ceilings, but the evidence is practitioner-level and specific (hour counts, dollar losses, liability exposure), which usually means willingness to pay.
5. **Abandonware plays are timing bets** — the audience is real and searching *now* (23andMe, Sonos, Plex), but windows close as incumbents fix themselves or FOSS fills the gap.

## Research Caveats

- Reddit is poorly indexed by web search; some Reddit-sourced evidence came via secondary sources (blogs summarizing threads) — directionally reliable, slightly less first-hand than HN citations.
- Two abandonware candidates (Promethease, Omnivore) and four hobby niches (homelab, sneaker/TCG resale, genealogy, sim racing) could not be verified before agents hit search quotas — worth a follow-up pass, not included as ideas here.
- Ratings are rudimentary single-pass judgments by the research agents; validate any shortlisted idea with direct customer conversations before committing.
