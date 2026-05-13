import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from '../../i18n/context';

export function AnnouncementBar() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="announcement-bar">
      <span>{t.announcement.text}</span>
      <a href={t.announcement.ctaHref} className="announcement-cta">
        {t.announcement.cta}
      </a>
      <button
        className="announcement-close"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
}
