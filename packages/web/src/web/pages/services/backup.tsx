import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HardDrive, RefreshCw, Shield, Cloud, CheckCircle, ArrowRight, AlertTriangle, Bell, Lock } from 'lucide-react';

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
    icon: HardDrive,
    title: "3-2-1 Rule + Triple Location",
    desc: "Three copies of your data, on two different media, with one offsite; we go further with a third geographic location for maximum resilience.",
  },
  {
    icon: Cloud,
    title: "VM & Physical Backups",
    desc: "Full Proxmox and VMware backup integration. Physical servers backed up via agents. Incremental backups to minimise bandwidth.",
  },
  {
    icon: Shield,
    title: "Microsoft 365 Backup",
    desc: "Exchange Online, SharePoint, OneDrive and Teams data backed up to your on-premises Synology or QNAP NAS, independent of Microsoft's retention policies.",
  },
  {
    icon: RefreshCw,
    title: "Restore Drills",
    desc: "A backup nobody tests is a backup nobody trusts. We schedule quarterly restore drills and document every result.",
  },
  {
    icon: Bell,
    title: "Monitoring & Alerting",
    desc: "Every backup job is monitored. Failed jobs trigger immediate alerts to our team so issues are caught before they become disasters.",
  },
  {
    icon: Lock,
    title: "Encrypted at Rest & in Transit",
    desc: "All backup data is AES-256 encrypted before leaving your systems. Stored encrypted, transferred over TLS. No unencrypted copies, ever.",
  },
];

const included = [
  "3-2-1 backup architecture design",
  "Proxmox Backup Server configuration",
  "VMware vSphere backup integration",
  "Veeam Backup & Replication setup",
  "Microsoft 365 backup to NAS (Synology / QNAP)",
  "Offsite replication to ZenaConsult cloud",
  "Automated backup monitoring & alerting",
  "Quarterly restore drill scheduling",
  "Backup job documentation and runbook",
  "Retention policy configuration",
  "Encrypted backup transport (TLS + AES-256)",
  "Recovery time objective (RTO) planning",
];

const steps = [
  {
    title: "Assess",
    desc: "We audit your current data landscape: what exists, where it lives, and what RPO/RTO your business actually needs.",
  },
  {
    title: "Design",
    desc: "We architect a 3-2-1+ solution tailored to your infrastructure: on-prem NAS, cloud replication and offsite cold storage.",
  },
  {
    title: "Deploy",
    desc: "We configure and test every backup job: servers, VMs, M365, databases, until every alert is green.",
  },
  {
    title: "Monitor",
    desc: "Continuous monitoring with alerting. Quarterly restore drills. Annual review of retention policies and storage growth.",
  },
];

export function BackupPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Secure Backup</span>
            <h1 className="page-hero__title">Backups that actually work when you need them.</h1>
            <p className="page-hero__sub">
              Most businesses discover their backup was broken only after a disaster. We implement, test and monitor a proper 3-2-1+ strategy, covering servers, VMs, Microsoft 365 and workstations.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Audit my backups <ArrowRight size={18} />
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e67e22', fontSize: '0.9rem' }}>
                <AlertTriangle size={14} /> 60% of SMBs that lose data permanently close within 6 months
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">A real backup strategy</h2>
              <p className="section-sub">Not just "set it and forget it"; we monitor and test every backup.</p>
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

      {/* Steps */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">How we work</h2>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{i + 1}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Is your backup untested?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              We offer a free backup audit: 30 minutes to assess your current setup and identify gaps before a disaster does.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Free backup audit <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
