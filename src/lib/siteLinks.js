// Percorsi condivisi da home, footer (Layout.jsx) e HTML statico
// (scripts/generate_seo_html.mjs), così le tre viste non divergono.
//
// Le pagine dei servizi e delle aree hanno slug diversi tra italiano e
// inglese (proposta di riposizionamento, §3 e §4bis.1): per questo ogni voce
// porta il percorso completo per lingua, da usare con un <Link> normale e NON
// con LangLink (che aggiungerebbe /en una seconda volta).
// Se le pagine non esistono ancora le creano i blocchi 2 (servizi) e 3 (aree).

/**
 * Le aree servizio, nell'ordine delle card della home: le quattro del
 * riposizionamento e, dal blocco 9 (14/12/2026), «Project Management Contract
 * e Furniture», che ha lo stesso slug nelle due lingue.
 */
export const SERVICE_AREA_PATHS = {
    salesChannel: {
        it: '/services/canale-di-vendita-usa',
        en: '/en/services/us-sales-channel',
    },
    productionSite: {
        it: '/services/sede-produttiva-usa',
        en: '/en/services/us-production-site',
    },
    commercialOffice: {
        it: '/services/ufficio-commerciale-usa',
        en: '/en/services/us-commercial-office',
    },
    events: {
        it: '/services/eventi-usa',
        en: '/en/services/us-events',
    },
    pmContractFurniture: {
        it: '/services/project-management-contract-furniture',
        en: '/en/services/project-management-contract-furniture',
    },
};

/**
 * Le sei aree di mercato (proposta §4bis.1), al posto delle 12 città: le
 * pagine sono in src/pages/markets/ (blocco 3). Le vecchie URL delle città
 * vanno alle aree con un 301 in vercel.json (§4bis.4).
 */
export const MARKET_AREAS = [
    { id: 'florida', it: '/mercati/florida', en: '/en/markets/florida' },
    { id: 'texas', it: '/mercati/texas', en: '/en/markets/texas' },
    { id: 'california', it: '/mercati/california', en: '/en/markets/california' },
    { id: 'tri-state', it: '/mercati/tri-state', en: '/en/markets/tri-state' },
    { id: 'nevada', it: '/mercati/nevada', en: '/en/markets/nevada' },
    { id: 'caribbean', it: '/mercati/caraibi', en: '/en/markets/caribbean' },
];

/**
 * Registro delle pagine con slug diversi tra italiano e inglese: coppie
 * { it, en } con il percorso completo. Lo usano alternatePath (locale.js) per
 * lo switch di lingua e gli hreflang, Seo.jsx e scripts/generate_seo_html.mjs.
 * Le pagine fuori registro cambiano solo il prefisso /en.
 * Blocco 2: le quattro pagine servizio. Blocco 3: le sei aree di mercato.
 * Blocco 9: la quinta pagina servizio (stesso slug, solo il prefisso /en).
 */
export const LOCALIZED_PAGES = [...Object.values(SERVICE_AREA_PATHS), ...MARKET_AREAS];

/**
 * Guide e pagine di settore della colonna «Guide» del footer. Percorsi
 * attuali, uguali nelle due lingue a parte il prefisso /en: gli slug inglesi
 * delle guide sono previsti in Fase 2 (proposta §5.2).
 */
export const GUIDE_PATHS = [
    '/ricerca-distributori-usa',
    '/us-retail-partnerships',
    '/buyer-readiness-usa',
    '/agente-vs-distributore-usa',
    '/food-beverage-usa',
    '/moda-design-usa',
];

/** Unico recapito pubblico del sito (proposta §4.3). */
export const CONTACT_EMAIL = 'mail@gianlucapiazza.com';

/**
 * Ancora della sezione finale della home con il modulo (cta-home.md, decisione
 * finale di Gian del 12/12/2026): stessa in italiano e in inglese. In home il
 * bottone CTA porta qui; nelle altre pagine porta a /contact.
 */
export const CONTACT_ANCHOR = 'contatto';

/** Percorso di un'area servizio nella lingua indicata. */
export function serviceAreaPath(id, lang) {
    const paths = SERVICE_AREA_PATHS[id];
    return paths ? paths[lang === 'en' ? 'en' : 'it'] : undefined;
}
