import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Shield, Settings, RefreshCw, CheckCircle, ArrowRight, ExternalLink, Globe, Lock } from 'lucide-react';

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
    icon: Shield,
    title: "SPF · DKIM · DMARC",
    desc: "We configure all three email authentication standards, so your messages land in the inbox, not spam, and nobody can spoof your domain.",
  },
  {
    icon: Mail,
    title: "HestiaCP Mail Server",
    desc: "Exim mail transfer agent with Dovecot IMAP, ClamAV anti-virus and SpamAssassin filtering. Webmail via Roundcube included.",
  },
  {
    icon: Settings,
    title: "Anti-Spam & Filtering",
    desc: "Multi-layer spam filtering with greylisting, RBL blacklist checks and per-user whitelists. Incoming and outgoing scanning.",
  },
  {
    icon: RefreshCw,
    title: "Migrations",
    desc: "We migrate mailboxes from any provider: Gmail Workspace, Aruba, Libero, Register.it, with zero data loss and minimal downtime.",
  },
  {
    icon: Globe,
    title: "Webmail & Mobile Sync",
    desc: "Roundcube webmail accessible from any browser. Full IMAP/SMTP support for Outlook, Apple Mail, Thunderbird and mobile apps.",
  },
  {
    icon: Lock,
    title: "SSL & Encryption",
    desc: "TLS enforced on all connections. Per-domain SSL certificates auto-renewed via Let's Encrypt. STARTTLS and SMTPS both supported.",
  },
];

const included = [
  "Business email on your own domain",
  "HestiaCP mailbox management",
  "SPF record configuration",
  "DKIM signing setup and key rotation",
  "DMARC policy deployment (monitor → quarantine → reject)",
  "Webmail access (Roundcube)",
  "IMAP/POP3/SMTP configuration for all clients",
  "ClamAV antivirus scanning",
  "SpamAssassin anti-spam filtering",
  "Email alias and catch-all configuration",
  "Mailing list setup",
  "Mailbox migration from existing providers",
  "Mobile device email setup (iOS, Android)",
];

const authSteps = [
  {
    title: "SPF",
    desc: "Defines which servers are allowed to send email for your domain. Prevents spoofing at the envelope level.",
  },
  {
    title: "DKIM",
    desc: "Cryptographically signs every outgoing message. Receiving servers verify the signature hasn't been tampered with.",
  },
  {
    title: "DMARC",
    desc: "Tells receiving servers what to do when SPF/DKIM fail. We start in monitor mode, then tighten to reject.",
  },
  {
    title: "Monitoring",
    desc: "DMARC aggregate reports reviewed monthly. We catch misconfigurations before they affect deliverability.",
  },
];

export function EmailPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Email Hosting</span>
            <h1 className="page-hero__title">Business email that actually reaches the inbox.</h1>
            <p className="page-hero__sub">
              We set up and manage email hosting on your domain, with SPF, DKIM and DMARC configured correctly from day one. No more spam folder surprises.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem', justifyContent: 'center' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Set up my email <ArrowRight size={18} />
              </Link>
              <a href="https://dkim.zena.host" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">
                Test my DKIM <ExternalLink size={16} />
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
              <h2 className="section-title">Deliverability-first email</h2>
              <p className="section-sub">Most hosts give you a mailbox. We give you a mailbox that works.</p>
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

      {/* Auth chain */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">The authentication chain</h2>
              <p className="section-sub">Three standards. All three configured. All three monitored.</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {authSteps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{step.title}</div>
                <h3 className="step-card__title" style={{ fontSize: '1rem' }}>{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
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
            <h2 className="section-title">Got emails going to spam?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Use our free DKIM Capture Lab to test your current setup, or contact us for a full email deliverability audit.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Get help <ArrowRight size={18} />
              </Link>
              <a href="https://dkim.zena.host" target="_blank" rel="noopener noreferrer" className="btn btn--accent-outline btn--lg">
                Free DKIM test <ExternalLink size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
