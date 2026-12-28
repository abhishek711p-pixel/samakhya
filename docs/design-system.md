# Design System — SamkhyaAcademy

**Aesthetic:** Premium Futuristic (Obsidian Forest + Emerald + Mint + Warm Cream)  
**Guiding Principle:** High-contrast architectural calm, intentional whitespace, disciplined token reuse, accessible & GPU-friendly motion.

---

## 1. Color Tokens (CSS Custom Properties)

```css
:root {
  /* Core Brand (Preserved from theme.css) */
  --color-brand-primary: #00b050;     /* Logo emerald */
  --color-brand-600: #089444;         /* Hover / pressed emerald */
  --color-brand-700: #0b7a3b;         /* Text-safe links & eyebrows on light (was --indigo) */
  --color-brand-800: #0b5b30;         /* Deep forest green (from ATS hero / callout) */
  --color-brand-900: #062415;         /* Obsidian forest dark anchor */

  /* Brand Pastel Accents (Preserved) */
  --color-mint: #aaf0d1;              /* Soft mint accent / dark-surface highlight */
  --color-mint-soft: #e6f9f0;         /* Whisper mint wash */
  --color-cream: #fffac2;             /* Warm cream accent */
  --color-cream-soft: #fdfce8;        /* Whisper cream wash */

  /* Neutrals (Green-tinted, no pure #000 / #fff) */
  --color-ink-900: #122018;           /* Primary headings on light */
  --color-ink-700: #333333;           /* Body text (existing --ink) */
  --color-ink-500: #4f5e55;           /* Muted / captions / labels */
  --color-ink-on-dark: #f2f8f4;       /* Primary text on dark anchors */
  --color-ink-on-dark-muted: #b7cfc1; /* Secondary text on dark anchors */

  /* Surfaces & Borders */
  --color-bg: #f9fbf9;                /* Main light canvas */
  --color-surface: #ffffff;           /* Elevated sheet */
  --color-surface-tint: #f1f7f3;      /* Subtle section band */
  --color-border: #d3ebdd;            /* Light hairline divider (existing) */
  --color-border-dark: rgba(170, 240, 209, 0.16);

  /* Semantic */
  --color-warning-bg: #fef7d6;
  --color-warning-ink: #6e5400;
  --color-warning-border: #e7cf6f;
  --color-danger-ink: #9e2a2b;
  --color-star: #e8a800;

  /* Signature Subtle Gradients (Use sparingly: max 1–2 per page) */
  --grad-brand-wash: linear-gradient(135deg, var(--color-mint-soft) 0%, var(--color-cream-soft) 100%);
  --grad-dark-hero: radial-gradient(60% 80% at 85% 15%, rgba(0, 176, 80, 0.22), transparent 65%),
                    linear-gradient(160deg, #0b5b30 0%, #062415 100%);
  --grad-glass-light: rgba(249, 251, 249, 0.78);
  --grad-glass-dark: rgba(6, 36, 21, 0.68);
}
```

### Contrast Requirements
- Light-surface body (`#333333` on `#f9fbf9`) → **12.2:1** (AAA).
- Light-surface eyebrow/link (`#0b7a3b` on `#f9fbf9`) → **5.2:1** (AA).
- Dark-surface text (`#f2f8f4` on `#062415`) → **15.1:1** (AAA).
- Dark-surface muted (`#b7cfc1` on `#0b5b30`) → **4.8:1+** (AA).
- Primary button (`#062415` text on `#00b050` OR `#f9fbf9` text on `#0b7a3b`): prefer **dark ink `#062415` on bright `#00b050`** or **white ink on `#0b7a3b`/`#0b5b30`** so every CTA exceeds WCAG AA (`4.5:1`).

---

## 2. Typography Tokens (Sora + Manrope)

