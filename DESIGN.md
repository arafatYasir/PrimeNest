---
name: PrimeNest
description: "Vetted sanctuary: deep slate navy, forest emerald, and a single desert-gold signature mark on mist-white surfaces."
colors:
  primary: "#1E3A5F"
  primary-hover: "#16314F"
  secondary: "#1F7A5A"
  secondary-hover: "#176147"
  accent: "#C89B3C"
  background: "#F8FAFC"
  card: "#FFFFFF"
  section: "#F1F5F9"
  text: "#1F2937"
  text-secondary: "#64748B"
  border: "#E2E8F0"
  success: "#16A34A"
  warning: "#F59E0B"
  error: "#DC2626"
  info: "#2563EB"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.025em"
    fontVariation: "uppercase"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  "2xl": "18px"
  "3xl": "22px"
  "4xl": "26px"
spacing:
  sm: "8px"
  md: "24px"
  lg: "32px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
  button-secondary-hover:
    backgroundColor: "{colors.secondary-hover}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: "28px"
    padding: "0 8px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 14px"
  property-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  stat-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: "16px"
  sidebar-item-active:
    backgroundColor: "{colors.secondary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    height: "38px"
    padding: "0 12px"
---

# Design System: PrimeNest

## Overview

**Creative North Star: "The Vetted Sanctuary"**

PrimeNest is a two-sided real-estate marketplace where the trust story *is* the visual story: every public listing has passed through admin review, and the person behind it is reachable in real time. The interface expresses that through a calm, low-chrome environment — mist-white surfaces, deep slate navy as the anchor, forest emerald for the "verified, safe to act" layer, and one rare desert-gold mark reserved for signature moments. Density is low-to-medium: generous section padding, small body type (12–14px), compact 28px controls. The aesthetic is architectural and quiet rather than expressive: hairline borders and tonal stepping do the separation work; shadows are whispered, not declared.

The system reads as an institutional concierge desk, not a marketplace bazaar. Nothing competes for attention — no big gradient washes, no saturated fills, no oversized type. Attention is steered with restraint: an underline that draws in, a green border that appears on focus, a gold "Nest" that appears exactly where the brand wants a signature.

**Key Characteristics:**
- Tonal layering over shadows: background → section → card stepping with 1px hairline borders at 60% opacity
- Deep slate navy + forest emerald carry structure and trust; desert gold is a signature accent, never a fill
- Compact, quiet components: 28px-tall buttons, 12px medium-weight labels, small-caps eyebrows
- Manrope headings over Inter body; headings are bold and tracking-tight, body is small and relaxed
- Motion is short and soft: 200–300ms eases, image scale on hover, underlines that draw in

## Colors

A cool, low-saturation palette: three brand hues over a near-white slate field, with status colors reserved for semantics only.

