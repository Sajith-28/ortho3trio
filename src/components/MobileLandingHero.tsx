import { contact } from '../content/contact';
import SectionLink from './SectionLink';

const base = `${import.meta.env.BASE_URL}images/landing/`;

export default function MobileLandingHero() {
  return (
    <section className="mobile-landing" aria-labelledby="mobile-landing-title">
      <div className="mobile-landing__banner">
        <picture>
          <source
            type="image/webp"
            srcSet={`${base}team-poster-mobile-480.webp 480w, ${base}team-poster-mobile-720.webp 720w, ${base}team-poster-mobile.webp 941w`}
            sizes="100vw"
          />
          <img
            src={`${base}team-poster-mobile.webp`}
            width="941"
            height="1672"
            alt="The three Ortho3Trio surgeons together in front of an illustration of Dr. Rela Institute & Medical Centre. The poster identifies spine, joints and trauma, arthroscopy and sports medicine."
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className="mobile-landing__content">
        <p className="mobile-landing__eyebrow">Orthopaedics · Chromepet, Chennai</p>
        <h1 id="mobile-landing-title">Orthopaedic care from three focused specialists.</h1>
        <p className="mobile-landing__intro">
          Meet the Ortho3Trio surgeons at Dr. Rela Institute &amp; Medical Centre.
        </p>
        <SectionLink className="mobile-landing__appointment" to="/contact" section="appointment-form">
          Book an appointment <span aria-hidden="true">↗</span>
        </SectionLink>

        <dl className="mobile-landing__details">
          <div>
            <dt>Clinic</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>Opening hours</dt>
            <dd>Mon–Sat, 9:00 AM–8:00 PM</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
