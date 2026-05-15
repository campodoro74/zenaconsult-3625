import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Users, Target, Award } from 'lucide-react';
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

export function About() {
  const { t } = useTranslation();
  const a = t.about;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{a.eyebrow}</span>
            <h1 className="page-hero__title">{a.title}</h1>
            <p className="page-hero__sub">{a.sub}</p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container">
          <div className="about-mv">
            <Reveal className="about-mv__card">
              <Target size={32} className="about-mv__icon" />
              <h3>{a.missionTitle}</h3>
              <p>{a.mission}</p>
            </Reveal>
            <Reveal className="about-mv__card">
              <Award size={32} className="about-mv__icon" />
              <h3>{a.visionTitle}</h3>
              <p>{a.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Reveal>
            <h2 className="section-title">{a.storyTitle}</h2>
            <div className="about-story">
              {a.story.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{a.valuesTitle}</h2>
            </div>
          </Reveal>
          <RevealGroup className="diff__grid diff__grid--2col">
            {a.values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} className="diff__card">
                <div className="diff__icon"><Award size={22} /></div>
                <h3 className="diff__title">{v.title}</h3>
                <p className="diff__desc">{v.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">{a.teamTitle}</h2>
              <p className="section-sub">{a.teamSub}</p>
            </div>
          </Reveal>
          <RevealGroup className="team__grid">
            {a.team.map((member, i) => (
              <motion.div key={i} variants={fadeUp} className="team-card">
                <div className="team-card__avatar">
                  {member.photo
                    ? <img src={member.photo} alt={member.name} className="team-card__photo" />
                    : member.initials}
                </div>
                <h4 className="team-card__name">{member.name}</h4>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container">
          <RevealGroup className="stats-bar__grid">
            {a.stats.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="stats-bar__item">
                <span className="stats-bar__value">{s.value}</span>
                <span className="stats-bar__label">{s.label}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="newsletter-cta">
        <div className="container">
          <Reveal>
            <div className="newsletter-cta__inner">
              <div className="newsletter-cta__text">
                <h2>{a.ctaTitle}</h2>
                <p>{a.ctaSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {a.ctaBtn} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
