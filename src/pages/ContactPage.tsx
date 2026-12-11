import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { appointmentTimeSlots, clinicOpeningStatus, isOpenDay, todayInKolkata } from '../content/appointment';
import { contact, directionsHref as directions, getWhatsAppHref } from '../content/contact';
import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';
import ClinicMapDashboard from '../components/ClinicMapDashboard';
import Container from '../components/Container';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { trackEvent } from '../motion/analytics';

type Fields = {
  doctor: string;
  service: string;
  name: string;
  age: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'whatsapp';

const clean = (value: string, limit: number) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, limit);
const doctorSlugs = new Set<string>(doctorProfiles.map((doctor) => doctor.slug));
const errorOrder: (keyof Fields)[] = ['name', 'age', 'phone', 'email', 'date', 'time', 'consent'];

function emptyForm(doctor: string): Fields {
  return { doctor, service: '', name: '', age: '', phone: '', email: '', date: '', time: '', message: '', consent: false };
}

function validate(form: Fields): Errors {
  const errors: Errors = {};
  if (clean(form.name, 100).length < 2) errors.name = 'Enter your full name.';
  const age = Number(form.age);
  if (!Number.isInteger(age) || age < 1 || age > 120) errors.age = 'Enter an age between 1 and 120.';
  const digits = form.phone.replace(/\D/g, '');
  if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) errors.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address, or leave this blank.';
  if (form.date && (form.date < todayInKolkata() || !isOpenDay(form.date))) errors.date = 'Choose today or a later date, Monday to Saturday.';
  if (form.time && !appointmentTimeSlots.includes(form.time as (typeof appointmentTimeSlots)[number])) errors.time = 'Choose one of the listed time slots.';
  if (!form.consent) errors.consent = 'Please agree to be contacted about this enquiry.';
  return errors;
}

function whatsAppMessage(form: Fields) {
  const doctor = doctorProfiles.find((item) => item.slug === form.doctor)?.name ?? 'Not sure - please help me choose';
  const service = serviceCategories.find((item) => item.slug === form.service)?.name;
  return [
    "Hello, I'd like to request an appointment at Ortho3Trio.",
    `Name: ${clean(form.name, 100)}`,
    `Age: ${Number(form.age) || ''}`,
    `Phone: ${clean(form.phone, 30)}`,
    form.email ? `Email: ${clean(form.email, 120)}` : '',
    `Preferred doctor: ${doctor}`,
    service ? `Service: ${service}` : '',
    form.date ? `Preferred date: ${form.date}` : '',
    form.time ? `Preferred time: ${form.time}` : '',
    form.message ? `Message: ${clean(form.message, 500)}` : '',
  ].filter(Boolean).join('\n');
}

