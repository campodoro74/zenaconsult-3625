import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from '../../i18n/context';
import type { Lang } from '../../i18n/context';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export function Navbar() {
  const { t, lang, setLang } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = (href: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(href);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const slugs = ['it-concierge','hosting','hardware','backup','email','domains','m365','security','web','voip'];

  const navItems: NavItem[] = [
    {
      label: t.nav.services,
      href: '/services',
      children: t.services.items.map((item, i) => ({
        label: item.title,
        href: slugs[i] === 'it-concierge' ? '/it-concierge' : `/services/${slugs[i] ?? i}`,
        desc: item.navDesc,
      })),
    },
    { label: t.nav.itConcierge, href: '/it-concierge' },
    { label: t.nav.platforms, href: '/platforms' },
    { label: t.nav.pricing, href: '/pricing' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.partners, href: '/partners' },
    { label: t.nav.clients, href: '/clients' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleLang = () => setLang(lang === 'en' ? 'it' : 'en');

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link href="/" className="navbar__logo">
          <img src="/logo-icon.png" alt="" className="navbar__logo-icon" />
          <img src="/logo-text.png" alt="ZenaConsult" className="navbar__logo-wordmark" />
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__nav" ref={dropdownRef}>
          {navItems.map((item) => (
            <div
              key={item.href}
              className="navbar__item"
              onMouseEnter={() => item.children && openDropdown(item.href)}
              onMouseLeave={() => item.children && closeDropdown()}
            >
              <Link
                href={item.href}
                className={`navbar__link${location === item.href ? ' navbar__link--active' : ''}`}
              >
                {item.label}
                {item.children && <ChevronDown size={14} className="navbar__chevron" />}
              </Link>

              {item.children && activeDropdown === item.href && (
                <div
                  className="navbar__dropdown"
                  onMouseEnter={() => openDropdown(item.href)}
                  onMouseLeave={() => closeDropdown()}
                >
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} className="navbar__dropdown-item">
                      <span className="navbar__dropdown-label">{child.label}</span>
                      {child.desc && (
                        <span className="navbar__dropdown-desc">{child.desc}</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right actions */}
        <div className="navbar__actions">
          <button className="navbar__lang-toggle" onClick={toggleLang} aria-label="Toggle language">
            <Globe size={15} />
            <span>{lang === 'en' ? 'IT' : 'EN'}</span>
          </button>
          <Link href="/contact" className="btn btn--primary btn--sm">
            {t.nav.cta}
          </Link>
          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          {navItems.map((item) => (
            <div key={item.href}>
              <Link href={item.href} className="navbar__mobile-link">
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link key={child.href} href={child.href} className="navbar__mobile-child">
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link href="/contact" className="btn btn--primary" style={{ margin: '1rem 1.5rem' }}>
            {t.nav.cta}
          </Link>
          <button className="navbar__lang-toggle" onClick={toggleLang} style={{ margin: '0 1.5rem 1rem' }}>
            <Globe size={15} /> {lang === 'en' ? 'Italiano' : 'English'}
          </button>
        </div>
      )}
    </header>
  );
}
