import { Link } from 'react-router-dom';
import { useMotionRuntime } from '../motion/useMotionRuntime';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useMagnetic } from '../motion/useMagnetic';
import { useReveal } from '../motion/useReveal';
import { useSplitLines } from '../motion/useSplitLines';

export default function MotionTestPage() {
  const splitTitle = useSplitLines<HTMLHeadingElement>();
  const revealPanel = useReveal<HTMLElement>();
  const magneticButton = useMagnetic<HTMLAnchorElement>(0.22);
  const { ready, reducedMotion } = useMotionRuntime();
  const { preferenceSource } = useReducedMotion();

  return (
    <section className="motion-test" aria-labelledby="motion-test-title">
      <p className="eyebrow">Development route · motion systems</p>
      <h1 id="motion-test-title" ref={splitTitle} className="motion-test-title" style={{ viewTransitionName: 'route-heading' }}>
        Motion, with a clear off switch.
      </h1>
      <p className="motion-test-intro">
        This route exercises the scroll reveal, magnetic link, split line heading, route logo drop and shared title transition.
      </p>

      <div className={`motion-runtime-status${reducedMotion ? ' is-reduced' : ''}`} role="status" aria-live="polite">
        <span className="motion-status-dot" aria-hidden="true" />
        <span>
          Reduced motion is <strong>{reducedMotion ? 'on' : 'off'}</strong>. Scroll smoothing and reveal motion are {reducedMotion ? 'disabled' : ready ? 'ready' : 'loading'}.
          {' '}Preference: {preferenceSource}.
        </span>
      </div>

      <section ref={revealPanel} className="motion-reveal-panel" aria-labelledby="reveal-heading">
        <span className="motion-demo-index">01 / REVEAL</span>
        <h2 id="reveal-heading">Scroll into view</h2>
        <p>This block reveals once as it enters the viewport when reduced motion is off. The text remains visible when motion is reduced.</p>
      </section>

      <div className="motion-demo-actions">
        <a ref={magneticButton} className="motion-magnetic-link" href="/about">
          <span>Magnetic link · open About</span><span aria-hidden="true">↗</span>
        </a>
        <Link className="motion-route-link" to="/services">Open Services to check the page transition <span aria-hidden="true">↗</span></Link>
      </div>
      <p className="motion-test-note">Use the Reduce motion switch in the footer to confirm that Lenis, reveals and magnetic movement stop. The system preference can be restored there.</p>
    </section>
  );
}
