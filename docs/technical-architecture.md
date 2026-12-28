# Technical Architecture — SamkhyaAcademy

**Phase:** 1 (Research & Foundation Only)  
**Workspace Status:** No application source repository is currently present in `/Users/kshiteeshpandey/Desktop/Samkhya` — the workspace currently contains only `.agent/workflows/` and `.agent/skills/frontend-design.md`.  
**Observable Production Stack:** Confirmed via live browser inspection of `https://samkhyaacademy.com/`.

---

## 1. Observable Production Technology Stack

Confirmed directly from HTTP response headers, stylesheets, DOM attributes, `/sitemap.xml`, and `/llms.txt` on `https://samkhyaacademy.com/`:

- **Frontend / Static Layer:** **Astro** (evidenced by `/_astro/Layout.GRNGRD02.css`, `/_astro/Layout.BGHHc_xR.css`, and scoped `data-astro-cid-*` attributes). No React/Next.js, Vite HMR, or WordPress detected.
- **Backend / Server:** **Apache + PHP 8.5.14** (`server: Apache`, `x-powered-by: PHP/8.5.14`). Powers dynamic routes: `/sitemap.php`, `/brochure/?p=<slug>`, `/jobs/view/?s=<slug>`, `/careers/?c=<slug>`, and authenticated tools.
- **Session / Auth:** PHP session cookie **`samkhya_sid`** powering `/login/`, `/dashboard/#tests`, `/resume/`, `/resume/interview/`, `/resume/tracker/`, and ATS score access.
- **Hosting / Telemetry:** **GoDaddy** (`tccl.min.js`, `csp.secureserver.net/eventbus/web`).
- **Analytics:** **Google Analytics 4** (`G-MYFQ1TJFCX`).
- **CSS Architecture (4 stylesheets on homepage, 3 on subpages):**
  1. `/_astro/Layout.<hash>.css` — Astro scoped layout & base rules
  2. `/assets/css/hero-slider.css` — Homepage hero carousel only
  3. `/assets/css/tailwind.css` — Compiled Tailwind CSS with **`tw-` prefix**
  4. `/assets/css/theme.css` — Global brand palette override with heavy `!important` rules (masks legacy `--indigo` naming; cache-busted with `?v=...`)
- **Typography:** Self-hosted WOFF2 fonts (`/fonts/poppins-{regular,medium,semibold,bold}.woff2`, `font-display: swap`).
- **Icons:** Inline **Lucide** outline SVGs (`stroke="currentColor"`, `stroke-width="2"`).
- **SEO & Discovery:** JSON-LD (`EducationalOrganization`, `LocalBusiness`, `WebSite`, `WebPage`), `/sitemap.xml` (`/sitemap.php`), `/llms.txt`, `/llms-full.txt`, Open Graph + Twitter card (`/images/social/academy.jpg`).
- **Media Assets Observed:** Raster PNG logo (`/images/logo-wide.png`, `880×336`, no SVG or dark variant), favicons (`/favicon.ico`, `/favicon-32.png`, `/favicon-192.png`, `/apple-touch-icon.png`), and AVIF course/hero banners (`/images/*.avif`).
- **Interactive Features Observed:**
  - 6-slide hero carousel, auto-cycling 4-step Learning Loop, 6-step Free Tools stepper, infinite Student Voices marquee, native `<details>` FAQs
  - `/ats-resume-checker/` PDF/DOCX upload (`<= 10 MB`, 3 free checks / 24 hrs, read & deleted immediately, free account required to view score)
  - `/venture-studio/` 7-stage interactive journey + Proceed/Revise/Pause decision simulator + `/venture-studio/apply/` idea brief form
  - `/login/` auth, `/enquire/` enquiries, `/demo/` demo booking, `/jobs/view/?s=<slug>`, `/brochure/?p=<slug>`

---

## 2. Items Requiring Source Repo Access (Not Observable from Live Frontend)

Once the actual SamkhyaAcademy repository is opened/cloned into this workspace, inspect and verify these exact details before Phase 2 edits:

