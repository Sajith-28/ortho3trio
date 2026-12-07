import type { HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  spacing?: 'standard' | 'compact' | 'none';
};

export default function Section({ spacing = 'standard', className = '', ...props }: Props) {
  return <section className={`section-shell section-shell--${spacing}${className ? ` ${className}` : ''}`} {...props} />;
}