```css
:root {
  --font-display: 'Sora', system-ui, -apple-system, sans-serif;
  --font-body: 'Manrope', system-ui, -apple-system, sans-serif;
  --font-mono: ui-monospace, 'SFMono-Regular', Menlo, monospace;

  /* Fluid Scale */
  --text-display: clamp(2.5rem, 4.8vw, 4.5rem);   /* Hero H1 */
  --text-h1: clamp(2.1rem, 3.6vw, 3.25rem);       /* Page H1 */
  --text-h2: clamp(1.65rem, 2.6vw, 2.5rem);       /* Section H2 */
  --text-h3: clamp(1.25rem, 1.8vw, 1.625rem);     /* Subsection / pillar title */
  --text-h4: 1.125rem;                            /* Card / feature title */
  --text-body-lg: clamp(1.05rem, 1.3vw, 1.2rem);  /* Lead paragraphs */
  --text-body: 1rem;                              /* Default copy (16px) */
  --text-sm: 0.875rem;                            /* UI controls, meta */
  --text-xs: 0.75rem;                             /* Eyebrows, badges */

  /* Weights */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* Leading & Tracking */
  --leading-tight: 1.08;
  --leading-heading: 1.16;
  --leading-body: 1.65;
  --tracking-display: -0.04em;
  --tracking-heading: -0.025em;
  --tracking-eyebrow: 0.14em;
}
```

- **Eyebrow style:** `Manrope`, `0.75rem`, `600`, `uppercase`, `letter-spacing: 0.14em`, `--color-brand-700` (on light) or `--color-mint` (on dark).
- **Tabular numerals:** Apply `font-variant-numeric: tabular-nums;` to pricing, durations, stats, and step indicators.

---

## 3. Spacing, Layout & Breakpoints

```css
:root {
  /* 4px / 8px Base Rhythm */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.5rem;    /* 24px */
  --space-6: 2rem;      /* 32px */
  --space-8: 3rem;      /* 48px */
  --space-10: 4rem;     /* 64px */
  --space-section: clamp(4.5rem, 8vw, 7.5rem); /* Generous section breathing room */

  /* Container */
  --container-max: 1240px;
  --container-narrow: 760px;
  --container-pad: clamp(1.25rem, 4vw, 2.5rem);
}
```

### Responsive Breakpoints
| Name | Min Width | Layout Notes |
|---|---|---|
| Mobile | `0px` | Single column, stacked CTAs, compact bottom-safe touch targets (`>= 44px`). |
| Tablet (`md`) | `768px` | 2-column asymmetric grids, expanded tool previews. |
| Desktop (`lg`) | `1024px` | Full editorial splits, sticky header nav, 3-column pillar/program grids. |
| Wide (`xl`) | `1280px` | Max container width `1240px` with intentional outer whitespace. |

Use CSS `@container` queries for reusable cards/mockups so they adapt cleanly in both wide feature slots and narrow grid columns.

---

## 4. Radii, Elevation & Glassmorphism

```css
:root {
  --radius-sm: 6px;     /* Inputs, small tags */
  --radius-md: 12px;    /* Buttons, compact controls */
  --radius-lg: 18px;    /* Feature panels, cards */
  --radius-xl: 24px;    /* Hero / dark anchor containers */
  --radius-pill: 9999px;

  --shadow-subtle: 0 1px 2px rgba(6, 36, 21, 0.05);
  --shadow-card: 0 10px 30px -18px rgba(6, 36, 21, 0.16);
  --shadow-hover: 0 18px 40px -20px rgba(11, 91, 48, 0.24);
  --shadow-focus: 0 0 0 3px rgba(0, 176, 80, 0.35);
}
```

- **Selective Glassmorphism:** Use `backdrop-filter: blur(12px)` **only** for the sticky navigation bar on scroll and floating hero overlays—never inside every body card. Always provide a solid semi-opaque fallback background.

---

## 5. Core Component Patterns

### Buttons (Clear Hierarchy)
- **Primary (`btn-primary`):** Solid `#00b050` (with `#062415` bold ink) OR `#0b7a3b` (with `#f9fbf9` ink); `min-height: 44px`; `border-radius: var(--radius-md)`; subtle upward lift (`translateY(-1px)`) on hover.
- **Secondary (`btn-secondary`):** Outlined `1px solid var(--color-border)` on light / `var(--color-border-dark)` on dark; transparent fill shifting to subtle tint on hover.
- **Ghost / Text Link (`btn-link`):** Inline text + arrow icon that shifts `translateX(4px)` on hover.
- **Rule:** Never render two competing primary buttons side-by-side in the same block.

