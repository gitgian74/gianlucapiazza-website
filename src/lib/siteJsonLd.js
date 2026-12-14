// JSON-LD di sito (Organization, Person, WebSite). Riposizionamento, blocco 5.
//
// Un solo builder per le due lingue. scripts/generate_seo_html.mjs lo scrive in
// ogni pagina statica, nella lingua della pagina (script#structured-data-site);
// index.html contiene la versione italiana (template della build e server di
// sviluppo), che lo script di controllo del blocco verifica uguale a questa.
//
// Regole (00-comune.md e brief del blocco 5): nessun indirizzo, telefono o
// email; nessuna etichetta sulla dimensione delle aziende; nessun nome di
// aziende terze (elenco in scripts/forbidden-terms.json). La descrizione è la
// frase di posizionamento della proposta (§1), alla lettera; knowsAbout sono le
// competenze della pagina About (§4.1). `t` è translations[lang].
// Blocco 6, punto 9: niente serviceType sul nodo azienda; sta sui nodi Service
// delle pagine servizio, area e guida (servicePageData.js, marketAreaData.js,
// seoPageData.js).
import { langPath } from './locale.js';

const SITE_URL = 'https://gianlucapiazza.com';

/** Proposta di riposizionamento, §1 (una frase per lingua). */
export const POSITIONING = {
  it: 'Aiutiamo le aziende italiane, in primo luogo, e poi quelle europee, a entrare nel mercato USA aprendo un canale di vendita, offline e online, una sede produttiva, un ufficio commerciale, un evento di alto livello o un progetto contract e furniture, coordinando il progetto per intero con oltre 18 anni di esperienza nei mercati internazionali.',
  en: 'We help Italian companies first, and European companies next, enter the US market by opening a sales channel, offline and online, a production site, a commercial office, a high-level event or a contract and furniture project, coordinating the project end to end with 18+ years of experience in international markets.',
};

export function buildSiteJsonLd(lang, t) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#organization`,
        name: 'GP & Partners',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/images/og-default.jpg`,
        description: POSITIONING[lang],
        founder: { '@id': `${SITE_URL}/about#person` },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Place', name: 'Europe' },
        ],
        knowsLanguage: ['it', 'en'],
        sameAs: [
          'https://www.linkedin.com/company/gp-and-partners/',
          'https://www.instagram.com/gpandpartners/',
          'https://www.facebook.com/1187612164429372',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          url: `${SITE_URL}${langPath('/contact', lang)}`,
          availableLanguage: ['Italian', 'English'],
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/about#person`,
        name: 'Gianluca Piazza',
        url: `${SITE_URL}${langPath('/about', lang)}`,
        image: `${SITE_URL}/logo.png`,
        jobTitle: 'Founder',
        sameAs: ['https://www.linkedin.com/in/gianlucapiazza/'],
        worksFor: { '@id': `${SITE_URL}/#organization` },
        knowsAbout: t.about.skills,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'GP & Partners',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['it', 'en'],
      },
    ],
  };
}
