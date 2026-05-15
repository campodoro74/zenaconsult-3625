import { useState, useEffect } from "react";
import { useTranslation } from "../../i18n/context";

const STORAGE_KEY = "cookie_consent";

export function CookieBanner() {
  const { lang } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      // localStorage blocked — don't show
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  const privacyLabel = lang === "it" ? "Privacy Policy" : "Privacy Policy";
  const text =
    lang === "it"
      ? "Utilizziamo cookie tecnici e, previo consenso, cookie analitici (Google Analytics 4). Continuando o cliccando Accetta, acconsenti all'uso dei cookie."
      : "We use essential cookies and, with your consent, analytics cookies (Google Analytics 4). By continuing or clicking Accept, you consent to their use.";
  const acceptLabel = lang === "it" ? "Accetta" : "Accept";

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie consent">
      <p className="cookie-banner__text">
        {text}{" "}
        <a href="/privacy" className="cookie-banner__link">
          {privacyLabel}
        </a>
      </p>
      <button className="cookie-banner__btn" onClick={accept}>
        {acceptLabel}
      </button>
    </div>
  );
}
