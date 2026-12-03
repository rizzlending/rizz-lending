'use client';

import { useEffect, useRef, useState } from 'react';
import { getFbclid, getUtms, readCookie, utmConsentDenied, whenConsentKnown, withGclid } from '@/lib/tracking';

// `embed=true` makes CreditAppCenter drop its own logo bar and footer, leaving
// just the form for the site header to sit above.
const APPLICATION_URL = 'https://application.rizzlending.com/applications/start/b3088bdf-6922-4801-a6f8-aeb6e487322e?embed=true';
const APPLICATION_ORIGIN = 'https://application.rizzlending.com';

// The opening screen is the short "how would you like to start?" choice.
// Later steps are full forms. CreditAppCenter does not report its height, so
// the document layout sizes the frame to each of those and leaves scrolling
// to the page. A taller reported height, if one ever arrives, replaces it.
// /apply keeps the viewport layout and does not use these heights.
const START_FRAME_HEIGHT = 460;
const STEP_FRAME_HEIGHT = 1560;

function reportedHeight(data) {
  const raw = typeof data === 'number' || typeof data === 'string' ? data : data?.height ?? data?.iframeHeight ?? data?.documentHeight;
  const height = Number(raw);
  if (!Number.isFinite(height) || height < 320 || height > 4000) return null;
  return Math.ceil(height);
}

function hasUtm(params) {
  return Object.keys(params).some((key) => key.startsWith('utm_') && params[key]);
}

export default function ApplicationFrame({ variant = 'viewport', defaultUtms = null }) {
  // The src is set once, after hydration, with the click ID already in it.
  // Server-rendering a src and swapping it afterwards would load the
  // application twice, so the iframe renders without one and the effect fills it in.
  // It waits for the consent answer so UTMs are left out after an opt-out.
  // Called with no props from /apply, so that page's frame is unchanged.
  const frameRef = useRef(null);
  const firstLoadAt = useRef(0);
  const documentLayout = variant === 'document';
  const [frameHeight, setFrameHeight] = useState(documentLayout ? START_FRAME_HEIGHT : null);
  const defaultUtmKey = defaultUtms ? JSON.stringify(defaultUtms) : '';

  useEffect(
    () =>
      whenConsentKnown(() => {
        if (!frameRef.current) return;
        const url = new URL(withGclid(APPLICATION_URL));
        const tracked = { fbclid: getFbclid(), ...getUtms(), hubspotutk: readCookie('hubspotutk') };
        // Partner pages can fill UTMs only when the visit brought none.
        // Incoming utm_* (URL or first touch) win, and an opt-out sends none.
        const defaults = defaultUtmKey && !utmConsentDenied() && !hasUtm(tracked) ? JSON.parse(defaultUtmKey) : null;
        const params = defaults ? { ...defaults, ...tracked } : tracked;
        Object.entries(params).forEach(([key, value]) => value && url.searchParams.set(key, value));
        frameRef.current.src = url.toString();
      }),
    [defaultUtmKey],
  );

  useEffect(() => {
    function handleMessage(event) {
      if (event.origin !== APPLICATION_ORIGIN) return;

      const data = event.data;
      if (documentLayout && data?.type !== 'applicationCompleted') {
        const height = reportedHeight(data);
        if (height) setFrameHeight((current) => Math.max(current || 0, height));
      }
      if (!data || data.type !== 'applicationCompleted') return;

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', {}, data.applicationId ? { eventID: String(data.applicationId) } : {});
      }

      if (data.url) {
        setTimeout(() => {
          window.location.href = data.url;
        }, 300);
      }
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [documentLayout]);

  function handleLoad() {
    if (!documentLayout || !frameRef.current?.src) return;
    const now = Date.now();
    // The start URL redirects once inside the frame. That second load is still
    // the short opening screen. A load after the reader has had a moment is a
    // later step, which needs the taller frame.
    if (!firstLoadAt.current) {
      firstLoadAt.current = now;
      setFrameHeight((current) => Math.max(current || 0, START_FRAME_HEIGHT));
      return;
    }
    if (now - firstLoadAt.current < 1500) return;
    setFrameHeight((current) => Math.max(current || 0, STEP_FRAME_HEIGHT));
  }

  return (
    <div className={documentLayout ? 'application-frame application-frame--document' : 'application-frame'}>
      <iframe ref={frameRef} title="Rizz Lending loan application" style={frameHeight ? { height: frameHeight } : undefined} onLoad={documentLayout ? handleLoad : undefined} />
    </div>
  );
}
