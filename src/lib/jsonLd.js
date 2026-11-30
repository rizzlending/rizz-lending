import { SITE_URL, BREADCRUMBS } from '../data/site.js';

export const absoluteUrl = (path) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

export function breadcrumbTrail(path) {
  const trail = BREADCRUMBS[path];
  return trail ? [{ name: 'Home', path: '/' }, ...trail] : null;
}

// Google reads each breadcrumb's name from ListItem.name or from item.name.
// A bare URL in `item` leaves the entry as "Unnamed item" in Search Console,
// even though the result is valid. `item` is a Thing with `@id` and `name`
// (the same nesting as Google's microdata example). The list's own name is
// that trail, so the BreadcrumbList is not reported as unnamed either.
// https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
export function breadcrumbListNode(crumbs, id) {
  const itemListElement = (crumbs ?? [])
    .filter((crumb) => typeof crumb?.name === 'string' && crumb.name.trim() && crumb.path)
    .map((crumb, index) => {
      const name = crumb.name.trim();
      return {
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: { '@id': absoluteUrl(crumb.path), name },
      };
    });
  if (itemListElement.length < 2) return null;
  return {
    '@type': 'BreadcrumbList',
    ...(id && { '@id': id }),
    name: itemListElement.map((entry) => entry.name).join(' > '),
    itemListElement,
  };
}

export function siteJsonLd(socials) {
  const sameAs = (socials ?? []).map((social) => social.href).filter((href) => /^https?:\/\//i.test(href ?? ''));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FinancialService',
        '@id': `${SITE_URL}/#organization`,
        name: 'Rizz Lending',
        legalName: 'Rizz Lending LLC',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/logo.png`,
        telephone: '+1-801-880-9955',
        contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-801-880-9955' },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '13222 Tree Sparrow Dr., STE R-327',
          addressLocality: 'Riverton',
          addressRegion: 'UT',
          postalCode: '84096',
          addressCountry: 'US',
        },
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: '2682279' },
        ...(sameAs.length > 0 && { sameAs }),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Rizz Lending',
        url: SITE_URL,
        inLanguage: 'en-US',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function breadcrumbJsonLd(path) {
  const node = breadcrumbListNode(breadcrumbTrail(path));
  if (!node) return null;
  return { '@context': 'https://schema.org', ...node };
}
