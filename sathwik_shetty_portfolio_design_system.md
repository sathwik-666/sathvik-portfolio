---
name: "Obsidian Neural — Developer Portfolio Design System"
description: "A dark-mode glassmorphic design system with deep obsidian surfaces, violet-blue atmospheric gradients, and crisp geometric typography for a Computer Science & ML Engineering portfolio."
---

## Overview

**Obsidian Neural** is a high-craft dark-mode design system tailored for Sathwik Shetty's software engineering and machine learning portfolio. It pairs a deep obsidian canvas with subtle violet and electric-blue atmospheric gradients, translucent glassmorphic cards, and a crisp geometric-technical typographic hierarchy.

The aesthetic balances **Glassmorphism** (frosted translucent surfaces with hairline borders) and **Modern Technical Minimalism** (generous negative space, tabular metrics, and purposeful motion) so recruiters and engineering leads can scan projects, technical skills, and academic credentials effortlessly.

## Colors

The palette anchors on a deep near-black obsidian ground (`#09080F`) to prevent light-text halation while preserving the dramatic black aesthetic, accented by a vibrant Violet primary (`#7C3AED`) and Electric Blue secondary (`#3B82F6` / `#0566D9`) used for subtle ambient radial gradients, interactive focus states, and key actions.

- **Primary:** Violet-tinted highlight (`#D2BBFF`) and rich violet container (`#7C3AED`) for primary CTAs, active nav states, and ML/AI accents.
- **Secondary:** Crisp sky-blue (`#ADC6FF`) and deep electric blue (`#0566D9`) for software engineering tags, secondary gradients, and interactive links.
- **Surfaces:** Layered obsidian and deep-slate neutrals (`surface-container-lowest` through `surface-container-highest`) supporting translucent glassmorphism cards.

```yaml
colors:
  light:
    primary: "#630ED4"
    on-primary: "#FFFFFF"
    primary-container: "#7C3AED"
    on-primary-container: "#EDE0FF"
    secondary: "#0058BE"
    on-secondary: "#FFFFFF"
    secondary-container: "#2170E4"
    on-secondary-container: "#FEFCFF"
    tertiary: "#7D3D00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A15100"
    on-tertiary-container: "#FFE0CD"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FEF7FF"
    on-background: "#1D1A24"
    surface: "#FEF7FF"
    surface-dim: "#DFD7E6"
    surface-bright: "#FEF7FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F1FF"
    surface-container: "#F3EBFA"
    surface-container-high: "#EDE5F4"
    surface-container-highest: "#E8DFEE"
    on-surface: "#1D1A24"
    surface-variant: "#E9DEF4"
    on-surface-variant: "#4A4455"
    outline: "#7B7487"
    outline-variant: "#CCC3D8"
    inverse-surface: "#332F39"
    inverse-on-surface: "#F6EEFC"
    inverse-primary: "#D2BBFF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#D2BBFF"
    on-primary: "#3F008E"
    primary-container: "#7C3AED"
    on-primary-container: "#EDE0FF"
    secondary: "#ADC6FF"
    on-secondary: "#002E6A"
    secondary-container: "#0566D9"
    on-secondary-container: "#E6ECFF"
    tertiary: "#FFB784"
    on-tertiary: "#4F2500"
    tertiary-container: "#A15100"
    on-tertiary-container: "#FFE0CD"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#09080F"
    on-background: "#E8DFEE"
    surface: "#09080F"
    surface-dim: "#09080F"
    surface-bright: "#2E2936"
    surface-container-lowest: "#06050A"
    surface-container-low: "#13111C"
    surface-container: "#1A1726"
    surface-container-high: "#231F31"
    surface-container-highest: "#2D283E"
    on-surface: "#E8DFEE"
    surface-variant: "#4A4455"
    on-surface-variant: "#CCC3D8"
    outline: "#958DA1"
    outline-variant: "#3B3548"
    inverse-surface: "#E8DFEE"
    inverse-on-surface: "#1D1A24"
    inverse-primary: "#732EE4"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role technical pairing: **Red Hat Text** for geometric, authoritative headings and hero display, **Instrument Sans** for clean, highly legible body prose, and **Red Hat Mono** for code tags, tech stack badges, dates, and academic metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 72px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Red Hat Text"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Grid** (`max-w-6xl`, 1152px) centered on desktop with generous horizontal page margins, collapsing smoothly into a single-column fluid stack on mobile (`390px`). A strict 8px base rhythm governs section spacing and card internals.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Glassmorphism and Tonal Layering**:
- Primary cards use translucent dark surface fills (`bg-dark-surface-container/60` with `backdrop-blur-md`) paired with a crisp 1px hairline border (`border-dark-outline-variant/60`).
- Hovering interactive project or skill cards subtly shifts border luminosity toward `primary/50` and elevates the card `-2px` along the Y-axis.
- Ambient background depth comes from two soft, large-radius radial gradients (violet top-left, electric blue bottom-right) behind the obsidian ground.

## Shapes

Modern, engineered corner radii: medium-large `16px` (`rounded-lg`) for glassmorphic project and education cards, `12px` (`rounded-md`) for buttons and skill tiles, and `9999px` (`rounded-full`) for navigation pills and technology chips.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and restrained. Interactive hover states (buttons, nav links, project cards) respond in `150ms`–`200ms` using `transform` and `opacity` only. Scroll-triggered section reveals use a smooth `450ms` decelerating curve, and all motion honors `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Confident, concise, and engineering-focused. Avoids generic buzzwords; highlights concrete technical skills, measurable ML/software outcomes, and clear academic credentials.
- **Capitalisation:** Title Case for section headings, project titles, and navigation items; sentence case for descriptions and bios.
- **Action labels:** Clear verb-first actions (`Download Resume`, `View Source`, `Live Demo`, `Send Email`).
- **Numbers & metrics:** Monospace `tabular-nums` for GPAs, years, model accuracies, and latency figures.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
