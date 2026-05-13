import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Globe, Server, ShoppingBag, Search, Mail, ArrowRight } from 'lucide-react';
import { useTranslation } from '../i18n/context';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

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

const platformIcons = [Globe, Server, ShoppingBag, Search, Mail];

const platforms = [
  {
    name: "ZenaDomains",
    url: "https://zenadomains.it",
    badge: "Domain Registrar",
    desc: "Our own domain registrar for clients. Register, renew and manage domains with full DNS control and WHOIS privacy.",
    highlights: [
      "Register & renew .it, .com, .eu and 500+ TLDs",
      "Full DNS zone management via intuitive panel",
      "WHOIS privacy protection included",
      "Domain transfer with zero downtime",
      "Nameservers: asterix.zenahost.it / panoramix.zenahost.it",
    ],
  },
  {
    name: "Zena.host",
    url: "https://zena.host",
    badge: "Hosting Portal",
    desc: "The managed hosting portal where clients can view their hosting packages, resource usage and service status.",
    highlights: [
      "HestiaCP-powered control panel",
      "Live resource & service status dashboard",
      "Manage domains, mailboxes and databases",
      "Backed by OVH & Hetzner infrastructure",
      "Nextcloud file storage available as add-on",
    ],
  },
  {
    name: "ZenaConsult Products",
    url: "https://products.zenaconsult.com",
    badge: "Product Catalog",
    desc: "Our curated Amazon product catalog: hardware, accessories and peripherals we recommend and can source for clients.",
    highlights: [
      "Vetted workstations, laptops & peripherals",
      "Server and NAS hardware recommendations",
      "Direct procurement via ZenaConsult",
      "Enterprise & SMB configurations",
      "Updated regularly with new products",
    ],
  },
  {
    name: "DNS Inspector",
    url: "https://dns.zena.host",
    badge: "Free Tool",
    desc: "Free DNS lookup and diagnostic tool. Check A, MX, TXT, CNAME and other records for any domain instantly.",
    highlights: [
      "A, AAAA, MX, TXT, CNAME, NS lookups",
      "Instant propagation check worldwide",
      "No account required; fully public",
      "Useful for email deliverability debugging",
      "SSL certificate validity check",
    ],
  },
  {
    name: "DKIM Capture Lab",
    url: "https://dkim.zena.host",
    badge: "Free Tool",
    desc: "Test and verify DKIM signatures on outbound email. Useful for diagnosing email deliverability issues.",
    highlights: [
      "Unique capture address per test session",
      "Verifies DKIM signature validity",
      "Shows SPF and DMARC alignment",
      "Raw email headers inspection",
      "Diagnose deliverability issues before going live",
    ],
  },
];

export function Platforms() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Our Platforms</span>
            <h1 className="page-hero__title">Tools & portals built for our clients</h1>
            <p className="page-hero__sub">
              Beyond advisory and support, ZenaConsult operates a suite of dedicated platforms: from domain registration to free diagnostic tools, all designed to put you in control of your IT.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Platform cards */}
      <section className="section">
        <div className="container">
          <RevealGroup className="platforms-grid">
            {platforms.map((p, i) => {
              const Icon = platformIcons[i % platformIcons.length];
              return (
                <motion.div key={p.name} variants={fadeUp} className="platform-card">
                  <div className="platform-card__header">
                    <div className="platform-card__icon">
                      <Icon size={24} />
                    </div>
                    <div>
                      <span className="platform-card__badge">{p.badge}</span>
                      <h2 className="platform-card__name">{p.name}</h2>
                    </div>
                  </div>
                  <p className="platform-card__desc">{p.desc}</p>
                  <ul className="platform-card__list">
                    {p.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--accent-outline btn--sm platform-card__cta"
                  >
                    Visit {p.name} <ExternalLink size={14} />
                  </a>
                </motion.div>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Need help getting started?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              Our team can set up and configure any of these platforms for your business. Get in touch and we'll handle the technical side.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Talk to us <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
