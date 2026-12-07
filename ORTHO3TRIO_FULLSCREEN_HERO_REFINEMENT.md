# Ortho3Trio — full-screen hero refinement patch

This patch is based on the supplied `HERO_HEADER_CAROUSEL_UPDATED_CODE.md` and the uploaded 58.4-second screen recording. It preserves the existing React components, routes, image filenames, clinic information, CTA component, and carousel logic.

## What the recording shows

1. **The first hero headline is clipped at the top.** The header/hero layout is not consistently reserving vertical space, so the top line is partly hidden.
2. **The hero artwork is visually cropped and its embedded wordmark is cut off.** The image area is constrained to a right-hand 16:9 column instead of behaving like a full-width landing banner.
3. **The carousel controls sit over the artwork in a visually busy area.** They compete with the large embedded logo near the bottom-right.
4. **The first screen has excessive empty vertical space after the clinic-information strip.** The transition into the specialists section feels disconnected.
5. **The supplied replacement CSS still defines a two-column hero.** In particular, the desktop grid places copy in column one and the image in column two; that does not implement the requested full-width banner.
6. The header itself is compact and readable in the recording. The main alignment issue is the hero's relationship to the header and the image frame, rather than a reason to redesign the entire navigation.

## Implementation

Keep the supplied `HeroBanner.tsx` and `main.tsx` unchanged for this pass. Append the following CSS to the **end** of `src/styles/hero-header.css`. It deliberately overrides the earlier two-column hero declarations while preserving the existing carousel controls, slide content, and trust strip.

