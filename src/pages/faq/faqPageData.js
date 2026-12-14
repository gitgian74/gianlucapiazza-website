// Pagina FAQ (riposizionamento, blocco 4; proposta §5.1): /faq e /en/faq.
//
// Raccoglie le FAQ delle quattro pagine servizio, con un link a ciascuna
// pagina. Nessun testo nuovo: domande e risposte sono quelle di
// servicePageData.js (proposta §3.1–3.4), i titoli dei gruppi sono i titoli
// delle card della home (t.home.areas.items), H1 e riga sotto sono in t.faq,
// title e meta description in src/lib/coreMeta.js (§6).
//
// Usato sia dalla pagina React sia dall'HTML statico
// (scripts/generate_seo_html.mjs), così i due non divergono.
import { langPath } from '../../lib/locale.js';
import { SERVICE_IDS, servicePages } from '../services/servicePageData.js';

const SITE_URL = 'https://gianlucapiazza.com';

/** Percorso senza prefisso di lingua (uguale in italiano e in inglese). */
export const FAQ_PATH = '/faq';

/**
 * Un gruppo per pagina servizio, nell'ordine della home: titolo della card,
 * percorso della pagina servizio nella lingua, FAQ della pagina.
 * `t` è il dizionario della lingua (translations[lang]).
 */
export function faqGroups(lang, t) {
    // Blocco 9: una pagina servizio senza FAQ (Project Management Contract e
    // Furniture) non ha un gruppo.
    return SERVICE_IDS.filter((id) => servicePages[id][lang].faqs.length > 0).map((id) => ({
        id,
        title: t.home.areas.items.find((item) => item.id === id).title,
        path: servicePages[id].paths[lang],
        trackingId: servicePages[id].trackingId,
        faqs: servicePages[id][lang].faqs,
    }));
}

/** JSON-LD della pagina FAQ: FAQPage (tutte le domande) + BreadcrumbList. */
export function buildFaqPageJsonLd(lang, t) {
    const pageUrl = `${SITE_URL}${langPath(FAQ_PATH, lang)}`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'FAQPage',
                '@id': `${pageUrl}#faq`,
                inLanguage: lang,
                mainEntity: faqGroups(lang, t).flatMap((group) => group.faqs.map(([question, answer]) => ({
                    '@type': 'Question',
                    name: question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: answer,
                    },
                }))),
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${pageUrl}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE_URL}${langPath('/', lang)}` },
                    { '@type': 'ListItem', position: 2, name: t.faq.title, item: pageUrl },
                ],
            },
        ],
    };
}
