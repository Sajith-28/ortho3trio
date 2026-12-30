import { Link } from 'react-router-dom';
import Icon from './Icon';
import DoctorPortrait from './DoctorPortrait';
import ServiceImageNote from './ServiceImageNote';
import type { serviceCategories } from '../content/site';

type Service = (typeof serviceCategories)[number];

const icons: Record<string, 'knee' | 'spine' | 'joint' | 'hip'> = {
  'sports-injury-arthroscopy': 'knee',
  'spine-care-surgery': 'spine',
  'joint-replacement-trauma': 'joint',
  'synthetic-ligament-surgery': 'knee',
  'minimally-invasive-spine-surgery': 'spine',
  'complex-orthopaedics': 'hip',
};

// ServiceCard renders one service as a horizontal row: imagery on the left,
// number/name/lead/chips in the middle, an arrow on the right. Hover scales the
// image and translates the arrow. The whole row is a keyboard-operable link.
export default function ServiceCard({ service }: { service: Service }) {
  const iconName: 'knee' | 'spine' | 'joint' | 'hip' = icons[service.slug] ?? 'knee';
  const procedures = service.procedures.filter((procedure) => procedure.slug !== service.slug).slice(0, 2);

  return (
    <Link
      className="home-service-row"
      to={`/services/${service.slug}`}
      aria-label={`Explore ${service.name}`}
    >
      <figure className="home-service-row__media">
        <img
          src={service.image}
          srcSet={service.imageSrcSet}
          sizes="(max-width: 760px) 128px, (max-width: 900px) 160px, (max-width: 1024px) 245px, 320px"
          alt={service.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
        />
        <ServiceImageNote />
      </figure>
      <div className="home-service-row__copy">
        <span className="home-service-row__number">{service.number}</span>
        <Icon name={iconName} />
        <h3>{service.name}</h3>
        <div className="home-service-row__lead">
          <DoctorPortrait className="home-service-row__portrait" doctor={service.lead} />
          <span>
            <small>Lead specialist</small>
            <strong>{service.lead.name}</strong>
          </span>
        </div>
        <div className="home-service-row__chips" aria-label="Related procedures">
          {procedures.map((procedure) => (
            <span key={procedure.slug}>{procedure.name}</span>
          ))}
        </div>
      </div>
      <span className="home-service-row__arrow">
        <span>Explore service</span>
        <Icon name="arrow" />
      </span>
    </Link>
  );
}
