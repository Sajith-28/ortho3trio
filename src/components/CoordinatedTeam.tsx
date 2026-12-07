import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorProfiles } from '../content/site';
import { useReducedMotion } from '../motion/useReducedMotion';
import Container from './Container';
import DoctorPortrait from './DoctorPortrait';
import Icon from './Icon';
import Section from './Section';

const steps = [
  { icon: 'care', title: 'Start with the concern', description: 'Start by understanding whether the concern relates to the spine, a ligament or a joint.' },
  { icon: 'joint', title: 'Meet the right surgeon', description: 'The clinic team can direct your enquiry to the relevant specialist.' },
  { icon: 'clipboard', title: 'Review together', description: 'When concerns overlap, the team can review a case together.' },
] as const;

export default function CoordinatedTeam() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [diagramVisible, setDiagramVisible] = useState(false);
  const { reducedMotion } = useReducedMotion();

  useEffect(() => {
    const node = diagramRef.current;
    if (!node || reducedMotion || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setDiagramVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return <Section spacing="standard" className="coordinated-team" aria-labelledby="coordinated-team-title">
    <Container>
      <div className="coordinated-team__feature">
        <div className="coordinated-team__copy">
          <p className="eyebrow">One coordinated team</p>
          <h2 id="coordinated-team-title">One team.<br /><span>One plan.</span></h2>
          <p>Ortho3Trio brings together specialists in spine care, arthroscopy and sports medicine, and joint replacement and trauma. When a concern overlaps, the team can review the case together.</p>
          <Link className="text-link" to="/about">About the practice <span aria-hidden="true">↗</span></Link>
        </div>
        <div ref={diagramRef} className={`care-diagram${diagramVisible || reducedMotion ? ' is-visible' : ''}`} aria-label="Three orthopaedic specialists connected through a joint case review">
          <svg className="care-diagram__connections" viewBox="0 0 600 340" preserveAspectRatio="none" aria-hidden="true">
            <path d="M105 88 C118 159 215 186 300 228" />
            <path d="M300 88 L300 222" />
            <path d="M495 88 C482 159 385 186 300 228" />
          </svg>
          {doctorProfiles.map((doctor, index) => <div className={`care-diagram__doctor care-diagram__doctor--${index + 1}`} key={doctor.slug}>
            <DoctorPortrait className="care-diagram__portrait" doctor={doctor} />
            <span className="care-diagram__doctor-name">{doctor.name.replace('Dr. ', 'Dr. ')}</span>
            <span className="care-diagram__doctor-focus">{doctor.title}</span>
          </div>)}
          <div className="care-diagram__center"><Icon name="joint" /><strong>Joint case<br />review</strong><span>When concerns overlap</span></div>
        </div>
      </div>
      <ol className="coordinated-steps">
        {steps.map((step, index) => <li className="coordinated-steps__item" key={step.title}>
          <div className="coordinated-steps__marker"><Icon name={step.icon} /><span>0{index + 1}</span></div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>)}
      </ol>
    </Container>
  </Section>;
}
