# Existing Website Audit — SamkhyaAcademy

**Source:** `https://samkhyaacademy.com/`  
**Audit Date:** 27 December 2026  
**Scope:** Live homepage (all sections), `/programs/`, `/ats-resume-checker/`, active stylesheets (`theme.css`, `hero-slider.css`, `Layout.GRNGRD02.css`, `tailwind.css`), DOM structure, navigation, and footer directory.

---

## 1. Business Overview & Three Primary Pillars

**SamkhyaAcademy** (*"A Samkhya Technologies initiative — www.samkhyatec.com"*) is a Bengaluru-based, practice-first career & technical training platform serving Indian freshers, career restarters, working SAP consultants, and aspiring founders.

**Core USP:** *"Stop only applying. Start building proof."*  
Combines **free self-serve career tools** with **paid, project-based technical training** (Bengaluru office + online), anchored by an unusually honest, anti-hype tone (*"No tool or program can promise a job. These give you skills, proof and a clear plan."*).

### The Three Primary Pillars

1. **Academy** — Paid project-based technical education & upskilling
   - `/programs/` — *"Fresher training and AI workshops that end with work you can show."*
   - **9 Paid Programs** (all verified via `/programs/`, `/sitemap.xml`, `/llms.txt`):
     - *SAP BTP Developer with CAPM for SAP Consultants* *(Flagship)* — `/programs/sap-consultant-btp-capm/` | `/lp/sap-consultant-btp-capm/` | `/brochure/?p=sap-consultant-btp-capm` — 16 wks weekends (~144 hrs), ₹40,000 *(₹90,000, 56% OFF)*
     - *Project Development Based Training with AI* — `/programs/project-development-ai/` | `/lp/project-development-ai/` | `/brochure/?p=project-development-ai` — 12 wks, 360 hrs, React/.NET/SQL Server, ₹25,000 *(₹50,000, 50% OFF)*
     - *Full-Stack Development* — `/programs/full-stack-development/` — MEAN/MERN/Python, 10 modules, 3 portfolio projects, ₹25,000 *(₹50,000, 50% OFF)*
     - *Space Technology & Satellite Systems* — `/programs/space-technology/` — Mission design, telemetry, Python, ₹25,000 *(₹50,000, 50% OFF)*
     - *Data Structures and Algorithms* — `/programs/data-structures-algorithms/` — Arrays, Trees, Graphs, DP, ₹25,000 *(₹50,000, 50% OFF)*
     - *Digital Marketing with AI* — `/programs/digital-marketing-ai/` — SEO, paid ads, analytics, AI tools, ₹25,000 *(₹50,000, 50% OFF)*
     - *Testing Automation with AI* — `/programs/testing-automation-ai/` — Selenium + Playwright, API, CI/CD, ₹25,000 *(₹50,000, 50% OFF)*
     - *Generative AI for Graphics and Videos* — `/programs/generative-ai-graphics-video/` — AI image/video, prompting, brand content, ₹25,000 *(₹50,000, 50% OFF)*
     - *SAP BTP Developer with CAPM* *(Fresher Track)* — `/programs/sap-btp-capm-developer/` | `/lp/sap-btp-capm-developer/` | `/brochure/?p=sap-btp-capm-developer` — 24 wks, ₹60,000 *(₹90,000, 33% OFF)*
   - Supporting routes: `/free-workshop/`, `/demo/`, `/enquire/`, `/fresher-training-bengaluru/`

2. **Career Hub** — Free tools, assessment, jobs, internships & live practice
   - Discovery & Assessment: `/career-session/`, `/career-assessment/`, `/ai-job/`, `/career-guide-for-students/`, `/careers/?c=<slug>`, `/dashboard/#tests` *(auth)*
   - Resume & Interview Prep: `/ats-resume-checker/` *(3 free checks / 24 hrs; PDF/DOCX up to 10 MB; never stored; free account required to view score)*, `/free-resume-builder/`, `/resume/` *(auth)*, `/resume/interview/` *(auth)*
   - Hands-On Practice: `/projects/`, `/final-year-projects/`, `/internship/` & `/free-internship-for-college-students/` *(Bengaluru office; free & unpaid — no fee, no stipend)*
   - Jobs & Tracking: `/jobs/`, `/jobs/view/?s=<slug>`, `/resume/tracker/` *(auth)*
   - Content Hub: `/blog/`

