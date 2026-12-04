import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { Reveal, RevealGroup, RevealItem, EASE } from './Reveal';
import { BUSINESS, SERVICE_NAMES } from '../data/site';
import {
  EMPTY_FORM,
  MESSAGE_MAX,
  buildWhatsAppUrl,
  formatDate,
  formatTime,
  maxDateISO,
  todayISO,
  validate,
} from '../lib/booking';
import thankYouImg from '../assets/images/thank-you.webp';

/* ------------------------------------------------------------------ */
/* Thank-you screen – only mounted after a successful submission       */
/* ------------------------------------------------------------------ */
function ThankYou({ request, whatsappUrl, onBackHome }) {
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const fade = (delay, y = 14) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE },
  });

  return (
    <m.div
      key="thanks"
      className="thanks"
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <m.div
        className="thanks__art"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
      >
        <img
          src={thankYouImg}
          alt="Smiling barber holding scissors and a comb beneath a THANK YOU! banner in a cosy salon"
          width="880"
          height="880"
        />
      </m.div>

      <m.h3 className="thanks__title" ref={headingRef} tabIndex={-1} {...fade(0.5, 18)}>
        THANK YOU!
      </m.h3>
      <m.p className="thanks__lead" {...fade(0.7)}>
        Your appointment request has been received. We appreciate your trust in Bright &amp; Beauty Salon.
      </m.p>
      <m.p className="thanks__sub" {...fade(0.82)}>
        We look forward to welcoming you and helping you look your best.
      </m.p>

      <m.div className="thanks__notice" {...fade(0.95)}>
        <Icon name="chat" size={20} />
        <p>
          <strong>One last step:</strong> your request is prepared but <em>not yet confirmed</em>. Please tap{' '}
          <em>Send on WhatsApp</em> and send the message to complete your request. We'll confirm your slot with you
          there.
        </p>
      </m.div>

      <m.dl className="thanks__summary" {...fade(1.05)}>
        <div>
          <dt>Name</dt>
          <dd>{request.name}</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>{request.service}</dd>
        </div>
        <div>
          <dt>Preferred slot</dt>
          <dd>
            {formatDate(request.date)} • {formatTime(request.time)}
          </dd>
        </div>
      </m.dl>

      <m.div className="thanks__actions" {...fade(1.2)}>
        <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={18} />
          <span>Send on WhatsApp</span>
        </a>
        <button type="button" className="btn btn--outline-dark" onClick={onBackHome}>
          BACK TO HOME
        </button>
      </m.div>
    </m.div>
  );
}

