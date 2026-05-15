import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}

interface FormState {
  name: string;
  email: string;
  message: string;
  company: string; // honeypot
}

export function Contact() {
  const { t } = useTranslation();
  const c = t.contact;

  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '', company: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const errs: Partial<FormState> = {};
    if (!form.name.trim()) errs.name = c.errorRequired;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = c.errorEmail;
    if (!form.message.trim() || form.message.length < 10) errs.message = c.errorMessage;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.company) return; // honeypot triggered
    if (!validate()) return;
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (!res.ok) throw new Error('Send failed');
      setSubmitted(true);
    } catch {
      setSendError('Something went wrong. Please try again or email us directly.');
    } finally {
      setSending(false);
    }
  };

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{c.eyebrow}</span>
            <h1 className="page-hero__title">{c.title}</h1>
            <p className="page-hero__sub">{c.sub}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact__grid">
            {/* FORM */}
            <Reveal className="contact__form-panel">
              {submitted ? (
                <div className="contact__success">
                  <CheckCircle size={48} className="contact__success-icon" />
                  <h3>{c.successTitle}</h3>
                  <p>{c.successMsg}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact__form">
                  <h2 className="contact__form-title">{c.formTitle}</h2>

                  {/* Honeypot */}
                  <div style={{ display: 'none' }} aria-hidden="true">
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={update('company')}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="name">{c.nameLabel}</label>
                    <input
                      id="name"
                      type="text"
                      placeholder={c.namePlaceholder}
                      value={form.name}
                      onChange={update('name')}
                      className={errors.name ? 'input--error' : ''}
                      autoComplete="name"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">{c.emailLabel}</label>
                    <input
                      id="email"
                      type="email"
                      placeholder={c.emailPlaceholder}
                      value={form.email}
                      onChange={update('email')}
                      className={errors.email ? 'input--error' : ''}
                      autoComplete="email"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="message">{c.messageLabel}</label>
                    <textarea
                      id="message"
                      placeholder={c.messagePlaceholder}
                      value={form.message}
                      onChange={update('message')}
                      className={errors.message ? 'input--error' : ''}
                      rows={5}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  {sendError && <p style={{ color: 'var(--zc-error, #e53e3e)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{sendError}</p>}
                  <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
                    {sending ? 'Sending…' : c.submit}
                  </button>
                </form>
              )}
            </Reveal>

            {/* OFFICE INFO */}
            <Reveal className="contact__info-panel">
              <h2 className="contact__info-title">{c.officeTitle}</h2>
              <div className="contact__info-items">
                <div className="contact__info-item">
                  <MapPin size={18} />
                  <div>
                    <strong>{c.addressLabel}</strong>
                    <p>{c.address}</p>
                  </div>
                </div>
                <div className="contact__info-item">
                  <Phone size={18} />
                  <div>
                    <strong>{c.phoneLabel}</strong>
                    <div className="contact__phones">
                      <a href="tel:+390108565088"><span className="contact__phone-flag">🇮🇹</span> +39 010 856 5088</a>
                      <a href="tel:+442031293926"><span className="contact__phone-flag">🇬🇧</span> +44 20 3129 3926</a>
                      <a href="tel:+31338080150"><span className="contact__phone-flag">🇳🇱</span> +31 33 808 01 50</a>
                    </div>
                  </div>
                </div>
                <div className="contact__info-item">
                  <Mail size={18} />
                  <div>
                    <strong>{c.emailContactLabel}</strong>
                    <a href={`mailto:${c.email}`}>{c.email}</a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <Clock size={18} />
                  <div>
                    <strong>{c.hoursLabel}</strong>
                    <p>{c.hours}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* MAP */}
            <Reveal className="contact__map-panel">
              <iframe
                title="ZenaConsult Office Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=8.9948613%2C44.3843005%2C9.0048613%2C44.3943005&layer=mapnik&marker=44.3893005%2C8.9998613"
                style={{ width: '100%', height: '100%', minHeight: '300px', border: 0, borderRadius: '12px' }}
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