```css
/* =========================================================
   ORTHO3TRIO — FULL-WIDTH, FULL-VIEWPORT HERO
   Append after all existing hero-header.css rules.
   ========================================================= */

:root {
  --hero-copy-max: 620px;
  --hero-edge: clamp(24px, 7.2vw, 132px);
  --hero-overlay: linear-gradient(
    90deg,
    rgba(8, 38, 35, 0.88) 0%,
    rgba(8, 38, 35, 0.72) 34%,
    rgba(8, 38, 35, 0.28) 59%,
    rgba(8, 38, 35, 0.02) 100%
  );
}

/* Do not let a legacy section/grid rule clip or offset the hero. */
.home-hero.section-shell--none {
  position: relative;
  display: block;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: clip;
  background: #082623;
}

/* One full-bleed stage. Its height is tied to the visible viewport,
   less the real site header and desktop utility bar. */
.home-hero > .home-hero__container.container {
  position: relative;
  isolation: isolate;
  display: block;
  width: 100%;
  max-width: none;
  min-height: max(620px, calc(100svh - var(--header-height, 76px) - 32px));
  height: max(620px, calc(100svh - var(--header-height, 76px) - 32px));
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* Full-width image stage: every slide occupies the exact same frame. */
.home-hero .home-hero__carousel {
  display: contents;
}

.home-hero .home-hero__photo-area.practice-carousel__stage {
  position: absolute;
  z-index: 0;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  aspect-ratio: auto;
  overflow: hidden;
  border: 0;
  border-radius: 0;
  background: #123b36;
  touch-action: pan-y;
}

/* A consistent contrast layer keeps all slide copy legible.
   The layer is on the stage, while the copy sits above it. */
.home-hero .home-hero__photo-area.practice-carousel__stage::after {
  position: absolute;
  z-index: 2;
  inset: 0;
  content: "";
  pointer-events: none;
  background: var(--hero-overlay);
}

.home-hero .practice-carousel__slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity 650ms cubic-bezier(0.22, 1, 0.36, 1),
    visibility 650ms;
}

.home-hero .practice-carousel__slide.is-active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.home-hero .practice-carousel__slide picture {
  display: block;
  width: 100%;
  height: 100%;
}

.home-hero .practice-carousel__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--hero-image-position, center);
  max-width: none;
  border: 0;
  border-radius: 0;
}

/* Keep all text in one fixed left-side column.
   This prevents slide-to-slide headline jumps. */
.home-hero .home-hero__copy {
  position: absolute;
  z-index: 3;
  top: 50%;
  left: var(--hero-edge);
  grid-column: auto;
  grid-row: auto;
  width: min(var(--hero-copy-max), calc(50vw - var(--hero-edge)));
  max-width: var(--hero-copy-max);
  min-width: 0;
  margin: 0;
  padding: 0;
  color: #fff;
  text-align: left;
  transform: translateY(-50%);
}

.home-hero .home-hero__eyebrow {
  margin: 0 0 18px;
  color: #d8a49a;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.home-hero .home-hero__title {
  max-width: 12ch;
  margin: 0;
  color: #fff;
  font-size: clamp(46px, 5.1vw, 82px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.home-hero .home-hero__title-line {
  display: block;
  overflow: visible;
}

.home-hero .home-hero__title-line > span {
  display: block;
  animation: none;
}

.home-hero .home-hero__title em {
  color: #e2a79b;
  font-size: inherit;
  font-weight: inherit;
}

.home-hero .home-hero__intro {
  max-width: 48ch;
  margin: 22px 0 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: clamp(16px, 1.18vw, 19px);
  font-weight: 400;
  line-height: 1.7;
}

.home-hero .home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
  margin-top: 30px;
}

.home-hero .btn-primary.home-hero__primary {
  min-height: 54px;
  padding-inline: 25px;
  color: #fff;
  background: #078b7c;
  border: 1px solid #078b7c;
  border-radius: 5px;
  box-shadow: none;
  font-size: 15px;
  font-weight: 600;
  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    transform 180ms ease;
}

.home-hero .btn-primary.home-hero__primary:hover {
  background: #066f64;
  border-color: #066f64;
  transform: translateY(-2px);
}

.home-hero .home-hero__secondary {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  padding-inline: 0;
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
}

.home-hero .home-hero__secondary-inner {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.65);
}

/* Controls stay at the bottom-right in a quiet, readable control rail. */
.home-hero .home-hero__controls {
  position: absolute;
  z-index: 4;
  right: clamp(20px, 4vw, 64px);
  bottom: clamp(22px, 3.5vh, 42px);
  left: auto;
  grid-column: auto;
  grid-row: auto;
  display: inline-flex;
  align-items: center;
  justify-self: auto;
  gap: 9px;
  min-height: 44px;
  margin: 0;
  padding: 8px 10px;
  color: #fff;
  background: rgba(8, 38, 35, 0.52);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transform: none;
}

.home-hero .practice-carousel-controls__nav,
.home-hero .practice-carousel-controls__pause {
  width: 38px;
  min-width: 38px;
  height: 38px;
  min-height: 38px;
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.home-hero .practice-carousel-controls__nav:hover,
.home-hero .practice-carousel-controls__pause:hover {
  color: #082623;
  background: #fff;
  border-color: #fff;
}

.home-hero .practice-carousel-controls__pause[aria-pressed="true"] {
  color: #082623;
  background: #fff;
  border-color: #fff;
}

.home-hero .practice-carousel-controls__group {
  gap: 7px;
  color: #fff;
}

.home-hero .practice-carousel-controls__progress {
  width: 44px;
  background: rgba(255, 255, 255, 0.35);
}

.home-hero .practice-carousel-controls__progress-fill {
  background: #e2a79b;
}

.home-hero .practice-carousel-controls__dots button::before {
  background: rgba(255, 255, 255, 0.55);
}

.home-hero .practice-carousel-controls__dots button[aria-current="true"]::before {
  background: #e2a79b;
}

.home-hero .practice-carousel-controls__count {
  min-width: 46px;
  color: #fff;
  font-size: 12px;
}

/* Keep the practice details directly below the hero, not over it. */
.home-hero .home-hero__trust-strip {
  position: relative;
  z-index: 1;
  width: 100%;
  margin: 0;
  background: #fff;
  border-block: 1px solid #e5ece8;
  box-shadow: none;
}

.home-hero .home-hero__trust-strip__inner {
  width: min(calc(100% - 2 * var(--gutter)), var(--content-width));
  margin-inline: auto;
}

/* Tablet: retain the same full-bleed composition, with a narrower copy area. */
@media (max-width: 1024px) {
  .home-hero > .home-hero__container.container {
    min-height: max(620px, calc(100svh - var(--header-height, 76px)));
    height: max(620px, calc(100svh - var(--header-height, 76px)));
  }

  .home-hero .home-hero__copy {
    left: clamp(24px, 5vw, 56px);
    width: min(560px, 62vw);
  }

  .home-hero .home-hero__title {
    font-size: clamp(44px, 6.2vw, 68px);
  }

  .home-hero .home-hero__controls {
    right: 24px;
    bottom: 22px;
  }
}

/* Mobile: stack text near the top and reserve a clear control zone below. */
@media (max-width: 640px) {
  .home-hero > .home-hero__container.container {
    min-height: max(680px, calc(100svh - var(--header-height, 68px)));
    height: max(680px, calc(100svh - var(--header-height, 68px)));
  }

  .home-hero .home-hero__photo-area.practice-carousel__stage::after {
    background: linear-gradient(
      180deg,
      rgba(8, 38, 35, 0.84) 0%,
      rgba(8, 38, 35, 0.65) 44%,
      rgba(8, 38, 35, 0.18) 100%
    );
  }

  .home-hero .home-hero__copy {
    top: clamp(56px, 10vh, 92px);
    right: 22px;
    left: 22px;
    width: auto;
    max-width: 520px;
    transform: none;
  }

  .home-hero .home-hero__eyebrow {
    margin-bottom: 13px;
    font-size: 10px;
  }

  .home-hero .home-hero__title {
    max-width: 11ch;
    font-size: clamp(40px, 11vw, 56px);
    line-height: 1.04;
  }

  .home-hero .home-hero__intro {
    max-width: 40ch;
    margin-top: 15px;
    font-size: 15px;
    line-height: 1.55;
  }

  .home-hero .home-hero__actions {
    align-items: flex-start;
    flex-direction: row;
    gap: 10px 18px;
    margin-top: 21px;
  }

  .home-hero .btn-primary.home-hero__primary {
    min-height: 48px;
    padding-inline: 17px;
    font-size: 14px;
  }

  .home-hero .home-hero__secondary {
    min-height: 48px;
    font-size: 14px;
  }

  .home-hero .home-hero__controls {
    right: 16px;
    bottom: 16px;
    left: 16px;
    justify-content: center;
    width: max-content;
    max-width: calc(100% - 32px);
    margin-inline: auto;
    gap: 5px;
    padding: 5px 7px;
  }

  .home-hero .practice-carousel-controls__progress {
    display: none;
  }

  .home-hero .practice-carousel-controls__nav,
  .home-hero .practice-carousel-controls__pause {
    width: 34px;
    min-width: 34px;
    height: 34px;
    min-height: 34px;
  }

  .home-hero .home-hero__trust-strip__inner {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Small screens and short landscape viewports. */
@media (max-width: 380px) {
  .home-hero .home-hero__copy {
    top: 42px;
  }

  .home-hero .home-hero__title {
    font-size: 38px;
  }

  .home-hero .home-hero__intro {
    font-size: 14px;
  }
}

/* Avoid forced motion for visitors who request reduced motion. */
@media (prefers-reduced-motion: reduce) {
  .home-hero .practice-carousel__slide {
    transition-duration: 1ms;
  }

  .home-hero .btn-primary.home-hero__primary {
    transition: none;
  }
}
```