/* ------------------------------------------------------------------ */
/* Field helper                                                        */
/* ------------------------------------------------------------------ */
function Field({ id, label, error, hint, required = true, children }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? <span className="field__req" aria-hidden="true"> *</span> : <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function Booking({ presetService }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const submittingRef = useRef(false); // synchronous guard against double submits
  const formRef = useRef(null);
  const cardRef = useRef(null);

  // Service chosen from the Services section.
  useEffect(() => {
    if (presetService?.name) {
      setValues((v) => ({ ...v, service: presetService.name }));
      setErrors((e) => ({ ...e, service: undefined }));
    }
  }, [presetService]);

  // Warm the cache for the Thank You artwork once the visitor starts filling the form
  // (it is only *displayed* after a successful submission).
  const preloaded = useRef(false);
  const warmUp = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    const img = new Image();
    img.src = thankYouImg;
  };

  const setField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // Re-validate live once a field has been visited (or after a failed submit) so errors clear as soon as they're fixed.
    if (touched[name] || submitError) setErrors(validate(next));
  };

  const onBlur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const visibleError = (name) => (touched[name] ? errors[name] : undefined);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status === 'submitting') return;

    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, service: true, date: true, time: true, message: true });
    setSubmitError('');

    const firstBad = ['name', 'phone', 'service', 'date', 'time', 'message'].find((k) => found[k]);
    if (firstBad) {
      formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    try {
      // Prepare the request (builds + encodes the WhatsApp message).
      const url = buildWhatsAppUrl(values);
      await new Promise((r) => setTimeout(r, 900));
      setResult({ request: { ...values, name: values.name.trim() }, url });
      setStatus('success');
      requestAnimationFrame(() =>
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      );
    } catch (err) {
      console.error(err);
      setStatus('idle');
      setSubmitError(
        'Sorry, we could not prepare your request just now. Your details are still here – please try again, or message us directly on WhatsApp.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const backHome = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setTouched({});
    setResult(null);
    setSubmitError('');
    setStatus('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitting = status === 'submitting';
  const errCount = Object.values(errors).filter(Boolean).length;

  return (
    <section className="section" id="booking" aria-labelledby="booking-title">
      <div className="container booking">
        <div className="booking__intro">
          <SectionHeading
            align="left"
            lines="left"
            eyebrow="Direct Atelier Reservation"
            title="Your Style Starts Here."
            id="booking-title"
          />
          <Reveal as="p" className="booking__lead" delay={0.1}>
            Ready for a fresh look? Connect with us and plan your next grooming visit. Walk-ins are welcomed, but
            confirmed appointments guarantee immediate chair allocation.
          </Reveal>
          <RevealGroup as="ul" className="contact-list" stagger={0.1} delay={0.15}>
            <RevealItem as="li" className="contact-item">
              <span className="contact-item__icon">
                <Icon name="phone" size={20} />
              </span>
              <div>
                <p className="contact-item__label">Call or WhatsApp</p>
                <a className="contact-item__value contact-item__value--link" href={`tel:${BUSINESS.phoneTel}`}>
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </RevealItem>
            <RevealItem as="li" className="contact-item">
              <span className="contact-item__icon">
                <Icon name="pin" size={20} />
              </span>
              <div>
                <p className="contact-item__label">Atelier Sanctuary</p>
                <p className="contact-item__value">{BUSINESS.address}</p>
              </div>
            </RevealItem>
            <RevealItem as="li" className="contact-item">
              <span className="contact-item__icon">
                <Icon name="clock" size={20} />
              </span>
              <div>
                <p className="contact-item__label">Availability</p>
                <p className="contact-item__value">Open All 7 Days</p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>

        <Reveal className="booking__card-wrap" delay={0.1}>
          <div className="booking__card" ref={cardRef}>
            <AnimatePresence mode="wait" initial={false}>
              {status !== 'success' ? (
                <m.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="booking__head">
                    <h3 className="h3">Reserve Your Chair</h3>
                    <p>
                      Fill in your details and we'll prepare your request. You then send it to us on WhatsApp to
                      complete it.
                    </p>
                  </div>

                  <form ref={formRef} noValidate onSubmit={onSubmit} onFocus={warmUp} aria-busy={submitting}>
                    {(submitError || (Object.keys(touched).length > 0 && errCount > 0 && status === 'idle')) && (
                      <div className="form-alert" role="alert">
                        {submitError || `Please fix ${errCount === 1 ? 'the highlighted field' : `the ${errCount} highlighted fields`} below.`}
                      </div>
                    )}

                    <div className="form-grid">
                      <Field id="booking-name" label="Customer Name" error={visibleError('name')}>
                        <input
                          id="booking-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="E.G. KARTHIK RAJAN"
                          value={values.name}
                          maxLength={60}
                          onChange={(e) => setField('name', e.target.value)}
                          onBlur={() => onBlur('name')}
                          aria-invalid={!!visibleError('name')}
                          aria-describedby={visibleError('name') ? 'booking-name-error' : undefined}
                          aria-required="true"
                          disabled={submitting}
                        />
                      </Field>
                      <Field id="booking-phone" label="Mobile Number" error={visibleError('phone')}>
                        <input
                          id="booking-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="98435 33553"
                          value={values.phone}
                          maxLength={18}
                          onChange={(e) => setField('phone', e.target.value)}
                          onBlur={() => onBlur('phone')}
                          aria-invalid={!!visibleError('phone')}
                          aria-describedby={visibleError('phone') ? 'booking-phone-error' : undefined}
                          aria-required="true"
                          disabled={submitting}
                        />
                      </Field>
                    </div>

                    <Field id="booking-service" label="Select Service" error={visibleError('service')}>
                      <select
                        id="booking-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => setField('service', e.target.value)}
                        onBlur={() => onBlur('service')}
                        aria-invalid={!!visibleError('service')}
                        aria-describedby={visibleError('service') ? 'booking-service-error' : undefined}
                        aria-required="true"
                        disabled={submitting}
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        {SERVICE_NAMES.map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <div className="form-grid">
                      <Field id="booking-date" label="Preferred Appointment Date" error={visibleError('date')}>
                        <input
                          id="booking-date"
                          name="date"
                          type="date"
                          min={todayISO()}
                          max={maxDateISO()}
                          value={values.date}
                          onChange={(e) => setField('date', e.target.value)}
                          onBlur={() => onBlur('date')}
                          aria-invalid={!!visibleError('date')}
                          aria-describedby={visibleError('date') ? 'booking-date-error' : undefined}
                          aria-required="true"
                          disabled={submitting}
                        />
                      </Field>
                      <Field id="booking-time" label="Preferred Appointment Time" error={visibleError('time')}>
                        <input
                          id="booking-time"
                          name="time"
                          type="time"
                          value={values.time}
                          onChange={(e) => setField('time', e.target.value)}
                          onBlur={() => onBlur('time')}
                          aria-invalid={!!visibleError('time')}
                          aria-describedby={visibleError('time') ? 'booking-time-error' : undefined}
                          aria-required="true"
                          disabled={submitting}
                        />
                      </Field>
                    </div>

                    <Field
                      id="booking-message"
                      label="Additional Message"
                      required={false}
                      error={visibleError('message')}
                      hint={`${values.message.length}/${MESSAGE_MAX}`}
                    >
                      <textarea
                        id="booking-message"
                        name="message"
                        rows={3}
                        placeholder="Anything we should know? (optional)"
                        value={values.message}
                        onChange={(e) => setField('message', e.target.value)}
                        onBlur={() => onBlur('message')}
                        aria-invalid={!!visibleError('message')}
                        aria-describedby={visibleError('message') ? 'booking-message-error' : undefined}
                        disabled={submitting}
                      />
                    </Field>

                    <button type="submit" className="btn btn--dark btn--block btn--submit" disabled={submitting}>
                      {submitting ? (
                        <>
                          <span className="spinner" aria-hidden="true" />
                          <span>Preparing your request…</span>
                        </>
                      ) : (
                        <>
                          <Icon name="chat" size={20} className="icon-wa" />
                          <span>Request Appointment</span>
                        </>
                      )}
                    </button>
                    <p className="form-note">
                      Nothing is booked until you send the prepared message on WhatsApp and we reply to confirm.
                    </p>
                  </form>
                </m.div>
              ) : (
                <ThankYou request={result.request} whatsappUrl={result.url} onBackHome={backHome} />
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
