import React, { useState } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Headphones, Clock, Shield, Zap, ArrowRight, CheckCircle, ChevronDown } from 'lucide-react';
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

const icons = [Headphones, Clock, Shield, Zap];

export function ITConcierge() {
  const { t } = useTranslation();
  const c = t.itConcierge;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{c.eyebrow}</span>
            <h1 className="page-hero__title">{c.title}</h1>
            <p className="page-hero__sub">{c.sub}</p>
            <div className="hero-ctas" style={{ marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {c.heroCta} <ArrowRight size={18} />
              </Link>
              <Link href="/pricing" className="btn btn--outline btn--lg">
                {c.heroCtaSecondary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.howTitle}</h2>
              <p className="section-sub">{c.howSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {c.steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{i + 1}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
          <RevealGroup className="contract-points">
            {c.contractPoints.map((point, i) => (
              <motion.div key={i} variants={fadeUp} className="contract-point">
                <CheckCircle size={18} className="why-us__check" />
                <span>{point}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Scope cards */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.scopeTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="scope-grid">
            {c.scopeItems.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="scope-card">
                <div className="scope-card__icon">{item.icon}</div>
                <h3 className="scope-card__title">{item.title}</h3>
                <p className="scope-card__desc">{item.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
          <Reveal>
            <p className="scope-note">{c.scopeNote}</p>
          </Reveal>
        </div>
      </section>

      {/* Management toolset */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.toolsTitle}</h2>
              <p className="section-sub">{c.toolsSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="tools-grid">
            {c.tools.map((tool, i) => (
              <motion.div key={i} variants={fadeUp} className="tool-card">
                <div className="tool-card__icon">{tool.icon}</div>
                <h3 className="tool-card__name">{tool.name}</h3>
                <p className="tool-card__desc">{tool.desc}</p>
                <ul className="tool-card__bullets">
                  {tool.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* First 30 days */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.firstDaysTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="timeline">
            {c.firstDays.map((day, i) => (
              <motion.div key={i} variants={fadeUp} className="timeline__item">
                <div className="timeline__week">{day.week}</div>
                <div className="timeline__body">
                  <h3 className="timeline__title">{day.title}</h3>
                  <ul className="timeline__bullets">
                    {day.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.faqTitle}</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="faq" style={{ maxWidth: '760px', margin: '0 auto' }}>
              {c.faq.map((item, i) => (
                <div key={i} className="faq__item">
                  <button
                    className="faq__q"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                    />
                  </button>
                  {openFaq === i && <p className="faq__a">{item.a}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="newsletter-cta">
        <div className="container">
          <Reveal>
            <div className="newsletter-cta__inner">
              <div className="newsletter-cta__text">
                <h2>{c.ctaTitle}</h2>
                <p>{c.ctaSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {c.ctaBtn} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
