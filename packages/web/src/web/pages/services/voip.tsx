import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, MessageSquare, Settings, Video, CheckCircle, ArrowRight, Headphones, RefreshCw } from 'lucide-react';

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
    icon: Phone,
    title: "3CX PBX Deployment",
    desc: "Full 3CX installation and configuration: on-premises, cloud-hosted or hybrid. Extensions, ring groups, call recording and voicemail to email.",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Messaging",
    desc: "WhatsApp Business, Facebook Messenger and SMS integrated directly into the 3CX platform. One interface for all customer communication channels.",
  },
  {
    icon: Settings,
    title: "IVR & Call Queues",
    desc: "Auto-attendant (IVR) menus, call queues with hold music, agent groups and overflow routing. Professional call experience from day one.",
  },
  {
    icon: Video,
    title: "Video Conferencing",
    desc: "Built-in video meetings with no per-minute charges. Screen sharing, file transfer and team chat included. Works on desktop and mobile.",
  },
  {
    icon: Headphones,
    title: "SIP Trunks & Number Porting",
    desc: "We configure SIP trunks with your chosen carrier and manage full number porting from your old system. Keep your existing numbers.",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Management",
    desc: "3CX licence renewals, firmware updates, extension changes and support included. We're your 3CX partner for the long term.",
  },
];

const included = [
  "3CX licence procurement and installation",
  "SIP trunk provisioning (Italian carriers)",
  "Number porting coordination",
  "Extension configuration for all users",
  "IVR / auto-attendant menu setup",
  "Call queue and ring group configuration",
  "Voicemail to email setup",
  "Call recording (compliant with GDPR)",
  "WhatsApp Business integration",
  "Facebook Messenger integration",
  "SMS channel integration",
  "Video conferencing (3CX Meet)",
  "Desktop and mobile softphone setup",
  "Firewall and NAT configuration for SIP",
  "Cut-over plan with minimal disruption",
  "User training session",
];

const cutover = [
  {
    title: "Prepare",
    desc: "Install and configure 3CX in parallel with your existing phone system. All settings tested before anything goes live.",
  },
  {
    title: "Pilot",
    desc: "Selected users cut over first. We validate call quality, IVR flow and integrations in a real-world environment.",
  },
  {
    title: "Go Live",
    desc: "Full organisation cutover. Number porting completed. Old system decommissioned on your timeline; no rush.",
  },
];

export function VoipPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · 3CX VoIP PBX</span>
            <h1 className="page-hero__title">Replace your phone system with something that actually works.</h1>
            <p className="page-hero__sub">
              We deploy and manage 3CX-based VoIP PBX systems for businesses ready to ditch their legacy phone infrastructure. SIP trunks, IVR, call queues, WhatsApp integration and video conferencing, all in one platform.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Get a VoIP quote <ArrowRight size={18} />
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
              <h2 className="section-title">One platform for all communication</h2>
              <p className="section-sub">Voice, video, messaging and omnichannel, unified in 3CX.</p>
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

      {/* Cut-over plan */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">Cut-over plan</h2>
              <p className="section-sub">We don't just install and leave; we manage the transition from your old system.</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {cutover.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__num">{i + 1}</div>
                <h3 className="step-card__title">{step.title}</h3>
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
            <h2 className="section-title">Ready to upgrade your phone system?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Contact us for a free assessment. We'll audit your current setup, count your lines and deliver a 3CX proposal within 48 hours.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Get a free proposal <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
