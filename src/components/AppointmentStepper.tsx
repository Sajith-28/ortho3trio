import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { appointmentTimeSlots, clinicOpeningStatus, isOpenDay, todayInKolkata } from '../content/appointment';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import { doctorProfiles, serviceCategories } from '../content/site';
import { useSEO, breadcrumbSchema } from '../components/SEO';
import ClinicMapDashboard from './ClinicMapDashboard';
import Container from './Container';
import Icon from './Icon';
import Section from './Section';

type StepId = 'doctor' | 'service' | 'datetime' | 'details' | 'confirmation';

const steps: { id: StepId; label: string }[] = [
  { id: 'doctor', label: 'Choose your doctor' },
  { id: 'service', label: 'Choose a service' },
  { id: 'datetime', label: 'Date & time' },
  { id: 'details', label: 'Your details' },
  { id: 'confirmation', label: 'Confirmation' },
];

type FormData = {
  doctor: string;
  service: string;
  date: string;
  time: string;
  name: string;
  age: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormData, string>>;

const clean = (value: string, limit: number) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, limit);

export default function AppointmentStepper() {
  const [params] = useSearchParams();
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<FormData>({
    doctor: params.get('doctor') ?? 'not-sure',
    service: '',
    date: '',
    time: '',
    name: '',
    age: '',
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [notice, setNotice] = useState('');
  const [submissionChannel, setSubmissionChannel] = useState<'endpoint' | 'whatsapp' | null>(null);
  const submitting = useRef(false);
  const [clinicState, setClinicState] = useState(() => clinicOpeningStatus());

  const step = steps[stepIndex];
  const isOpen = clinicState.startsWith('Open');

  useEffect(() => {
    const sync = () => setClinicState(clinicOpeningStatus());
    sync();
    const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useSEO({
    title: 'Book an appointment | Ortho3Trio Chromepet',
    description: 'Request an orthopaedic consultation or second opinion with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.',
    path: '/contact',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])],
  });

  const setField = (key: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
    }
  };

  const stepErrors = (id: StepId): Errors => {
    const next: Errors = {};
    const { name, age, phone, email, date, time, consent } = form;
    switch (id) {
      case 'datetime':
        if (date && (date < todayInKolkata() || !isOpenDay(date))) next.date = 'Choose a current or future Monday–Saturday date.';
        if (time && !appointmentTimeSlots.includes(time as (typeof appointmentTimeSlots)[number])) next.time = 'Choose one of the listed clinic time slots.';
        break;
      case 'details':
        if (!name) next.name = 'Enter your full name.';
        const ageNum = Number(age);
        if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) next.age = 'Enter an age between 1 and 120.';
        const digits = phone.replace(/\D/g, '');
        if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) next.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address or leave this field blank.';
        if (!consent) next.consent = 'Please agree to be contacted about this appointment enquiry.';
        break;
    }
    return next;
  };

  const validateStep = (id: StepId): boolean => {
    const next = stepErrors(id);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goTo = (index: number) => {
    if (index < 0 || index >= steps.length) return;
    if (index > stepIndex && !validateStep(step.id)) return;
    setStepIndex(index);
  };

  const isLast = stepIndex === steps.length - 1;
  const currentStepValid = Object.keys(stepErrors(step.id)).length === 0;
  const progress = ((stepIndex) / (steps.length - 1)) * 100;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting.current || status === 'sending') return;
    if (!validateStep('details')) {
      setStepIndex(steps.findIndex((s) => s.id === 'details'));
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
    const allProcedures: { slug: string; name: string }[] = [];
    for (const category of serviceCategories) {
      for (const procedure of category.procedures) allProcedures.push(procedure);
    }
    const message = [
      "Hello, I'd like to request an appointment at Ortho3Trio.",
      `Name: ${payload.name}`,
      `Age: ${payload.age}`,
      `Phone: ${payload.phone}`,
      payload.email ? `Email: ${payload.email}` : '',
      `Preferred doctor: ${form.doctor === 'not-sure' ? 'Not sure - please help me choose' : doctorProfiles.find((d) => d.slug === form.doctor)?.name ?? form.doctor}`,
      form.service ? `Service: ${allProcedures.find((p) => p.slug === form.service)?.name ?? form.service}` : '',
      payload.date ? `Preferred date: ${payload.date}` : '',
      payload.time ? `Preferred time: ${payload.time}` : '',
      payload.message ? `Message: ${payload.message}` : '',
    ].filter(Boolean).join('\n');
    const waUrl = `https://wa.me/${contact.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    setStatus('sending');
    submitting.current = true;
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (!endpoint) {
        setSubmissionChannel('whatsapp');
        setStatus('success');
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        trackEvent('whatsapp_tap', { placement: 'appointment-stepper' });
      } else {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Request failed');
        setSubmissionChannel('endpoint');
        setStatus('success');
      }
      trackEvent('form_submit', { status: endpoint ? 'success' : 'whatsapp' });
    } catch {
      setSubmissionChannel('whatsapp');
      setStatus('success');
      setNotice('The website form could not confirm receipt. Your message is ready in WhatsApp; review and send it there to contact the clinic.');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      trackEvent('form_submit', { status: 'whatsapp_fallback' });
    } finally {
      submitting.current = false;
    }
  };

  return (
    <Section spacing="standard" className="contact-page" aria-labelledby="contact-page-title">
      <Container className="contact-page__container">
        <header className="contact-page__heading">
          <p className="eyebrow">Contact and appointments</p>
          <h1 id="contact-page-title">Start a conversation.</h1>
          <p>The team welcomes second opinions, sports injury assessments and surgical consultations.</p>
        </header>
        <div className="contact-page__layout">
          <form id="appointment-form" className="appointment-stepper" onSubmit={submit} noValidate>
            <div className="appointment-stepper__steps">
              <span className="appointment-stepper__step-label">STEP</span>
              <ol className="appointment-stepper__step-list">
                {steps.map((s, index) => (
                  <li
                    key={s.id}
                    className={`appointment-stepper__step${index === stepIndex ? ' is-active' : ''}${index < stepIndex ? ' is-done' : ''}`}
                  >
                    <span className="appointment-stepper__step-number">{index + 1}</span>
                    <span className="appointment-stepper__step-title">{s.label}</span>
                  </li>
                ))}
              </ol>
              <span className="appointment-stepper__progress">
                {`${stepIndex + 1} of ${steps.length}`}
              </span>
            </div>
            <div className="appointment-stepper__progress-bar" aria-hidden="true">
              <span className="appointment-stepper__progress-fill" style={{ width: `${progress}%` }} />
            </div>

            {!isLast && (
              <>
                {step.id === 'doctor' && (
                  <div className="appointment-stepper__panel">
                    <p className="eyebrow">Preferred doctor</p>
                    <h2>Who would you like to see?</h2>
                    <p>Not sure? The clinic team can help direct your enquiry.</p>
                    <div className="appointment-stepper__options">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={form.doctor === 'not-sure'}
                        className={`appointment-stepper__option${form.doctor === 'not-sure' ? ' is-active' : ''}`}
                        onClick={() => setField('doctor', 'not-sure')}
                      >
                        Not sure — help me choose
                      </button>
                      {doctorProfiles.map((doctor) => (
                        <button
                          type="button"
                          role="radio"
                          aria-checked={form.doctor === doctor.slug}
                          key={doctor.slug}
                          className={`appointment-stepper__option${form.doctor === doctor.slug ? ' is-active' : ''}`}
                          onClick={() => setField('doctor', doctor.slug)}
                        >
                          <strong>{doctor.name}</strong>
                          <span>{doctor.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step.id === 'service' && (
                  <div className="appointment-stepper__panel">
                    <p className="eyebrow">Service or concern</p>
                    <h2>What do you need help with?</h2>
                    <p>Choose the programme that matches your concern, or skip and tell us in your own words.</p>
                    <div className="appointment-stepper__options">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={!form.service}
                        className={`appointment-stepper__option${!form.service ? ' is-active' : ''}`}
                        onClick={() => setField('service', '')}
                      >
                        Not sure — describe it below
                      </button>
                      {serviceCategories.map((category) => (
                        <button
                          type="button"
                          role="radio"
                          aria-checked={form.service === category.slug}
                          key={category.slug}
                          className={`appointment-stepper__option${form.service === category.slug ? ' is-active' : ''}`}
                          onClick={() => setField('service', category.slug)}
                        >
                          <strong>{category.name}</strong>
                          <span>{category.procedures.map((p) => p.name).join(' · ')}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step.id === 'datetime' && (
                  <div className="appointment-stepper__panel">
                    <p className="eyebrow">Date & time</p>
                    <h2>When would you like to come?</h2>
                    <p>Clinic open {clinicState}. Appointments run Monday–Saturday, 9:00 AM–8:00 PM.</p>
                    <div className="appointment-stepper__fields">
                      <div className="appointment-stepper__field">
                        <label>Preferred date <small>Optional · Mon–Sat</small></label>
                        <input
                          id="step-date"
                          type="date"
                          min={todayInKolkata()}
                          value={form.date}
                          onChange={(e) => setField('date', e.target.value)}
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={errors.date ? 'step-date-error' : undefined}
                        />
                        {errors.date && <span className="appointment-stepper__error" id="step-date-error" role="alert">{errors.date}</span>}
                      </div>
                      <div className="appointment-stepper__field">
                        <label>Preferred time <small>Optional</small></label>
                        <select
                          id="step-time"
                          value={form.time}
                          onChange={(e) => setField('time', e.target.value)}
                          aria-invalid={Boolean(errors.time)}
                          aria-describedby={errors.time ? 'step-time-error' : undefined}
                        >
                          <option value="">Select a time slot</option>
                          {appointmentTimeSlots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                        {errors.time && <span className="appointment-stepper__error" id="step-time-error" role="alert">{errors.time}</span>}
                      </div>
                    </div>
                  </div>
                )}
                {step.id === 'details' && (
                  <div className="appointment-stepper__panel">
                    <p className="eyebrow">Your details</p>
                    <h2>Who is the appointment for?</h2>
                    <div className="appointment-stepper__fields">
                      <div className="appointment-stepper__field appointment-stepper__field--wide">
                        <label>Full name <b>*</b></label>
                        <input id="step-name" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={(e) => setField('name', e.target.value)} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'step-name-error' : undefined} />
                        {errors.name && <span className="appointment-stepper__error" id="step-name-error" role="alert">{errors.name}</span>}
                      </div>
                      <div className="appointment-stepper__field">
                        <label>Age <b>*</b></label>
                        <input id="step-age" name="age" type="number" inputMode="numeric" min="1" max="120" value={form.age} onChange={(e) => setField('age', e.target.value)} required aria-invalid={Boolean(errors.age)} aria-describedby={errors.age ? 'step-age-error' : undefined} />
                        {errors.age && <span className="appointment-stepper__error" id="step-age-error" role="alert">{errors.age}</span>}
                      </div>
                      <div className="appointment-stepper__field">
                        <label>Phone number <b>*</b></label>
                        <input id="step-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={16} value={form.phone} onChange={(e) => setField('phone', e.target.value)} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'step-phone-error' : undefined} />
                        {errors.phone && <span className="appointment-stepper__error" id="step-phone-error" role="alert">{errors.phone}</span>}
                      </div>
                      <div className="appointment-stepper__field">
                        <label>Email <small>Optional</small></label>
                        <input id="step-email" name="email" type="email" autoComplete="email" maxLength={120} value={form.email} onChange={(e) => setField('email', e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'step-email-error' : undefined} />
                        {errors.email && <span className="appointment-stepper__error" id="step-email-error" role="alert">{errors.email}</span>}
                      </div>
                      <div className="appointment-stepper__field appointment-stepper__field--wide">
                        <label>Message / condition <small>Optional</small></label>
                        <textarea id="step-message" name="message" rows={4} value={form.message} onChange={(e) => setField('message', e.target.value)} />
                      </div>
                    </div>
                    <label className="appointment-stepper__consent">
                      <input type="checkbox" name="consent" value="yes" checked={form.consent} onChange={() => setField('consent', !form.consent)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'step-consent-error' : undefined} />
                      <span>I agree to be contacted by the clinic about this appointment enquiry. See the <Link to="/privacy">privacy policy</Link>.</span>
                    </label>
                    {errors.consent && <span className="appointment-stepper__error" id="step-consent-error" role="alert">{errors.consent}</span>}
                  </div>
                )}
              </>
            )}

            {isLast && (
              <div className="appointment-stepper__panel appointment-stepper__panel--confirm">
                <svg className="appointment-stepper__check" width="96" height="96" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="#164E40" strokeWidth="2" strokeDasharray="63" strokeDashoffset="63" />
                  <path d="M8 12l2 2 5-5" fill="none" stroke="#164E40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {status === 'sending' ? (
                  <>
                    <p className="eyebrow">Sending request</p>
                    <h2>Submitting…</h2>
                    <p>Please wait while your request is sent to the clinic.</p>
                  </>
                ) : status === 'success' ? (
                  <>
                    <p className="eyebrow">{submissionChannel === 'endpoint' ? 'Request received' : 'Message ready'}</p>
                    <h2>{submissionChannel === 'endpoint' ? 'Thank you.' : 'Your appointment message is ready.'}</h2>
                    <p>
                      {submissionChannel === 'endpoint'
                        ? 'The clinic team has received your request and will call you to confirm during working hours.'
                        : notice || 'Your message is ready in WhatsApp. Review it there and press Send to contact the clinic.'}
                    </p>
                    <div className="appointment-stepper__actions">
                      {submissionChannel !== 'endpoint' && (
                        <a href={waUrlFromForm(form)} target="_blank" rel="noopener noreferrer" className="button-primary">
                          Open WhatsApp <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <button type="button" className="button-light" onClick={() => window.location.reload()}>
                        Send another request
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="eyebrow">Review</p>
                    <h2>Ready to send?</h2>
                    <p>
                      {`Doctor: ${form.doctor === 'not-sure' ? 'To be matched by the clinic' : doctorProfiles.find((d) => d.slug === form.doctor)?.name ?? form.doctor} · ${form.service ? serviceCategories.find((c) => c.slug === form.service)?.name ?? form.service : 'Concern to be discussed'}${form.date ? ` · ${form.date}` : ''}${form.time ? ` · ${form.time}` : ''}. Press “Send request” and the clinic will confirm during working hours.`}
                    </p>
                  </>
                )}
              </div>
            )}

            <div className="appointment-stepper__nav">
              {!isLast && (
                <>
                  <button type="button" disabled={stepIndex === 0} onClick={() => goTo(stepIndex - 1)} className="appointment-stepper__nav-btn">
                    <Icon name="chevronLeft" /> Back
                  </button>
                  <button
                    type="button"
                    disabled={!currentStepValid}
                    onClick={() => goTo(stepIndex + 1)}
                    className={`appointment-stepper__nav-btn appointment-stepper__nav-btn--next${Object.keys(errors).length ? ' has-errors' : ''}`}
                  >
                    Next <Icon name="arrow" />
                  </button>
                </>
              )}
              {isLast && status === 'idle' && (
                <>
                  <button type="button" onClick={() => goTo(stepIndex - 1)} className="appointment-stepper__nav-btn">
                    <Icon name="chevronLeft" /> Back
                  </button>
                  <button type="submit" disabled={submitting.current} className="appointment-stepper__nav-btn appointment-stepper__nav-btn--next">
                    {submitting.current ? 'Sending…' : 'Send request'}
                    <Icon name={submitting.current ? 'loader' : 'arrow'} className={submitting.current ? 'is-spinning' : undefined} />
                  </button>
                </>
              )}
            </div>
          </form>
          <aside className="contact-page__details" aria-label="Clinic contact details">
            <p className="eyebrow">Clinic details</p>
            <div className={`open-chip${isOpen ? ' is-open' : ''}`}><span aria-hidden="true" />{clinicState} <span>IST / Mon-Sat, 9 AM-8 PM</span></div>
            <address>Dr. Rela Institute &amp; Medical Centre<br />No. 7, CLC Works Road<br />Chromepet, Chennai - 600044</address>
            <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'contact-card' })}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Link className="directions-link" to="/#visit-us">View clinic location <span aria-hidden="true">↗</span></Link>
            <p className="contact-page__hours">Clinic open / Monday-Saturday, 9:00 AM-8:00 PM</p>
            <div className="contact-page__specialist-hours">
              <p className="contact-page__details-label">Doctor consultation hours / Mon-Sat</p>
              {doctorProfiles.map((doctor) => (
                <div className="contact-page__hours-row" key={doctor.slug}>
                  <span>{doctor.name}</span>
                  <span>{doctor.hours}</span>
                </div>
              ))}
            </div>
            <div className="what-to-bring">
              <p className="contact-page__details-label">What to bring</p>
              <ul>
                <li>Previous scans and reports</li>
                <li>Medication list</li>
                <li>Identification</li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
      <section className="contact-map-band" aria-label="Clinic location">
        <ClinicMapDashboard />
      </section>
    </Section>
  );
}

function waUrlFromForm(form: FormData) {
  const message = [
    "Hello, I'd like to request an appointment at Ortho3Trio.",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : '',
    form.doctor === 'not-sure' ? 'Preferred doctor: Not sure - please help me choose' : `Preferred doctor: ${form.doctor}`,
    form.service ? `Service: ${form.service}` : '',
    form.date ? `Preferred date: ${form.date}` : '',
    form.time ? `Preferred time: ${form.time}` : '',
    form.message ? `Message: ${form.message}` : '',
  ].filter(Boolean).join('\n');
  return `https://wa.me/${contact.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
