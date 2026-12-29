# Apex Creative — Product Overview

A production-quality static marketing site for **Apex Creative**, a fictional independent design studio in London. The site is fully static (Next.js 15 `output: "export"`), requires no server, and deploys anywhere static files can be hosted.

## What this site is

A five-route agency portfolio with an editorial, print-inspired visual language. All projects shown are **self-initiated studio concepts**, labelled as such across the site (`conceptNote` in `src/lib/content.ts`). No client metrics, awards, clients, or testimonials are fabricated anywhere. The contact form composes a real `mailto:` draft client-side — no fake network success states.

## Routes

| Route | Purpose |
|---|---|
| `/` | Hero, capabilities ticker, selected work, manifesto, services overview, illustrative quote, contact band |
| `/work` | Filterable portfolio grid + featured case study |
| `/work/[slug]` | Six full case studies (challenge → approach → outcome + deliverables) |
| `/services` | Six numbered service blocks + 3-step process |
| `/about` | Studio story, values, team roles, process |
| `/contact` | Contact details + enquiry form (mailto draft) |

## Content principles

- **Honest by default** — projects are marked as concepts; the quote on the home page is labelled illustrative, not a client testimonial.
- **No invented numbers** — no fake stats, follower counts, or award claims.
- **Real links only** — every `href` resolves; email/phone are real `mailto:`/`tel:` links. No social profiles are fabricated.
- **Studio details** — `hello@apexcreative.studio`, 68 Rivington Street, London EC2A 3AY, `+44 (0)20 7946 0582`, Mon–Fri 09:00–18:00 GMT/BST.

## Case study slugs

`alto-outdoor`, `studio-forma`, `common-ground`, `orbit-digital`, `fieldnotes`, `objects-of-tomorrow`

## Build

```bash
npm install
npm run build   # produces ./out with index.html and all route HTML
```

## Accessibility

- Skip link, `aria-current` nav state, focus-visible outlines, `prefers-reduced-motion` guards.
- The marquee ticker is aria-hidden with a screen-reader text alternative.
- Form errors use `role="alert"`, `aria-invalid`, and `aria-describedby`.
