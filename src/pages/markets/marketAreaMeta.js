// Title e meta description delle pagine area (riposizionamento, blocco 3):
// proposta §4bis.1, uguali alla tabella di §6, copiati alla lettera da uno
// script una tantum del blocco 3. Sono testi approvati: non cambiarli senza
// una nuova approvazione (title ≤ 60 caratteri, meta ≤ 155).
// È separato da marketAreaData.js perché lo importa Seo.jsx, che sta nel
// bundle principale: qui solo i testi brevi; i contenuti delle pagine restano
// nel chunk caricato con la pagina area.
import { MARKET_AREAS } from '../../lib/siteLinks.js';
import { splitLangPath } from '../../lib/locale.js';

/** Ordine delle aree: lo stesso del footer (MARKET_AREAS, §4bis.1). */
export const MARKET_AREA_IDS = MARKET_AREAS.map((area) => area.id);

export const marketAreaMeta = {
    "florida": {
        it: {
            title: "Aprire in Florida: vendite, sedi, uffici | GP & Partners",
            description: "Apri un canale di vendita, una sede produttiva, un ufficio o un evento in Florida. Miami, South Florida e lo Stato. Scrivici.",
        },
        en: {
            title: "Opening in Florida: Sales, Sites, Offices | GP & Partners",
            description: "Open a US sales channel, production site, commercial office or event in Florida. Miami, South Florida and the state. Write to us.",
        },
    },
    "texas": {
        it: {
            title: "Aprire in Texas: vendite, sedi, uffici | GP & Partners",
            description: "Apri un canale di vendita, una sede produttiva, un ufficio o un evento in Texas: Dallas-Fort Worth, Houston, San Antonio. Scrivici.",
        },
        en: {
            title: "Opening in Texas: Sales, Sites, Offices | GP & Partners",
            description: "Open a US sales channel, production site, commercial office or event in Texas: Dallas-Fort Worth, Houston, San Antonio. Write to us.",
        },
    },
    "california": {
        it: {
            title: "Aprire in California: vendite, sedi, uffici | GP & Partners",
            description: "Apri un canale di vendita, una sede produttiva, un ufficio o un evento in California: Los Angeles, San Diego, Silicon Valley. Scrivici.",
        },
        en: {
            title: "Opening in California: Sales, Sites, Offices | GP & Partners",
            description: "Open a US sales channel, production site, commercial office or event in California: Los Angeles, San Diego, Silicon Valley. Write to us.",
        },
    },
    "tri-state": {
        it: {
            title: "Aprire nella Tri-State area: NY, NJ, CT | GP & Partners",
            description: "Apri un canale di vendita, una sede produttiva, un ufficio o un evento nella Tri-State area: New York, New Jersey e Connecticut. Scrivici.",
        },
        en: {
            title: "Opening in the Tri-State Area: NY, NJ, CT | GP & Partners",
            description: "Open a US sales channel, production site, commercial office or event in the Tri-State area: New York, New Jersey and Connecticut. Write to us.",
        },
    },
    "nevada": {
        it: {
            title: "Aprire in Nevada: vendite, sedi, uffici | GP & Partners",
            description: "Apri un canale di vendita, una sede produttiva, un ufficio o un evento in Nevada: Las Vegas, hospitality, food & beverage, fiere. Scrivici.",
        },
        en: {
            title: "Opening in Nevada: Sales, Sites, Offices | GP & Partners",
            description: "Open a US sales channel, production site, commercial office or event in Nevada: Las Vegas, hospitality, food and beverage, trade shows. Write to us.",
        },
    },
    "caribbean": {
        it: {
            title: "Caraibi: Dominicana, Costa Rica, Portorico | GP & Partners",
            description: "Area Caraibi: Repubblica Dominicana, Costa Rica, Porto Rico e Messico (Yucatán, Cancún). Canali di vendita, uffici ed eventi.",
        },
        en: {
            title: "Caribbean Area: DR, Costa Rica, Puerto Rico | GP & Partners",
            description: "Caribbean area: Dominican Republic, Costa Rica, Puerto Rico and Mexico (Yucatán, Cancún). Sales channels, offices and events.",
        },
    },
};

/** Percorso senza prefisso di lingua, come le chiavi dei meta in Seo.jsx. */
export function marketAreaMetaKey(id, lang) {
    const area = MARKET_AREAS.find((item) => item.id === id);
    return splitLangPath(area[lang === 'en' ? 'en' : 'it']).path;
}
