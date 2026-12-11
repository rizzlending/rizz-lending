'use client';

import { useEffect, useRef } from 'react';
import { getFbclid, getUtms, readCookie, whenConsentKnown, whenHubspotUtk, withGclid } from '@/lib/tracking';

// `embed=true` makes CreditAppCenter drop its own logo bar and footer, leaving
// just the form for the site header to sit above.
const APPLICATION_URL = 'https://application.rizzlending.com/applications/start/b3088bdf-6922-4801-a6f8-aeb6e487322e?embed=true';
const APPLICATION_ORIGIN = 'https://application.rizzlending.com';

export default function ApplicationFrame() {
  // The src is set once, after hydration, with the click ID already in it.
  // Server-rendering a src and swapping it afterwards would load the
  // application twice, so the iframe renders without one and the effect fills it in.
  // Consent and the HubSpot cookie are waited on together: UTMs stay off after
  // an opt-out, and the frame is not pointed at Credit App Center until
  // hubspotutk exists or the cookie wait times out (so a blocked script still
  // gets a form). Whichever finishes last releases the frame.
  const frameRef = useRef(null);
  useEffect(() => {
    let consentReady = false;
    let hutkSettled = false;
    let hutk;
    let assigned = false;

    const assign = () => {
      if (assigned || !consentReady || !hutkSettled || !frameRef.current || frameRef.current.getAttribute('src')) return;
      assigned = true;
      const url = new URL(withGclid(APPLICATION_URL));
      Object.entries({ fbclid: getFbclid(), ...getUtms(), hubspotutk: hutk || readCookie('hubspotutk') }).forEach(([key, value]) => value && url.searchParams.set(key, value));
      frameRef.current.src = url.toString();
    };

    const cancelConsent = whenConsentKnown(() => {
      consentReady = true;
      assign();
    });
    const cancelUtk = whenHubspotUtk((value) => {
      hutkSettled = true;
      hutk = value;
      assign();
    });

    return () => {
      assigned = true;
      cancelConsent();
      cancelUtk();
    };
  }, []);

  useEffect(() => {
    function handleMessage(event) {
      if (event.origin !== APPLICATION_ORIGIN) return;

      const data = event.data;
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
  }, []);

  return (
    <div className="application-frame">
      {/* Delegates camera and microphone to CreditAppCenter so an ID photo or
          liveness check can call getUserMedia. The Permissions-Policy header
          allowlists this origin; without this attribute the iframe still
          cannot use them. A file-picker upload does not need either one. */}
      <iframe ref={frameRef} title="Rizz Lending loan application" allow="camera https://application.rizzlending.com; microphone https://application.rizzlending.com" />
    </div>
  );
}
