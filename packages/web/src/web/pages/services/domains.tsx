import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Settings, Shield, RefreshCw, CheckCircle, ArrowRight, ExternalLink, Search, Lock } from 'lucide-react';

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
    icon: Globe,
    title: "ZenaDomains Registrar",
    desc: "We operate our own domain registrar portal at zenadomains.it. Register .it, .com, .eu and 500+ TLDs directly, no third-party resellers.",
  },
  {
    icon: Settings,
    title: "Full DNS Management",
    desc: "Complete DNS zone control: A, AAAA, MX, TXT, CNAME, NS, SRV records. Changes propagate globally within minutes via our authoritative nameservers.",
  },
  {
    icon: Shield,
    title: "WHOIS Privacy",
    desc: "Your personal details stay private. WHOIS privacy protection included on all eligible TLDs at no extra charge.",
  },
  {
    icon: RefreshCw,
    title: "Transfers & Renewals",
    desc: "We handle transfers from any registrar with zero downtime. Auto-renewal management so you never accidentally lose a domain.",
  },
  {
    icon: Search,
    title: "DNS Diagnostics",
    desc: "Free DNS propagation checker at dns.zena.host. Verify A, MX and TXT records globally within minutes of any change.",
  },
  {
    icon: Lock,
    title: "Domain Locking & Security",
    desc: "Registrar-lock enabled by default to prevent unauthorised transfers. EPP auth codes provided instantly when you need them.",
  },
];

const included = [
  "Domain registration via ZenaDomains registrar",
  ".it, .com, .eu, .net, .org and 500+ TLDs",
  "Full DNS zone management",
  "WHOIS privacy protection",
  "Domain transfer handling (EPP code management)",
  "Auto-renewal with advance notifications",
  "Custom nameserver configuration",
  "DNS diagnostic tool (dns.zena.host)",
  "Authoritative nameservers: asterix.zenahost.it / panoramix.zenahost.it",
  "DNS propagation monitoring",
  "Domain portfolio management for multiple domains",
  "Optional HestiaCP hosting integration",
];

export function DomainsPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Domain Management</span>
            <h1 className="page-hero__title">Your domains, under control. Always.</h1>
            <p className="page-hero__sub">
              We operate ZenaDomains, our own domain registrar, and manage DNS for all our clients' domains. Register, transfer, renew and configure in one place; zero drama.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem', justifyContent: 'center' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Manage my domains <ArrowRight size={18} />
              </Link>
              <a href="https://zenadomains.it" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
                ZenaDomains portal <ExternalLink size={16} />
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
              <h2 className="section-title">More than a registrar</h2>
              <p className="section-sub">We manage domains as part of your wider IT infrastructure, not in isolation.</p>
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

      {/* Nameservers callout */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '2rem',
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
            }}>
              <h3 style={{ marginBottom: '1rem' }}>Our authoritative nameservers</h3>
              <div style={{ fontFamily: 'monospace', fontSize: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary)' }}>asterix.zenahost.it</span>
                <span style={{ color: 'var(--primary)' }}>panoramix.zenahost.it</span>
              </div>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Point your domain here to use our managed DNS. Use <a href="https://dns.zena.host" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>dns.zena.host</a> to verify propagation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What's included */}
      <section className="section">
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

      {/* CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Need to transfer or register?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Contact us and we'll handle the full transfer or registration process; you just confirm the EPP code.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Get started <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
