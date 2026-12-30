# Ortho3Trio

A responsive orthopaedic practice portfolio and appointment-booking website for Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.

## Run locally

```bash
npm install
npm run dev
```

`npm run dev` creates a production-mode review build and serves it locally. Run it again after code changes to refresh the preview.

Build and typecheck:

```bash
npm run build
npx tsc --noEmit
npm run lint
```

## Environment variables

Copy `.env.example` to `.env.local` and set values for the target environment.

| Variable | Purpose |
| --- | --- |
| `VITE_BASE_PATH` | Vite and React Router base path. Use `/` for a root domain or `/repository-name/` for a GitHub Pages project site. |
| `VITE_SITE_URL` | Canonical site origin used by metadata, structured data, robots and sitemap. |
| `VITE_FORM_ENDPOINT` | Optional POST endpoint for appointment requests and newsletter sign-ups. When set, appointment requests are posted before WhatsApp opens with the entered details prefilled. If unset, the form opens WhatsApp directly; visitors review and send the message there. |
| `VITE_ANALYTICS_ID` | Optional analytics measurement ID. Analytics are a no-op when unset. |

## Deploy

- **GitHub Pages:** set `VITE_BASE_PATH` to `/<repository-name>/` and `VITE_SITE_URL` to the Pages origin before building. The build pre-renders an HTML file for every route, plus `404.html`, `sitemap.xml` and `robots.txt`.
- **Netlify:** set `VITE_BASE_PATH=/`, set `VITE_SITE_URL` to the production domain, then build with `npm run build`. Every route is a real file and unknown addresses get `404.html`, so no redirect rule is needed.
- **Vercel:** deploy the repository with the included `vercel.json`. It builds to `dist/` and rewrites React Router paths to `index.html` for direct links.
- Publish the contents of `dist/`.

## Images and fonts

The team image is selected responsively from optimized WebP assets:

- `public/images/practice/ortho3trio-team-wide-640.webp` and `ortho3trio-team-wide-1200.webp` for wide screens.
- `public/images/practice/ortho3trio-team-portrait-480.webp` and `ortho3trio-team-portrait-900.webp` for smaller screens.

The home landing banner rotates through three supplied Ortho3Trio images, optimized as 1600-by-900 WebP slides in `public/images/landing/`: `Rela Institute Ortho3trio Medical Banner.png`, `Modern Orthopaedic Joint Pain Banner.png`, and `Orthopaedic Knee Examination Banner.png`. The banners preserve their original artwork and branding. The carousel changes every 6 seconds, has manual previous/next and slide controls, pauses while hovered or keyboard-focused, and stops autoplay when reduced motion is enabled. Each full banner is contained without cropping; desktop layouts align the artwork on the right.

On phones, the home hero presents the supplied portrait team poster below the appointment call to action. The portrait is exported to responsive WebP sizes with `python tools/prepare-mobile-team-poster.py`; its built-in Ortho3Trio and hospital branding stays uncropped, and the desktop carousel remains unchanged.

The original supplied assets include the three banner images listed above, earlier Ortho3Trio hospital and team posters, `rela.jpeg` and `logo rela.jpeg`. `Move Better, Live Healthier.png` and `Orthopaedic Care and Joint Innovation-1.png` remain in the project as unused original assets. The duplicate JPEG with a profile badge is not used. The logo is cropped from `logo rela.jpeg` into transparent light-surface and dark-surface variants in `src/assets/brand/`; `public/favicon.png` and `public/apple-touch-icon.png` use its central mark. The site does not use a composite team photo as individual surgeon portraits.

No individual surgeon portraits or separate clinic photographs were supplied. The team image is used only as a team photo; the home carousel gently reframes this supplied image and does not imply separate photo sessions. Specialist rows and profiles use names, roles, credentials and consultation hours without avatar placeholders. No stock photography is used. Montserrat is self-hosted from the installed Fontsource package and emitted as local WOFF2 assets.

## Content and drafts

Facts are tracked in `src/content/claims.ts`. The following `verified: false` claims need client confirmation before they are treated as verified. Patient stories also need patient consent; they are currently withheld from the public pages.

### Needs client confirmation

| Claim | Confirmation needed |
| --- | --- |
| 35+ years of combined surgical experience | Confirm the combined experience calculation and approved wording. |
| 7,000+ successful surgeries | Confirm the number, definition and source. |
| 4.9/5 from 500+ reviews on Google and Practo | Confirm current scores, review counts and source links. |
| 98% patient satisfaction | Confirm the survey method, sample and approved wording. |
| Dr. Prakash Ayyadurai profile | Confirm credentials, clinical and academic roles, focus areas, registry role, procedural totals, athletic background and techniques. |
| Dr. Parthasarathy Srinivasan profile | Confirm credentials, 12+ years, 1,500+ spine surgeries, fellowship, founding of Total Spine, focus areas and computer-navigation experience. |
| Dr. Ashok S. Gavaskar profile | Confirm credentials, clinical role, 20+ years, focus areas, rankings, award, AO Trauma membership and surgical techniques. |
| Sports injury and arthroscopy programme | Confirm the listed procedures and rehabilitation scope. |
| Synthetic ligament surgery claim | Confirm Jewel ACL™ and InternalBrace details, the India-pioneer claim and the reported faster-recovery wording. |
| Spine programme details | Confirm the listed procedures, day-surgery or 24-hour stay wording, navigation details and indications. |
| Joint replacement and trauma programme | Confirm replacement, outpatient, trauma, limb-lengthening and computer-assisted procedure details. |
| Patient testimonials | Confirm each source, and obtain patient consent and clinic approval before publication. |

Privacy Policy, Terms of Service and Medical Disclaimer pages are drafts for clinic review.
