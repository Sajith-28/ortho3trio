import type { ElementType, HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
};

export default function Container({ as: Tag = 'div', className = '', ...props }: Props) {
  return <Tag className={`container${className ? ` ${className}` : ''}`} {...props} />;
}
