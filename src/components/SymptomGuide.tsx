import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import type { IconName } from './Icon';
import Icon from './Icon';
import Container from './Container';
import Reveal from './Reveal';
import Section from './Section';
import SectionHeader from './SectionHeader';
import SectionLink from './SectionLink';
import DoctorPortrait from './DoctorPortrait';
import { trackEvent } from '../motion/analytics';
import { doctorProfiles, serviceCategories } from '../content/site';

type Area = {
  key: string;
  label: string;
  icon: IconName;
  /** Index into doctorProfiles, or null to show the whole trio. */
  doctor: number | null;
  blurb: string;
};

const guide: Area[] = [
  { key: 'spine', label: 'Neck or back', icon: 'spine', doctor: 1, blurb: 'Disc pain, sciatica, spine deformity and fractures.' },
  { key: 'knee', label: 'Knee', icon: 'knee', doctor: 0, blurb: 'ACL or ligament injury, cartilage damage, sports injury.' },
  { key: 'shoulder', label: 'Shoulder', icon: 'shoulder', doctor: 0, blurb: 'Dislocations, rotator cuff tears and instability.' },
  { key: 'hip', label: 'Hip', icon: 'hip', doctor: 2, blurb: 'Hip pain, arthritis and replacement planning.' },
  { key: 'ankle', label: 'Ankle / foot', icon: 'ankle', doctor: 0, blurb: 'Sports injuries and ankle instability.' },
  { key: 'joint', label: 'Joint pain or a fall', icon: 'joint', doctor: 2, blurb: 'Worn joints, fractures and post-injury care.' },
  { key: 'unsure', label: 'Not sure', icon: 'care', doctor: null, blurb: 'Describe it in the request form — the team will direct you.' },
];

const activeClass = (selected: boolean) => (selected ? ' is-selected' : '');

export default function SymptomGuide() {
  const [areaKey, setAreaKey] = useState('knee');
  const [hasChangedArea, setHasChangedArea] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const area = guide.find((item) => item.key === areaKey) ?? guide[0];
  const doctor = area.doctor === null ? null : doctorProfiles[area.doctor];
  const service = area.doctor === null ? null : serviceCategories[area.doctor];

  const pick = (key: string) => {
    if (key === areaKey) return;
    setAreaKey(key);
    setHasChangedArea(true);
    trackEvent('triage_use', { area: key });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % guide.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + guide.length) % guide.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = guide.length - 1;
    else return;

    event.preventDefault();
    const nextItem = guide[nextIndex];
    pick(nextItem.key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <Section spacing="standard" className="symptom-guide" aria-labelledby="symptom-guide-title">
      <Container>
        <SectionHeader
          eyebrow="Not sure where to start?"
          title="Where does it hurt?"
          id="symptom-guide-title"
          description="Pick the area that bothers you to see the relevant specialist. This guide is not a diagnosis; your surgeon will advise after assessment."
        />
        <div className="symptom-guide__layout">
          <Reveal className="symptom-guide__areas" role="tablist" aria-label="Body areas" variant="fade">
            {guide.map((item, index) => (
              <button
                ref={(el) => { tabRefs.current[index] = el; }}
                key={item.key}
                id={`symptom-tab-${item.key}`}
                type="button"
                role="tab"
                aria-selected={areaKey === item.key}
                aria-controls="symptom-guide-panel"
                tabIndex={areaKey === item.key ? 0 : -1}
                className={`symptom-guide__area${activeClass(areaKey === item.key)}`}
                onClick={() => pick(item.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="symptom-guide__area-index">{String(index + 1).padStart(2, '0')}</span>
                <Icon name={item.icon} />
                <span>{item.label}</span>
                <Icon name="chevronRight" className="symptom-guide__area-arrow" />
              </button>
            ))}
          </Reveal>
          <Reveal className="symptom-guide__panel-wrap" variant="up" delay={0.1}>
            <div
              id="symptom-guide-panel"
              key={area.key}
              className={`symptom-guide__panel${hasChangedArea ? ' is-changing' : ''}`}
              role="tabpanel"
              aria-labelledby={`symptom-tab-${area.key}`}
              aria-live="polite"
            >
              <p className="eyebrow">{area.doctor === null ? 'The whole trio' : 'Your specialist'}</p>
              {doctor ? (
                <div className="symptom-guide__match">
                  <DoctorPortrait className="symptom-guide__portrait" doctor={doctor} />
                  <div className="symptom-guide__match-copy">
                    <h3>{doctor.name}</h3>
                    <p className="symptom-guide__match-title">{doctor.title}</p>
                    <p className="symptom-guide__match-blurb">{area.blurb}</p>
                    <p className="symptom-guide__match-hours"><strong>Consultation hours</strong><span>Mon–Sat / {doctor.hours}</span></p>
                    <div className="symptom-guide__match-actions">
                      <Link className="symptom-guide__cta" to={`/specialists/${doctor.slug}`}>View profile <span aria-hidden="true">↗</span></Link>
                      {service && <Link className="symptom-guide__cta symptom-guide__cta--ghost" to={`/services/${service.slug}`}>Explore service <span aria-hidden="true">↗</span></Link>}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="symptom-guide__match">
                  <div className="symptom-guide__trio">
                    {doctorProfiles.map((profile) => (
                      <DoctorPortrait key={profile.slug} className="symptom-guide__trio-portrait" doctor={profile} />
                    ))}
                  </div>
                  <div className="symptom-guide__match-copy">
                    <h3>The Ortho3Trio team</h3>
                    <p className="symptom-guide__match-title">Spine, sports injury &amp; joint replacement</p>
                    <p className="symptom-guide__match-blurb">{area.blurb}</p>
                    <div className="symptom-guide__match-actions">
                      <SectionLink className="symptom-guide__cta" to="/contact" section="appointment-form">Book an appointment <span aria-hidden="true">↗</span></SectionLink>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
