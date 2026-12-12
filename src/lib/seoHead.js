// Testa della pagina (title, meta, canonical, hreflang, JSON-LD di pagina)
// calcolata da percorso e lingua. Funzione pura: Seo.jsx la applica al
// documento, gli script di verifica la confrontano con l'HTML statico
// (riposizionamento, blocco 6, punti 7 e 9).
import { seoPages } from '../pages/seo/seoPageData.js';
import { SERVICE_IDS, servicePages, serviceMetaKey } from '../pages/services/servicePageData.js';
import { MARKET_AREA_IDS, marketAreaMeta, marketAreaMetaKey } from '../pages/markets/marketAreaMeta.js';
import { coreMetaByLang } from './coreMeta.js';
import { buildCorePageJsonLd, CORE_JSON_LD_PATHS } from './corePageJsonLd.js';
import { alternatePath, langPath, splitLangPath } from './locale.js';

export const SITE_URL = 'https://gianlucapiazza.com';

const seoLandingMeta = (lang) => Object.values(seoPages).reduce((acc, page) => {
    acc[page.path] = {
        title: page[lang].title,
        description: page[lang].description,
        keywords: page.keywords,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

// Pagine servizio (blocco 2): slug diversi per lingua, quindi la chiave è il
// percorso della lingua senza prefisso (/services/us-sales-channel in inglese).
const serviceMeta = (lang) => SERVICE_IDS.reduce((acc, id) => {
    acc[serviceMetaKey(id, lang)] = {
        title: servicePages[id][lang].title,
        description: servicePages[id][lang].description,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

// Pagine area (blocco 3): come i servizi, chiave = percorso della lingua senza
// prefisso (/markets/florida in inglese, /mercati/florida in italiano).
const marketAreaMetaByPath = (lang) => MARKET_AREA_IDS.reduce((acc, id) => {
    acc[marketAreaMetaKey(id, lang)] = {
        title: marketAreaMeta[id][lang].title,
        description: marketAreaMeta[id][lang].description,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

export const META_BY_PATH = {
    it: { ...coreMetaByLang.it, ...seoLandingMeta('it'), ...serviceMeta('it'), ...marketAreaMetaByPath('it') },
    en: { ...coreMetaByLang.en, ...seoLandingMeta('en'), ...serviceMeta('en'), ...marketAreaMetaByPath('en') },
};

/**
 * @param {object} input
 * @param {string} input.pathname  percorso dell'URL (con /en per l'inglese)
 * @param {'it'|'en'} input.language
 * @param {object} input.t         translations[language]
 * @param {string} [input.title]   override della pagina
 * @param {string} [input.description]
 * @param {string} [input.keywords]
 * @param {object} [input.jsonLd]  JSON-LD proprio della pagina (FAQ, guide, servizi, aree)
 * @returns {{
 *   isKnownPath: boolean, title: string, description: string, keywords: string|null,
 *   robots: string, canonical: string|null, alternates: Record<string, string>|null,
 *   pageJsonLd: object|null|undefined,
 * }} canonical e alternates null = da togliere; pageJsonLd: oggetto = da scrivere,
 *    null = da togliere, undefined = lasciare quello che c'è (lo scrive la pagina).
 */
export function resolveSeoHead({ pathname, language, t, title, description, keywords, jsonLd }) {
    const raw = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    const { path } = splitLangPath(raw);
    const pathMeta = META_BY_PATH[language][path];
    const isKnownPath = Boolean(pathMeta || title || description);
    const meta = {
        ...(pathMeta || META_BY_PATH[language]['/']),
        // Pagina sconosciuta (404): title della 404 nella lingua dell'URL
        // (blocco 6, punto 7), come dist/404.html.
        ...(isKnownPath ? {} : { title: `${t.notFound.title} | GP & Partners` }),
        ...(title ? { title } : {}),
        ...(description ? { description } : {}),
        ...(keywords ? { keywords } : {}),
    };

    // Il canonical punta all'URL della lingua corrente, non alla radice:
    // altrimenti le pagine /en si dichiarerebbero duplicati di quelle
    // italiane e non verrebbero indicizzate.
    const selfPath = langPath(path, language);
    const canonical = `${SITE_URL}${selfPath === '/' ? '/' : selfPath}`;
    // Ogni pagina dichiara la propria controparte nell'altra lingua.
    // x-default va all'italiano, che vive alla radice. alternatePath
    // conosce anche le pagine con slug tradotto (servizi e aree).
    const itHref = `${SITE_URL}${alternatePath(raw, 'it')}`;
    const enHref = `${SITE_URL}${alternatePath(raw, 'en')}`;

    // JSON-LD di pagina (blocco 6, punto 9). Il JSON-LD di sito
    // (Organization/Person/WebSite) è statico (structured-data-site).
    //  - jsonLd passato dalla pagina (FAQ, guide, servizi, aree): quello;
    //  - 404: nessuno;
    //  - pagine core: lo stesso builder dell'HTML statico (WebPage, più
    //    BreadcrumbList fuori dalla home);
    //  - altrimenti resta quello che c'è: lo scrive la pagina stessa.
    let pageJsonLd;
    if (jsonLd) {
        pageJsonLd = jsonLd;
    } else if (!isKnownPath) {
        pageJsonLd = null;
    } else if (CORE_JSON_LD_PATHS.includes(path)) {
        pageJsonLd = buildCorePageJsonLd(path, language, t);
    }

    return {
        isKnownPath,
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords || null,
        robots: isKnownPath ? 'index, follow' : 'noindex, follow',
        // 404: nessun canonical, og:url o hreflang (blocco 6, punto 7).
        canonical: isKnownPath ? canonical : null,
        alternates: isKnownPath ? { it: itHref, en: enHref, 'x-default': itHref } : null,
        pageJsonLd,
    };
}
