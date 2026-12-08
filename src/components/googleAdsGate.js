'use client';

import { useEffect, useState } from 'react';

// Same interaction-or-timeout gate as HubspotScript. Kept separate so the
// HubSpot loader is not part of this change. No immediate-load paths: the Ads
// tag waits everywhere, including /apply and /thank-you.
const INTERACTIONS = ['scroll', 'wheel', 'pointerdown', 'touchstart', 'keydown'];
const DELAY_AFTER_LOAD = 6000;

// Survives a remount of the layout so gtag('config', AW) runs once per page load.
let configuredId;

export default function GoogleAdsGate({ id, loadScript = false }) {
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (triggered) return;
    let timer;
    const trigger = () => setTriggered(true);
    const startTimer = () => {
      timer = setTimeout(trigger, DELAY_AFTER_LOAD);
    };
    INTERACTIONS.forEach((type) => window.addEventListener(type, trigger, { once: true, passive: true }));
    if (document.readyState === 'complete') startTimer();
    else window.addEventListener('load', startTimer, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', startTimer);
      INTERACTIONS.forEach((type) => window.removeEventListener(type, trigger));
    };
  }, [triggered]);

  useEffect(() => {
    if (!triggered || configuredId === id) return;
    configuredId = id;
    // With GA4 on the page, its gtag/js library is already queued and will fetch
    // the Ads container when it sees this config. Injecting gtag/js?id=AW as well
    // would download that container twice. The script tag is only needed when
    // there is no GA4 library to do the fetch.
    if (loadScript) {
      const script = document.createElement('script');
      script.id = 'gtag-aw';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.appendChild(script);
    }
    if (typeof window.gtag === 'function') window.gtag('config', id);
  }, [triggered, id, loadScript]);

  return null;
}
