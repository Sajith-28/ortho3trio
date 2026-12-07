import { Link } from 'react-router-dom';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Icon from './Icon';

export default function MobileActionBar() {
  return <nav className="mobile-action-bar" aria-label="Quick contact actions">
    <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-bar' })}><Icon name="phone" />Call</a>
    <Link to="/contact#appointment-form" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-bar' })}><Icon name="message" />WhatsApp</Link>
    <Link to="/contact#appointment-form"><Icon name="calendar" />Book</Link>
  </nav>;
}
