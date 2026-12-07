import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  titleTabIndex?: number;
  className?: string;
  cta?: { label: string; to: string };
  aside?: ReactNode;
};

export default function SectionHeader({ eyebrow, title, description, id, titleTabIndex, className = '', cta, aside }: Props) {
  return <header className={`section-heading${className ? ` ${className}` : ''}`}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id} tabIndex={titleTabIndex}>{title}</h2>
    {(description || cta || aside) && <div className="section-heading__aside">
      {description && <p>{description}</p>}
      {cta && <Link className="section-heading__link" to={cta.to}>{cta.label}<span aria-hidden="true">↗</span></Link>}
      {aside}
    </div>}
  </header>;
}
