import { Link } from 'react-router-dom';
import { useMagnetic } from '../motion/useMagnetic';
import { doctorProfiles } from '../content/site';
import DoctorPortrait from './DoctorPortrait';

type Doctor = (typeof doctorProfiles)[number];

type Props = {
  doctor: Doctor;
  index: number;
};

// DoctorCard renders one hover-reveal surgeon card: magnetic portrait zoom,
// credential overlay, hours and a profile link. It is a link so the whole card
// is keyboard-operable.
export default function DoctorCard({ doctor, index }: Props) {
  const magneticRef = useMagnetic<HTMLAnchorElement>(0.14);

  return (
    <Link
      ref={magneticRef}
      className="home-doctor"
      to={`/specialists/${doctor.slug}`}
      aria-label={`View ${doctor.name}, ${doctor.title}`}
    >
      <span className="home-doctor__index">0{index + 1}</span>
      <div className="home-doctor__portrait-wrap">
        <div className="home-doctor__portrait">
          <DoctorPortrait doctor={doctor} className="home-doctor__portrait" />
        </div>
      </div>
      <div className="home-doctor__content">
        <p className="eyebrow">{doctor.title}</p>
        <h3 className="home-doctor__name">{doctor.name}</h3>
        <p className="home-doctor__bio">{doctor.focus}</p>
        <div className="home-doctor__details">
          <div className="home-doctor__hours">
            <strong>Consultation hours</strong>
            <span>Mon–Sat / {doctor.hours}</span>
          </div>
          <div className="home-doctor__chips" aria-label="Credentials">
            {doctor.credentials.map((credential) => (
              <span key={credential}>{credential}</span>
            ))}
          </div>
          <span className="home-doctor__profile-link" aria-hidden="true">
            View profile
            <span aria-hidden="true">↗</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