## Important image-fit decision

All three slides now share one identical full-viewport frame, so their displayed dimensions and transition geometry remain consistent. The image uses `object-fit: cover` to fill that frame. This can crop the outer edges when a source image's aspect ratio differs from the visitor's screen. A full-screen image that is both completely uncropped and edge-to-edge is only possible when the source artwork has the same aspect ratio as the viewport. If preserving every pixel is more important than filling every pixel, change `object-fit: cover` to `object-fit: contain` and provide a matching background colour; this may leave letterboxing.

The existing per-slide `objectPosition` values remain available. Review all three source banners at desktop widths (1440px and 1920px) and mobile widths (390px and 360px), and adjust those values only after checking that faces, clinic details, and any embedded lettering remain visible.

## Final QA checklist

- [ ] Confirm `--header-height` matches the actual sticky header height.
- [ ] Confirm the hero begins below the header and the first headline is never clipped.
- [ ] Check the three images at 1920×1080, 1440×900, 1024×768, 390×844, and 360×800.
- [ ] Verify each slide uses the same stage dimensions and the headline does not jump between slides.
- [ ] Test next/previous, dots, pause/resume, keyboard arrows, swipe, hover pause, and focus pause.
- [ ] Test the mobile navigation while the hero is visible.
- [ ] Confirm the clinic-information strip follows the hero without an oversized blank gap.
- [ ] Run the project build, lint, and TypeScript checks.

## Scope / files not supplied

Only the screen recording and the Markdown code specification were supplied. The actual React project, global styles, design tokens, source banner images, and package scripts were not included. Therefore this is a targeted, additive CSS refinement grounded in the supplied code—not a claim that the full application has been built, run, or regression-tested. The supplied `HeroBanner.tsx` and `main.tsx` are intentionally preserved.