export default function ContactPage() {
  const [params] = useSearchParams();
  const requestedDoctor = params.get('doctor') ?? '';
  const initialDoctor = doctorSlugs.has(requestedDoctor) ? requestedDoctor : 'not-sure';
  const [form, setForm] = useState<Fields>(() => emptyForm(initialDoctor));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [openStatus, setOpenStatus] = useState(() => clinicOpeningStatus());
  const resultRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  const isOpen = openStatus.startsWith('Open');

  useSEO({
    title: 'Contact & appointments | Ortho3Trio Chromepet',
    description: 'Call, message or request an orthopaedic consultation or second opinion with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.',
    path: '/contact',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])],
  });

  useEffect(() => {
    const timer = window.setInterval(() => setOpenStatus(clinicOpeningStatus()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // A "Book with Dr. …" link can arrive while this page is already open.
  useEffect(() => {
    setForm((current) => ({ ...current, doctor: initialDoctor }));
  }, [initialDoctor]);

  useEffect(() => {
    if (status === 'sent' || status === 'whatsapp') resultRef.current?.focus();
  }, [status]);

  const update = (key: keyof Fields) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = event.target instanceof HTMLInputElement && event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const fieldProps = (key: keyof Fields) => ({
    id: `contact-${key}`,
    name: key,
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  });

  const errorFor = (key: keyof Fields) => errors[key] && (
    <span className="form-field__error" id={`contact-${key}-error`}>{errors[key]}</span>
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;
    if (String(new FormData(event.currentTarget).get('website') ?? '').trim()) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    const firstInvalid = errorOrder.find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const payload = {
      name: clean(form.name, 100),
      age: Number(form.age) || 0,
      phone: clean(form.phone, 30),
      email: clean(form.email, 120),
      doctor: form.doctor,
      location: '',
      date: form.date,
      time: form.time,
      area: form.service,
      message: clean(form.message, 500),
      consent: form.consent,
    };
    const url = getWhatsAppHref(whatsAppMessage(form));
    setWhatsAppUrl(url);
    setNotice('');
    submitting.current = true;
    setStatus('sending');

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (!endpoint) {
        window.open(url, '_blank', 'noopener,noreferrer');
        setStatus('whatsapp');
        trackEvent('whatsapp_tap', { placement: 'contact-form' });
        trackEvent('form_submit', { status: 'whatsapp' });
      } else {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Request failed');
        setStatus('sent');
        trackEvent('form_submit', { status: 'success' });
      }
    } catch {
      setNotice('The website could not confirm your request. Your details are ready in WhatsApp: review them there and press Send.');
      window.open(url, '_blank', 'noopener,noreferrer');
      setStatus('whatsapp');
      trackEvent('form_submit', { status: 'whatsapp_fallback' });
    } finally {
      submitting.current = false;
    }
  };

  const startAgain = () => {
    setForm(emptyForm(initialDoctor));
    setErrors({});
    setNotice('');
    setStatus('idle');
    window.requestAnimationFrame(() => document.getElementById('contact-name')?.focus());
  };

  const done = status === 'sent' || status === 'whatsapp';

  return (
    <Container className="content-page contact-layout">
      <header className="page-intro">
        <div className="page-intro__copy">
          <p className="eyebrow">Contact</p>
          <h1>Contact the clinic.</h1>
          <p className="page-intro__summary">Call, message or send an appointment request. The team will call you to confirm your appointment during working hours.</p>
        </div>
      </header>

      <ul className="contact-options" aria-label="Ways to contact the clinic">
        <Reveal as="li" duration={0.7}>
          <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'contact-options' })}>
            <Icon name="phone" />
            <span>
              <small>Call</small>
              <strong>{contact.phone}</strong>
              <span>Mon–Sat, 9:00 AM–8:00 PM</span>
            </span>
          </a>
        </Reveal>
        <Reveal as="li" delay={0.06} duration={0.7}>
          <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'contact-options' })}>
            <WhatsAppIcon className="whatsapp-mark" />
            <span>
              <small>WhatsApp</small>
              <strong>Message the clinic</strong>
              <span>Opens WhatsApp in a new tab</span>
            </span>
          </a>
        </Reveal>
        <Reveal as="li" delay={0.12} duration={0.7}>
          <a href={`mailto:${contact.email}`}>
            <Icon name="mail" />
            <span>
              <small>Email</small>
              <strong>{contact.email}</strong>
              <span>For non-urgent questions</span>
            </span>
          </a>
        </Reveal>
      </ul>

      <div className="contact-grid">
        <section className="contact-form" id="appointment-form" aria-labelledby="contact-form-title">
          <div className="contact-form__head">
            <h2 id="contact-form-title">Request an appointment</h2>
            <p>Fields marked <b aria-hidden="true">*</b><span className="sr-only">with an asterisk</span> are required. Not sure who to see? Leave the doctor as “Not sure” and the team will help.</p>
          </div>

          {done ? (
            <div className="form-result" ref={resultRef} tabIndex={-1} role="status">
              <Icon name="check" className="form-result__icon" />
              <h3>{status === 'sent' ? 'Thank you. Your request has been sent.' : 'Your message is ready in WhatsApp.'}</h3>
              <p>
                {status === 'sent'
                  ? 'The clinic team will call you to confirm your appointment during working hours.'
                  : notice || 'Review the message in WhatsApp and press Send to contact the clinic. If WhatsApp did not open, use the button below.'}
              </p>
              <div className="page-actions">
                {status === 'whatsapp' && (
                  <a className="btn-primary btn-primary--regular" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="whatsapp-mark" /> Open WhatsApp
                  </a>
                )}
                <button className="btn-secondary" type="button" onClick={startAgain}>Send another request</button>
              </div>
            </div>
          ) : (
            <form className="form-grid" onSubmit={submit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-doctor">Preferred doctor</label>
                <select {...fieldProps('doctor')} value={form.doctor} onChange={update('doctor')}>
                  <option value="not-sure">Not sure: help me choose</option>
                  {doctorProfiles.map((doctor) => (
                    <option key={doctor.slug} value={doctor.slug}>{doctor.name}, {doctor.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-service">Area of concern <small>Optional</small></label>
                <select {...fieldProps('service')} value={form.service} onChange={update('service')}>
                  <option value="">Not sure</option>
                  {serviceCategories.map((category) => (
                    <option key={category.slug} value={category.slug}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-field form-field--wide">
                <label htmlFor="contact-name">Full name <b aria-hidden="true">*</b></label>
                <input {...fieldProps('name')} autoComplete="name" maxLength={100} required value={form.name} onChange={update('name')} />
                {errorFor('name')}
              </div>
              <div className="form-field">
                <label htmlFor="contact-age">Age <b aria-hidden="true">*</b></label>
                <input {...fieldProps('age')} type="number" inputMode="numeric" min={1} max={120} required value={form.age} onChange={update('age')} />
                {errorFor('age')}
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Phone number <b aria-hidden="true">*</b></label>
                <input {...fieldProps('phone')} type="tel" autoComplete="tel" inputMode="tel" maxLength={16} required value={form.phone} onChange={update('phone')} />
                {errorFor('phone')}
              </div>
              <div className="form-field form-field--wide">
                <label htmlFor="contact-email">Email <small>Optional</small></label>
                <input {...fieldProps('email')} type="email" autoComplete="email" maxLength={120} value={form.email} onChange={update('email')} />
                {errorFor('email')}
              </div>
              <div className="form-field">
                <label htmlFor="contact-date">Preferred date <small>Optional · Mon–Sat</small></label>
                <input {...fieldProps('date')} type="date" min={todayInKolkata()} value={form.date} onChange={update('date')} />
                {errorFor('date')}
              </div>
              <div className="form-field">
                <label htmlFor="contact-time">Preferred time <small>Optional</small></label>
                <select {...fieldProps('time')} value={form.time} onChange={update('time')}>
                  <option value="">Any time</option>
                  {appointmentTimeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                </select>
                {errorFor('time')}
              </div>
              <div className="form-field form-field--wide">
                <label htmlFor="contact-message">Your concern <small>Optional</small></label>
                <textarea {...fieldProps('message')} rows={4} maxLength={500} placeholder="For example: knee pain after a fall, or a second opinion on a scan." value={form.message} onChange={update('message')} />
              </div>
              <label className="honeypot" aria-hidden="true">
                Leave this field empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <div className="form-field form-field--wide">
                <label className="form-check" htmlFor="contact-consent">
                  <input {...fieldProps('consent')} type="checkbox" checked={form.consent} onChange={update('consent')} />
                  <span>I agree to be contacted by the clinic about this appointment enquiry. See the <Link to="/privacy">privacy policy</Link>.</span>
                </label>
                {errorFor('consent')}
              </div>
              <div className="form-submit form-field--wide">
                <button className="btn-primary btn-primary--regular" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send request'}
                  <Icon name={status === 'sending' ? 'loader' : 'arrow'} className={`cta-icon${status === 'sending' ? ' is-spinning' : ''}`} />
                </button>
                <p>For urgent medical help, call the clinic or go to your nearest emergency department.</p>
              </div>
            </form>
          )}
        </section>

        <Reveal as="aside" className="visit-card" aria-labelledby="visit-card-title" delay={0.12} duration={0.8}>
          <h2 id="visit-card-title">Visit the clinic</h2>
          <p className={`open-status${isOpen ? ' is-open' : ''}`}><i aria-hidden="true" />{openStatus}<span>IST</span></p>
          <address>
            <strong>Dr. Rela Institute &amp; Medical Centre</strong>
            {contact.address}
          </address>
          <a className="arrow-link" href={directions} target="_blank" rel="noopener noreferrer">
            Get directions <Icon name="arrow" />
          </a>
          <dl className="hours-table">
            <div className="hours-table__row hours-table__row--clinic">
              <dt>Clinic hours</dt>
              <dd>Mon–Sat, 9:00 AM–8:00 PM</dd>
            </div>
            {doctorProfiles.map((doctor) => (
              <div className="hours-table__row" key={doctor.slug}>
                <dt>{doctor.name}</dt>
                <dd>{doctor.hours}</dd>
              </div>
            ))}
          </dl>
          <p className="visit-card__note">Bring previous scans and reports, a list of your current medicines and identification.</p>
        </Reveal>
      </div>

      <Reveal as="section" variant="fade" className="contact-location" id="clinic-location" aria-label="Clinic location map" duration={0.8}>
        <ClinicMapDashboard />
      </Reveal>
    </Container>
  );
}