### Primary
- **Deep Slate Navy** (#1E3A5F): The structural anchor — primary buttons, the logo mark, active tab fills, sidebar accents, and heading-level emphasis in the dashboard. Hover deepens to Deep Slate Navy Hover (#16314F).
- **Forest Emerald** (#1F7A5A): The trust color — brand accent on headlines (the "Prime Nest" wordmark), secondary/confirm buttons, active sidebar items, and *input focus borders*. Hover deepens to Forest Emerald Hover (#176147).

### Tertiary
- **Desert Gold** (#C89B3C): The signature accent — the "Nest" in the wordmark, the navbar underline, and small icon tints. It appears in strokes and marks, never in large fills.

### Neutral
- **Mist White** (#F8FAFC): Page background.
- **Card White** (#FFFFFF): All card, panel, popover, and form-surface fills.
- **Soft Slate** (#F1F5F9): Section backgrounds and image-placeholder fills — the tonal step between page and card.
- **Charcoal** (#1F2937): Primary text.
- **Slate Gray** (#64748B): Secondary text, placeholders, captions.
- **Hairline** (#E2E8F0): Borders and dividers, frequently softened to 60% or 50% opacity.
- **Status set** (#16A34A success, #F59E0B warning, #DC2626 error, #2563EB info): Semantic signals only; property-status chips on cards use the raw Tailwind palette (emerald-500/600, amber-500/600, gray-400/500) as a documented exception.

**The Gold Is Signature Rule.** Desert gold appears only on the wordmark mark, nav underlines, and small icon tints. If it fills a card, button, or section, the rule is broken.

**The Green Focus Rule.** Forest emerald is the "safe-to-act" color: it marks secondary actions, active navigation, and input focus. It is the visual argument that the platform is vetted — use it for trust states, never for destructive or warning states (those belong to the status set).

## Typography

**Display Font:** Manrope (with `sans-serif` fallback)
**Body Font:** Inter (with `sans-serif` fallback)

**Character:** Manrope's slightly geometric, humanist strokes give headlines a confident, architectural presence without a serif's formality; Inter's dense, legible small sizes keep the body text calm. Headings are bold (700) and tight; everything else is 400–500 weight.

### Hierarchy
- **Display** (700, 24px → 60px across the 480/640/768/1024px breakpoints, 1.1, -0.025em): hero headline only, one per page.
- **Headline** (700, 20px → 36px, 1.2, -0.025em): section headings and dashboard page titles, in Manrope.
- **Title** (600, 15px, 1.4, Inter): card titles, feature-card and stat-card headings.
- **Body** (400, 12–14px rising to 16–18px at larger breakpoints, 1.625, Inter): descriptions and copy; line length capped near `max-w-2xl` where centered.
- **Label** (600, 12px, +0.025em, UPPERCASE): eyebrows and group labels, set in Forest Emerald (eyebrows) or Slate Gray (group labels).

**The Eyebrow Rule.** Above every centered section heading there is a small-caps Forest Emerald eyebrow (`text-xs–sm`, uppercase, +0.025em tracking). It is the only place uppercase green appears in copy.

## Layout

Public pages run inside a `max-width: 1536px` container with 16px side padding at mobile widths stepping to 24px; vertical rhythm is generous — 64px section padding rising to 112px for heroes at the largest breakpoint. Card and feature grids use `repeat(auto-fit, minmax(280px, 1fr))` with 24px gaps, so rows reflow from 4 → 3 → 2 → 1 without explicit grid classes. A custom 480px `xs` breakpoint handles phone-to-tablet type scaling before Tailwind's 640px `sm` takes over. The dashboard is a separate spatial world: a sticky 240px sidebar (expanding to 320/360px at xl/2xl, collapsible to 88px) with the main area padded 40px, `min-height: 100vh`, no footer.

## Elevation & Depth

The system is flat-and-tonal: depth is conveyed by stepping surface tone (Mist White page → Soft Slate section → Card White card) and by 1px Hairline borders at reduced opacity, not by shadow. Where shadows exist, they are whispers: a `shadow-sm` resting presence on interactive controls, a `shadow-lg` tinted at 5% Deep Slate Navy on dashboard stat surfaces, and a 6% black `shadow-lg` on card hover. Floating layers (navbar, sheets, dropdowns, selects) earn a stronger `shadow-md/lg` plus a 1px `foreground/10` ring — the one place depth is structural.

### Shadow Vocabulary
- **Resting whisper** (`0 1px 2px rgb(0 0 0 / 0.05)`, Tailwind `shadow-xs/sm`): buttons, badges, inputs, logo mark.
- **Tinted panel lift** (`0 10px 15px -3px #1E3A5F at 5%`): dashboard stat cards, contact forms, recent-activity panels — lift with a brand-tinted hue instead of black.
- **Hover lift** (`0 10px 15px -3px rgb(0 0 0 / 0.06)`): property cards on hover, paired with the image scaling to 105%.
- **Floating layer** (`shadow-md` + 1px `rgb(31 41 55 / 0.10)` ring, or `shadow-lg`): navbars, sheets, dropdown and select popups — anything that detaches from the page.

**The Flat-By-Default Rule.** Surfaces rest flat. A shadow is a signal: at rest it is ≤ `shadow-sm`, on hover it may reach `shadow-lg` at ≤6% black opacity, and only detached layers may use a ring. If a surface needs a big drop shadow to read as separate, the border is missing.

## Shapes

The radius scale is built from a 10px base (`--radius`), stepped ×0.6 → ×2.6: 6px, 8px, 10px, 14px, 18px, 22px, 26px. Interactive controls live at 10px (`lg`); cards and media at 18px (`2xl`); pill badges and rounded icon chips at full radius; the hero search bar and form cards sit between at 14px. Borders are 1px Hairline, most often softened (`border-border/60` or `/50`); one dashed-border treatment exists for empty states (404 panels, `border-dashed`).

**The Control-vs-Card Radius Rule.** Inputs, buttons, and select triggers use 10px (10–14px range); their containers — cards, panels, media frames — use 18px. Nesting a 18px control inside a 10px card, or vice versa, breaks the rhythm.

## Components

### Buttons
Quiet, compact, and confident: 28px tall, 12px medium-weight labels, 10px radius, a one-step color darkening on hover, and a 1px downward nudge on press.
- **Primary:** Deep Slate Navy fill, white text, resting `shadow-xs`; hover to Deep Slate Navy Hover.
- **Secondary:** Forest Emerald fill, white text; hover darkens — the confirm/act choice.
- **Outline:** transparent fill, 1px Hairline border, hover washes the fill to a 50% input tone.
- **Ghost:** borderless; hover washes to a 10% primary tint.
- **Link:** primary-colored text with offset underline on hover.
- Sizes step from a 20px `xs` up to a 34px `lg`, with matching icon-only variants; icon+label gaps are 4–8px.

### Cards / Containers
- **Property card:** 18px radius, 1px border at 60% opacity, Card White fill; 4:3 cover media that scales to 105% on hover while the card lifts to 6%-black `shadow-lg`; 20px body padding with price (Manrope 22px bold) over title over location, and a hairline-divided stat footer. Frosted-glass badges (90% white, 4px blur) float over the image.
- **Feature card:** same 18px radius and 60% border; hover shifts the border to a 25% Forest Emerald tint instead of a shadow; 40px icon chips carry a 10% emerald wash.
- **Dashboard panel (stat/activity):** 14px radius, full-opacity Hairline border, 16–24px padding, resting tinted panel-lift shadow.

### Inputs / Fields
- **Style:** 40px tall, 10px radius, 1px Hairline border, background softened to a 50% Mist White wash, 12–14px text.
- **Focus:** the border turns Forest Emerald (the Green Focus Rule) — no glow, no ring on fields.
- **Error:** border and ring shift to the destructive tone (10%/20% opacity washes).
- The hero search is a custom composite: 14px-radius bordered card housing a bare input plus a primary `lg` button.

### Chips & Badges
- **Eyebrow pill:** fully rounded, 1px border, Card White, `shadow-sm`, 10–14px medium text with a small Desert Gold icon — the "verified properties" badge pattern.
- **Status chips on media:** 10px radius, 90% white frosted fill, 12px semibold, colored dot (emerald = available, amber = pending, gray = sold).

### Navigation
- **Navbar:** sticky, 64px tall, 80% Mist White with backdrop blur over a 1px bottom Hairline; logo mark is a 28–36px rounded-xl navy chip + wordmark; active/hover links draw a 2px Desert Gold underline from the left over 300ms.
- **Sidebar:** Card White, right hairline; inactive links are Slate Gray on hover-primary-10%, the active link becomes a full Forest Emerald fill with white text and a resting lift shadow; admin section separated by a small-caps group label. Mobile collapses to a left sheet (280px, `shadow-lg`).
- **Tabs:** pill list on Card White with a resting `shadow-sm`; the active trigger fills with Deep Slate Navy and white text, 14px radius matching the list.

## Do's and Don'ts

### Do:
- **Do** build on the semantic tokens (`bg-background`, `bg-card`, `bg-section`, `text-text`, `text-text-secondary`, `border-border`, `text-secondary`, `text-accent`), never raw hex, in application code.
- **Do** keep primary actions in Deep Slate Navy and trust/confirm actions in Forest Emerald; let their resting shadows stay at `xs`/`sm`.
- **Do** use Manrope 700 with -0.025em tracking for all headings; Inter for everything else.
- **Do** lead centered section blocks with a small-caps Forest Emerald eyebrow.
- **Do** step surfaces by tone (background → section → card) before reaching for a shadow; tint dashboard panel lifts with `shadow-primary/5`.
- **Do** keep control radii at 10px and container radii at 18px; soften card borders to 50–60% opacity.
- **Do** animate with 200–300ms ease-out: image scale on card hover, underline draw on nav, fade+zoom on popups.

### Don't:
- **Don't** use Desert Gold on fills, large areas, or anything but signature marks (wordmark, underlines, small icon tints).
- **Don't** introduce gradients beyond the hero's subtle upward wash from a 5% to 30% emerald tint over the background.
- **Don't** use big drop shadows or black-opacity shadows above 6% for anything but detached layers; detached layers may add the 1px ring.
- **Don't** use raw Tailwind palette colors in application code except the documented status-chip exception (emerald/amber/gray on card media).
- **Don't** set body text below 12px or stack more than two type sizes in a card.
- **Don't** mix the public-site world (tonal sections, 64px rhythm, centered eyebrows) with the dashboard world (sidebar + 40px main padding, left-aligned panel headers); each surface follows its own spatial model.
