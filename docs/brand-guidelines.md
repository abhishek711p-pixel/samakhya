# Brand Guidelines — SamkhyaAcademy

**Positioning Direction:** **Premium Futuristic** — sophisticated, elegant, technologically advanced, and deeply trustworthy.  
**Core Mandate:** Transform the digital experience completely while preserving SamkhyaAcademy's original brand identity, palette, honesty-first voice, and three-pillar business model.

---

## 1. Brand Essence

- **Brand Name:** SamkhyaAcademy *(A Samkhya Technologies initiative — `www.samkhyatec.com`)*
- **Primary Tagline:** `LEARN . BUILD . MAKE IDEAS WORK`
- **Secondary Tagline:** `Built around learning. Driven by practice.`
- **Core USP:** *"Stop only applying. Start building proof."*
- **What Makes Samkhya Different:**
  1. **Practice over certificates:** Every pillar produces demonstrable proof of work.
  2. **Radical honesty:** No fabricated placement guarantees; transparent pricing, unpaid-internship disclosures, and realistic disclaimers.
  3. **Three-pillar ecosystem:** One unified platform connecting technical learning (**Academy**), career readiness (**Career Hub**), and startup building (**Venture Launchpad**).

---

## 2. Logo System & Usage Rules

- **Existing Asset:** `https://samkhyaacademy.com/images/logo-wide.png` (`880×336px` raster PNG, rendered `54px` tall in header; **no SVG or dark-mode variant currently exists**).
- **Anatomy:** Green double-chevron/arrow forward mark on the left + bold lowercase **`samkhya`** + green **`academy`** sub-label + uppercase **`LEARN . BUILD . MAKE IDEAS WORK`** tagline.
- **Required Variants for Phase 2+ (derive strictly from existing mark):**
  - **Primary Horizontal (Light surfaces):** Existing green mark + deep charcoal-green wordmark.
  - **Primary Horizontal (Dark surfaces):** Existing green mark (`#00b050` / `#5de297`) + soft off-white wordmark (`#f4faf6`).
  - **Compact Icon Mark (Favicon / Mobile / Sticky Nav):** Isolated green double-chevron symbol on square `1:1` canvas.
- **Clear Space:** Minimum padding equal to the height of the chevron mark on all four sides.
- **Do Not:** Distort aspect ratio, apply neon outer glows, recolor the mark outside the approved green palette, or place the dark-wordmark PNG directly on low-contrast mint gradients.

---

## 3. Preserved Color Palette (Evolved for Premium Futuristic Depth)

The original brand palette is explicitly defined in the live site's `theme.css`:
> `logo green #00b050 | mint #aaf0d1 | cream #fffac2 | text #333`

We **preserve 100% of this identity** and expand it into a disciplined, high-contrast tonal system inspired by the sharpest existing surface on the site (the dark forest-green `/ats-resume-checker/` hero).

### Core Brand Anchors
| Role | Hex | Origin | Usage |
|---|---|---|---|
| **Logo Emerald (Primary)** | `#00b050` | Existing `--logo` | Brand mark, primary interactive accents, key CTA highlights |
| **Deep Forest (Dark Anchor)** | `#0b5b30` | Existing `.ft-emph` / ATS hero | High-impact dark hero bands, trust callouts, button hover depth |
| **Obsidian Forest (Void Surface)** | `#062415` | Derived dark shade of `#0b5b30` | Premium futuristic dark surfaces, footer/hero anchors, depth layers |
| **Brand Green (Text-Safe)** | `#0b7a3b` | Existing `--indigo` (renamed!) | Eyebrow labels, links, active states on light backgrounds (AA+ contrast) |
| **Mint (Soft Accent)** | `#aaf0d1` | Existing `--mint` | Subtle highlights, secondary badges, ambient radial glows, light-mode borders |
| **Warm Cream (Secondary Accent)** | `#fffac2` | Existing `--cream` | Warm micro-accents, editorial highlight washes, subtle gradient warmth |

### Tinted Neutrals (No Pure `#000` or `#fff`)
| Role | Hex | Usage |
|---|---|---|
| **Ink Primary** | `#122018` | Headings & primary copy on light backgrounds (deep green-tinted charcoal) |
| **Ink Body** | `#333333` | Existing `--ink`; long-form readable copy |
| **Ink Muted** | `#4f5e55` | Secondary captions, metadata, form hints |
| **Surface Base** | `#f9fbf9` | Primary page canvas (softly tinted toward brand green) |
| **Surface Elevated** | `#ffffff` | Crisp raised UI sheets where needed (sparingly) |
| **Surface Tint** | `#f1f7f3` | Subtle alternating section backgrounds |
| **Border Subtle** | `#d3ebdd` | Existing `--border`; hairline dividers & card rims |
| **Border Dark Surface** | `rgba(170, 240, 209, 0.16)` | Hairline borders on `#062415` / `#0b5b30` dark bands |

