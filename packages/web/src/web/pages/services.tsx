import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Users, Server, Cpu, HardDrive, Mail, Globe2, Layout, Shield, Code2, Phone,
  ArrowRight, CheckCircle, ExternalLink,
} from 'lucide-react';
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

const icons = [Users, Server, Cpu, HardDrive, Mail, Globe2, Layout, Shield, Code2, Phone];
const slugs = ['it-concierge', 'hosting', 'hardware', 'backup', 'email', 'domains', 'm365', 'security', 'web', 'voip'];

export function Services() {
  const { t } = useTranslation();
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{t.services.eyebrow}</span>
            <h1 className="page-hero__title">{t.services.title}</h1>
            <p className="page-hero__sub">{t.services.sub}</p>
          </Reveal>
        </div>
      </section>

      {/* Services detail */}
      <section className="section">
        <div className="container">
          <div className="services-detail">
            {t.services.items.map((svc, i) => {
              const Icon = icons[i % icons.length];
              const slug = slugs[i] ?? String(i);
              return (
                <Reveal key={i}>
                  <div id={slug} className={`service-detail-card${i % 2 === 1 ? ' service-detail-card--alt' : ''}`}>
                    <div className="service-detail-card__icon-wrap">
                      <Icon size={36} />
                    </div>
                    <div className="service-detail-card__body">
                      <h2 className="service-detail-card__title">{svc.title}</h2>
                      <p className="service-detail-card__desc">{svc.desc}</p>
                      <ul className="service-detail-card__features">
                        {svc.features.map((f, j) => (
                          <li key={j}><CheckCircle size={15} /><span>{f}</span></li>
                        ))}
                      </ul>
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <Link href="/contact" className="btn btn--primary">
                          {t.services.cta} <ArrowRight size={16} />
                        </Link>
                        <Link
                          href={slug === 'it-concierge' ? '/it-concierge' : `/services/${slug}`}
                          className="btn btn--accent-outline btn--sm"
                        >
                          Learn more <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Platforms */}
      <section className="section" style={{ background: 'var(--zc-light)' }}>
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{t.services.platformsTitle}</span>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>{t.services.platformsTitle}</h2>
            <p className="section-sub" style={{ marginBottom: '1.5rem' }}>{t.services.platformsSub}</p>
            <Link href="/platforms" className="btn btn--accent-outline btn--sm" style={{ marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              View all platforms <ArrowRight size={14} />
            </Link>
          </Reveal>
          <RevealGroup className="platforms-grid">
            {t.services.platforms.map((p, i) => (
              <motion.a
                key={i}
                variants={fadeUp}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-card"
              >
                <div className="platform-card__header">
                  <span className="platform-card__name">{p.name}</span>
                  <span className="platform-card__badge">{p.badge}</span>
                </div>
                <p className="platform-card__desc">{p.desc}</p>
                <span className="platform-card__link">
                  {p.url.replace('https://', '')} <ExternalLink size={13} />
                </span>
              </motion.a>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* CTA Band */}
      <section className="newsletter-cta">
        <div className="container">
          <Reveal>
            <div className="newsletter-cta__inner">
              <div className="newsletter-cta__text">
                <h2>{t.services.ctaBandTitle}</h2>
                <p>{t.services.ctaBandSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {t.services.ctaBandBtn} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
