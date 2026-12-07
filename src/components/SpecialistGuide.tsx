import { useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorProfiles } from '../content/site';
import type { BodyArea } from '../content/bodyAreas';
import { trackEvent } from '../motion/analytics';
import Container from './Container';
import DoctorPortrait from './DoctorPortrait';
import Icon, { type IconName } from './Icon';
import Section from './Section';
import SectionHeader from './SectionHeader';

const areas: Record<BodyArea, { label: string; icon: IconName; slugs: readonly string[]; summary: string }> = {
  spine: { label: 'Back, neck and spine', icon: 'spine', slugs: ['parthasarathy-srinivasan'], summary: 'Choose a starting point for a spine consultation.' },
  shoulder: { label: 'Shoulder', icon: 'shoulder', slugs: ['prakash-ayyadurai', 'ashok-s-gavaskar'], summary: 'The clinic team can help direct a shoulder enquiry.' },
  hip: { label: 'Hip', icon: 'hip', slugs: ['ashok-s-gavaskar'], summary: 'Choose a starting point for a hip consultation.' },
  knee: { label: 'Knee', icon: 'knee', slugs: ['prakash-ayyadurai', 'ashok-s-gavaskar'], summary: 'The clinic team can help direct a knee enquiry.' },
  ankle: { label: 'Ankle and foot', icon: 'ankle', slugs: ['prakash-ayyadurai'], summary: 'Choose a starting point for an ankle or foot consultation.' },
};

export default function SpecialistGuide() {
  const [selected, setSelected] = useState<BodyArea | null>(null);
  const selectedDoctors = selected ? areas[selected].slugs.map((slug) => doctorProfiles.find((doctor) => doctor.slug === slug)).filter((doctor): doctor is (typeof doctorProfiles)[number] => Boolean(doctor)) : [];

  return <Section spacing="standard" className="specialist-guide" aria-labelledby="specialist-guide-title">
    <Container>
      <SectionHeader eyebrow="Specialist guide" title="Where would you like help?" id="specialist-guide-title" description="Choose an area to see a useful place to start. This guide is not a diagnosis; your surgeon will advise after assessment." />
      <div className="specialist-guide__layout">
        <div className="specialist-guide__areas" role="group" aria-label="Choose an area of concern">
          {(Object.keys(areas) as BodyArea[]).map((key, index) => <button type="button" className={`specialist-guide__area${selected === key ? ' is-selected' : ''}`} key={key} aria-pressed={selected === key} onClick={() => { setSelected(key); trackEvent('triage_use', { area: key }); }}>
            <span className="specialist-guide__area-index">0{index + 1}</span>
            <Icon name={areas[key].icon} />
            <span>{areas[key].label}</span>
            <span className="specialist-guide__area-arrow" aria-hidden="true">↗</span>
          </button>)}
        </div>
        <aside className="specialist-guide__panel" aria-live="polite" aria-labelledby="specialist-guide-panel-title">
          <p className="eyebrow">A useful place to start</p>
          {selected ? <>
            <h3 id="specialist-guide-panel-title">{areas[selected].label}</h3>
            <p>{areas[selected].summary}</p>
            <div className="specialist-guide__doctors">
              {selectedDoctors.map((doctor) => <article className="specialist-guide__doctor" key={doctor.slug}>
                <DoctorPortrait className="specialist-guide__portrait" doctor={doctor} />
                <div><strong>{doctor.name}</strong><span>{doctor.title}</span></div>
                <Link to={`/contact?doctor=${doctor.slug}&area=${selected}`}>Book with {doctor.name.split(' ')[1]} <span aria-hidden="true">↗</span></Link>
              </article>)}
            </div>
          </> : <>
            <h3 id="specialist-guide-panel-title">Not sure who to see?</h3>
            <p>Choose an area, or contact the clinic team and they can help direct your enquiry.</p>
            <div className="specialist-guide__team" aria-label="The three Ortho3Trio specialists">
              {doctorProfiles.map((doctor) => <span className="specialist-guide__team-doctor" key={doctor.slug}>
                <DoctorPortrait className="specialist-guide__team-portrait" doctor={doctor} />
                <span>{doctor.name}</span>
              </span>)}
            </div>
            <Link className="specialist-guide__contact" to="/contact">Contact the clinic <span aria-hidden="true">↗</span></Link>
          </>}
        </aside>
      </div>
    </Container>
  </Section>;
}