### Strict Color Rules
- **60 / 30 / 10 Discipline:** 60% calm base surfaces (`#f9fbf9` or `#062415`), 30% structured tonal surfaces (`#f1f7f3`, `#0b5b30`, subtle mint-cream washes), 10% vivid `#00b050` / `#aaf0d1` / `#fffac2` focal accents.
- **Retire the `--indigo` misnomer:** Rename to `--color-brand-700`.
- **No gradient spam:** Reserve mint→cream gradients for **1–2 signature editorial washes** per page, never every consecutive card.
- **No unrelated AI clichés:** Zero purple-to-blue gradients, zero cyan-on-black neon, zero heavy rainbow glows.
- **No gradient text on headings/metrics:** Keep typography crisp, solid, and high-contrast.

---

## 4. Brand Visual Motifs

Derived directly from SamkhyaAcademy's existing identity:
1. **The Forward Chevron (`»`)** — Abstracted from the logo mark into subtle directional arrows, section transitions, and geometric 3D planes.
2. **Precision Grid Lines** — Inspired by `/ats-resume-checker/`'s subtle grid background; suggests engineering rigor and architectural clarity.
3. **Proof Artifacts over Stock Photos** — Real UI sheets (resume scorecards, project pipelines, terminal/code architecture snippets, job match signals) rendered cleanly as living product visuals.
4. **Refined Glass Layers** — Selective frosted translucent planes (`backdrop-filter: blur(12px)`) only on floating controls/nav bars over rich depth backgrounds—never stacked card-on-card.

---

## 5. Typography Direction (Evaluated & Selected)

Evaluated candidates: **Manrope**, **Sora**, **Inter**, and **DM Sans**.

| Font | Strengths | Drawbacks | Verdict |
|---|---|---|---|
| **Sora** | Geometric, futuristic, crisp display presence, strong numerals, modern tech feel. | Slightly wide for dense body paragraphs. | **Selected: Display & Headings** |
| **Manrope** | Refined geometric-humanist balance, ultra-legible at small sizes, clean tabular numbers, warmer than Inter. | Slightly understated for dramatic hero display alone. | **Selected: Body & UI** |
| **DM Sans** | Clean and friendly, good contrast. | Too close to generic SaaS startups; less distinctive at hero scale. | Alternative / Not chosen |
| **Inter** | Universal UI workhorse. | Overused default ("AI slop" fingerprint); lacks brand personality. | Rejected |

> **Final Pairing:** **Sora** (headings, hero statements, section titles, display metrics) + **Manrope** (body copy, navigation, UI controls, forms, tables).  
> **Migration note:** Replaces self-hosted Poppins (`400–700`) with self-hosted variable/woff2 Sora + Manrope (fallback: `system-ui, sans-serif`) for faster loading and sharper futuristic authority.

---

## 6. Imagery & 3D Art Direction

- **Retire:** Generic AI-generated glowing holographic banners (*"AI Code Generator"*, floating blue icons, cheesy robot/HUD overlays).
- **Adopt:**
  - **1 Signature Procedural / Minimal 3D Hero Visual** — Abstract glass/emerald-tinted geometric forward-chevron / orbital lattice reacting subtly to pointer parallax (matte obsidian forest + brushed emerald + warm cream rim light).
  - **Clean Editorial Product Mockups** — Minimal UI frames showing actual Samkhya workflows (ATS analysis, project tracker, career path graph).
  - **Real Human Photography (when supplied by client)** — High-contrast, softly color-graded photos of Bengaluru mentors, office workshops, and student project demos. Until real photos are provided, use clean typographic/geometric visuals—never fake stock portraits.

---

## 7. Tone of Voice

| Principle | Do | Don't |
|---|---|---|
| **Honest** | *"Build demonstrable skills and proof your interviews can verify."* | *"100% guaranteed placement in 90 days!"* |
| **Direct** | Short, crisp headlines; every word earns its space. | SEO-stuffed hidden prefixes or repeating the same 5-step process. |
| **Sophisticated** | Confident, calm, architect-level clarity. | Hype exclamation marks or fear-mongering copy. |
| **Transparent** | Clear pricing, honest unpaid-internship notes, real Bengaluru address. | Hidden fees or vague "industry-leading" filler. |
