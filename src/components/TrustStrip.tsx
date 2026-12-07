import Container from './Container';
import Icon from './Icon';

const trustItems = [
  { icon: 'care', heading: 'Three specialists', detail: 'Focused orthopaedic consultations' },
  { icon: 'pin', heading: 'One clinic', detail: 'Dr. Rela Institute, Chromepet' },
  { icon: 'clock', heading: 'Monday–Saturday', detail: 'Clinic hours, 9:00 AM–8:00 PM' },
] as const;

export default function TrustStrip() {
  return <section className="trust-strip" aria-label="Clinic information">
    <Container className="trust-strip__grid">
      {trustItems.map((item) => <div className="trust-strip__item" key={item.heading}>
        <Icon name={item.icon} className="trust-strip__icon" />
        <div><strong>{item.heading}</strong><span>{item.detail}</span></div>
      </div>)}
    </Container>
  </section>;
}
