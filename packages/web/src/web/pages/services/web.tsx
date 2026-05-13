import React from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Monitor, Zap, ShoppingCart, Search, CheckCircle, ArrowRight, Shield, RefreshCw } from 'lucide-react';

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
    icon: Monitor,
    title: "Mobile-First Design",
    desc: "Every site we build starts with mobile. Responsive layouts that work flawlessly from iPhone to ultrawide; no afterthought mobile views.",
  },
  {
    icon: Zap,
    title: "Performance Optimised",
    desc: "Core Web Vitals green across the board. Optimised images, lazy loading, minimal JavaScript and CDN delivery from our hosting infrastructure.",
  },
  {
    icon: ShoppingCart,
    title: "eCommerce",
    desc: "WooCommerce and custom eCommerce solutions. Product catalogues, payment gateways (Stripe, PayPal), inventory and order management.",
  },
  {
    icon: Search,
    title: "SEO Ready",
    desc: "Clean semantic HTML, structured data, sitemap generation, robots.txt configuration and Google Search Console setup included.",
  },
  {
    icon: Shield,
    title: "Security & SSL",
    desc: "HTTPS enforced on every site. Security headers configured, WordPress hardened, plugin updates managed. No open doors for bots.",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Maintenance",
    desc: "Hosting, updates, backups and monitoring all managed by us. You focus on your business; we keep your site running smoothly.",
  },
];

const process = [
  {
    title: "Discover",
    desc: "We learn your business, your audience and your goals. We audit your existing site (if any) and define success metrics.",
  },
  {
    title: "Design",
    desc: "Wireframes and visual design in Figma. You approve every screen before a line of code is written.",
  },
  {
    title: "Build",
    desc: "Development on our managed hosting infrastructure. CMS integration (WordPress, custom) so your team can manage content.",
  },
  {
    title: "Launch",
    desc: "DNS cutover, SSL certificate, redirects, sitemap submission. Zero-downtime deployment.",
  },
  {
    title: "Maintain",
    desc: "Ongoing CMS updates, plugin patches, security monitoring and content changes as part of a maintenance plan.",
  },
];

const included = [
  "Mobile-first responsive design",
  "Figma wireframes and mockups",
  "WordPress or custom CMS",
  "SSL certificate (Let's Encrypt, auto-renew)",
  "Contact forms with spam protection",
  "Google Analytics / Matomo setup",
  "SEO foundations (meta tags, sitemap, robots.txt)",
  "Structured data (Schema.org) markup",
  "Core Web Vitals optimisation",
  "Image compression and lazy loading",
  "DNS migration and cutover",
  "eCommerce (WooCommerce, Stripe/PayPal)",
  "Client portals and membership areas",
  "Website audit for existing sites",
  "Ongoing maintenance plan available",
];

export function WebPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--accent">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Services · Web Development</span>
            <h1 className="page-hero__title">Websites that work as hard as you do.</h1>
            <p className="page-hero__sub">
              We design and build fast, mobile-first websites for businesses and professionals. From simple brochure sites to eCommerce and client portals, fully managed on our hosting infrastructure.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <Link href="/contact" className="btn btn--primary btn--lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Start a project <ArrowRight size={18} />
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
              <h2 className="section-title">Built right, from the start</h2>
              <p className="section-sub">No page-builders. No bloated themes. Clean code on solid hosting.</p>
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

      {/* Process */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2 className="section-title">How we build</h2>
              <p className="section-sub">Five stages, no surprises.</p>
            </div>
          </Reveal>
          <RevealGroup className="steps">
            {process.map((step, i) => (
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

      {/* Audit CTA */}
      <section className="section" style={{ background: 'var(--surface-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
          <Reveal>
            <h2 className="section-title">Already have a website?</h2>
            <p className="section-sub" style={{ marginBottom: '2rem' }}>
              We offer a free website audit: performance scores, SEO gaps, security issues and mobile usability review. 30 minutes, no commitment.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Request a free audit <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
