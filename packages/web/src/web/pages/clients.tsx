import React from 'react';
import { useTranslation } from '../i18n/context';

const BASE = 'https://www.zenaconsult.com/assets/images/';

const logos = [
  { src: '010-170x140.png',                    alt: '010 Films' },
  { src: 'Accademia-170x140.png',              alt: 'Accademia Ligustica di Belle Arti' },
  { src: 'agf-170x140.png',                    alt: 'AGF' },
  { src: 'anselmi-170x140.png',                alt: 'Anselmi' },
  { src: 'asmproshop-170x140.png',             alt: 'ASM Pro Shop' },
  { src: 'assoutenti-170x140.png',             alt: 'Assoutenti' },
  { src: 'barefoot-170x140.png',               alt: 'Barefoot' },
  { src: 'boutique-170x140.png',               alt: 'Boutique' },
  { src: 'cadenasso-170x140.png',              alt: 'Cadenasso' },
  { src: 'cucinotta-e-brancato-170x140.png',   alt: 'Cucinotta e Brancato' },
  { src: 'deep-energy-170x140.png',            alt: 'Deep Energy' },
  { src: 'ecoeridania-170x140.png',            alt: 'EcoEridania' },
  { src: 'ecotrade-170x140.png',               alt: 'Ecotrade' },
  { src: 'elah-170x140.png',                   alt: 'Elah' },
  { src: 'elysium-170x140.png',                alt: 'Elysium' },
  { src: 'exacto-170x140.png',                 alt: 'Exacto' },
  { src: 'fbtaverns-170x170.png',              alt: 'FB Taverns' },
  { src: 'gavino-170x140.png',                 alt: 'Gavino' },
  { src: 'go-evo-170x140.png',                 alt: 'Go Evo' },
  { src: 'help-our-kids-170x140.png',          alt: 'Help Our Kids' },
  { src: 'HW-170x140.png',                     alt: 'HW' },
  { src: 'like-bike-170x140.png',              alt: 'Like Bike' },
  { src: 'LRE-170x140.png',                    alt: 'LRE' },
  { src: 'mamberto-170x140.png',               alt: 'Mamberto' },
  { src: 'martini-170x140.png',                alt: 'Martini' },
  { src: 'merger-170x140.png',                 alt: 'Merger' },
  { src: 'monacoprojects-170x140.png',         alt: 'Monaco Projects' },
  { src: 'NTC-170x140.png',                    alt: 'NTC' },
  { src: 'oda-170x140.png',                    alt: 'ODA' },
  { src: 'politeama-170x140.png',              alt: 'Politeama' },
  { src: 'portofino-170x140.png',              alt: 'Portofino' },
  { src: 'prepress-170x140.png',               alt: 'Prepress' },
  { src: 'quantum.png-1-250x250.png',          alt: 'Quantum' },
  { src: 'renergetica-170x140.png',            alt: 'Renergetica' },
  { src: 'rockwell-170x140.png',               alt: 'Rockwell' },
  { src: 'stellar-170x140.png',                alt: 'Stellar' },
];

export default function ClientsPage() {
  const { t } = useTranslation();

  return (
    <main className="clients-page">
      <section className="clients-hero">
        <div className="container">
          <h1 className="clients-hero__heading">{t.clients.heading}</h1>
          <p className="clients-hero__sub">{t.clients.sub}</p>
        </div>
      </section>

      <section className="clients-grid-section">
        <div className="container">
          <div className="clients-grid">
            {logos.map((logo) => (
              <div key={logo.src} className="clients-grid__item">
                <img
                  src={`${BASE}${logo.src}`}
                  alt={logo.alt}
                  loading="lazy"
                  className="clients-grid__logo"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
