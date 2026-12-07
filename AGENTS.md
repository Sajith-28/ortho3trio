# Ortho3Trio project rules

## 1. Project and stack

- Build a professional portfolio and appointment website for Ortho3Trio, three orthopaedic surgeons at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.
- Audience: patients aged 40–70 with joint or spine pain, athletes and parents, and second-opinion seekers. Voice: calm, precise and plain-spoken. Avoid hype, exclamation marks and guarantees.
- Fixed stack: Vite, React 18, TypeScript, React Router with real paths, Tailwind CSS with CSS-variable tokens, GSAP 3 with ScrollTrigger and Flip, Lenis, and Framer Motion for route transitions only.
- Use self-hosted WOFF2 fonts. Include an SPA fallback for GitHub Pages or Netlify. Set the Vite `base` from `VITE_BASE_PATH`.

## 2. Design system

- Direction: a clear, professional doctors' portfolio with an easy appointment path. Use bone paper, ink typography, one signal colour, generous spacing, readable specialist profiles, and hairline rules.
- Do not render the anatomical skeleton illustrations or figure-led interactions. Use the user-supplied Ortho3Trio team poster as responsive team photography. Do not use a composite team image to imply individual surgeon portraits.
- CSS tokens: `--ink: #102A43`, `--ink-2: #3D5668`, `--bone: #F1F5F6`, `--paper: #FFFFFF`, `--line: #CFDADF`, `--signal: #147A86`, `--signal-ink: #0C5964`, `--signal-on-dark: #A8DADD`, `--clinical: #2C706A`, `--night: #0B1E2D`. Every text/background pair must meet 4.5:1 contrast.
- Use self-hosted Montserrat for display, body, labels and credentials. Body copy is 17-18px with 1.6 line height and a maximum measure of 68ch.
- Use a 12-column grid, 1280px maximum container, asymmetric compositions, generous desktop rhythm, 2–6px radii, minimal shadows, and numbered section markers. Dark sections may use static film grain at no more than 3% opacity.
- Do not use purple/violet gradients, mesh or glow blobs, glassmorphism, emoji, icon-in-circle feature grids, identical rounded-card grids, centered gradient heroes, generic Inter/Poppins, floating stat pills, lorem ipsum, zero-start counters, bounce/elastic easing, flashing above 3Hz or text parallax.

## 3. Motion and accessibility

- Motion should feel precise and restrained. Tokens: `--ease-precise: cubic-bezier(0.22,1,0.36,1)`, `--ease-in-out: cubic-bezier(0.65,0,0.35,1)`, `--ease-draw: cubic-bezier(0.45,0,0.15,1)`; durations 150ms, 280ms, 800ms, 1100ms and 1600ms; staggers 80ms for lines, 60ms for list items and 120ms for images.
- Animate only transform, opacity and clip-path. Content must remain visible without JavaScript. Add `.js-motion` only after GSAP initializes.
- Respect `prefers-reduced-motion` and the persisted footer toggle: disable Lenis, pinned sequences, cursor effects and long transitions; retain only opacity fades up to 150ms. Kill ScrollTriggers on route unmount.
- Accessibility: WCAG 2.2 AA, skip link, landmarks, visible 2px signal-colour focus ring with offset, 44px touch targets, keyboard-operable menus/forms/accordions, and move focus to each route's `<h1>`.

## Content and contact

- Keep factual statements in `/src/content/claims.ts` with a `verified` flag. Never invent medical or statistical claims. Use “Outcomes vary” beside recovery timelines. Spelling: orthopaedic, anaesthesia.
- Names exactly: Dr. Prakash Ayyadurai, Dr. Parthasarathy Srinivasan, Dr. Ashok S. Gavaskar.
- Known content conflicts are resolved by the current project brief: six listed services; 35+ combined years; Chromepet only; no legacy brand name. Metrics, profile achievements and patient stories remain `verified: false`. Do not publish patient stories without clinic approval and patient consent.
- Contact source of truth: No. 7, CLC Works Road, Chromepet, Chennai 600044 · +91 94448 53737 · care@ortho3trio.com · Mon–Sat 9:00 AM–8:00 PM. Consultation hours: Prakash 9:30 AM–4:00 PM; Parthasarathy 9:00 AM–4:00 PM; Gavaskar 10:00 AM–4:00 PM.

## Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Typecheck: `npx tsc --noEmit`
- Run build and typecheck before considering implementation complete.
