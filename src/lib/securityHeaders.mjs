// Headers for responses the Next server actually sends (HTML, RSC, /api).
// Netlify's CDN serves /_next/static, /videos and public files itself, and
// next.config headers never reach those. The same values are repeated in
// netlify.toml under [[headers]] for = "/*". Keep the two copies in sync.
//
// Strict-Transport-Security is spelled with this casing in netlify.toml on
// purpose: that is what replaces Netlify's default max-age=31536000 instead
// of appending a second HSTS header. No `preload` — submitting the domain to
// the preload list is a separate decision.

export const HSTS = 'max-age=63072000; includeSubDomains';

// camera and microphone stay available to the loan application iframe
// (CreditAppCenter, ID photo / liveness). A blanket camera=() cannot be
// undone by the iframe's allow attribute. geolocation and payment are not
// used by this site or that frame. File-picker uploads do not need camera.
export const PERMISSIONS_POLICY = ['camera=(self "https://application.rizzlending.com")', 'microphone=(self "https://application.rizzlending.com")', 'geolocation=()', 'payment=()'].join(', ');

// Report-Only until a preview pass is clean. 'unsafe-inline' covers Next's
// prerendered RSC payload (self.__next_f) plus the inline gtag and Meta
// snippets. Hashing those is not cache-safe: the RSC scripts change every
// build, and a nonce would force dynamic rendering. No 'unsafe-eval'.
//
// HubSpot script hosts are wildcards because layout.js builds them from
// NEXT_PUBLIC_HUBSPOT_REGION (na1 → js.hs-scripts.com, anything else →
// js-<region>.hs-scripts.com). A `*.example.com` source does not match the
// apex, so analytics.google.com is listed on its own. fonts.googleapis.com,
// fonts.gstatic.com, api.hubapi.com, ad.doubleclick.net, forms.hsforms.com
// and the LinkedIn pixel (snap.licdn.com, *.ads.linkedin.com, and the
// www.linkedin.com redirect hop on its collect image) are what the deploy
// preview actually reported. The collect image redirects through
// px4.ads.linkedin.com, which a px.ads.linkedin.com source does not match.
// connect.facebook.net is also an image for the pixel's error beacon. The Netlify preview drawer
// (app.netlify.com, injected only on *.netlify.app) is intentionally absent.
const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.hs-scripts.com https://js.hs-scripts.com https://js-na1.hs-scripts.com https://*.hs-banner.com https://js.hs-banner.com https://js.hs-analytics.net https://js.hsadspixel.net https://js.hscollectedforms.net https://static.hsappstatic.net https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://snap.licdn.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://cdn.sanity.io https://track.hubspot.com https://*.hubspot.com https://forms.hsforms.com https://www.facebook.com https://connect.facebook.net https://www.google.com https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net https://www.googleadservices.com https://*.ads.linkedin.com https://www.linkedin.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://*.hubspot.com https://api.hubapi.com https://*.hs-banner.com https://*.hs-analytics.net https://forms.hscollectedforms.net https://*.hscollectedforms.net https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://www.googletagmanager.com https://*.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://www.facebook.com https://connect.facebook.net https://*.ads.linkedin.com",
  "media-src 'self' https://cdn.sanity.io",
  'frame-src https://application.rizzlending.com https://td.doubleclick.net https://www.googletagmanager.com',
  "form-action 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
  'report-uri /api/csp-report',
  'report-to csp',
];

export const CONTENT_SECURITY_POLICY = CSP_DIRECTIVES.join('; ');

export const SECURITY_HEADERS = [
  { key: 'Strict-Transport-Security', value: HSTS },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Content-Security-Policy-Report-Only', value: CONTENT_SECURITY_POLICY },
  { key: 'Permissions-Policy', value: PERMISSIONS_POLICY },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  { key: 'Reporting-Endpoints', value: 'csp="/api/csp-report"' },
];
