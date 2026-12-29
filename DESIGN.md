# Apex Creative — Design System

## Visual language

Editorial and print-inspired: large serif headlines, hairline rules, numbered sections, asymmetric 12-column grid, generous whitespace. Full-bleed dark (ink) sections alternate with warm cream sections; burnt orange is reserved for interaction, emphasis, and punctuation (full stops, section numbers).

## Palette

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#141210` | Text, dark sections |
| `--color-cream` | `#F4EFE6` | Page background |
| `--color-orange` | `#E85D04` | Buttons, links, accents |
| `--color-amber` | `#D9A861` | Hover state, highlights |
| `--color-muted` | `#6c675f` | Secondary text |
| `--color-line` | `#14121029` | 1px hairline borders |

## Typography

- **Display:** Fraunces (Google Font, via `next/font/google`) — weights 400/500 + italic, tight tracking (`-0.03em` to `-0.04em`), fluid `clamp()` sizes.
- **Body:** Inter — 13–16px, generous line-height (1.6–1.8).
- Headlines use `text-wrap: balance`; body copy is muted colour on cream.

## Layout

- `.container` — max-width 1440px, fluid inline padding `clamp(20px, 5vw, 72px)`.
- 12-column CSS grid with asymmetric spans (e.g. hero copy cols 1–5, description cols 6–10).
- Numbered sections ("01", "02"…) in a left rail, per editorial convention.
- Hairlines (`1px solid var(--color-line)`) separate sections rather than boxes.

## Components

- **Marquee ticker** — CSS-only, pauseable on hover/focus, `aria-hidden` with SR text alternative.
- **Project cards** — image + wordmark overlay, title/category outside the image, diagonal arrow affordance, whole-card link.
- **SectionHeading** — numbered rail + serif title + optional "view all" link; `light` variant for dark sections.
- **ContactBand** — full-width orange CTA strip.
- **Buttons** — `.button` (outline), `.button-dark` (ink fill), `.button-orange` (orange fill, amber hover). Square corners, uppercase-adjacent letter-spacing.

## Motion

Small and purposeful: link underline/arrow transitions (180ms), image scale on hover (700ms cubic-bezier), ticker loop. All gated behind `prefers-reduced-motion: no-preference`.

## Accessibility

- Skip link to `#main-content`; nav uses `aria-current="page"`.
- `:focus-visible { outline: 2px solid currentColor; outline-offset: 6px; }`.
- Form: `role="alert"` errors, `aria-invalid`, `aria-describedby`, labelled controls.
- Reduced motion disables marquee animation and smooth scrolling.

## Implementation notes

- Tailwind CSS v4 via `@tailwindcss/postcss` — theme tokens in `@theme inline` inside `src/app/globals.css`, no `tailwind.config.ts`.
- Component styles in CSS Modules; global utilities (`.container`, `.button`, `.text-link`, `.meta`, `.body-copy`) shared via `globals.css`.
- Plain `<img>` with Unsplash URLs (`next/image` disabled via `images.unoptimized`).
- Static export: `next.config.js` sets `output: "export"`.
