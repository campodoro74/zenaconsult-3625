import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wifi, Shield, Lock, Eye, CheckCircle, ArrowRight, AlertTriangle, Users, FileText } from 'lucide-react';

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
    icon: Wifi,
    title: "Router & Wi-Fi Hardening",
    desc: "Change default credentials, disable UPnP, enforce WPA3, segment guest networks and update firmware; the basics that 90% of offices skip.",
  },
  {
    icon: Shield,
    title: "IoT Segmentation",
    desc: "Smart TVs, printers, cameras and IoT devices isolated on a separate VLAN. A compromised smart kettle can't reach your file server.",
  },
  {
    icon: Lock,
    title: "MFA & Password Management",
    desc: "Multi-factor authentication enforced across all critical accounts. Bitwarden or 1Password deployment for the whole team.",
  },
  {
    icon: Eye,
    title: "Endpoint Protection",
    desc: "Bitdefender GravityZone or Microsoft Defender for Business deployment. Centralised management console with real-time alerting.",
  },
  {
    icon: Users,
    title: "Security Awareness Training",
    desc: "Phishing simulation campaigns and staff training. Most breaches start with a human click; we help your team recognise the threat.",
  },
  {
    icon: FileText,
    title: "Audit & Action Plan",
    desc: "We assess your full attack surface and deliver a prioritised remediation plan. No jargon, just a clear list of what to fix and in what order.",
  },
];

const included = [
  "Network security audit (router, Wi-Fi, firewall)",
  "Router configuration hardening",
  "WPA3 Wi-Fi security enforcement",
  "Guest network isolation",
  "VLAN segmentation for IoT devices",
  "Firewall rule review and tightening",
  "MFA rollout for Microsoft 365, Google, and other services",
  "Password manager deployment (Bitwarden / 1Password)",
  "Bitdefender GravityZone or Microsoft Defender deployment",
  "Endpoint encryption (BitLocker / FileVault)",
  "Phishing awareness training session",
  "Security posture report with prioritised actions",
  "Ongoing vulnerability scanning",
];

const threats = [
  { threat: "Weak Wi-Fi passwords", fix: "WPA3 + strong passphrase policy" },
  { threat: "Default router credentials", fix: "Admin password hardening + firmware update" },
  { threat: "No MFA on email accounts", fix: "Authenticator app rollout across all accounts" },
  { threat: "IoT devices on main network", fix: "VLAN isolation for all IoT & smart devices" },
  { threat: "No endpoint protection", fix: "Bitdefender or Defender for Business deployment" },
  { threat: "Shared passwords / no manager", fix: "Bitwarden or 1Password for the whole team" },
];

export function SecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Home & Network Security</span>
            <h1 className="page-hero__title">Lock down your network before attackers do.</h1>
            <p className="page-hero__sub">
              Most SMB security breaches exploit the obvious: weak Wi-Fi, no MFA, default router passwords, IoT on the main network. We fix all of it, systematically, without disruption.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Audit my network <ArrowRight size={18} />
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e67e22', fontSize: '0.9rem' }}>
                <AlertTriangle size={14} /> 43% of cyberattacks target small businesses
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
              <h2 className="section-title">What we lock down</h2>
              <p className="section-sub">Layer by layer: network, identity, endpoints, and people.</p>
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

      {/* Threat/fix table */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Common threats we fix</h2>
              <p className="section-sub">A quick self-check; how many of these apply to your office right now?</p>
            </div>
          </Reveal>
          <Reveal>
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.9rem',
                maxWidth: '700px',
                margin: '0 auto',
              }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Threat</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Our fix</th>
                  </tr>
                </thead>
                <tbody>
                  {threats.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertTriangle size={14} style={{ color: '#e67e22', flexShrink: 0 }} />
                        {row.threat}
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: 'var(--primary)', fontWeight: 500 }}>
                        ✓ {row.fix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <h2 className="section-title">Get a security assessment</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              We'll audit your network, identify vulnerabilities and deliver a prioritised action plan, no obligation.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Book a security audit <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
