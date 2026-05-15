import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Globe, Server, ShoppingBag, Search, Mail, ArrowRight, Check } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const fadeLeft = { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const fadeRight = { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Reveal({ children, className, variant = 'up' }: { children: React.ReactNode; className?: string; variant?: 'up' | 'left' | 'right' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const v = variant === 'left' ? fadeLeft : variant === 'right' ? fadeRight : fadeUp;
  return <motion.div ref={ref} variants={v} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}
function RevealGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}

const platformIcons = [Globe, Server, ShoppingBag, Search, Mail];
const platformIds = ['zenadomains', 'zenahost', 'products', 'dns-inspector', 'dkim-capture'];

export function Platforms() {
  const { t } = useTranslation();
  const p = t.platformsPage;

  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{p.eyebrow}</span>
            <h1 className="page-hero__title">{p.hero}</h1>
            <p className="page-hero__sub">{p.heroSub}</p>
          </Reveal>
          <Reveal>
            <div className="platforms-nav">
              {p.platforms.map((platform, i) => {
                const Icon = platformIcons[i];
                return (
                  <a key={platformIds[i]} href={`#${platformIds[i]}`} className="platforms-nav__item">
                    <Icon size={15} />
                    {platform.name}
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* One section per platform */}
      {p.platforms.map((platform, i) => {
        const Icon = platformIcons[i];
        const isEven = i % 2 === 0;
        return (
          <section
            key={platformIds[i]}
            id={platformIds[i]}
            className={`platform-section${isEven ? '' : ' platform-section--alt'}`}
          >
            <div className="container">
              <div className="platform-section__inner">
                {/* Left col: text */}
                <Reveal className="platform-section__content" variant={isEven ? 'left' : 'right'}>
                  <div className="platform-section__meta">
                    <div className="platform-section__icon">
                      <Icon size={22} />
                    </div>
                    <span className="platform-card__badge">{platform.badge}</span>
                  </div>
                  <h2 className="platform-section__name">{platform.name}</h2>
                  <p className="platform-section__tagline">{platform.tagline}</p>
                  <p className="platform-section__desc">{platform.desc}</p>
                  {platform.body && (
                    <div className="platform-section__body">
                      {platform.body.split('\n\n').map((para, j) => (
                        <p key={j}>{para}</p>
                      ))}
                    </div>
                  )}
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm platform-section__cta"
                  >
                    {platform.cta} <ExternalLink size={14} />
                  </a>
                </Reveal>

                {/* Right col: features + optional compare */}
                <div className="platform-section__sidebar">
                  <Reveal variant={isEven ? 'right' : 'left'}>
                    <div className="platform-features">
                      <h3 className="platform-features__title">{p.featuresTitle}</h3>
                      <RevealGroup>
                        <ul className="platform-features__list">
                          {platform.features.map((f, j) => (
                            <motion.li key={j} variants={fadeUp} className="platform-features__item">
                              <Check size={15} className="platform-features__check" />
                              {f}
                            </motion.li>
                          ))}
                        </ul>
                      </RevealGroup>
                    </div>
                  </Reveal>

                  {platform.compare && (
                    <Reveal variant={isEven ? 'right' : 'left'}>
                      <div className="platform-compare">
                        <h3 className="platform-features__title">{p.howWeDiffer}</h3>
                        <table className="platform-compare__table">
                          <thead>
                            <tr>
                              <th></th>
                              <th>{platform.compareUs}</th>
                              <th>{platform.compareThem}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {platform.compare.map((row, j) => (
                              <tr key={j}>
                                <td className="platform-compare__aspect">{row.aspect}</td>
                                <td className="platform-compare__us">{row.us}</td>
                                <td className="platform-compare__them">{row.them}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Reveal>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">{p.ctaNeedHelp}</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>{p.ctaNeedHelpSub}</p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              {p.ctaTalk} <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
