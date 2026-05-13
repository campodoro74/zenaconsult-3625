import React from 'react';
import { Link } from 'wouter';
import { Linkedin, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from '../../i18n/context';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/logo-icon.png" alt="" className="footer__logo-icon" />
              <img src="/logo-text.png" alt="ZenaConsult" className="footer__logo-wordmark" />
            </div>
            <p className="footer__tagline">{t.footer.tagline}</p>
            <div className="footer__social">
              <a href="https://www.linkedin.com/in/zenaconsult/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://www.facebook.com/ZenaConsult/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/zenaconsult/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href={`mailto:${t.contact.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__heading">{t.footer.servicesHeading}</h4>
            <ul className="footer__list">
              {t.footer.serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__heading">{t.footer.companyHeading}</h4>
            <ul className="footer__list">
              {t.footer.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__heading">{t.footer.contactHeading}</h4>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={14} />
                <span>{t.contact.address}</span>
              </li>
              <li>
                <Phone size={14} />
                <a href={`tel:${t.contact.phone}`}>{t.contact.phone}</a>
              </li>
              <li>
                <Mail size={14} />
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} ZenaConsult. {t.footer.rights}</span>
          <div className="footer__legal">
            <Link href="/privacy">{t.footer.privacy}</Link>
            <Link href="/terms">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
