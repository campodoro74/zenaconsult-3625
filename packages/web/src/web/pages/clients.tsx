import React, { useRef } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Users, ShieldCheck, Clock, Star } from 'lucide-react';

const BASE = '/clients/';

const logos = [
  { src: '010-170x140.png',                    alt: '010 Films' },
  { src: 'Accademia-170x140.png',              alt: 'Accademia Ligustica di Belle Arti' },
  { src: 'agf-170x140.png',                    alt: 'AGF' },
  { src: 'anselmi-170x140.png',                alt: 'Anselmi' },
  { src: 'asmproshop-170x140.png',             alt: 'ASM Pro Shop' },
  { src: 'assoutenti-170x140.png',             alt: 'Assoutenti' },
  { src: 'barefoot-170x140.png',               alt: 'Barefoot' },
  { src: 'boutique-170x140.png',               alt: 'Boutique' },
  { src: 'cadenasso-170x140.png',              alt: 'Cadenasso' },
  { src: 'cucinotta-e-brancato-170x140.png',   alt: 'Cucinotta e Brancato' },
  { src: 'deep-energy-170x140.png',            alt: 'Deep Energy' },
  { src: 'ecoeridania-170x140.png',            alt: 'EcoEridania' },
  { src: 'ecotrade-170x140.png',               alt: 'Ecotrade' },
  { src: 'elah-170x140.png',                   alt: 'Elah' },
  { src: 'elysium-170x140.png',                alt: 'Elysium' },
  { src: 'exacto-170x140.png',                 alt: 'Exacto' },
  { src: 'fbtaverns-170x170.png',              alt: 'FB Taverns' },
  { src: 'gavino-170x140.png',                 alt: 'Gavino' },
  { src: 'go-evo-170x140.png',                 alt: 'Go Evo' },
  { src: 'help-our-kids-170x140.png',          alt: 'Help Our Kids' },
  { src: 'HW-170x140.png',                     alt: 'HW' },
  { src: 'like-bike-170x140.png',              alt: 'Like Bike' },
  { src: 'LRE-170x140.png',                    alt: 'LRE' },
  { src: 'mamberto-170x140.png',               alt: 'Mamberto' },
  { src: 'martini-170x140.png',                alt: 'Martini' },
  { src: 'merger-170x140.png',                 alt: 'Merger' },
  { src: 'monacoprojects-170x140.png',         alt: 'Monaco Projects' },
  { src: 'NTC-170x140.png',                    alt: 'NTC' },
  { src: 'oda-170x140.png',                    alt: 'ODA' },
  { src: 'politeama-170x140.png',              alt: 'Politeama' },
  { src: 'portofino-170x140.png',              alt: 'Portofino' },
  { src: 'prepress-170x140.png',               alt: 'Prepress' },
  { src: 'quantum.png-1-250x250.png',          alt: 'Quantum' },
  { src: 'renergetica-170x140.png',            alt: 'Renergetica' },
  { src: 'rockwell-170x140.png',               alt: 'Rockwell' },
  { src: 'stellar-170x140.png',                alt: 'Stellar' },
];

const stats = [
  { icon: Users,       value: '200+',  label: 'Clients Served' },
  { icon: ShieldCheck, value: '35+',   label: 'Years of Expertise' },
  { icon: Clock,       value: '4',     label: 'Countries' },
  { icon: Star,        value: '1000+', label: 'Problems Solved' },
];

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };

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

export default function ClientsPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Our Clients</span>
            <h1 className="page-hero__title">Trusted by businesses across Europe</h1>
            <p className="page-hero__sub">
              From startups to established enterprises, we have built lasting partnerships
              with organisations that demand IT done right. Every client is a long-term
              relationship, not a ticket number.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats bar */}
      <section className="section" style={{ paddingTop: '3rem', paddingBottom: '3rem', background: 'var(--zc-light)' }}>
        <div className="container">
          <RevealGroup className="clients-stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <motion.div key={label} variants={fadeUp} className="clients-stat">
                <Icon size={28} strokeWidth={1.6} className="clients-stat__icon" />
                <span className="clients-stat__value">{value}</span>
                <span className="clients-stat__label">{label}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Value prop */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="clients-value">
              <div className="clients-value__text">
                <h2>Why our clients stay with us</h2>
                <p>
                  We don't just fix problems — we prevent them. Our clients trust us because
                  we understand their business, speak their language, and show up when it
                  matters. With proactive monitoring, fast response times, and a team that
                  genuinely cares, downtime becomes an exception rather than a routine.
                </p>
                <p>
                  Whether it's a five-person office in Genoa or a multi-site operation
                  spanning Monaco, London and Amsterdam, we deliver the same standard of
                  service: thorough, honest, and built to last.
                </p>
              </div>
              <div className="clients-value__pillars">
                {[
                  { title: 'Long-term partnerships', body: 'Most of our clients have been with us for years. We grow with them and adapt as their needs evolve.' },
                  { title: 'Measurable outcomes', body: 'We set clear goals and track them. Less downtime, faster support, lower IT costs — we hold ourselves accountable.' },
                  { title: 'No-nonsense advice', body: 'We tell clients what they need, not what sounds impressive. Our recommendations are always in their interest.' },
                  { title: 'Cross-industry experience', body: 'From creative agencies to energy companies and cultural institutions — we have seen it all and solved most of it.' },
                ].map((p) => (
                  <div key={p.title} className="clients-pillar">
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Logo grid */}
      <section className="section" style={{ background: 'var(--zc-light)' }}>
        <div className="container">
          <Reveal>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>A selection of our clients</h2>
          </Reveal>
          <RevealGroup className="clients-logo-grid">
            {logos.map((logo) => (
              <motion.div
                key={logo.src}
                variants={fadeUp}
                className="clients-logo-card"
                whileHover={{ y: -4, boxShadow: '0 6px 20px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.97 }}
              >
                <img
                  src={`${BASE}${logo.src}`}
                  alt={logo.alt}
                  loading="lazy"
                  className="clients-logo-card__img"
                />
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
                <h2>Ready to join them?</h2>
                <p>Let's talk about what we can do for your business.</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Get in touch <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
