import { clinicCoordinates, contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import ClinicMapDashboard from './ClinicMapDashboard';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

const clinicName = 'Dr. Rela Institute & Medical Centre';
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinicName}, ${contact.address}`)}`;

export default function VisitUsSection() {
  return <Section spacing="standard" className="visit-us" id="visit-us" aria-labelledby="visit-us-title">
    <Container>
      <SectionHeader className="visit-us__heading" eyebrow="Visit us / Chromepet" title="Find the clinic." id="visit-us-title" description={`Ortho3Trio consultations take place at ${clinicName} in Chromepet, Chennai.`} />
      <div className="visit-us__layout">
        <ClinicMapDashboard />
        <aside className="visit-us__details" aria-label="Clinic address and hours">
          <p className="eyebrow">Clinic location</p>
          <h3>{clinicName}</h3>
          <address>{contact.address}</address>
          <dl className="visit-us__hours"><div><dt>Clinic open</dt><dd>{contact.hours}</dd></div></dl>
          <div className="visit-us__contact-links" aria-label="Clinic contact details">
            <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'visit-us' })}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <a className="visit-us__directions" href={directions} target="_blank" rel="noopener noreferrer" aria-label={`View ${clinicName} in Google Maps, coordinates ${clinicCoordinates}`}>
            View in Google Maps <span aria-hidden="true">{'\u2197'}</span>
          </a>
        </aside>
      </div>
    </Container>
  </Section>;
}
