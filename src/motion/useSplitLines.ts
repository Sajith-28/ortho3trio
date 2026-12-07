import { useEffect, useRef, type RefObject } from 'react';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';

export function useSplitLines<T extends HTMLElement = HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);
  const { runtime, ready, reducedMotion } = useMotionRuntime();

  useEffect(() => {
    const element = ref.current;
    if (!ready || reducedMotion || !runtime || !element) return;

    const originalNodes = Array.from(element.childNodes, (node) => node.cloneNode(true));
    const originalLabel = element.getAttribute('aria-label');
    const fullText = element.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    if (!fullText) return;

    element.setAttribute('aria-label', fullText);
    const runs = fullText.match(/\S+\s*/g) ?? [fullText];
    const wordElements = runs.map((run) => {
      const word = document.createElement('span');
      word.className = 'split-word';
      word.textContent = run;
      return word;
    });
    let animation: { kill: () => void; play: () => unknown } | null = null;
    let trigger: { kill: () => void } | null = null;
    let didReveal = false;
    let frame = 0;

    const buildLines = () => {
      animation?.kill();
      trigger?.kill();
      element.replaceChildren(...wordElements);

      const groups: HTMLElement[][] = [];
      let lastTop = Number.NaN;
      for (const word of wordElements) {
        const top = word.offsetTop;
        if (groups.length === 0 || top !== lastTop) groups.push([]);
        groups[groups.length - 1].push(word);
        lastTop = top;
      }

      const lineContents = groups.map((words) => {
        const inner = document.createElement('span');
        inner.className = 'split-line-inner';
        inner.append(...words);
        return inner;
      });
      const lines = groups.map((_, index) => {
        const line = document.createElement('span');
        line.className = 'split-line';
        line.append(lineContents[index]);
        return line;
      });
      element.replaceChildren(...lines);

      if (didReveal) {
        runtime.gsap.set(lineContents, { clearProps: 'opacity,transform' });
        return;
      }

      animation = runtime.gsap.fromTo(
        lineContents,
        { yPercent: 105, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.58, stagger: 0.075, ease: motionTokens.easePrecise, paused: true },
      );
      trigger = runtime.ScrollTrigger.create({
        trigger: element,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          didReveal = true;
          animation?.play();
        },
      });
    };

    const scheduleBuild = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(buildLines);
    };

    buildLines();
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleBuild);
    resizeObserver?.observe(element);
    if (!resizeObserver) window.addEventListener('resize', scheduleBuild);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', scheduleBuild);
      trigger?.kill();
      animation?.kill();
      element.replaceChildren(...originalNodes);
      if (originalLabel === null) element.removeAttribute('aria-label');
      else element.setAttribute('aria-label', originalLabel);
    };
  }, [ready, reducedMotion, runtime]);

  return ref;
}
