import React from 'react';
import { Link } from 'wouter';
import { useTranslation } from '../i18n/context';

export function Privacy() {
  const { t } = useTranslation();

  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="container">
          <h1 className="privacy-hero__heading">{t.privacy.heading}</h1>
          <p className="privacy-hero__intro">{t.privacy.intro}</p>
        </div>
      </section>

      <section className="privacy-content">
        <div className="container">
          <div className="privacy-body">
            {t.privacy.sections.map((section) => (
              <div key={section.title} className="privacy-section">
                <h2 className="privacy-section__title">{section.title}</h2>
                {section.isList ? (
                  <ul className="privacy-section__list">
                    {section.body.split('\n').filter(Boolean).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  section.body.split('\n\n').map((para, i) => (
                    <p key={i} className="privacy-section__body">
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

            <div className="privacy-contact">
              <Link href="/contact" className="btn btn--primary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
