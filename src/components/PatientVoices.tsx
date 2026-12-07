import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { patientVoices } from '../content/patientVoices';
import { claims } from '../content/claims';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function PatientVoices() {
  const approvedVoices = patientVoices.filter((voice) =>
    voice.consentGiven && voice.clinicApproved && voice.reviewUrl && claims.some((claim) => claim.id === voice.claimId && claim.verified),
  );
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pointerX, setPointerX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef<{ x: number; index: number } | null>(null);

  const goTo = (index: number) => setActive((index + approvedVoices.length) % approvedVoices.length);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    startRef.current = { x: event.clientX, index: active };
  };
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!startRef.current || !isDragging) return;
    setPointerX(event.clientX - startRef.current.x);
  };
  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!startRef.current || !isDragging) return;
    const dx = event.clientX - startRef.current.x;
    if (Math.abs(dx) > 60) goTo(startRef.current.index + (dx < 0 ? 1 : -1));
    setIsDragging(false);
    setPointerX(0);
    startRef.current = null;
  };

  const slideWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const first = track.querySelector<HTMLElement>('.patient-voices__slide');
    if (!first) return 0;
    return first.getBoundingClientRect().width + 18; // gap
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    track.style.transform = `translateX(${-active * slideWidth() + pointerX}px)`;
  }, [active, pointerX, slideWidth]);

  if (!approvedVoices.length) return null;

  return (
    <Section spacing="standard" className="patient-voices" aria-labelledby="patient-voices-title">
      <Container>
        <SectionHeader
          eyebrow="Patient voices"
          title="Experiences shared with permission."
          id="patient-voices-title"
          description="Individual experiences vary. Outcomes vary by patient."
        />
        <div className="patient-voices__slider">
          <div
            ref={trackRef}
            className="patient-voices__track"
            role="region"
            aria-label="Patient testimonials"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(active - 1); }
              if (event.key === 'ArrowRight') { event.preventDefault(); goTo(active + 1); }
            }}
          >
            {approvedVoices.map((voice) => (
              <blockquote key={voice.claimId} className="patient-voices__slide">
                <p>“{voice.quote}”</p>
                <footer>
                  <cite>{voice.attribution}</cite>
                  <a href={voice.reviewUrl} target="_blank" rel="noopener noreferrer">View original review ↗</a>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="patient-voices__nav">
            <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous testimonial">
              <span aria-hidden="true">‹</span><span className="sr-only">Previous</span>
            </button>
            <button type="button" onClick={() => goTo(active + 1)} aria-label="Next testimonial">
              <span aria-hidden="true">›</span><span className="sr-only">Next</span>
            </button>
          </div>
          <div className="patient-voices__dots" role="tablist" aria-label="Choose a testimonial">
            {approvedVoices.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === active}
                onClick={() => goTo(index)}
                className={index === active ? 'is-active' : undefined}
              />
            ))}
          </div>
          <p className="patient-voices__note">Individual experiences vary. Outcomes vary by patient.</p>
        </div>
      </Container>
    </Section>
  );
}
