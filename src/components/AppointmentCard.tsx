import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { appointmentTimeSlots, clinicOpeningStatus, isOpenDay, todayInKolkata } from '../content/appointment';
import { contact, getWhatsAppHref } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Container from './Container';
import Icon from './Icon';
import Section from './Section';
import SectionLink from './SectionLink';
import WhatsAppIcon from './WhatsAppIcon';

type FormErrors = { name?: string; phone?: string; concern?: string; date?: string; time?: string; consent?: string };
type FormStatus = 'idle' | 'sending' | 'success' | 'error';
const clean = (value: string, limit: number) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, limit);

export default function AppointmentCard() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const submitting = useRef(false);
  const [openStatus, setOpenStatus] = useState(() => clinicOpeningStatus());
  const minDate = todayInKolkata();

  useEffect(() => {
    const update = () => setOpenStatus(clinicOpeningStatus());
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get('website') ?? '').trim()) return;
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const digits = phone.replace(/\D/g, '');
    const concern = String(data.get('concern') ?? '').trim();
    const preferredDate = String(data.get('preferredDate') ?? '').trim();
    const preferredTime = String(data.get('preferredTime') ?? '').trim();
    const consent = data.get('consent') === 'yes';
    const nextErrors: FormErrors = {};
    if (name.length < 2) nextErrors.name = 'Enter your full name.';
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) nextErrors.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
    if (!concern) nextErrors.concern = 'Choose an area, or select “Not sure”.';
    if (preferredDate && (preferredDate < minDate || !isOpenDay(preferredDate))) nextErrors.date = 'Choose a current or future Monday–Saturday date.';
    if (preferredTime && !appointmentTimeSlots.includes(preferredTime as (typeof appointmentTimeSlots)[number])) nextErrors.time = 'Choose one of the listed clinic time slots.';
    if (!consent) nextErrors.consent = 'Please agree to be contacted about this enquiry.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const payload = { name: clean(name, 100), phone: clean(phone, 30), concern, preferredDate, preferredTime, consent };
    const message = [
      'Hello, I would like to request an appointment with Ortho3Trio.',
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Area of concern: ${concern}`,
      preferredDate ? `Preferred date: ${preferredDate}` : '',
      preferredTime ? `Preferred time: ${preferredTime}` : '',
    ].filter(Boolean).join('\n');
    const url = getWhatsAppHref(message);
    setWhatsappUrl(url);
    setStatus('sending');
    submitting.current = true;
    setNotice('');
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Request failed');
        setStatus('success');
        setNotice('Thank you. The clinic team has received your request and will call you during working hours.');
      } else {
        setStatus('success');
        setNotice('Your appointment message is ready in WhatsApp. Review it there and press Send to contact the clinic.');
        window.open(url, '_blank', 'noopener,noreferrer');
        trackEvent('whatsapp_tap', { placement: 'quick-appointment' });
      }
      form.reset();
      trackEvent('form_submit', { status: endpoint ? 'success' : 'whatsapp' });
    } catch {
      setStatus('error');
      setNotice('We could not submit the request. You can still review and send the details in WhatsApp.');
      trackEvent('form_submit', { status: 'error' });
    } finally {
      submitting.current = false;
    }
  };

  return <Section spacing="standard" className="appointment-section" aria-labelledby="appointment-title" data-header-theme="dark">
    <Container>
      <div className="appointment-card">
        <div className="appointment-card__info">
          <p className="eyebrow">Appointments / Chromepet</p>
          <h2 id="appointment-title">Talk with the clinic team.</h2>
          <p className="appointment-card__intro">Call the clinic or send an appointment request. The team will call you to confirm during working hours.</p>
          <div className="appointment-card__contacts">
            <a href={`tel:${contact.phoneHref}`}><Icon name="phone" /><span><small>Call</small><strong>{contact.phone}</strong></span></a>
            <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="whatsapp-mark" /><span><small>WhatsApp</small><strong>Message the clinic</strong></span></a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer"><Icon name="pin" /><span><small>Visit</small><strong>No. 7, CLC Works Road</strong></span></a>
          </div>
          <div className="appointment-card__hours"><Icon name="clock" /><span>Mon–Sat / 9:00 AM–8:00 PM</span><span className={`appointment-card__open${openStatus.startsWith('Open') ? ' is-open' : ''}`}><i />{openStatus}<small>IST</small></span></div>
          <p className="appointment-card__note">We confirm appointment requests during working hours.</p>
        </div>
        <div className="appointment-card__form-wrap">
          <form className="quick-request" data-status={status} onSubmit={submit} noValidate>
            <div className="quick-request__heading"><p className="eyebrow">Quick request</p><p>Fields marked * are required.</p></div>
            <div className="quick-request__fields">
              <div className="quick-request__field"><label htmlFor="quick-name">Full name <b>*</b></label><input id="quick-name" name="name" autoComplete="name" maxLength={100} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'quick-name-error' : undefined} />{errors.name && <span className="quick-request__error" id="quick-name-error" role="alert">{errors.name}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-phone">Phone <b>*</b></label><input id="quick-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={16} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'quick-phone-error' : undefined} />{errors.phone && <span className="quick-request__error" id="quick-phone-error" role="alert">{errors.phone}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-concern">Area of concern <b>*</b></label><select id="quick-concern" name="concern" defaultValue="" required aria-invalid={Boolean(errors.concern)} aria-describedby={errors.concern ? 'quick-concern-error' : undefined}><option value="" disabled>Select an area</option><option>Spine</option><option>Shoulder</option><option>Hip</option><option>Knee</option><option>Ankle / foot</option><option>Not sure</option></select>{errors.concern && <span className="quick-request__error" id="quick-concern-error" role="alert">{errors.concern}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-date">Preferred date <small>Optional · Mon–Sat</small></label><input id="quick-date" name="preferredDate" type="date" min={minDate} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'quick-date-error' : undefined} />{errors.date && <span className="quick-request__error" id="quick-date-error" role="alert">{errors.date}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-time">Preferred time <small>Optional</small></label><select id="quick-time" name="preferredTime" defaultValue="" aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'quick-time-error' : undefined}><option value="">Select a time slot</option>{appointmentTimeSlots.map((slot) => <option key={slot}>{slot}</option>)}</select>{errors.time && <span className="quick-request__error" id="quick-time-error" role="alert">{errors.time}</span>}</div>
            </div>
            <label className="honeypot" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            <label className="quick-request__consent"><input type="checkbox" name="consent" value="yes" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'quick-consent-error' : undefined} /><span>I agree to be contacted about this appointment enquiry. See the <Link to="/privacy">privacy policy</Link>.</span></label>
            {errors.consent && <span className="quick-request__error" id="quick-consent-error" role="alert">{errors.consent}</span>}
            {notice && <p className={`quick-request__status${status === 'error' ? ' is-error' : ''}`} role="status" aria-live="polite">{status === 'success' && <Icon name="check" />}{notice}</p>}
            {status === 'error' && whatsappUrl && <a className="quick-request__whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="whatsapp-mark" /> Continue in WhatsApp</a>}
            <button className="quick-request__submit" type="submit" disabled={status === 'sending'} data-status={status}>
              <span className="quick-request__submit-label">{status === 'sending' ? 'Sending request…' : status === 'success' ? 'Send another request' : 'Request an appointment'}</span>
              <Icon name={status === 'sending' ? 'loader' : status === 'success' ? 'check' : 'arrow'} className={status === 'sending' ? 'is-spinning' : undefined} />
            </button>
            <p className="quick-request__full-link">Prefer the full form? <SectionLink to="/contact" section="appointment-form">Open contact page</SectionLink></p>
          </form>
        </div>
      </div>
    </Container>
  </Section>;
}
