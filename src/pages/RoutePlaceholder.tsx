import { useLocation, useParams } from 'react-router-dom';

type Props = { label: string };

export default function RoutePlaceholder({ label }: Props) {
  const location = useLocation();
  const params = useParams();
  const routeName = params.slug ? `${label} · ${params.slug}` : label;

  return (
    <section className="route-placeholder" aria-labelledby="placeholder-title">
      <p className="eyebrow">Project scaffold · {routeName}</p>
      <h1 id="placeholder-title" style={{ viewTransitionName: 'route-heading' }}>{label}</h1>
      <p className="placeholder-note">Page content will be added in a later step.</p>
      <span className="placeholder-path">{location.pathname}</span>
    </section>
  );
}
