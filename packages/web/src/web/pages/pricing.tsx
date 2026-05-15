import React, { useState } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, ArrowRight, HelpCircle, Package, Clock } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}
function RevealGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}

const PLAN_KEYS = ['tiny', 'small', 'medium', 'big', 'enterprise'] as const;

export function Pricing() {
  const { t } = useTranslation();
  const p = t.pricing;
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{p.eyebrow}</span>
            <h1 className="page-hero__title">{p.title}</h1>
            <p className="page-hero__sub">{p.sub}</p>
          </Reveal>
          <Reveal>
            <div className="pricing-toggle">
              <span className={!annual ? 'pricing-toggle__label--active' : ''}>{p.monthly}</span>
              <button
                className={`pricing-toggle__btn${annual ? ' pricing-toggle__btn--on' : ''}`}
                onClick={() => setAnnual(!annual)}
                aria-label="Toggle billing period"
              />
              <span className={annual ? 'pricing-toggle__label--active' : ''}>{p.annual}</span>
              {annual && <span className="pricing-toggle__badge">{p.annualBadge}</span>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Plan cards */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <RevealGroup className="pricing__grid">
            {p.plans.map((plan, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`pricing-card${plan.featured ? ' pricing-card--featured' : ''}`}
              >
                {plan.featured && <div className="pricing-card__badge">{p.popular}</div>}
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="pricing-card__currency">€</span>
                  <span className="pricing-card__amount">
                    {annual ? plan.priceAnnual : plan.price}
                  </span>
                  <span className="pricing-card__period">/{p.mo}</span>
                </div>
                <p className="pricing-card__desc">{plan.desc}</p>
                <ul className="pricing-card__features">
                  {plan.features.map((f, j) => (
                    <li key={j}><CheckCircle size={14} /><span>{f}</span></li>
                  ))}
                </ul>
                <Link href="/contact" className={`btn btn--lg ${plan.featured ? 'btn--primary' : 'btn--outline'}`} style={{ width: '100%', marginTop: 'auto', justifyContent: 'center' }}>
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* VAT note */}
      <div className="container">
        <p className="pricing-vat-note">{p.vatNote}</p>
      </div>

      {/* Comparison table */}
      <section className="section" style={{ background: 'var(--zc-surface)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{p.tableTitle}</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="pricing-table-wrap">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th></th>
                    {p.plans.map((plan) => (
                      <th key={plan.name} className={plan.featured ? 'pricing-table__th--featured' : ''}>
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.tableRows.map((row, i) => (
                    <tr key={i}>
                      <td className="pricing-table__label">{row.label}</td>
                      {PLAN_KEYS.map((key) => (
                        <td key={key} className={p.plans[PLAN_KEYS.indexOf(key)]?.featured ? 'pricing-table__td--featured' : ''}>
                          {(row[key] as string).split('\n').map((line, j) => (
                            <React.Fragment key={j}>{line}{j < (row[key] as string).split('\n').length - 1 && <br />}</React.Fragment>
                          ))}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow"><Package size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: 'middle' }} />{p.addonsTitle}</span>
              <h2 className="section-title">{p.addonsTitle}</h2>
              <p className="section-sub">{p.addonsSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="pricing-addons__grid">
            {p.addons.map((addon, i) => (
              <motion.div key={i} variants={fadeUp} className="pricing-addon-card">
                <h3 className="pricing-addon-card__name">{addon.name}</h3>
                <p className="pricing-addon-card__desc">{addon.desc}</p>
                <ul className="pricing-addon-card__features">
                  {addon.features.map((f, j) => (
                    <li key={j}><CheckCircle size={13} /><span>{f}</span></li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </RevealGroup>
          <Reveal>
            <p className="pricing-addons__note">{p.addonsNote}</p>
          </Reveal>
        </div>
      </section>

      {/* Pre-paid hours */}
      <section className="section" style={{ background: 'var(--zc-surface)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow"><Clock size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: 'middle' }} />{p.hoursTitle}</span>
              <h2 className="section-title">{p.hoursTitle}</h2>
              <p className="section-sub">{p.hoursSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="pricing-hours__grid">
            {p.hoursBundles.map((bundle, i) => (
              <motion.div key={i} variants={fadeUp} className="pricing-hours-card">
                <div className="pricing-hours-card__label">{bundle.label}</div>
                <div className="pricing-hours-card__price">{bundle.price}</div>
              </motion.div>
            ))}
          </RevealGroup>
          <Reveal>
            <p className="pricing-hours__note">{p.hoursNote}</p>
          </Reveal>
        </div>
      </section>

      {/* Clarifications */}
      <section className="section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{p.clarificationsTitle}</h2>
              <p className="section-sub">{p.clarificationsSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="pricing-clarifications">
            {p.clarifications.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="pricing-clarification">
                <span className="pricing-clarification__title">{item.title}</span>
                <span className="pricing-clarification__body">{item.body}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--zc-surface)' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{p.faqTitle}</h2>
            </div>
          </Reveal>
          <div className="faq">
            {p.faq.map((item, i) => (
              <Reveal key={i}>
                <div className={`faq__item${openFaq === i ? ' faq__item--open' : ''}`}>
                  <button className="faq__q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{item.q}</span>
                    <HelpCircle size={16} />
                  </button>
                  {openFaq === i && <p className="faq__a">{item.a}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="newsletter-cta">
        <div className="container">
          <Reveal>
            <div className="newsletter-cta__inner">
              <div className="newsletter-cta__text">
                <h2>{p.ctaTitle}</h2>
                <p>{p.ctaSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {p.ctaBtn} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
