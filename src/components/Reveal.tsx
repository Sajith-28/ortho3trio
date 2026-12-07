import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useInView } from '../motion/useInView';

type RevealVariant = 'up' | 'fade' | 'scale';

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
  const { reducedMotion } = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>();
  const revealStyle: CSSProperties = reducedMotion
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
      {children}
    </Tag>
  );
}
