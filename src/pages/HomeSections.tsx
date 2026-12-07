import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';
import AppointmentCard from '../components/AppointmentCard';
import Container from '../components/Container';
import DoctorCard from '../components/DoctorCard';
import FaqSplit from '../components/FaqSplit';
import PatientVoices from '../components/PatientVoices';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import SymptomGuide from '../components/SymptomGuide';
import Timeline from '../components/Timeline';

function SpecialistProfiles() {
  return (
    <Section id="home-specialists" spacing="standard" className="home-specialists" aria-labelledby="home-specialists-title">
      <Container>
        <SectionHeader
          eyebrow="The specialists"
          title="Three specialists, distinct areas of focus."
          id="home-specialists-title"
          titleTabIndex={-1}
          description="Meet the surgeons at Dr. Rela Institute &amp; Medical Centre, Chromepet."
        />
        <Reveal variant="up" duration={0.7}>
          <div className="home-specialists__list">
            {doctorProfiles.map((doctor, index) => (
              <DoctorCard key={doctor.slug} doctor={doctor} index={index} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function ServicesOverview() {
  return (
    <Section spacing="standard" className="home-services" aria-labelledby="home-services-title">
      <Container>
        <SectionHeader
          eyebrow="Services"
          title="Specialist programmes across three disciplines."
          id="home-services-title"
          description="Explore the services listed by the practice, or contact the clinic if you are unsure where to begin."
          cta={{ label: 'View all services', to: '/services' }}
        />
        <Reveal variant="up" duration={0.7} delay={0.1}>
          <div className="home-services__list">
            {serviceCategories.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default function HomeSections() {
  useSEO({
    title: 'Ortho3Trio | Orthopaedic care in Chromepet',
    description: 'Meet three orthopaedic specialists at Dr. Rela Institute & Medical Centre, Chromepet, Chennai. Explore spine, sports injury, joint replacement and trauma services.',
    path: '/',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }])],
  });
  return <>
    <SpecialistProfiles />
    <ServicesOverview />
    <SymptomGuide />
    <Timeline />
    <PatientVoices />
    <FaqSplit />
    <AppointmentCard />
  </>;
}
