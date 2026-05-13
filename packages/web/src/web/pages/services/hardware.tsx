import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Monitor, Cpu, Server, ShoppingCart, CheckCircle, ArrowRight, MapPin, Wrench, BarChart } from 'lucide-react';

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

const categories = [
  {
    icon: Monitor,
    title: "Workstations & Laptops",
    desc: "Spec, procure and configure Windows and macOS machines for your team. From entry-level office workstations to high-performance developer setups.",
    items: ["Windows 11 Pro configuration & hardening", "macOS onboarding & MDM enrolment", "Screen, RAM and SSD upgrades", "Peripheral setup: monitors, docks, keyboards"],
  },
  {
    icon: Server,
    title: "Apple Devices",
    desc: "We support the full Apple ecosystem: MacBook, Mac Mini, iMac, iPhone and iPad, including Business Manager enrolment and MDM policy deployment.",
    items: ["Apple Business Manager setup", "MDM profile deployment (Intune / Jamf)", "iCloud for Business configuration", "AppleCare coordination"],
  },
  {
    icon: Cpu,
    title: "Servers & Infrastructure",
    desc: "On-site server procurement, rack installation, RAID configuration and NAS setup. Brands: Dell, HPE, Synology, QNAP, UniFi.",
    items: ["Server rack installation & cabling", "RAID and storage configuration", "NAS (Synology / QNAP) deployment", "Network switch and firewall installation"],
  },
  {
    icon: ShoppingCart,
    title: "Procurement & Sourcing",
    desc: "We source hardware at volume pricing through our supplier network. No markup surprises; you see our cost, we charge a transparent service fee.",
    items: ["Vetted supplier network (Dell, Lenovo, Apple)", "ZenaConsult Products catalog on Amazon", "Volume licensing and bulk orders", "Asset tagging and inventory management"],
  },
  {
    icon: Wrench,
    title: "Repairs & Upgrades",
    desc: "RAM upgrades, SSD replacements, screen repairs and component-level fixes. We extend hardware life rather than pushing unnecessary replacements.",
    items: ["RAM and SSD upgrades", "Screen and keyboard repairs", "Battery replacements (MacBook, laptops)", "Component diagnostics and fault tracing"],
  },
  {
    icon: BarChart,
    title: "Asset Management",
    desc: "Full hardware inventory: serial numbers, warranty expiry, assigned users and lifecycle status. Know exactly what you own and when it needs replacing.",
    items: ["Asset register with full lifecycle tracking", "Warranty expiry alerts", "End-of-life planning and budget forecasts", "Secure data wipe and responsible disposal"],
  },
];

const included = [
  "On-site installation and configuration",
  "Hardware audit and end-of-life assessment",
  "Data migration from old devices",
  "Driver installation and Windows/macOS updates",
  "Network integration (LAN, Wi-Fi, VPN)",
  "Printer and peripheral setup",
  "BIOS/firmware updates",
  "Warranty registration and liaison",
  "Hardware procurement at cost + service fee",
  "Asset inventory and documentation",
];

export function HardwarePage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Hardware Assistance</span>
            <h1 className="page-hero__title">Hardware procurement, setup and support - on-site.</h1>
            <p className="page-hero__sub">
              From sourcing the right workstation to racking a server or upgrading a NAS, we handle every piece of hardware your business needs. On-site service in Genoa and across Liguria.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg">
                Request a Visit <ArrowRight size={18} />
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <MapPin size={14} /> Genova & Liguria
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">What we cover</h2>
              <p className="section-sub">End-to-end hardware support for every device in your office.</p>
            </div>
          </Reveal>
          <RevealGroup className="diff__grid">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="diff__card">
                  <div className="diff__icon"><Icon size={22} /></div>
                  <h3 className="diff__title">{cat.title}</h3>
                  <p className="diff__desc">{cat.desc}</p>
                  <ul style={{ marginTop: '0.75rem', paddingLeft: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {cat.items.map((item, j) => <li key={j} style={{ marginBottom: '0.25rem' }}>{item}</li>)}
                  </ul>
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
              <h2 className="section-title">Service includes</h2>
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

      {/* How it works */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">How it works</h2>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {[
              { title: "Audit", desc: "We assess your current hardware estate: what to keep, upgrade or replace." },
              { title: "Procure", desc: "We source the right hardware at the best price through our vetted supplier network." },
              { title: "Deploy", desc: "On-site installation, configuration and integration with your existing systems." },
              { title: "Document", desc: "Full asset inventory handed over: serial numbers, warranties, configurations." },
            ].map((step, i) => (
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
            <h2 className="section-title">Need a hardware refresh?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Contact us for a free hardware audit. We'll tell you exactly what needs replacing and what can last another 3 years.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Book a free audit <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
