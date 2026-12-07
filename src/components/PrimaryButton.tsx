import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type BaseProps = {
  size?: 'compact' | 'regular';
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps & Omit<LinkProps, keyof BaseProps> & { href?: never };
type AnchorButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { to?: never; href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never };

export type PrimaryButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

export const PrimaryButton = forwardRef<HTMLElement, PrimaryButtonProps>(function PrimaryButton(
  { size = 'regular', className = '', children, ...rest },
  ref,
) {
  const classes = `btn-primary btn-primary--${size}${className ? ` ${className}` : ''}`;

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkProps } = rest;
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
});

export default PrimaryButton;
