import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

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

const partnerGroups = [
  {
    category: 'Remote management & automation',
    partners: [
      { name: 'Action1',    logo: '/brands/action1.svg',       desc: 'RMM · patching · endpoints',       url: 'https://action1.com' },
      { name: 'Atera',      logo: '/brands/atera.svg',         desc: 'RMM · ticketing · workflows',      url: 'https://atera.com' },
    ],
  },
  {
    category: 'Security',
    partners: [
      { name: 'Bitdefender', logo: '/brands/bitdefender.svg',  desc: 'GravityZone · endpoint security',  url: 'https://bitdefender.com' },
      { name: 'Microsoft',   logo: '/brands/microsoft.svg',    desc: 'Identity · security · M365',       url: 'https://microsoft.com' },
    ],
  },
  {
    category: 'Productivity & creative',
    partners: [
      { name: 'Adobe',       logo: '/brands/adobe.svg',        desc: 'Creative Cloud · licensing',       url: 'https://adobe.com' },
      { name: 'GFI / Kerio', logo: '/brands/kerio-connect.svg',desc: 'Kerio Connect · mail · groupware', url: 'https://gfi.com' },
    ],
  },
  {
    category: 'Voice & communications',
    partners: [
      { name: '3CX',         logo: '/brands/3cx.png',          desc: 'VoIP PBX · SIP · trunks',          url: 'https://3cx.com' },
    ],
  },
  {
    category: 'Networking',
    partners: [
      { name: 'Ubiquiti',    logo: '/brands/ubiquiti.svg',     desc: 'Wi-Fi · switching',                url: 'https://ui.com' },
      { name: 'TP-Link',     logo: '/brands/tplink.svg',       desc: 'SMB networking',                   url: 'https://tp-link.com' },
      { name: 'Zyxel',       logo: '/brands/zyxel.png',        desc: 'Networking · accessories',         url: 'https://zyxel.com' },
    ],
  },
  {
    category: 'Firewalls',
    partners: [
      { name: 'OPNsense',    logo: '/brands/opnsense.svg',     desc: 'Segmentation · policies',          url: 'https://opnsense.org' },
      { name: 'pfSense',     logo: '/brands/pfsense.svg',      desc: 'Routing · VPN',                    url: 'https://pfsense.org' },
    ],
  },
  {
    category: 'Servers, virtualization & storage',
    partners: [
      { name: 'Proxmox',     logo: '/brands/proxmox.svg',      desc: 'Virtualization · clusters',        url: 'https://proxmox.com' },
      { name: 'Synology',    logo: '/brands/synology.svg',     desc: 'NAS · backup · sharing',           url: 'https://synology.com' },
      { name: 'QNAP',        logo: '/brands/qnap.svg',         desc: 'NAS · storage',                    url: 'https://qnap.com' },
      { name: 'Supermicro',  logo: '/brands/supermicro.png',   desc: 'Servers · components',             url: 'https://supermicro.com' },
    ],
  },
  {
    category: 'Cloud & hosting',
    partners: [
      { name: 'OVHcloud',    logo: '/brands/ovh.svg',          desc: 'Cloud · hosting',                  url: 'https://ovhcloud.com' },
      { name: 'IONOS',       logo: '/brands/ionos.svg',        desc: 'Hosting · domains',                url: 'https://ionos.com' },
      { name: 'Hetzner',     logo: '/brands/hetzner.svg',      desc: 'Cloud · dedicated',                url: 'https://hetzner.com' },
    ],
  },
  {
    category: 'Hardware (endpoints)',
    partners: [
      { name: 'Lenovo',      logo: '/brands/lenovo.svg',       desc: 'Workstations · laptops · fleet',   url: 'https://lenovo.com' },
      { name: 'Dell',        logo: '/brands/dell.svg',         desc: 'Workstations · laptops',           url: 'https://dell.com' },
      { name: 'HP',          logo: '/brands/hp.svg',           desc: 'Workstations · printers',          url: 'https://hp.com' },
      { name: 'Apple',       logo: '/brands/apple.svg',        desc: 'macOS · devices',                  url: 'https://apple.com' },
    ],
  },
  {
    category: 'Procurement',
    partners: [
      { name: 'Brevi',       logo: '/brands/brevi.png',        desc: 'Procurement · availability',       url: 'https://brevi.it' },
    ],
  },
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

      {/* Partners by category */}
      <section className="section">
        <div className="container">
          {partnerGroups.map((group) => (
            <div key={group.category} className="partner-group">
              <Reveal>
                <h2 className="partner-group__title">{group.category}</h2>
              </Reveal>
              <RevealGroup className="partner-logo-grid">
                {group.partners.map((partner) => (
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
                    <span className="partner-logo-card__desc">{partner.desc}</span>
                  </motion.a>
                ))}
              </RevealGroup>
            </div>
          ))}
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
