import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';

type Props = {
  value: string;
  duration?: number;
  className?: string;
};

/**
 * CountUp — animates the numeric part of a claim string ("7,000+", "35+").
 * Starts from a proportional non-zero baseline and renders the final figure
 * immediately for single-digit figures and reduced-motion users.
 */
export default function CountUp({ value, duration = 1.2, className }: Props) {
  const { reducedMotion } = useReducedMotion();
  const match = /^([±–—]?)([\d.,]+)(.*)$/.exec(value.trim());
  const prefix = match?.[1] ?? '';
  const rawNumber = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = Number(rawNumber.replace(/,/g, ''));
  const animatable = match !== null && Number.isFinite(target) && target >= 10;
  const baseline = animatable ? Math.max(1, Math.round(target * 0.7)) : target;
  const [display, setDisplay] = useState(rawNumber);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!animatable || reducedMotion) return;
    const startedAt = performance.now();
    const span = target - baseline;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(baseline + span * eased);
      setDisplay(progress >= 1 ? rawNumber : current.toLocaleString('en-IN'));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [animatable, baseline, duration, rawNumber, reducedMotion, target]);

  const activeNumber = !animatable || reducedMotion ? rawNumber : display;
  const shown = match !== null ? `${prefix}${activeNumber}${suffix}` : value;
  return <strong className={className}>{shown}</strong>;
}
