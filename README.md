# Dine N Fine — Restaurant Website

A fully built, ready-to-deploy React site for a luxury tasting-menu
restaurant. Built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

## Design system
- **Palette:** ink black `#15120F`, ivory `#F5EFE4`, parchment `#EFE6D6`, brass `#B98A4F`, wine `#5E1C29`.
- **Type:** Fraunces (display serif) + Sora (body) + JetBrains Mono (labels/prices), evoking a printed menu card.
- **Signature element:** the Menu section — a real tasting-menu course sequence (Amuse‑Bouche → Dessert) with dotted price leaders, toggled against an À La Carte list.

## Components
- `MagneticButton`, `Reveal`, `SplitText` — small reusable motion primitives (in `src/components/ui`) built with Framer Motion, in the spirit of 21st.dev / Origin UI / Motion Primitives-style component patterns, without an external registry dependency so the project has zero network installs beyond npm.
- `Navbar`, `Hero`, `Philosophy`, `Menu`, `Gallery`, `Testimonials`, `Reservation`, `Footer` — full page sections.
- Reduced-motion is respected throughout (`useReducedMotion`), and all interactive elements are keyboard-focusable.

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production
```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Deploy
`dist/` is a static build — deploy it anywhere static hosting is supported:

- **Vercel / Netlify:** connect the repo, build command `npm run build`, output directory `dist`.
- **Static host (S3, GitHub Pages, etc.):** upload the contents of `dist/` after running `npm run build`.

## Customize
- Swap photography in `public/images/` (keep the same filenames, or update the `src` paths in `Hero.jsx`, `Philosophy.jsx`, `Gallery.jsx`, `Reservation.jsx`).
- Edit menu items, prices, and hours directly in `src/components/Menu.jsx` and `src/components/Footer.jsx`.
- The reservation form in `Reservation.jsx` currently simulates a submission client-side — wire its `handleSubmit` to your booking API or an email service (e.g. Formspree, a serverless function) to make it live.
