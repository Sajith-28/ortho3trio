import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useInView } from '../motion/useInView';

/** `clip` wipes an image in from the top with clip-path; the others move and fade. */
type RevealVariant = 'up' | 'fade' | 'scale' | 'clip';

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
};

const hiddenTransforms: Record<RevealVariant, string> = {
  up: 'translate3d(0, 26px, 0)',
  fade: 'none',
  scale: 'translate3d(0, 12px, 0) scale(0.985)',
  clip: 'none',
};

export default function Reveal({
  as: Tag = 'div',
  className = '',
  children,
  variant = 'up',
  delay = 0,
  duration = 0.7,
  style,
  ...rest
}: Props) {
  const { reducedMotion: prefersReduced } = useReducedMotion();
  const { ref, inView, instant } = useInView<HTMLElement>();
  const reducedMotion = prefersReduced || instant;
  const isClip = variant === 'clip';
  // The clip goes on an inner wrapper: an element clipped to nothing never
  // reports as intersecting, so the observed element itself must stay unclipped.
  // A 1px strip stays unclipped (invisible at opacity 0) so lazy images inside
  // still load ahead of the reveal instead of after it.
  const clipStyle: CSSProperties | undefined = isClip && !reducedMotion
    ? {
        display: 'block',
        width: '100%',
        height: '100%',
        opacity: inView ? 1 : 0,
        clipPath: inView ? 'inset(0 0 0 0)' : 'inset(0 0 calc(100% - 1px) 0)',
        transitionProperty: 'opacity, clip-path',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDuration: `${Math.min(duration, 0.45)}s, ${duration}s`,
        transitionDelay: inView ? `${delay}s` : '0s',
        willChange: inView ? 'auto' : 'opacity, clip-path',
      }
    : undefined;
  const revealStyle: CSSProperties = reducedMotion || isClip
    ? (style ?? {})
    : {
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : hiddenTransforms[variant],
        transitionProperty: 'opacity, transform',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDuration: `${duration}s`,
        transitionDelay: inView ? `${delay}s` : '0s',
        // Release the compositing hint once the reveal has played.
        willChange: inView ? 'auto' : 'opacity, transform',
        ...style,
      };

  return (
    <Tag
      ref={ref}
      className={`reveal${inView || reducedMotion ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={revealStyle}
      {...rest}
    >
      {clipStyle ? <div className="reveal__clip" style={clipStyle}>{children}</div> : children}
    </Tag>
  );
}
