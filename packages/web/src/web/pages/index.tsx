import React, { useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle, TrendingUp, Shield, Zap, BarChart2, Cloud, Users, Star, ChevronRight } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

function RevealGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

const serviceIcons = [TrendingUp, Zap, BarChart2, Cloud, Shield, Users];

export function Home() {
  const { t } = useTranslation();

  const stats = [
    { value: '200+',  label: t.home.stats[0] },
    { value: '35+',   label: t.home.stats[1] },
    { value: '4',     label: t.home.stats[2] },
    { value: '1000+', label: t.home.stats[3] },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container hero__content">
          <motion.div
            className="hero__text"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="hero__eyebrow">{t.home.heroEyebrow}</span>
            <h1 className="hero__headline">{t.home.heroHeadline}</h1>
            <p className="hero__sub">{t.home.heroSub}</p>
            <div className="hero__ctas">
              <Link href="/contact" className="btn btn--primary btn--lg">
                {t.home.heroCta1} <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn btn--ghost btn--lg">
                {t.home.heroCta2}
              </Link>
            </div>
          </motion.div>

        </div>
      </section>



      {/* ── DIFFERENTIATORS ── */}
      <section className="section differentiators">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">{t.home.diffEyebrow}</span>
              <h2 className="section-title">{t.home.diffTitle}</h2>
              <p className="section-sub">{t.home.diffSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="diff__grid">
            {t.home.differentiators.map((d, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              return (
                <motion.div key={i} variants={fadeUp} className="diff__card">
                  <div className="diff__icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="diff__title">{d.title}</h3>
                  <p className="diff__desc">{d.desc}</p>
                </motion.div>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* ── TRENDING MARQUEE ── */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee">
          {[...t.home.marquee, ...t.home.marquee].map((item, i) => (
            <span key={i} className="marquee__item">
              <span className="marquee__dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── SERVICES GRID ── */}
      <section className="section services-section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">{t.home.servicesEyebrow}</span>
              <h2 className="section-title">{t.home.servicesTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="services__grid">
            {t.services.items.map((svc, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              return (
                <motion.div key={i} variants={fadeUp} className="service-card">
                  <div className="service-card__icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="service-card__title">{svc.title}</h3>
                  <p className="service-card__desc">{svc.desc}</p>
                  <Link href="/services" className="service-card__link">
                    {t.home.learnMore} <ChevronRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </RevealGroup>
          <Reveal>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link href="/services" className="btn btn--outline">
                {t.home.allServices} <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="section testimonial-section">
        <div className="container">
          <Reveal>
            <div className="testimonial-card">
              <div className="testimonial-card__stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#ff9d00" color="#ff9d00" />
                ))}
              </div>
              <blockquote className="testimonial-card__quote">
                "{t.home.testimonial.quote}"
              </blockquote>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.home.testimonial.initials}</div>
                <div>
                  <div className="testimonial-card__name">{t.home.testimonial.name}</div>
                  <div className="testimonial-card__role">{t.home.testimonial.role}</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="stats-bar">
        <div className="container">
          <RevealGroup className="stats-bar__grid">
            {stats.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="stats-bar__item">
                <span className="stats-bar__value">{s.value}</span>
                <span className="stats-bar__label">{s.label}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── PARTNERS CLOUD ── */}
      <section className="section partners-cloud">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">{t.home.partnersEyebrow}</span>
              <h2 className="section-title">{t.home.partnersTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="partners-cloud__grid">
            {t.partners.items.slice(0, 8).map((p, i) => (
              <motion.div key={i} variants={fadeUp} className="partners-cloud__item">
                <span>{p.name}</span>
              </motion.div>
            ))}
          </RevealGroup>
          <Reveal>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/partners" className="btn btn--ghost">
                {t.home.allPartners} <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section why-us">
        <div className="container why-us__inner">
          <Reveal className="why-us__text">
            <span className="section-eyebrow">{t.home.whyEyebrow}</span>
            <h2 className="section-title">{t.home.whyTitle}</h2>
            <p className="section-sub">{t.home.whySub}</p>
            <ul className="why-us__list">
              {t.home.whyPoints.map((p, i) => (
                <li key={i}>
                  <CheckCircle size={18} className="why-us__check" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn--primary" style={{ marginTop: '2rem' }}>
              {t.home.whyCta} <ArrowRight size={16} />
            </Link>
          </Reveal>
          <RevealGroup className="why-us__cards">
            {t.home.whyCards.map((card, i) => (
              <motion.div key={i} variants={fadeUp} className="why-card">
                <span className="why-card__num">0{i + 1}</span>
                <h4 className="why-card__title">{card.title}</h4>
                <p className="why-card__desc">{card.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── INSIGHTS GRID ── */}
      <section className="section insights-section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">{t.home.insightsEyebrow}</span>
              <h2 className="section-title">{t.home.insightsTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="insights__grid">
            {t.home.insights.map((insight, i) => (
              <motion.div key={i} variants={fadeUp} className="insight-card">
                <span className="insight-card__tag">{insight.tag}</span>
                <h3 className="insight-card__title">{insight.title}</h3>
                <p className="insight-card__desc">{insight.desc}</p>
                <span className="insight-card__link">
                  {t.home.readMore} <ChevronRight size={13} />
                </span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="newsletter-cta">
        <div className="container">
          <Reveal>
            <div className="newsletter-cta__inner">
              <div className="newsletter-cta__text">
                <h2>{t.home.newsletterTitle}</h2>
                <p>{t.home.newsletterSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {t.home.newsletterCta} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
