import React, { useState } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, ArrowRight, HelpCircle } from 'lucide-react';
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

export function Pricing() {
  const { t } = useTranslation();
  const p = t.pricing;
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{p.eyebrow}</span>
            <h1 className="page-hero__title">{p.title}</h1>
            <p className="page-hero__sub">{p.sub}</p>
          </Reveal>
          {/* Toggle */}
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

      {/* Plans */}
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

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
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
