import { Link } from 'react-router-dom';
import { contact, getWhatsAppHref } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Icon from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

export default function MobileActionBar() {
  return <nav className="mobile-action-bar" aria-label="Quick contact actions">
    <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-bar' })}><Icon name="phone" />Call</a>
    <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-bar' })}><WhatsAppIcon className="whatsapp-mark" />WhatsApp</a>
    <Link to="/contact#appointment-form"><Icon name="calendar" />Book</Link>
  </nav>;
}
