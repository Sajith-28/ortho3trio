import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import DoctorPortrait from '../components/DoctorPortrait';
import Container from '../components/Container';
import Icon from '../components/Icon';
import PrimaryButton from '../components/PrimaryButton';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionLink from '../components/SectionLink';
import ServiceImageNote from '../components/ServiceImageNote';
import { contact, directionsHref } from '../content/contact';
import { areaProblems, areaRegions, serviceGuides, visitSteps, type GuideStep } from '../content/guides';
import { trackEvent } from '../motion/analytics';
import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';

type Doctor = (typeof doctorProfiles)[number];
type IntroMedia = { src: string; srcSet?: string; alt: string; aiGenerated?: boolean };
type Crumb = { label: string; to: string; section?: string };

const base = import.meta.env.BASE_URL;
const allServices = serviceCategories.flatMap((category) =>
  category.procedures.map((procedure) => ({ ...procedure, category, lead: category.lead })),
);
const servicesLedBy = (doctor: Doctor) => allServices.filter((service) => service.lead.slug === doctor.slug);

function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="page-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item) => (
          <li key={item.label}>
            {item.section ? <SectionLink to={item.to} section={item.section}>{item.label}</SectionLink> : <Link to={item.to}>{item.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function PageIntro({ eyebrow, title, summary, media, crumbs, children }: {
  eyebrow: string;
  title: string;
  summary?: string;
  media?: IntroMedia;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <header className={`page-intro${media ? ' page-intro--media' : ''}`}>
      <div className="page-intro__copy">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {summary && <p className="page-intro__summary">{summary}</p>}
        {children && <div className="page-actions">{children}</div>}
      </div>
      {media && (
        <Reveal as="figure" variant="clip" className="page-intro__media" delay={0.18} duration={1.1}>
          <img
            src={media.src}
            srcSet={media.srcSet}
            sizes="(max-width: 900px) calc(100vw - 32px), 560px"
            alt={media.alt}
            width={1200}
            height={750}
            loading="eager"
            {...{ fetchpriority: 'high' }}
            decoding="async"
          />
          {media.aiGenerated && <ServiceImageNote />}
        </Reveal>
      )}
    </header>
  );
}

/** A numbered page band: marker and heading on the left, content on the right. */
function PageSection({ id, number, eyebrow, title, intro, children, className = '' }: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`page-section${className ? ` ${className}` : ''}`} id={id} aria-labelledby={`${id}-title`}>
      <Reveal className="page-section__head" duration={0.8}>
        <p className="section-marker"><span>{number}</span>{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </Reveal>
      <div className="page-section__body">{children}</div>
    </section>
  );
}

function CallLink({ placement }: { placement: string }) {
  return (
    <a className="btn-secondary" href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement })}>
      <Icon name="phone" />
      Call {contact.phone}
    </a>
  );
}

