import React from 'react';
import { Link } from 'wouter';
import { useTranslation } from '../i18n/context';

export function Privacy() {
  const { t } = useTranslation();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">{t.privacy.eyebrow}</span>
          <h1 className="page-hero__title">{t.privacy.heading}</h1>
          <p className="page-hero__sub">{t.privacy.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-body">
            {t.privacy.sections.map((section) => (
              <div key={section.title} className="legal-section">
                <h2 className="legal-section__title">{section.title}</h2>
                {section.isList ? (
                  <ul className="legal-section__list">
                    {section.body.split('\n').filter(Boolean).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  section.body.split('\n\n').map((para, i) => (
                    <p key={i} className="legal-section__body">
                      {para.split('\n').map((line, j, arr) => (
                        <React.Fragment key={j}>
                          {line}{j < arr.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  ))
                )}
              </div>
            ))}

            <div className="legal-cta">
              <Link href="/contact" className="btn btn--primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