- Exact `package.json` versions (`astro`, `tailwindcss`, React/Vue/Alpine integrations if any).
- Routing directory (`src/pages/`), dynamic routes, and redirect/trailing-slash config.
- Existing components (`src/components/`, `src/layouts/`).
- Backend APIs / serverless endpoints handling `/ats-resume-checker/` PDF parsing, free-check rate limits, `/login/` auth, and `/enquire/` form submissions.
- Third-party integrations (analytics, email/CRM webhooks, brochure hosting, database/auth provider).
- Deployment target & build config (e.g., Vercel, Netlify, Cloudflare Pages, VPS/Docker).
- Raw logo assets (check if SVG source exists alongside `logo-wide.png`).

---

## 3. Recommended Foundation Strategy (Preserve Stack, Remove Debt)

**Keep Astro + Tailwind CSS + Lucide.** Do not migrate frameworks—Astro is already ideal for a fast, SEO-friendly, multi-page platform with isolated interactive islands.

### CSS Consolidation Plan (Phase 2)
1. **Replace `theme.css` `!important` overrides** with a single clean `tokens.css` / Tailwind `@theme` config using the unified tokens in [`design-system.md`](file:///Users/kshiteeshpandey/Desktop/Samkhya/design-system.md).
2. **Rename legacy variables** (e.g. `--indigo` → `--color-brand-700`).
3. **Font swap:** Self-host **Sora** and **Manrope** WOFF2 subsets (`font-display: swap`) and preload only the primary hero display + body weights.
4. **Preserve every route & functional endpoint:** Zero URL changes; zero deletions of `/ats-resume-checker/`, `/login/`, `/enquire/`, `/programs/`, `/jobs/`, `/projects/`, `/career-session/`, or brochure links.

### Minimal Dependency Policy (Ponytail Principle)
- **Zero new dependencies required** for typography, colors, responsive grids, sticky glass nav, scroll reveals (`IntersectionObserver`), accordions (`<details>` + CSS grid transition), and hover micro-interactions.
- **Add only when justified by approved Phase 2 scope:**
  - `framer-motion` — *only* if interactive React islands need shared-layout transitions.
  - `three` — *only* if a true WebGL hero centerpiece is chosen; must be dynamically imported with a static SVG/CSS fallback so mobile/LCP stays fast.
  - **Skip GSAP** — redundant with CSS + `IntersectionObserver`.

---

## 4. Performance & Accessibility Targets for Phase 2

- **LCP:** `< 2.5s` on 4G mobile (avoid heavy autoplay video or unoptimized hero JS/3D blocking initial paint).
- **CLS:** `< 0.1` (explicit dimensions on logo, hero focal container, and course card imagery).
- **JS Budget:** Keep non-interactive pages near-zero JS (Astro default). Lazy-hydrate interactive widgets (ATS checker, career switcher, optional hero visual).
- **Accessibility (WCAG 2.1 AA):**
  - Clean semantic heading hierarchy (`h1` without hidden SEO prefixes).
  - Keyboard-navigable sticky nav, tabs, accordions, and forms with visible green focus rings.
  - Contrast `>= 4.5:1` for all text/buttons on both light (`#f9fbf9`) and dark (`#062415` / `#0b5b30`) surfaces.
  - Global `@media (prefers-reduced-motion: reduce)` safeguard disabling non-essential motion.

---

## 5. Pre-Phase 2 Gate Checklist (Approved & Confirmed)

- [x] **Build approach:** Fresh redesign **from scratch** (preserving all verified live content, URLs, USP, and brand color palette—not copying the old Astro/PHP repo).
- [x] **Target stack:** **TypeScript + React** (SEO-friendly, dynamic, lightweight, low server load).
- [x] **Hero 3D & motion:** Lightweight **Canvas/CSS geometric 3D** with smooth orbital/centripetal motion (no heavy WebGL/Three.js bundle; `prefers-reduced-motion` supported).
- [x] **Audience energy:** Premium futuristic precision tuned for **Gen Z** clarity, speed, and visual polish without sacrificing enterprise trust.
- [ ] **Phase 2 brief:** Ready to execute on receipt.
