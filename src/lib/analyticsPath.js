// Percorsi per analytics (riposizionamento, blocco 7, punto 2): GA4, Meta e
// Vercel ricevono solo i percorsi delle route note del sito. Su una pagina 404
// si manda «/404», mai il percorso richiesto, che può contenere dati personali
// (per esempio un'email incollata nell'indirizzo). Funzione pura: la usano
// tracking.js e gli script di verifica.
import { META_BY_PATH } from './seoHead.js';
import { LANGS, langPath } from './locale.js';

export const NOT_FOUND_PATH = '/404';

// Le route del sito (23 pagine per lingua), dalla stessa tabella che dà title,
// canonical e sitemap. Chiave in minuscolo: React Router confronta i percorsi
// senza distinguere maiuscole e minuscole, e ignora lo slash finale.
const KNOWN_ROUTES = new Map(LANGS.flatMap((lang) => Object.keys(META_BY_PATH[lang])
    .map((path) => langPath(path, lang))
    .map((route) => [route.toLowerCase(), route])));

export const KNOWN_ROUTE_PATHS = [...KNOWN_ROUTES.values()];

/**
 * Route nota che corrisponde al percorso, o null (pagina 404).
 * ('/About/') -> '/about'   ('/en/markets/florida') -> '/en/markets/florida'
 * ('/mario.rossi@example.com') -> null
 */
export function knownRoutePath(pathname) {
    if (typeof pathname !== 'string' || !pathname.startsWith('/')) return null;
    let clean = pathname.split(/[?#]/)[0];
    try {
        clean = decodeURI(clean);
    } catch {
        return null;
    }
    if (clean.length > 1) clean = clean.replace(/\/+$/, '') || '/';
    return KNOWN_ROUTES.get(clean.toLowerCase()) || null;
}

/** Percorso da mandare ad analytics: la route nota, oppure «/404». */
export function analyticsPathFor(pathname) {
    return knownRoutePath(pathname) || NOT_FOUND_PATH;
}
