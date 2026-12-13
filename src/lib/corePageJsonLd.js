// JSON-LD di pagina delle pagine core senza JSON-LD proprio: home, Chi siamo,
// Servizi, Esperienza, Contatti e privacy (riposizionamento, blocco 6, punto 9).
//
// Un solo builder per l'HTML statico (scripts/generate_seo_html.mjs) e per la
// pagina React (src/components/shared/Seo.jsx, tramite src/lib/seoHead.js),
// così i due non divergono.
//  - WebPage con isPartOf verso il nodo WebSite (#website), non verso
//    l'organizzazione;
//  - BreadcrumbList Home → pagina, tranne che nella home (avrebbe un solo
//    elemento).
// La FAQ, le guide, i servizi e le aree hanno il loro builder (FAQPage,
// Service, BreadcrumbList). `t` è translations[lang].
import { coreMetaByLang } from './coreMeta.js';
import { langPath } from './locale.js';

const SITE_URL = 'https://gianlucapiazza.com';

/** Percorsi senza prefisso di lingua che usano questo builder. */
export const CORE_JSON_LD_PATHS = ['/', '/about', '/services', '/projects', '/contact', '/privacy'];

const breadcrumbName = (pagePath, t) => ({
  '/about': t.nav.about,
  '/services': t.nav.services,
  '/projects': t.nav.projects,
  '/contact': t.nav.contact,
  '/privacy': t.privacy.title,
}[pagePath]);

export function buildCorePageJsonLd(pagePath, lang, t) {
  const meta = coreMetaByLang[lang][pagePath];
  const pageUrl = `${SITE_URL}${langPath(pagePath, lang)}`;
  const webPage = {
    '@type': 'WebPage',
    '@id': pageUrl,
    name: meta.title,
    description: meta.description,
    url: pageUrl,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  if (pagePath === '/') {
    return { '@context': 'https://schema.org', ...webPage };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      webPage,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE_URL}${langPath('/', lang)}` },
          { '@type': 'ListItem', position: 2, name: breadcrumbName(pagePath, t), item: pageUrl },
        ],
      },
    ],
  };
}
