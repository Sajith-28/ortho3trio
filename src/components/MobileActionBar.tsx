import { contact, getWhatsAppHref } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Icon from './Icon';
import SectionLink from './SectionLink';
import WhatsAppIcon from './WhatsAppIcon';

export default function MobileActionBar() {
  return <nav className="mobile-action-bar" aria-label="Quick contact actions">
    <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-bar' })}><Icon name="phone" />Call</a>
    <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-bar' })}><WhatsAppIcon className="whatsapp-mark" />WhatsApp</a>
    <SectionLink to="/contact" section="appointment-form"><Icon name="calendar" />Book</SectionLink>
  </nav>;
}