3. **Venture Launchpad** — Startup advisory & entrepreneurial support
   - Main route: `/venture-studio/` — Eyebrow: `VENTURE LAUNCHPAD · STARTUP ADVISORY` | H1: *"From idea to execution. One useful decision at a time."*
   - Apply route: `/venture-studio/apply/` — Non-confidential brief submission *(explicit disclaimer: does not guarantee selection, funding, investment, or incubation)*
   - **3 Support Formats:** (1) *Advisory sessions* (decision note & next-step plan), (2) *Validation workbench* (experiment brief & evidence review), (3) *MVP & execution planning* (MVP scope, delivery plan & handover criteria)
   - **7 Interactive Stages:** Idea & opportunity → Customer validation → Business model → MVP design & build → Pilot & go-to-market → Traction & learning → Readiness & next steps *(with Proceed / Revise / Pause decision simulator)*
   - **Minor visual bug spotted:** Floating sticky bottom CTA bar overlaps the middle of the 7-stage horizontal stepper while scrolling.

### Explicitly Named Audience Segments
1. Freshers looking for a job (*"Your goal: a first job"*)
2. Professionals restarting their career (*"Your goal: back in the field"*)
3. People with startup ideas (*"Your goal: a first build"*)
4. Working SAP consultants / ABAP developers (flagship program buyers)

### Contact & Legal Details (Preserve Verbatim)
- **Address:** 901, Tower A, Opp to ZOHO Corporation, Brigade Signature Towers, Old Madras Road, Bengaluru, Karnataka 560049
- **Email:** `contact@samkhyaacademy.com`
- **Phone:** `+91 7019712730`
- **Socials:** YouTube, Instagram, Facebook, X, Threads, LinkedIn
- **Footer Copyright:** `© 2026 SamkhyaAcademy` — *"Built around learning. Driven by practice."*

---

## 2. Existing URL Map (Verified via `/sitemap.xml` & `/llms.txt` — Do Not Change)

| Pillar / Area | Verified Routes |
|---|---|
| **Core** | `/`, `/about/`, `/contact/`, `/faqs/`, `/fresher-training-bengaluru/`, `/privacy/`, `/terms/`, `/login/`, `/dashboard/#tests`, `/sitemap.xml`, `/sitemap.php`, `/llms.txt`, `/llms-full.txt` |
| **Academy** | `/programs/`, `/programs/sap-consultant-btp-capm/`, `/programs/project-development-ai/`, `/programs/full-stack-development/`, `/programs/space-technology/`, `/programs/data-structures-algorithms/`, `/programs/digital-marketing-ai/`, `/programs/testing-automation-ai/`, `/programs/generative-ai-graphics-video/`, `/programs/sap-btp-capm-developer/`, `/lp/*`, `/brochure/?p=<slug>`, `/free-workshop/`, `/demo/`, `/enquire/` |
| **Career Hub** | `/career-session/`, `/career-assessment/`, `/ai-job/`, `/career-guide-for-students/`, `/careers/?c=<slug>`, `/ats-resume-checker/`, `/free-resume-builder/`, `/resume/`, `/resume/interview/`, `/resume/tracker/`, `/projects/`, `/final-year-projects/`, `/internship/`, `/free-internship-for-college-students/`, `/jobs/`, `/jobs/view/?s=<slug>`, `/blog/` |
| **Venture Launchpad** | `/venture-studio/` (`#overview`, `#support`, `#journey`, `#first-conversation`), `/venture-studio/apply/` |

---

## 3. Existing Visual & Structural Inventory

### Homepage Section Flow (~18 Distinct Bands)
1. **Top Beta Ribbon** (`aside.beta-ribbon`, `38px`) — `BETA` pill + *"Official launch and full operations coming soon."*
2. **Sticky Header** — Logo (`logo-wide.png`, rendered `54px` tall), 5 Lucide icon links, green `Program enquiries ↗` button (links to `/programs/`, **not** `/enquire/`).
3. **Hero Carousel (6 slides)** — Pastel mint-to-cream card + faded right-side AI stock image, eyebrow, H1/H2, subcopy, 2 buttons, 3 micro-highlights, pagination/pause controls.
4. **"Sound Familiar?" Pain-Point Card** — Left headline (*"Applied to 200+ jobs..."*) + 2 CTAs; right mock `MY APPLICATIONS` widget.
5. **Internship Callout Strip** — Free unpaid Bengaluru office internship notice + amber pill.
6. **"Do Not Just Study It. Experience It."** — Two side-by-side white cards: comparison (`✕` vs `✓`) and 3-column ascending staircase (`Core → Build → AI era`).
7. **"Your Learning Loop" (4 Moves)** — Auto-cycling 1→2→3→4 step card with round counter.
8. **"One Place, Five Stages"** — 5 numbered columns containing 12 pill-links.
9. **"Five Goals to Get Job-Ready"** — Dotted mint-cream card with 5 numbered goals + trophy circle.
10. **"Pick Your Goal. We Show the Path."** — 3 audience cards with yellow goal pills.
11. **"Career Assessment" Banner** — Mint-to-cream card with tilted white skills-snapshot mockup.
12. **"Free Tools" 6-Step Interactive Stepper + 3 FAQs** — Step tabs (`Direction → Apply`), dark forest-green `"Why all six?"` banner, 3 `<details>` accordions.
13. **Browse by Category (8 cards) → For Freshers (4 cards) → Our Training Process (5 steps)** — Stacked inside one continuous section.
14. **Featured Courses (3 cards)** — Stock banner imagery, `FLAGSHIP` badge, tags, duration, Explore link.
15. **Fresher Job Openings (6 cards)** — 3×2 grid with plain-text company names and identical briefcase icons.
16. **Student Voices Marquee** — Infinite horizontal marquee of 15 text-only 5-star cards with initial-letter circles.
17. **Compact "Ready to Begin?" Strip** — Full-width mint→cream bar with 2 CTAs.
18. **Footer** — 3 link columns with Lucide icons, address, social icons, white→mint→cream vertical gradient.