/** Closing dark band shared by the content pages. */
function HelpBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="help-band" aria-labelledby="help-band-title">
      <div className="help-band__inner">
        <div>
          <p className="eyebrow">Not sure where to start?</p>
          <h2 id="help-band-title">{title}</h2>
        </div>
        <div className="help-band__copy">
          <p>{text}</p>
          <div className="page-actions">
            <PrimaryButton to="/contact">Contact the clinic <Icon name="arrow" className="cta-icon" /></PrimaryButton>
            <a className="btn-secondary btn-secondary--on-dark" href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'help-band' })}>
              <Icon name="phone" />
              {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FocusList({ items }: { items: readonly string[] }) {
  return (
    <ul className="focus-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Numbered steps, one per row. */
function StepList({ steps }: { steps: readonly GuideStep[] }) {
  return (
    <ol className="principle-list principle-list--single">
      {steps.map((step, index) => (
        <Reveal as="li" key={step.title} delay={index * 0.06} duration={0.8}>
          <span className="principle-list__number">{`0${index + 1}`}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

const principles = [
  { title: 'Sub-specialist care', text: 'Each surgeon concentrates on one area: sports injury and arthroscopy, spine, or joint replacement and trauma. You see the surgeon whose work matches your problem.' },
  { title: 'Shared review', text: 'When a problem crosses specialties, the surgeons review it together and agree one plan.' },
  { title: 'Hospital support in one place', text: 'Imaging, anaesthesia, physiotherapy and inpatient care are coordinated within Dr. Rela Institute & Medical Centre, Chromepet.' },
  { title: 'Evidence first', text: 'Not every problem needs surgery. Options are discussed after an assessment, based on current evidence.' },
  { title: 'Plain language', text: 'Your surgeon explains the diagnosis, the options and what recovery may involve, so you can make an informed choice.' },
  { title: 'Second opinions welcome', text: 'If you have already been advised to have treatment elsewhere, bring your reports and imaging and the surgeon will review them with you.' },
] as const;

export function AboutPage() {
  useSEO({
    title: 'About Ortho3Trio | Orthopaedic specialists in Chromepet',
    description: 'Meet the three orthopaedic surgeons and learn how Ortho3Trio coordinates specialist care at Dr. Rela Institute & Medical Centre in Chromepet.',
    path: '/about',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
  });
  return (
    <Container className="content-page about-page">
      <PageIntro
        eyebrow="About Ortho3Trio"
        title="Three orthopaedic specialists. One clinic in Chromepet."
        summary="Ortho3Trio is a practice of three senior orthopaedic surgeons at Dr. Rela Institute & Medical Centre. Each leads one area of care, and they review overlapping cases together."
        media={{
          src: `${base}images/practice/ortho3trio-team-wide-1200.webp`,
          srcSet: `${base}images/practice/ortho3trio-team-wide-640.webp 640w, ${base}images/practice/ortho3trio-team-wide-1200.webp 1200w`,
          alt: 'The three Ortho3Trio surgeons in blue scrubs with Dr. Rela Institute & Medical Centre behind them.',
        }}
      >
        <PrimaryButton to="/contact">Book an appointment <Icon name="arrow" className="cta-icon" /></PrimaryButton>
        <a className="btn-secondary" href="#specialists">Meet the specialists <Icon name="arrowDown" /></a>
      </PageIntro>

      <PageSection
        id="how-we-work"
        number="01"
        eyebrow="How we work"
        title="One clinic, three areas of focus."
        intro="Care should fit the life you want to return to. That starts with seeing the right specialist."
      >
        <ol className="principle-list">
          {principles.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 0.06} duration={0.8}>
              <span className="principle-list__number">{`0${index + 1}`}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </PageSection>

      <PageSection
        id="what-we-treat"
        className="page-section--stacked"
        number="02"
        eyebrow="What we treat"
        title="Three areas of orthopaedic care."
        intro="Find the area that matches your problem. Each one is led by the surgeon who specialises in it."
      >
        <ol className="area-list">
          {serviceCategories.map((category, index) => (
            <Reveal as="li" className="area-list__item" key={category.slug} delay={index * 0.08} duration={0.8}>
              <span className="principle-list__number">{category.number}</span>
              <h3>
                <SectionLink to="/services" section={`service-category-${category.number}`}>{category.name}</SectionLink>
              </h3>
              <p className="area-list__regions">{areaRegions[category.slug]}</p>
              <p>{category.summary}</p>
              <p className="area-list__label" id={`area-problems-${category.number}`}>Common problems</p>
              <ul className="focus-list" aria-labelledby={`area-problems-${category.number}`}>
                {(areaProblems[category.slug] ?? []).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="area-list__lead">
                Led by <Link to={`/specialists/${category.lead.slug}`}>{category.lead.name}</Link>
              </p>
            </Reveal>
          ))}
        </ol>
      </PageSection>

      <PageSection
        id="specialists"
        className="page-section--stacked"
        number="03"
        eyebrow="The specialists"
        title="Who you will see."
        intro="Each surgeon leads a defined area of orthopaedic care. Consultations are Monday to Saturday."
      >
        <div className="doctor-rows">
          {doctorProfiles.map((doctor) => (
            <Reveal as="article" className="doctor-row" key={doctor.slug} duration={0.8} aria-labelledby={`doctor-${doctor.slug}`}>
              <Link className="doctor-row__portrait" to={`/specialists/${doctor.slug}`} tabIndex={-1} aria-hidden="true">
                <Reveal as="div" variant="clip" className="media-reveal" delay={0.1} duration={1.1}>
                  <DoctorPortrait className="portrait-frame" doctor={doctor} />
                </Reveal>
              </Link>
              <div className="doctor-row__main">
                <p className="eyebrow">{doctor.title}</p>
                <h3 id={`doctor-${doctor.slug}`}>
                  <Link to={`/specialists/${doctor.slug}`}>{doctor.name}</Link>
                </h3>
                <p className="doctor-row__summary">{doctor.summary}</p>
                <FocusList items={doctor.treatmentFocus} />
              </div>
              <div className="doctor-row__meta">
                <dl>
                  <div>
                    <dt>Qualifications</dt>
                    <dd>{doctor.credentials.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt>Consultation hours</dt>
                    <dd>Mon–Sat, {doctor.hours}</dd>
                  </div>
                </dl>
                <div className="doctor-row__links">
                  <Link className="arrow-link" to={`/specialists/${doctor.slug}`}>
                    View full profile <Icon name="arrow" />
                  </Link>
                  <Link className="arrow-link" to={`/contact?doctor=${doctor.slug}`}>
                    Book with {doctor.name} <Icon name="arrow" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="your-visit"
        number="04"
        eyebrow="Your visit"
        title="What happens when you come in."
        intro="You are seen at Dr. Rela Institute & Medical Centre, Chromepet, where tests, treatment and physiotherapy are also coordinated."
      >
        <StepList steps={visitSteps} />
        <dl className="fact-grid">
          <div>
            <dt>Address</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>Clinic hours</dt>
            <dd>{contact.hours}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'about-visit' })}>{contact.phone}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </div>
        </dl>
        <div className="fact-grid__links">
          <a className="arrow-link" href={directionsHref} target="_blank" rel="noopener noreferrer">
            Get directions <Icon name="arrow" />
          </a>
          <Link className="arrow-link" to="/contact">
            Request an appointment <Icon name="arrow" />
          </Link>
        </div>
      </PageSection>

      <HelpBand
        title="The clinic team can direct your enquiry."
        text="Describe your symptoms when you call or send a request, and the team will match you with the right specialist."
      />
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
    noindex: !doctor,
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, ...(doctor ? [{ name: doctor.name, path: `/specialists/${doctor.slug}` }] : [])])],
  });
  if (!doctor) return <NotFoundPage />;
  const services = servicesLedBy(doctor);
  const others = doctorProfiles.filter((profile) => profile.slug !== doctor.slug);
  return (
    <Container as="article" className="content-page profile-page">
      <PageIntro
        crumbs={[{ label: 'About', to: '/about' }, { label: 'Specialists', to: '/about', section: 'specialists' }]}
        eyebrow={doctor.title}
        title={doctor.name}
        summary={doctor.summary}
      />
      <div className="profile-layout">
        <aside className="profile-card" aria-label={`${doctor.name} consultation details`}>
          <DoctorPortrait className="portrait-frame profile-card__portrait" doctor={doctor} />
          <dl className="profile-card__facts">
            <div>
              <dt>Consultation hours</dt>
              <dd><strong>Monday–Saturday</strong>{doctor.hours}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Dr. Rela Institute &amp; Medical Centre, Chromepet, Chennai</dd>
            </div>
          </dl>
          <PrimaryButton className="profile-card__book" to={`/contact?doctor=${doctor.slug}`}>
            Book an appointment <Icon name="arrow" className="cta-icon" />
          </PrimaryButton>
          <CallLink placement="profile" />
        </aside>

        <div className="profile-body">
          <Reveal as="section" className="profile-block" aria-labelledby="profile-focus">
            <h2 id="profile-focus">Treatment focus</h2>
            <FocusList items={doctor.treatmentFocus} />
          </Reveal>
          <Reveal as="section" className="profile-block" aria-labelledby="profile-role">
            <h2 id="profile-role">Current role</h2>
            <p>{doctor.role}</p>
          </Reveal>
          <Reveal as="section" className="profile-block" aria-labelledby="profile-credentials">
            <h2 id="profile-credentials">Qualifications</h2>
            <ul className="credential-chips">
              {doctor.credentials.map((credential) => <li key={credential}>{credential}</li>)}
            </ul>
          </Reveal>
          <Reveal as="section" className="profile-block" aria-labelledby="profile-experience">
            <h2 id="profile-experience">Experience and memberships</h2>
            <ul className="plain-list">
              {doctor.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
            <p className="fine-print">Profile details are presented as supplied by the practice and are awaiting clinic confirmation.</p>
          </Reveal>
          {services.length > 0 && (
            <Reveal as="section" className="profile-block" aria-labelledby="profile-services">
              <h2 id="profile-services">Services led</h2>
              <ul className="link-list">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>
                      <span>
                        <strong>{service.name}</strong>
                        <small>{service.summary}</small>
                      </span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>

      <nav className="related-band" aria-labelledby="other-specialists">
        <h2 id="other-specialists">Other specialists</h2>
        <ul className="link-list link-list--split">
          {others.map((profile) => (
            <li key={profile.slug}>
              <Link to={`/specialists/${profile.slug}`}>
                <span>
                  <strong>{profile.name}</strong>
                  <small>{profile.title}</small>
                </span>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}

/** Tracks which service category is in view, for the sticky contents list. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const categoryIds = serviceCategories.map((category) => `service-category-${category.number}`);

export function ServicesPage() {
  const active = useActiveSection(categoryIds);
  useSEO({
    title: 'Orthopaedic Services | Ortho3Trio Chromepet',
    description: 'Explore sports injury and arthroscopy, spine care and surgery, and joint replacement and trauma services at Ortho3Trio in Chromepet.',
    path: '/services',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])],
  });
  const heroImage = `${base}images/services/orthopaedic-consultation`;
  return (
    <Container className="content-page services-page">
      <PageIntro
        eyebrow="Services"
        title="Six services across three specialties."
        summary="Each service is led by the surgeon who specialises in it. Choose an area to see what it covers and who you will see."
        media={{
          src: `${heroImage}.webp`,
          srcSet: `${heroImage}-800.webp 800w, ${heroImage}.webp 1200w`,
          alt: 'Orthopaedic specialist explaining a knee joint model to a patient in a bright consultation room.',
          aiGenerated: true,
        }}
      />
      <div className="services-index">
        <nav className="services-index__nav" aria-label="Service areas">
          <p className="eyebrow">Service areas</p>
          <ol>
            {serviceCategories.map((category, index) => (
              <li key={category.number}>
                <a href={`#${categoryIds[index]}`} aria-current={active === categoryIds[index] ? 'true' : undefined}>
                  <span>{category.number}</span>
                  {category.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="services-index__list">
          {serviceCategories.map((category, categoryIndex) => (
            <section className="service-area" id={categoryIds[categoryIndex]} key={category.number} aria-labelledby={`service-area-${category.number}`}>
              <Reveal as="header" className="service-area__head" duration={0.8}>
                <p className="section-marker"><span>{category.number}</span>Service area</p>
                <h2 id={`service-area-${category.number}`}>{category.name}</h2>
                <p>{category.summary}</p>
                <p className="service-area__problems">
                  <strong>Common problems:</strong> {(areaProblems[category.slug] ?? []).join(' · ')}
                </p>
                <Link className="lead-chip" to={`/specialists/${category.lead.slug}`}>
                  <DoctorPortrait className="lead-chip__portrait" doctor={category.lead} />
                  <span>
                    <small>Lead surgeon</small>
                    <strong>{category.lead.name}</strong>
                  </span>
                </Link>
              </Reveal>
              <ol className="service-rows">
                {category.procedures.map((procedure, index) => (
                  <Reveal as="li" className="service-row" key={procedure.slug} delay={index * 0.12} duration={0.8}>
                    <Link className="service-row__media" to={`/services/${procedure.slug}`} tabIndex={-1} aria-hidden="true">
                      <Reveal as="div" variant="clip" className="media-reveal" delay={0.12} duration={1.1}>
                      <img
                        src={procedure.image}
                        srcSet={procedure.imageSrcSet}
                        sizes="(max-width: 700px) calc(100vw - 32px), 260px"
                        alt=""
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                      />
                      <ServiceImageNote />
                      </Reveal>
                    </Link>
                    <div className="service-row__body">
                      <span className="service-row__number">{category.number}.{index + 1}</span>
                      <h3><Link to={`/services/${procedure.slug}`}>{procedure.name}</Link></h3>
                      <p>{procedure.summary}</p>
                      <ul className="tag-list" aria-label={`${procedure.name} includes`}>
                        {procedure.includes.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <p className="service-row__audience"><strong>Who it is for:</strong> {procedure.audience}</p>
                      <Link className="arrow-link" to={`/services/${procedure.slug}`} aria-label={`About ${procedure.name}`}>
                        About this service <Icon name="arrow" />
                      </Link>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
      <HelpBand
        title="Not sure which service you need?"
        text="Tell the clinic about your symptoms and the team will direct you to the right specialist. Problems that cross specialties are reviewed by the surgeons together."
      />
    </Container>
  );
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = allServices.find((item) => item.slug === slug);
  useSEO({
    title: service ? `${service.name} | Ortho3Trio` : 'Service | Ortho3Trio',
    description: service ? `${service.summary} Ortho3Trio, Chromepet, Chennai.` : 'This service page is not available.',
    path: service ? `/services/${slug}` : '/services',
    noindex: !service,
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, ...(service ? [{ name: service.name, path: `/services/${slug}` }] : [])])],
  });
  if (!service) return <NotFoundPage />;
  const lead = service.lead;
  const guide = serviceGuides[service.slug];
  const related = allServices.filter((item) => item.category.slug === service.category.slug && item.slug !== service.slug);
  return (
    <Container as="article" className="content-page service-page">
      <PageIntro
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.category.name, to: '/services', section: `service-category-${service.category.number}` }]}
        eyebrow={service.category.name}
        title={service.name}
        summary={service.summary}
        media={{ src: service.image, srcSet: service.imageSrcSet, alt: service.imageAlt, aiGenerated: true }}
      >
        <PrimaryButton to={`/contact?doctor=${lead.slug}`}>Book with {lead.name} <Icon name="arrow" className="cta-icon" /></PrimaryButton>
      </PageIntro>

      <div className="service-layout">
        <div className="service-layout__main">
          {guide && (
            <Reveal as="section" className="profile-block" aria-labelledby="service-overview">
              <h2 id="service-overview">Overview</h2>
              <div className="prose">
                {guide.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Reveal>
          )}
          {guide && (
            <Reveal as="section" className="profile-block" aria-label="Problems and warning signs">
              <div className="guide-pair">
                <div>
                  <h2 id="service-conditions">{guide.conditionsTitle}</h2>
                  <FocusList items={guide.conditions} />
                </div>
                <div>
                  <h2 id="service-signs">{guide.signsTitle}</h2>
                  <FocusList items={guide.signs} />
                </div>
              </div>
              {guide.urgent && (
                <aside className="notice notice--urgent" aria-label="When to seek emergency care">
                  <strong>When to seek emergency care</strong>
                  <p>{guide.urgent}</p>
                </aside>
              )}
            </Reveal>
          )}
          <Reveal as="section" className="profile-block" aria-label="Service scope">
            <div className="guide-pair">
              <div>
                <h2 id="service-includes">What this service includes</h2>
                <FocusList items={service.includes} />
              </div>
              <div>
                <h2 id="service-audience">Who it is for</h2>
                <p>{service.audience}</p>
                {'note' in service && <p className="fine-print">{service.note}</p>}
              </div>
            </div>
          </Reveal>
          {guide && (
            <Reveal as="section" className="profile-block" aria-labelledby="service-steps">
              <h2 id="service-steps">What to expect</h2>
              <StepList steps={guide.steps} />
            </Reveal>
          )}
          {guide && (
            <Reveal as="section" className="profile-block" aria-label="Preparing for your appointment">
              <div className="guide-pair">
                <div>
                  <h2 id="service-prepare">What to bring</h2>
                  <FocusList items={guide.prepare} />
                </div>
                <div>
                  <h2 id="service-questions">Questions to ask your surgeon</h2>
                  <FocusList items={guide.questions} />
                </div>
              </div>
            </Reveal>
          )}
          <aside className="notice" aria-label="Clinical assessment">
            <strong>Clinical assessment comes first</strong>
            <p>This page is general information. The right option depends on an individual assessment, and your surgeon will explain what may be suitable for you. Outcomes vary.</p>
          </aside>
        </div>

        <aside className="profile-card" aria-labelledby="service-lead">
          <p className="eyebrow">Lead surgeon</p>
          <div className="profile-card__person">
            <DoctorPortrait className="lead-chip__portrait lead-chip__portrait--large" doctor={lead} />
            <div>
              <h2 id="service-lead">{lead.name}</h2>
              <p>{lead.title}</p>
            </div>
          </div>
          <p className="profile-card__summary">{lead.summary}</p>
          <dl className="profile-card__facts">
            <div>
              <dt>Consultation hours</dt>
              <dd>Mon–Sat, {lead.hours}</dd>
            </div>
          </dl>
          <PrimaryButton className="profile-card__book" to={`/contact?doctor=${lead.slug}`}>
            Book an appointment <Icon name="arrow" className="cta-icon" />
          </PrimaryButton>
          <Link className="arrow-link" to={`/specialists/${lead.slug}`}>
            Read full profile <Icon name="arrow" />
          </Link>
        </aside>
      </div>

      <nav className="related-band" aria-labelledby="related-services">
        <h2 id="related-services">Also in {service.category.name}</h2>
        <ul className="link-list link-list--split">
          {related.map((item) => (
            <li key={item.slug}>
              <Link to={`/services/${item.slug}`}>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.summary}</small>
                </span>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
          <li>
            <Link to="/services">
              <span>
                <strong>All services</strong>
                <small>Sports injury, spine, and joint replacement and trauma.</small>
              </span>
              <Icon name="arrow" />
            </Link>
          </li>
        </ul>
      </nav>
    </Container>
  );
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' | 'medical-disclaimer' }) {
  const data = {
    privacy: { title: 'Privacy Policy', description: 'How appointment enquiry information is handled on this Ortho3Trio website.' },
    terms: { title: 'Terms of Service', description: 'Terms for using the Ortho3Trio website.' },
    'medical-disclaimer': { title: 'Medical Disclaimer', description: 'General information and limitations of the information on this website.' },
  }[kind];
  useSEO({ title: `${data.title} | Ortho3Trio`, description: data.description, path: `/${kind}` });
  return (
    <Container as="article" className="content-page legal-copy">
      <PageIntro eyebrow="Clinic information" title={data.title} summary={data.description} />
      {kind === 'privacy' && (
        <>
          <h2>Who this policy is for</h2>
          <p>This policy covers the Ortho3Trio website. Ortho3Trio surgeons consult at Dr. Rela Institute &amp; Medical Centre, {contact.address}.</p>
          <h2>Information you choose to send</h2>
          <p>The appointment forms ask for your name and phone number. Depending on the form, they may also ask for your age, email address, preferred doctor, preferred date and time, and a short description of your concern. Please leave out details you do not want to share in writing. You can call the clinic instead.</p>
          <h2>How your request reaches the clinic</h2>
          {import.meta.env.VITE_FORM_ENDPOINT
            ? <p>When you submit a form, your details are sent to the clinic&rsquo;s appointment service. If that fails, WhatsApp opens with the details ready to review, and nothing is sent there until you press Send.</p>
            : <p>When you submit a form, WhatsApp opens with your details written into a message to the clinic. This website does not store them, and nothing reaches the clinic until you press Send. WhatsApp&rsquo;s own privacy policy applies to messages sent there.</p>}
          <h2>How it is used</h2>
          <p>Your details are used to reply to your enquiry and arrange an appointment. This website does not send them to advertising platforms.</p>
          <h2>Cookies, analytics and advertising</h2>
          <p>This website does not use advertising pixels or analytics cookies. It saves one setting in your browser: your choice to reduce motion. The map is provided by Google, which may set its own cookies and receive your IP address when the map loads.</p>
          <h2>Your choices</h2>
          <p>To ask what information the clinic holds about you, to correct it or to ask for it to be deleted, call <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>.</p>
        </>
      )}
      {kind === 'terms' && (
        <>
          <h2>Website information</h2>
          <p>This website provides general information about Ortho3Trio and its services. Use of the website does not establish a doctor-patient relationship. Appointment availability and service details are subject to confirmation by the clinic.</p>
          <h2>Acceptable use</h2>
          <p>Use the website lawfully and do not rely on it as a substitute for a medical examination or urgent care. Contact the clinic if you need help arranging an appointment.</p>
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
  useSEO({ title: 'Page not found | Ortho3Trio', description: 'This page is not available. Return to Ortho3Trio home or contact the clinic.', path: '/404', noindex: true });
  return (
    <Section spacing="none" className="not-found-section">
      <Container className="not-found">
        <p className="eyebrow">404 / Page not found</p>
        <h1>This page isn't available.</h1>
        <p>Return to the Ortho3Trio home page or contact the clinic for help.</p>
        <div className="page-actions">
          <PrimaryButton to="/">Return home <Icon name="arrow" className="cta-icon" /></PrimaryButton>
          <Link className="btn-secondary" to="/contact">Contact the clinic</Link>
        </div>
      </Container>
    </Section>
  );
}
