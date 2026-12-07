import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { patientJourney } from '../content/site';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Timeline() {
  const { reducedMotion } = useReducedMotion();
  const stepsRef = useRef<HTMLOListElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    const node = stepsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !visibleRef.current) {
          visibleRef.current = true;
          node.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <Section spacing="standard" className="visit-timeline" aria-labelledby="visit-timeline-title">
      <Container>
        <SectionHeader
          eyebrow="Your visit"
          title="A clear path through care."
          id="visit-timeline-title"
          description="The clinic journey can vary by concern. Your doctor will explain which steps are appropriate for you."
        />
        <ol ref={stepsRef} className="visit-timeline__steps">
          {patientJourney.map((step) => (
            <li className="visit-timeline__step" key={step.number}>
              <span className="visit-timeline__number" aria-label={`Step ${step.number}`}>
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
