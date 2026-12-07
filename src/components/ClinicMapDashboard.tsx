import { clinicCoordinates, contact } from '../content/contact';

const clinicName = 'Dr. Rela Institute & Medical Centre';
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(clinicCoordinates)}&z=15&output=embed`;
const mapDirections = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinicName}, ${contact.address}`)}`;
const mapTitle = `${clinicName}, ${contact.address} map`;

export default function ClinicMapDashboard() {
  return <div className="clinic-map-dashboard">
    <iframe
      className="clinic-map-dashboard__map"
      src={mapEmbed}
      title={mapTitle}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      tabIndex={-1}
      aria-hidden="true"
    />
    <div className="clinic-map-dashboard__card">
      <p className="eyebrow">Visit / Chromepet</p>
      <strong>{clinicName}</strong>
      <address>{contact.address}</address>
      <a href={mapDirections} target="_blank" rel="noopener noreferrer">
        Open directions <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>;
}
