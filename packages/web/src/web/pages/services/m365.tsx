import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Users, Shield, RefreshCw, CheckCircle, ArrowRight, Cloud, Settings, CreditCard } from 'lucide-react';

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
    icon: Mail,
    title: "Exchange Online & Email",
    desc: "Business email via Exchange Online with shared calendars, contacts, distribution groups and full mobile device sync.",
  },
  {
    icon: Users,
    title: "Teams, SharePoint & OneDrive",
    desc: "Collaborative workspaces, document management and secure file sharing. We configure governance policies, retention labels and access controls.",
  },
  {
    icon: Shield,
    title: "Entra ID & Intune",
    desc: "Identity management via Microsoft Entra ID (formerly Azure AD) with Conditional Access, MFA enforcement and Intune MDM for all devices.",
  },
  {
    icon: Cloud,
    title: "Defender & Security",
    desc: "Microsoft Defender for Business deployment: endpoint protection, anti-phishing, safe links, attack surface reduction rules.",
  },
  {
    icon: Settings,
    title: "Email Signatures (CodeTwo)",
    desc: "Centralised, server-side email signatures via CodeTwo. Consistent branding across every device and client, including mobile.",
  },
  {
    icon: CreditCard,
    title: "CSP Licensing",
    desc: "We're Microsoft CSP partners. We manage your M365 subscriptions, handle billing, and can adjust licences up or down as your team changes.",
  },
];

const apps = [
  "Exchange Online (business email)",
  "Microsoft Teams (chat, calls, meetings)",
  "SharePoint Online (intranet, document management)",
  "OneDrive for Business (personal cloud storage)",
  "Microsoft Entra ID (identity & access management)",
  "Microsoft Intune (MDM & MAM)",
  "Microsoft Defender for Business (endpoint security)",
  "Microsoft Purview (compliance & data governance)",
  "CodeTwo Email Signatures (branded signatures add-on)",
];

const migrationSteps = [
  {
    title: "Assess",
    desc: "Audit your current email/file infrastructure: Exchange on-prem, Google Workspace, or other, and map out migration scope.",
  },
  {
    title: "Prepare",
    desc: "Set up your Microsoft 365 tenant, configure domains, create user accounts and establish baseline security policies.",
  },
  {
    title: "Migrate",
    desc: "Staged mailbox migration with minimal disruption. SharePoint and OneDrive data migrated in parallel.",
  },
  {
    title: "Secure & Train",
    desc: "MFA rollout, Conditional Access policies, Intune enrolment, and a 30-minute user onboarding session per team.",
  },
];

const included = [
  "Microsoft 365 tenant setup and configuration",
  "License procurement (CSP pricing)",
  "Exchange Online configuration",
  "Teams deployment and channel governance",
  "SharePoint site architecture",
  "OneDrive rollout and quota policies",
  "Entra ID Conditional Access policies",
  "MFA enforcement (Authenticator app)",
  "Intune device enrolment (Windows, macOS, iOS, Android)",
  "Defender for Business setup",
  "Email migration from any provider",
  "CodeTwo signatures configuration (add-on)",
  "Ongoing tenant administration",
];

export function M365Page() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Microsoft 365</span>
            <h1 className="page-hero__title">Microsoft 365, deployed, secured and managed.</h1>
            <p className="page-hero__sub">
              We're Microsoft CSP partners. We handle everything from tenant setup and email migration to Intune MDM, Entra Conditional Access and Defender for Business, so your team gets the full M365 value from day one.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Start my M365 project <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">The full Microsoft 365 stack</h2>
              <p className="section-sub">Not just email; the whole productivity and security platform.</p>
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

      {/* Apps */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Applications we deploy</h2>
            </div>
          </Reveal>
          <RevealGroup className="inclusions__grid">
            {apps.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="inclusion-item">
                <CheckCircle size={16} className="why-us__check" />
                <span>{item}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Migration steps */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Migration process</h2>
              <p className="section-sub">From your current setup to a clean, secure M365 environment.</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {migrationSteps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{i + 1}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Full included list */}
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

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Ready to move to Microsoft 365?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              As a CSP partner we can provision licenses at volume pricing. Get in touch for a quote and migration plan.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Get a M365 quote <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
