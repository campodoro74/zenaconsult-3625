import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Headphones, Clock, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react';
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

  return (
    <>
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{c.eyebrow}</span>
            <h1 className="page-hero__title">{c.title}</h1>
            <p className="page-hero__sub">{c.sub}</p>
            <Link href="/contact" className="btn btn--primary btn--lg" style={{ marginTop: '2rem' }}>
              {c.heroCta} <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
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
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.featuresTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="diff__grid">
            {c.features.map((f, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.div key={i} variants={fadeUp} className="diff__card">
                  <div className="diff__icon"><Icon size={22} /></div>
                  <h3 className="diff__title">{f.title}</h3>
                  <p className="diff__desc">{f.desc}</p>
                </motion.div>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Inclusions */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{c.includedTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="inclusions__grid">
            {c.included.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="inclusion-item">
                <CheckCircle size={16} className="why-us__check" />
                <span>{item}</span>
              </motion.div>
            ))}
          </RevealGroup>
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
