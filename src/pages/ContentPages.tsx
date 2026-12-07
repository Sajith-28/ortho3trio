import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import PracticeTeamImage from '../components/PracticeTeamImage';
import DoctorPortrait from '../components/DoctorPortrait';
import Container from '../components/Container';
import Section from '../components/Section';
import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';

type IntroMedia = {
  src: string;
  srcSet?: string;
  alt: string;
};

function PageIntro({ eyebrow, title, summary, media }: { eyebrow: string; title: string; summary: string; media?: IntroMedia }) {
  return (
    <header className={`editorial-intro${media ? ' editorial-intro--split' : ''}`}>
      <div className="editorial-intro__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{summary}</p>
      </div>
      {media && (
        <figure className="editorial-intro__media">
          <img
            src={media.src}
            srcSet={media.srcSet}
            sizes="(max-width: 900px) calc(100vw - 32px), 540px"
            alt={media.alt}
            width={1200}
            height={750}
            loading="eager"
            {...{ fetchpriority: 'high' }}
            decoding="async"
          />
        </figure>
      )}
    </header>
  );
}

export function AboutPage() {
  const differentiators = [
    'True sub-specialisation.',
    'Cross-consultation.',
    'Coordinated imaging, anaesthesia, physiotherapy and inpatient care at Rela Hospital, Chromepet.',
    'Evidence-first medicine.',
    'Plans explained in plain language.',
  ];
  useSEO({
    title: 'About Ortho3Trio | Orthopaedic specialists in Chromepet',
    description: 'Meet the three orthopaedic surgeons and learn how Ortho3Trio coordinates specialist care at Dr. Rela Institute & Medical Centre in Chromepet.',
    path: '/about',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
  });
  return (
    <Container className="editorial-page about-page">
      <PageIntro
        eyebrow="About Ortho3Trio"
        title="Orthopaedic care from three focused specialists."
        summary="Three senior surgeons formed Ortho3Trio at Dr. Rela Institute & Medical Centre. Each focuses on a defined area, with cross-consultation for cases that overlap."
        media={{
          src: `${import.meta.env.BASE_URL}images/practice/ortho3trio-team-wide-1200.webp`,
          srcSet: `${import.meta.env.BASE_URL}images/practice/ortho3trio-team-wide-640.webp 640w, ${import.meta.env.BASE_URL}images/practice/ortho3trio-team-wide-1200.webp 1200w`,
          alt: 'The three Ortho3Trio surgeons in blue scrubs with Dr. Rela Institute & Medical Centre behind them.',
        }}
      />
      <section className="about-statement dark-panel" aria-labelledby="about-statement-title">
        <p className="eyebrow">Our philosophy</p>
        <h2 id="about-statement-title">Care should fit the life you want to return to.</h2>
        <p>Orthopaedic care should not feel like a conveyor belt. Treatment should fit the patient's life and be delivered by the specialist best suited to the case.</p>
      </section>
      <section className="editorial-section" aria-labelledby="about-model-title">
        <div className="editorial-section__label">
          <p className="eyebrow">The model</p>
          <h2 id="about-model-title">A shared care setting.</h2>
        </div>
        <ol className="numbered-list">
          {differentiators.map((item, index) => (
            <li key={item}>
              <span>{`0${index + 1}`}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>
      <figure className="about-team-visual">
        <PracticeTeamImage className="about-team-visual__picture" alt="The three Ortho3Trio surgeons in blue scrubs with Dr. Rela Institute & Medical Centre behind them." />
        <figcaption>
          <span className="eyebrow">CHROMEPET / DR. RELA INSTITUTE &amp; MEDICAL CENTRE</span>
          <span>Three orthopaedic specialists working in one hospital setting.</span>
        </figcaption>
      </figure>
      <section className="editorial-section team-list" aria-labelledby="about-team-title">
        <div className="editorial-section__label">
          <p className="eyebrow">The specialists</p>
          <h2 id="about-team-title">Different disciplines, one place to begin.</h2>
        </div>
        {doctorProfiles.map((doctor, index) => (
          <article className={`team-feature team-feature--${index + 1}`} key={doctor.slug}>
            <div className="team-feature__index" aria-hidden="true">
              <span>{`0${index + 1}`}</span>
              <small>{doctor.title}</small>
            </div>
            <DoctorPortrait className="profile-portrait team-feature__portrait" doctor={doctor} />
            <div className="team-feature__copy">
              <h3>{doctor.name}</h3>
              <p>{doctor.focus}</p>
              <div className="credential-list">{doctor.credentials.map((credential) => <span key={credential}>{credential}</span>)}</div>
              <p className="team-feature__hours">Mon–Sat / {doctor.hours}</p>
              <Link className="text-link" to={`/specialists/${doctor.slug}`}>
                View profile <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
    </Container>
  );
}

export function SpecialistPage() {
  const { slug = '' } = useParams();
  const doctor = doctorProfiles.find((profile) => profile.slug === slug);
  useSEO({
    title: doctor ? `${doctor.name} | Ortho3Trio ${doctor.title}` : 'Specialist profile | Ortho3Trio',
    description: doctor ? `${doctor.name} sees patients at Dr. Rela Institute & Medical Centre, Chromepet. Read about areas of focus and consultation hours.` : 'This specialist profile is not available.',
    path: doctor ? `/specialists/${doctor.slug}` : '/specialists',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, ...(doctor ? [{ name: doctor.name, path: `/specialists/${doctor.slug}` }] : [])])],
  });
  if (!doctor) return <NotFoundPage />;
  return (
    <Container as="article" className="editorial-page specialist-page">
      <PageIntro eyebrow="Specialist profile" title={doctor.name} summary={doctor.title} />
      <div className="specialist-profile-layout">
        <aside className="specialist-profile-layout__schedule">
          <DoctorPortrait className="profile-portrait specialist-profile-layout__photo" doctor={doctor} />
          <p className="eyebrow">Consultation hours</p>
          <strong>Monday–Saturday</strong>
          <span>{doctor.hours}</span>
          <p>Dr. Rela Institute &amp; Medical Centre<br />Chromepet, Chennai</p>
        </aside>
        <div className="specialist-profile-layout__body">
          <section>
            <p className="eyebrow">Credentials</p>
            <ul className="credential-list credential-list--large">{doctor.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
          </section>
          <section>
            <p className="eyebrow">Role</p>
            <p>{doctor.role}</p>
          </section>
          <section>
            <p className="eyebrow">Areas of focus</p>
            <p>{doctor.focus}</p>
          </section>
          <section>
            <p className="eyebrow">Experience and achievements</p>
            <ul className="profile-achievements">{doctor.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
            <p className="claim-note">Profile details are presented as supplied by the practice and require clinic confirmation.</p>
          </section>
          <Link className="button-primary" to={`/contact?doctor=${doctor.slug}`}>
            Book with {doctor.name} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </Container>
  );
}

export function ServicesPage() {
  const [active, setActive] = useState(0);
  const sectionIds = serviceCategories.map((item) => `service-category-${item.number}`);
  useSEO({
    title: 'Orthopaedic Services | Ortho3Trio Chromepet',
    description: 'Explore sports injury and arthroscopy, spine care and surgery, and joint replacement and trauma services at Ortho3Trio in Chromepet.',
    path: '/services',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])],
  });
  const servicesHeroImageBase = `${import.meta.env.BASE_URL}images/services/orthopaedic-consultation`;
  return (
    <Container className="editorial-page services-page">
      <PageIntro
        eyebrow="Services"
        title="Specialist programmes across three disciplines."
        summary="Orthopaedic consultations across sports injury, spine care, joint replacement and trauma at one clinic."
        media={{
          src: `${servicesHeroImageBase}.webp`,
          srcSet: `${servicesHeroImageBase}-800.webp 800w, ${servicesHeroImageBase}.webp 1200w`,
          alt: 'Orthopaedic specialist discussing a joint treatment plan with a patient in a bright consultation room.',
        }}
      />
      <div className="services-layout">
        <aside className="services-sidebar" aria-label="Service categories">
          <p className="eyebrow">SERVICE AREAS</p>
          {serviceCategories.map((category, index) => (
            <a
              href={`#service-category-${category.number}`}
              className={active === index ? 'is-active' : ''}
              key={category.number}
              aria-current={active === index ? 'location' : undefined}
              onMouseEnter={() => setActive(index)}
            >
              <span>{category.number}</span>
              {category.name}
            </a>
          ))}
          <p>Each enquiry is matched with the relevant specialist for assessment.</p>
        </aside>
        <div className="services-categories">
          {serviceCategories.map((category, categoryIndex) => (
            <section className="service-category" id={sectionIds[categoryIndex]} key={category.number} onMouseEnter={() => setActive(categoryIndex)} aria-labelledby={`service-title-${category.number}`}>
              <p className="eyebrow">{category.number} / {category.name}</p>
              <h2 id={`service-title-${category.number}`}>{category.name}</h2>
              <p className="service-category__lead">Lead surgeon / <Link to={`/specialists/${category.lead.slug}`}>{category.lead.name}</Link></p>
              <ol className="procedure-list">
                {category.procedures.map((procedure, index) => (
                  <li key={procedure.slug} onMouseEnter={() => setActive(categoryIndex)}>
                    <Link className="procedure-list__media" to={`/services/${procedure.slug}`} aria-label={`View ${procedure.name}`}>
                      <img
                        src={procedure.image}
                        srcSet={procedure.imageSrcSet}
                        sizes="(max-width: 700px) calc(100vw - 32px), 240px"
                        alt={procedure.imageAlt}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="procedure-list__body">
                      <div className="procedure-list__meta">
                        <span className="procedure-list__number">{category.number}.{index + 1}</span>
                        <span className="procedure-list__region">{procedure.region}</span>
                      </div>
                      <h3><Link to={`/services/${procedure.slug}`}>{procedure.name}</Link></h3>
                      <p>{procedure.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link className="text-link" to={`/contact?doctor=${category.lead.slug}`}>
                Book with {category.lead.name} <span aria-hidden="true">↗</span>
              </Link>
            </section>
          ))}
        </div>
      </div>
      <section className="cross-specialty dark-panel">
        <p className="eyebrow">Across specialties</p>
        <h2>Injury crossing specialties?</h2>
        <p>Your case is reviewed jointly, in one facility, with one unified plan.</p>
        <Link className="button-light" to="/contact">
          Not sure which service you need? <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </Container>
  );
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = serviceCategories.flatMap((category) => category.procedures.map((procedure) => ({ ...procedure, category, lead: category.lead }))).find((item) => item.slug === slug);
  useSEO({
    title: service ? `${service.name} | Ortho3Trio` : 'Service | Ortho3Trio',
    description: service ? `${service.name} consultations at Ortho3Trio, Dr. Rela Institute & Medical Centre, Chromepet.` : 'This service page is not available.',
    path: service ? `/services/${slug}` : '/services',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, ...(service ? [{ name: service.name, path: `/services/${slug}` }] : [])])],
  });
  if (!service) return <NotFoundPage />;
  return (
    <Container as="article" className="editorial-page service-detail-page">
      <PageIntro eyebrow={service.category.name} title={service.name} summary={service.detail} />
      <div className="service-detail-layout">
        <figure className="service-detail-media">
          <img src={service.image} srcSet={service.imageSrcSet} sizes="(max-width: 900px) calc(100vw - 32px), 520px" alt={service.imageAlt} width={1200} height={750} loading="eager" decoding="async" />
        </figure>
        <div className="service-detail-specialist">
          <p className="eyebrow">Lead surgeon</p>
          <h2>{service.lead.name}</h2>
          <p>{service.lead.focus}</p>
          <Link className="text-link" to={`/specialists/${service.lead.slug}`}>
            Read specialist profile <span aria-hidden="true">↗</span>
          </Link>
          <div className="service-detail-note">
            <strong>Clinical assessment</strong>
            <p>The appropriate options depend on an individual assessment. Your surgeon will discuss what may be suitable for you.</p>
          </div>
          <Link className="button-primary" to={`/contact?doctor=${service.lead.slug}`}>
            Book with {service.lead.name} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <Link className="text-link" to="/services">
        ← Back to all services <span aria-hidden="true">↗</span>
      </Link>
    </Container>
  );
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' | 'medical-disclaimer' }) {
  const data = {
    privacy: { title: 'Privacy Policy', description: 'How appointment enquiry information is handled on this Ortho3Trio website.' },
    terms: { title: 'Terms of Service', description: 'Draft terms for use of the Ortho3Trio website.' },
    'medical-disclaimer': { title: 'Medical Disclaimer', description: 'General information and limitations of the information on this website.' },
  }[kind];
  useSEO({ title: `${data.title} | Ortho3Trio`, description: data.description, path: `/${kind}` });
  return (
    <Container as="article" className="editorial-page legal-page">
      <PageIntro eyebrow="Clinic information" title={data.title} summary="Draft: to be reviewed by the clinic." />
      <p className="draft-note">Draft: to be reviewed by the clinic.</p>
      {kind === 'privacy' && (
        <>
          <h2>Information you choose to send</h2>
          <p>Appointment enquiry details may include your name, age, phone number, email address, preferred doctor, location and a description of your concern. If configured, the website sends the form to the clinic's appointment endpoint. After submission, WhatsApp opens with those details prefilled in a message to the clinic. The message is not sent until you press Send in WhatsApp. If no endpoint is configured, WhatsApp is the available contact path.</p>
          <h2>Use and sharing</h2>
          <p>Information is intended to help the clinic respond to your enquiry. Do not include urgent or highly sensitive information in a website form. Contact the clinic directly by phone for time-sensitive matters. The clinic should confirm its retention, access and deletion practices before this draft is published.</p>
          <h2>Cookies and analytics</h2>
          <p>This site stores your reduced-motion preference in local storage. Optional analytics are disabled unless a measurement ID is configured.</p>
        </>
      )}
      {kind === 'terms' && (
        <>
          <h2>Website information</h2>
          <p>This website provides general information about Ortho3Trio and its services. Use of the website does not establish a doctor-patient relationship. Appointment availability and service details are subject to confirmation by the clinic.</p>
          <h2>Acceptable use</h2>
          <p>Use the website lawfully and do not rely on it as a substitute for a medical examination or urgent care. Contact the clinic if you need help arranging an appointment.</p>
          <h2>Updates</h2>
          <p>The clinic should review and approve these draft terms, including governing law and contact information, before publication.</p>
        </>
      )}
      {kind === 'medical-disclaimer' && (
        <>
          <h2>General information</h2>
          <p>Information on this site is general and does not replace an examination by a qualified doctor. Outcomes vary by patient.</p>
          <p>Only a qualified clinician who has assessed you can advise on a diagnosis, treatment options and expected recovery. Seek urgent medical attention for emergencies.</p>
        </>
      )}
    </Container>
  );
}

export function NotFoundPage() {
  useSEO({ title: 'Page not found | Ortho3Trio', description: 'This page is not available. Return to Ortho3Trio home or contact the clinic.', path: '/404' });
  return (
    <Section spacing="none" className="not-found-section">
      <Container className="not-found-page">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page isn't available.</h1>
        <p>Return to the Ortho3Trio home page or contact the clinic for help.</p>
        <Link className="button-primary" to="/">
          Return home <span aria-hidden="true">↗</span>
        </Link>
      </Container>
    </Section>
  );
}
