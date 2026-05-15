import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };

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

const partners = [
  // Security & Management
  { name: 'Bitdefender', tag: 'Endpoint Security',      logo: '/brands/bitdefender.png',    url: 'https://bitdefender.com' },
  { name: 'Action1',     tag: 'Patch Management',        logo: '/brands/action1.png',        url: 'https://action1.com' },
  { name: 'Atera',       tag: 'RMM & Helpdesk',          logo: '/brands/atera.png',          url: 'https://atera.com' },
  { name: 'Microsoft',   tag: 'Cloud & Productivity',    logo: '/brands/microsoft.png',      url: 'https://microsoft.com' },
  // Networking & Firewall
  { name: 'Ubiquiti',    tag: 'Networking',               logo: '/brands/ubiquiti.png',       url: 'https://ui.com' },
  { name: 'TP-Link',     tag: 'Networking',               logo: '/brands/tplink.png',         url: 'https://tp-link.com' },
  { name: 'Zyxel',       tag: 'Networking & Firewall',    logo: '/brands/zyxel.png',          url: 'https://zyxel.com' },
  { name: 'OPNsense',    tag: 'Firewall & Routing',       logo: '/brands/opnsense.png',       url: 'https://opnsense.org' },
  { name: 'pfSense',     tag: 'Firewall & Routing',       logo: '/brands/pfsense.png',        url: 'https://pfsense.org' },
  // Communications
  { name: '3CX',         tag: 'VoIP & Unified Comms',    logo: '/brands/3cx-partner.webp',   url: 'https://3cx.com' },
  { name: 'GFI / Kerio', tag: 'Email & UTM',              logo: '/brands/kerio-connect.png',  url: 'https://gfi.com' },
  { name: 'Adobe',       tag: 'Creative & Document',      logo: '/brands/adobe.png',          url: 'https://adobe.com' },
  // Storage & Virtualisation
  { name: 'Synology',    tag: 'NAS & Backup',             logo: '/brands/synology.png',       url: 'https://synology.com' },
  { name: 'QNAP',        tag: 'NAS & Storage',            logo: '/brands/qnap.png',           url: 'https://qnap.com' },
  { name: 'Proxmox',     tag: 'Virtualisation',            logo: '/brands/proxmox.png',        url: 'https://proxmox.com' },
  { name: 'Supermicro',  tag: 'Server Hardware',          logo: '/brands/supermicro.png',     url: 'https://supermicro.com' },
  // Cloud & Hosting
  { name: 'OVHcloud',    tag: 'Cloud Hosting',            logo: '/brands/ovh.png',            url: 'https://ovhcloud.com' },
  { name: 'Hetzner',     tag: 'Cloud Hosting',            logo: '/brands/hetzner.png',        url: 'https://hetzner.com' },
  { name: 'IONOS',       tag: 'Cloud & Domains',          logo: '/brands/ionos.png',          url: 'https://ionos.com' },
  // Hardware
  { name: 'Dell',        tag: 'Workstations & Servers',   logo: '/brands/dell.png',           url: 'https://dell.com' },
  { name: 'Lenovo',      tag: 'Workstations & Servers',   logo: '/brands/lenovo.png',         url: 'https://lenovo.com' },
  { name: 'HP',          tag: 'Workstations & Printers',  logo: '/brands/hp.png',             url: 'https://hp.com' },
  { name: 'Apple',       tag: 'Mac & Mobile Devices',     logo: '/brands/apple.png',          url: 'https://apple.com' },
  { name: 'Brevi',       tag: 'AV & Collaboration',       logo: '/brands/brevi.png',          url: 'https://brevi.it' },
];

export function Partners() {
  const { t } = useTranslation();
  const p = t.partners;

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">{p.eyebrow}</span>
            <h1 className="page-hero__title">{p.title}</h1>
            <p className="page-hero__sub">{p.sub}</p>
          </Reveal>
        </div>
      </section>

      {/* Flat logo grid */}
      <section className="section">
        <div className="container">
          <RevealGroup className="partner-logo-grid">
            {partners.map((partner) => (
              <motion.a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                className="partner-logo-card"
              >
                <div className="partner-logo-card__img-wrap">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="partner-logo-card__img"
                    loading="lazy"
                  />
                </div>
                <span className="partner-logo-card__name">{partner.name}</span>
                <span className="partner-logo-card__tag">{partner.tag}</span>
              </motion.a>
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
                <h2>{p.ctaTitle}</h2>
                <p>{p.ctaSub}</p>
              </div>
              <Link href="/contact" className="btn btn--primary btn--lg">
                {p.ctaBtn} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
