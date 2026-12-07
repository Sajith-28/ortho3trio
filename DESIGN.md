# Ortho3Trio design decisions

## Product direction

The site is a professional orthopaedic practice portfolio and appointment-booking experience. It should help a patient quickly understand the three surgeons' areas of focus, find the service that matches their enquiry, and contact the clinic.

The visual system follows the shared CSS tokens: deep navy ink, cool bone and white surfaces, one teal signal colour, clinical teal for primary actions, Montserrat throughout and fine dividers. The cropped, transparent logo appears directly on the page surface without a badge; its light-colour variant is used over dark surfaces. A square version of its central mark is used for the favicon and structured data. The design keeps a considered specialist-practice feel with confident type, readable information, square-edged controls and real practice photography rather than decorative medical diagrams.

## Photography and profile treatment

The desktop hero reserves the right side for the supplied Ortho3Trio banners and uses a short bone-colour fade at the image edge. This leaves the headline on a calm, legible surface while keeping the full team visible at natural contrast. On tablet and phone widths, the headline sits above a full-width banner so the doctors are not covered by text or a heavy colour veil. The three 1600-by-900 WebP carousel slides use `Rela Institute Ortho3trio Medical Banner.png`, `Modern Orthopaedic Joint Pain Banner.png`, and `Orthopaedic Knee Examination Banner.png`. The carousel crossfades every three seconds, offers manual controls, pauses on hover and keyboard focus, and stops autoplay when reduced motion is enabled. Each banner is displayed in full without cropping. These images are supplied brand artwork and team or care imagery; none is presented as an individual surgeon portrait.

The team image is never presented as a set of individual surgeon portraits. No individual portraits or separate clinic photography were supplied, so specialist rows and profile pages use clear names, roles, credentials and consultation hours without avatar placeholders.

The requested skeletal figure illustrations and figure-led controls were removed after the user clarified the preferred direction. Specialist selection is now a keyboard-operable text list. Services are grouped in crawlable sections, and page scrolling remains regular rather than pinned.

## Content decisions

- The six service entries and one Chromepet location follow the project brief.
- The experience, surgery-volume, satisfaction and review figures appear as static site-reported values and are marked `verified: false` in `src/content/claims.ts`.
- Surgeon credentials and achievements are displayed as supplied and marked `verified: false` pending clinic confirmation.
- Patient stories are held back until the clinic confirms their wording and obtains patient consent.
- Appointment details, address, phone, email and hours use the supplied contact source of truth.
- Privacy, terms and medical disclaimer pages are drafts labelled for clinic review.

## Interaction and accessibility

The site has real routes, route-aware titles and descriptions, Open Graph metadata, MedicalClinic and Physician JSON-LD, breadcrumbs, and FAQPage data. Route changes move focus to the new page heading and update a polite live region. Navigation, specialist selection, accordion controls and contact forms support keyboard use.

Motion is limited to brief page transitions, focus feedback, header behavior, carousel changes and reveal details. The carousel pauses on hover or keyboard focus and stops autoplay when reduced motion is enabled. Reduced-motion settings disable smooth scrolling and long transitions. The footer toggle stores the visitor's choice. The fixed mobile action bar includes Call, WhatsApp, Directions and Book.

The practice metrics use a full-bleed teal band with a five-column desktop grid and responsive tablet/mobile layouts. Main sections clip horizontal overflow while preserving their 1280px content measure. The floating WhatsApp mark takes visitors to the appointment form. On submit, the configured endpoint receives the form when available, then WhatsApp opens with the same details prefilled; the visitor reviews and sends the message. If the endpoint is unset or unavailable, WhatsApp is the fallback. The contact page ends with an embedded Google map and a direct directions link.

The supplied `logo rela.jpeg` remains the brand identity reference. The cropped logo is used at its natural colours, while the accessible site palette and darker text and button variants are maintained independently in `src/design/tokens.css`.

## Hosting and performance

Fonts are bundled locally from Fontsource. `VITE_BASE_PATH` sets Vite's base for repository subpaths. The build emits a GitHub Pages 404 fallback, sitemap and robots file; `public/_redirects` configures Netlify's SPA fallback.

The home image uses small WebP `srcset` variants and the portrait asset on narrow screens. The initial bundle is checked against the 220 KB gzip budget during build review. Form and analytics endpoints are opt-in environment variables.