### Inner Page Observations
- **`/programs/`**: Clean mint-to-cream hero, wide featured Flagship SAP card, 8-card catalog grid with strikethrough pricing (`33%–56% OFF`), `View program` and `Brochure` links. Easy to scan.
- **`/ats-resume-checker/`**: Uses a **dark forest-green (`#0b5b30`) rounded hero card** with faint grid lines and crisp vector PDF illustration, 3-step horizontal indicator, and dashed green dropzone. **Visually sharper, calmer, and more trustworthy than the pastel-heavy homepage.**

---

## 4. What Works Well (Preserve)

1. **Honest, high-trust voice** — Zero fake placement guarantees; explicit unpaid internship note; clear *"illustration of the idea, not a score"* disclaimers.
2. **Distinctive green/mint/cream palette** — Stands apart from generic purple/blue EdTech competitors.
3. **Product breadth & funnel logic** — Free tools naturally bridge into paid project-based programs and real fresher job openings.
4. **Interactive UI mockups** — `MY APPLICATIONS`, `Read about it vs Used it`, `Your skills snapshot`, and the `/ats-resume-checker/` upload widget explain value quickly.
5. **Dark forest-green anchor pattern** (seen on `/ats-resume-checker/` and `"Why all six?"`) proves the existing palette supports a far more premium, high-contrast aesthetic.

---

## 5. UX, Visual & Content Issues to Fix

| Priority | Issue | Evidence Observed | Redesign Fix |
|---|---|---|---|
| **High** | **Homepage length & process fatigue** | ~18 bands with **5 separate numbered step diagrams** (4 moves, 5 stages, 5 goals, 6 tool steps, 5 training steps) explaining the same journey. | Consolidate into a tight, scannable narrative anchored around the 3 pillars + 1 unified journey. |
| **High** | **Clashing green systems & `!important` patch CSS** | `theme.css` overrides an older theme (variable still named `--indigo: #0b7a3b`), while inner tool cards use `#0b5b30` / `#076b33`. | Replace patched overrides with one unified token system spanning deep forest green, brand emerald, mint, and warm cream. |
| **High** | **Weak visual hierarchy from gradient overuse** | Nearly every banner uses the same pale mint→cream gradient, making primary CTAs blend into secondary strips. | Alternate dark forest-green (`#072b1a` / `#0b5b30`) anchor sections, tinted off-white surfaces, and restrained mint/cream accents. |
| **High** | **Header CTA misdirection** | Header `Program enquiries ↗` links to `/programs/`; footer link of same name links to `/enquire/`. | Align label & destination (e.g. `Explore programs` → `/programs/`, or `Enquire` → `/enquire/`). Keep URLs intact. |
| **Medium** | **Generic AI stock imagery & zero human proof** | Glossy AI-generated banners (`AI Code Generator`, floating UI icons); no photos of mentors, Bengaluru office, or real student builds. | Replace with bespoke 3D/abstract geometric brand visuals, clean product UI compositions, and real photography slots. |
| **Medium** | **Trust-eroding Beta ribbon & unverified marquee** | Top `BETA — Official launch coming soon` ribbon reduces confidence; 15 text-only 5-star marquee cards with initial avatars feel generic. | Remove/soften beta prominence (with owner approval) and redesign testimonials with real attribution slots (role/batch/LinkedIn/project proof). |
| **Medium** | **Auto-rotating 6-slide hero + hidden H1 prefix** | Carousel hides core positioning behind rotating promos; `<h1>` visually hides SEO-stuffed prefix text. | Single decisive hero statement focused on the core USP, clean semantic `<h1>`, subtle interactive preview/3D focal point. |
| **Low** | **Visible layout/polish bugs** | • `"Change the story with proof of work"` pill overlaps `"0 offers"` border in Sound Familiar card.<br>• FAQ `<details>` only ~68% width inside Free Tools.<br>• Uneven tag counts/wrapping across Featured Course cards.<br>• Inconsistent job company casing (`Met life`, `EATON`, `eurofins`, `Analyst Trainee(Service Desk)`). | Enforce strict grid alignment, full-width FAQ containers, consistent tag row limits, and normalized typography/casing. |