### Surfaces & Cards (Anti-Repetition)
- **Not everything needs a box.** Alternate open typographic bands (directly on `#f9fbf9` or `#062415`) with editorial split panels and hairline-bordered rows.
- **Course / Program Card:** Consistent slot heights—max **3 tags** per card, fixed 1-line metadata (`duration · mode`), aligned footer row (`price + Explore →`).
- **Job Opening Row/Card:** Normalized company casing, crisp company monogram/wordmark badge (when logo unavailable), clean horizontal row layout instead of identical generic boxes.

### Navigation
- Single sticky bar (`height: 68px`), max 5 core links + Log in + 1 decisive CTA.
- Clear visual distinction: **`Explore programs`** → `/programs/` vs **`Enquire`** → `/enquire/` (never conflate label and destination).
- Active link uses a crisp bottom emerald bar (`2px`), keyboard focus uses `--shadow-focus`.

---

## 6. Motion & Interaction Guidelines

**Personality:** *Calm, precise, engineered* — like a precision instrument, never bouncy or distracting.

### Timing & Easing Curves
```css
:root {
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);  /* Refined reveals */
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1); /* Snappy UI */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);   /* Hero & decisive entrances */

  --dur-instant: 140ms;  /* Press / toggle feedback */
  --dur-ui: 220ms;       /* Hover, focus, active tabs */
  --dur-layout: 360ms;   /* Accordions, drawers */
  --dur-reveal: 600ms;   /* Scroll / hero entrances */
}
```
*Exits run ~75% of enter duration. Never use bounce or elastic curves.*

### Motion Rules
- **Scroll-triggered reveals:** Subtle fade + `translateY(16px → 0)`, staggered `60–100ms` per sibling, triggered once (`once: true`).
- **Parallax:** Subtle vertical/pointer depth (`<= 24px` drift) reserved for the hero 3D focal visual only.
- **Hover & Button Micro-interactions:** GPU-only `transform`, `opacity`, and color transitions. Button press: `scale(0.98)`. Arrow icons shift `4px` horizontally.
- **3D Visual Movement:** Smooth, low-RPM ambient drift + dampened mouse tilt; paused when off-screen (`IntersectionObserver`) or when `prefers-reduced-motion: reduce`.
- **Section Transitions:** Seamless tonal background shifts between light (`#f9fbf9`) and dark anchor (`#062415`) bands—no jarring pop-ins.
- **Layout properties:** Never animate `width`, `height`, `top`, `left`, `padding`, or `margin`. Use `grid-template-rows` for accordions.
- **Accessibility Mandate:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

### Motion Library Evaluation (Ponytail / Performance-First)
| Library | Recommendation | Rationale |
|---|---|---|
| **Native CSS + `IntersectionObserver`** | **Use as baseline** | Zero JS bundle cost; covers 85% of hovers, focus, sticky nav, accordions, and scroll reveals cleanly. |
| **Framer Motion** | **Optional (React islands only)** | Only install if Phase 2 adds interactive React islands (e.g. stateful pillar switcher, animated drawers, shared-layout tabs). Do **not** load on pure static Astro sections. |
| **GSAP** | **Skip** | Overkill for this site; CSS scroll/transforms + `IntersectionObserver` handle everything with smaller footprint and no license concerns. |
| **Three.js** | **Optional — Hero only, lazy-loaded** | Evaluate a lightweight CSS/Canvas2D or SVG geometric 3D visual first. Only add Three.js (dynamically imported, `<= 1` hero canvas, static SVG fallback on mobile/low-power/reduced-motion) if a true WebGL hero object is approved in Phase 2. |

> *Before implementing Phase 2 animations, confirm with the stakeholder: (1) whether the hero should use a lightweight CSS/Canvas 3D visual or full WebGL Three.js, and (2) whether to keep the `BETA` banner removed/reduced.*
