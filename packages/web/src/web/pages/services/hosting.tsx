import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Shield, HardDrive, Zap, CheckCircle, ArrowRight, ExternalLink, RefreshCw, Globe } from 'lucide-react';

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

const features = [
  {
    icon: Server,
    title: "Enterprise Infrastructure",
    desc: "Hosted on OVH and Hetzner data centres in the EU. Redundant networking, hardware-level firewalls and 99.9% uptime SLA.",
  },
  {
    icon: Shield,
    title: "HestiaCP Control Panel",
    desc: "Clean, intuitive panel for managing domains, DNS, mailboxes, databases, SSL certificates and FTP; all in one place.",
  },
  {
    icon: HardDrive,
    title: "Nextcloud File Storage",
    desc: "Optional Nextcloud integration gives your team a private cloud drive: file sync, sharing, calendar, contacts and more.",
  },
  {
    icon: Zap,
    title: "Performance Tuned",
    desc: "NGINX + PHP-FPM stacks, LiteSpeed options, Redis caching, and free Let's Encrypt SSL certificates on every domain.",
  },
  {
    icon: RefreshCw,
    title: "Daily Backups",
    desc: "Automated daily backups with 30-day retention, stored separately from your hosting environment. One-click restore from the control panel.",
  },
  {
    icon: Globe,
    title: "Managed Migrations",
    desc: "We handle the full move from your current provider: DNS cutover, file transfer, database import and email migration with zero downtime.",
  },
];

const included = [
  "Managed Linux hosting (shared or VPS)",
  "HestiaCP control panel access",
  "Free SSL certificates (Let's Encrypt, auto-renew)",
  "Daily automated backups with 30-day retention",
  "MySQL / MariaDB databases",
  "FTP and SFTP access",
  "NGINX / Apache web server configuration",
  "PHP version management per domain",
  "DNS zone management",
  "Nextcloud file storage (optional add-on)",
  "Email hosting included (see Email Hosting service)",
  "Migration from existing hosting providers",
];

const plans = [
  {
    name: "Starter",
    specs: "5 GB SSD · 5 domains · 10 mailboxes",
    suitable: "Personal sites & small projects",
  },
  {
    name: "Business",
    specs: "20 GB SSD · 20 domains · 50 mailboxes",
    suitable: "SMBs and growing teams",
  },
  {
    name: "Pro",
    specs: "50 GB SSD · Unlimited domains · Unlimited mailboxes",
    suitable: "Agencies and multi-site clients",
  },
  {
    name: "VPS / Dedicated",
    specs: "Custom CPU, RAM & storage",
    suitable: "High-traffic sites and custom workloads",
  },
];

export function HostingPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Secure Hosting</span>
            <h1 className="page-hero__title">Secure, EU-hosted web hosting, fully managed.</h1>
            <p className="page-hero__sub">
              We provision, configure and monitor your hosting environment so you never have to think about servers again. HestiaCP panel, NGINX stack, daily backups, free SSL - all included.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem', justifyContent: 'center' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Get Hosting <ArrowRight size={18} />
              </Link>
              <a href="https://zena.host" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
                Client Portal <ExternalLink size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Why our hosting is different</h2>
              <p className="section-sub">Not a generic reseller; we manage every server ourselves.</p>
            </div>
          </Reveal>
          <RevealGroup className="diff__grid">
            {features.map((f, i) => {
              const Icon = f.icon;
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

      {/* What's included */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">What's included</h2>
            </div>
          </Reveal>
          <RevealGroup className="inclusions__grid">
            {included.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="inclusion-item">
                <CheckCircle size={16} className="why-us__check" />
                <span>{item}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Plans */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Hosting tiers</h2>
              <p className="section-sub">All plans are fully managed. Pricing on request.</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {plans.map((plan, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{i + 1}</div>
                <h3 className="step-card__title">{plan.name}</h3>
                <p className="step-card__desc" style={{ fontFamily: 'monospace', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{plan.specs}</p>
                <p className="step-card__desc">{plan.suitable}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Ready to migrate?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              We handle the full migration: zero downtime, DNS cutover included. Get in touch for a free assessment.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Contact us <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
