'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PageViewTracker() {
  const { language } = useLanguage();

  useEffect(() => {
    // Only fire once per browser session to avoid double-counting
    if (sessionStorage.getItem('pv_tracked')) return;
    sessionStorage.setItem('pv_tracked', '1');

    fetch('/api/track/pageview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referrer: document.referrer || 'direct',
        language,
      }),
    }).catch(() => {});
  }, [language]);

  return null;
}
