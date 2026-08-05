# Mayida — Portfolio, built section by section

A personal portfolio inspired by looc.dev: dark, quiet, developer-native. Heavy monospace/grotesk typography, tight vertical rhythm, subtle borders instead of heavy cards, and restrained motion. Original copy and layout — no cloning.

We build in stages. Nothing ships all at once, and each stage stops for your review.

## Stage 1 (this approval) — Design system + shell

No page sections yet. This stage sets the foundation everything else is built on:

- **Tokens** in `src/styles.css`: near-black background, off-white foreground, muted gray text, one restrained accent, plus border/surface tokens and a soft glow shadow. All in oklch, all semantic — components never hardcode colors.
- **Typography**: a grotesk display face for headings and a mono face for labels/eyebrows/code accents, loaded via `<link>` in the root route head and registered as `--font-*` theme tokens.
- **Layout primitives**: `Container` (max width + responsive gutters) and `Section` (consistent vertical rhythm + optional mono eyebrow label).
- **Motion primitive**: a `Reveal` wrapper (Framer Motion) doing a fade + small y-translate on scroll into view, with `useReducedMotion` respected. Level-3 motion means everything else reuses this one primitive rather than bespoke animations per section.
- **Root route metadata**: real title/description/og tags for "Mayida".
- The placeholder index becomes a minimal shell rendering a single sample block so you can see the tokens live.

## Later stages (one per approval, in order)

1. Nav + hero — name, one-line positioning, primary CTA
2. Selected work / projects grid
3. About
4. Skills or stack strip
5. Contact + footer

## Technical notes

- TanStack Start (React 19 + Vite 7) with file routes under `src/routes` — this is the project's fixed router, not React Router.
- Tailwind v4 is CSS-first: tokens live in `@theme inline` inside `src/styles.css`; there is no `tailwind.config.js`.
- Framer Motion (`motion`) gets installed in this stage since `Reveal` needs it.
- Components stay small and props-driven so later sections compose them instead of duplicating layout.

## Things I'd suggest

- Real project content beats lorem ipsum for judging the design — have 2–3 projects (title, one-line summary, stack, link) ready before Stage 2.
- Consider whether you want a light mode. looc.dev is dark-only; going dark-only halves the token work and keeps the aesthetic sharper. I'll build dark-first with tokens structured so light can be added later if you want it.
