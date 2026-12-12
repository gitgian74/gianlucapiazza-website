// Guardiano delle richieste di analytics (riposizionamento, blocco 8, punto 2).
//
// gtag.js (GA4) e lo script di Vercel Web Analytics compongono da soli le
// richieste verso i loro collector. Il sito passa page_location e
// page_referrer ripuliti a ogni comando, ma non controlla gli eventi
// automatici: per esempio i page_view ai cambi di cronologia della
// misurazione avanzata di GA4 (si spengono solo dal pannello di GA4 e usano
// l'URL vero della pagina), o il referrer che lo script di Vercel legge da
// document.referrer (beforeSend cambia solo l'URL dell'evento).
//
// Questo modulo avvolge i canali con cui gli script mandano i dati: fetch,
// navigator.sendBeacon, XMLHttpRequest e i pixel a immagine (img.src). Solo
// per le richieste verso quei collector riscrive i dati prima che escano:
//   - GA4 (…google-analytics.com/g/collect, …analytics.google.com/g/collect):
//     dl (pagina) = origine + route nota, «/404» se sconosciuta;
//     dr (referrer) = solo origine.
//     Passano solo gli eventi del sito, marcati con OWN_EVENT_PARAM (tolto qui
//     prima dell'invio), e user_engagement, il tempo di coinvolgimento che
//     gtag manda da sé. Non partono gli eventi automatici: page_view da
//     cronologia, scroll, clic in uscita, ricerca nel sito, download, moduli,
//     video.
//     Gli altri collector Google (doubleclick, google.com, diagnostica del tag)
//     non partono;
//   - Vercel (/_vercel/insights/…), nel JSON: o (pagina) = origine + route
//     nota, r (referrer) = solo origine; ogni altro URL assoluto ridotto allo
//     stesso modo.
// Un corpo che non si può leggere non parte (fail closed). A chi chiama si
// risponde sempre «inviato» (fetch e sendBeacon): così nessuno ripiega su un
// altro canale con i dati originali. Un pixel impostato con setAttribute('src')
// invece che con la proprietà src non passa dal guardiano.
// Funzioni pure più l'installazione: le provano gli script di verifica.
import { analyticsPathFor } from './analyticsPath.js';

/** Parametro che marca gli eventi GA4 mandati dal sito; il guardiano lo toglie prima dell'invio. */
export const OWN_EVENT_PARAM = 'gp_own';
export const OWN_EVENT_VALUE = '1';
const OWN_EVENT_KEYS = new Set([`ep.${OWN_EVENT_PARAM}`, `epn.${OWN_EVENT_PARAM}`]);
// Eventi che gtag manda da sé e che passano (ripuliti): solo il tempo di coinvolgimento.
const GA_AUTOMATIC_ALLOWED = new Set(['user_engagement']);

const GA_HOST = /(^|\.)(google-analytics\.com|analytics\.google\.com)$/i;
const GOOGLE_HOST = /(^|\.)(google\.com|doubleclick\.net|googletagmanager\.com)$/i;
const GOOGLE_DROPPED_PATH = /\/(collect|td|ga-audiences)$/;
const VERCEL_PATH = '/_vercel/insights/';
const VERCEL_HOST = /(^|\.)vercel-insights\.com$/i;
const GUARD_FLAG = '__gpAnalyticsGuard';
// Su ogni XMLHttpRequest aperto verso un collector: { kind, url } originali.
const XHR_STATE = '__gpAnalyticsGuardRequest';

/** Referrer ridotto alla sola origine (schema e host); '' se assente o illeggibile. */
export function reduceReferrer(value) {
    if (typeof value !== 'string' || value === '') return '';
    let url;
    try {
        url = new URL(value);
    } catch {
        return '';
    }
    return url.host ? `${url.protocol}//${url.host}` : '';
}

/** URL di una pagina del sito: origine + route nota («/404» se sconosciuta); null se illeggibile. */
export function reducePageUrl(value, origin) {
    if (typeof value !== 'string' || value === '') return null;
    let url;
    try {
        url = new URL(value, origin);
    } catch {
        return null;
    }
    return `${origin}${analyticsPathFor(url.pathname)}`;
}

/**
 * Collector di una richiesta: 'ga' e 'vercel' (da ripulire), 'drop' (altri
 * collector Google: non parte), null (non è analytics: passa com'è).
 */
export function collectorOf(url, origin) {
    let parsed;
    try {
        parsed = new URL(url, origin);
    } catch {
        return null;
    }
    const { hostname, pathname } = parsed;
    if ((parsed.origin === origin && pathname.startsWith(VERCEL_PATH)) || VERCEL_HOST.test(hostname)) return 'vercel';
    if (GA_HOST.test(hostname) && pathname.endsWith('/g/collect')) return 'ga';
    if ((GA_HOST.test(hostname) || GOOGLE_HOST.test(hostname)) && GOOGLE_DROPPED_PATH.test(pathname)) return 'drop';
    return null;
}

// ── GA4 ─────────────────────────────────────────────────────────────────────

function decodePart(part) {
    try {
        return decodeURIComponent(part.replace(/\+/g, ' '));
    } catch {
        return null;
    }
}

// Coppie di una query string (o di una riga del corpo GA4), con il testo
// originale: le coppie che non cambiano escono identiche.
function queryPairs(query) {
    return query.split('&').filter(Boolean).map((raw) => {
        const at = raw.indexOf('=');
        const rawKey = at === -1 ? raw : raw.slice(0, at);
        return { raw, rawKey, key: decodePart(rawKey), value: decodePart(at === -1 ? '' : raw.slice(at + 1)) };
    });
}

const paramOf = (pairs, name) => pairs.find((pair) => pair.key === name)?.value ?? null;

function isAllowedGaEvent(pairs) {
    const name = paramOf(pairs, 'en');
    if (name !== null && GA_AUTOMATIC_ALLOWED.has(name)) return true;
    return pairs.some((pair) => OWN_EVENT_KEYS.has(pair.key) && pair.value === OWN_EVENT_VALUE);
}

// dl, dr e percorsi del sito ripuliti, marcatore tolto; una coppia non
// decodificabile non parte.
function cleanGaQuery(query, origin) {
    return queryPairs(query).flatMap(({ raw, rawKey, key, value }) => {
        if (key === null || value === null) return [];
        let next;
        if (key === 'dl') next = reducePageUrl(value, origin);
        else if (key === 'dr') next = reduceReferrer(value) || null;
        else if (OWN_EVENT_KEYS.has(key)) next = null;
        else if (key === 'ep.page_path' || key === 'ep.path') next = analyticsPathFor(value);
        else return [raw];
        return next === null ? [] : [`${rawKey}=${encodeURIComponent(next)}`];
    }).join('&');
}

// Indirizzo (senza hash) e query di un URL.
function splitUrl(url) {
    const [withoutHash] = url.split('#');
    const at = withoutHash.indexOf('?');
    return {
        base: at === -1 ? withoutHash : withoutHash.slice(0, at),
        query: at === -1 ? '' : withoutHash.slice(at + 1),
    };
}

/** URL di una richiesta GA4 con dl, dr e percorsi ripuliti e il marcatore tolto (non decide se parte). */
export function cleanGaUrl(url, origin) {
    const { base, query } = splitUrl(url);
    return `${base}?${cleanGaQuery(query, origin)}`;
}

/**
 * Richiesta GA4 ripulita: { url, body }, oppure null se non deve partire.
 * Un evento sta nella query (richiesta singola) oppure in una riga del corpo
 * (eventi raggruppati: la query ha allora i parametri comuni).
 */
export function sanitizeGaRequest(url, body, origin) {
    const pairs = queryPairs(splitUrl(url).query);
    const lines = typeof body === 'string' ? body.split(/\r?\n/).filter((line) => line.trim() !== '') : [];
    const queryHasEvent = paramOf(pairs, 'en') !== null;
    if (queryHasEvent && !isAllowedGaEvent(pairs)) return null;
    const kept = lines.filter((line) => isAllowedGaEvent(queryPairs(line))).map((line) => cleanGaQuery(line, origin));
    if (!queryHasEvent && kept.length === 0) return null;
    return {
        url: cleanGaUrl(url, origin),
        body: lines.length > 0 ? kept.join('\n') : body,
    };
}

// ── Vercel ──────────────────────────────────────────────────────────────────

function isSameOrigin(value, origin) {
    try {
        return new URL(value).origin === origin;
    } catch {
        return false;
    }
}

function cleanVercelItem(item, origin) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    const out = {};
    for (const [key, value] of Object.entries(item)) {
        if (key === 'o') {
            const page = reducePageUrl(value, origin);
            if (page === null) return null;
            out.o = page;
        } else if (key === 'r') {
            out.r = reduceReferrer(value);
        } else if (key === 'dp' && typeof value === 'string') {
            out.dp = analyticsPathFor(value);
        } else if (typeof value === 'string' && /^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
            // Un altro URL assoluto: del sito → route nota; esterno → solo origine.
            out[key] = isSameOrigin(value, origin) ? reducePageUrl(value, origin) : reduceReferrer(value);
        } else {
            out[key] = value;
        }
    }
    return out;
}

/** Corpo JSON di Vercel Analytics ripulito (stringa), oppure null se non deve partire. */
export function sanitizeVercelBody(text, origin) {
    let data;
    try {
        data = JSON.parse(text);
    } catch {
        return null;
    }
    if (Array.isArray(data)) {
        const items = data.map((item) => cleanVercelItem(item, origin));
        return items.includes(null) ? null : JSON.stringify(items);
    }
    const item = cleanVercelItem(data, origin);
    return item === null ? null : JSON.stringify(item);
}

/**
 * Richiesta verso un collector ripulita: { url, body } (body undefined = senza
 * corpo), oppure null se non deve partire.
 */
export function sanitizeAnalyticsRequest(kind, url, bodyText, origin) {
    if (kind === 'ga') return sanitizeGaRequest(url, bodyText, origin);
    if (kind === 'vercel') {
        // Il collector di Vercel non usa la query: una query sarebbe un dato sconosciuto.
        if (url.includes('?')) return null;
        if (bodyText === undefined) return { url, body: undefined };
        const body = sanitizeVercelBody(bodyText, origin);
        return body === null ? null : { url, body };
    }
    return null;
}

// ── Installazione ───────────────────────────────────────────────────────────

// Corpo come testo: { text: undefined } se non c'è, { text: null } se non si
// può leggere (FormData, stream…), { blob } se va letto in modo asincrono.
function bodyAsText(body) {
    if (body === undefined || body === null) return { text: undefined };
    if (typeof body === 'string') return { text: body };
    if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) return { text: body.toString(), form: true };
    if (typeof Blob !== 'undefined' && body instanceof Blob) return { blob: body };
    if (body instanceof ArrayBuffer || ArrayBuffer.isView(body)) {
        try {
            return { text: new TextDecoder().decode(body) };
        } catch {
            return { text: null };
        }
    }
    return { text: null };
}

// Il corpo ripulito nello stesso formato dell'originale (Blob e form compresi).
function rebuildBody(text, source) {
    if (text === undefined) return undefined;
    if (source.blob) return new Blob([text], { type: source.blob.type });
    if (source.form) return new URLSearchParams(text);
    return text;
}

/**
 * Installa il guardiano su window, una volta sola. Va chiamato prima di
 * caricare gtag.js e lo script di Vercel. true se l'ha installato ora.
 * Copre fetch, navigator.sendBeacon, XMLHttpRequest e la proprietà src delle
 * immagini (pixel).
 */
export function installAnalyticsGuard(win = typeof window === 'undefined' ? undefined : window) {
    if (!win || win[GUARD_FLAG]) return false;
    win[GUARD_FLAG] = true;
    const originOf = () => win.location.origin;
    const ResponseClass = win.Response || (typeof Response === 'undefined' ? undefined : Response);
    const accepted = () => (ResponseClass ? new ResponseClass(null, { status: 204 }) : undefined);

    if (typeof win.fetch === 'function') {
        const nativeFetch = win.fetch.bind(win);
        win.fetch = function fetch(input, init) {
            let url = null;
            if (typeof input === 'string') url = input;
            else if (typeof URL !== 'undefined' && input instanceof URL) url = input.href;
            const requestUrl = url ?? (input && typeof input.url === 'string' ? input.url : null);
            const kind = requestUrl ? collectorOf(requestUrl, originOf()) : null;
            if (!kind) return nativeFetch(input, init);
            // Altri collector Google, o una Request già costruita (il corpo non
            // si può riscrivere): non parte.
            if (kind === 'drop' || url === null) return Promise.resolve(accepted());
            const source = bodyAsText(init?.body);
            const text = source.blob ? source.blob.text().catch(() => null) : Promise.resolve(source.text);
            return text.then((bodyText) => {
                if (bodyText === null) return accepted();
                const clean = sanitizeAnalyticsRequest(kind, url, bodyText, originOf());
                if (!clean) return accepted();
                return nativeFetch(clean.url, { ...init, body: rebuildBody(clean.body, source) }).catch(() => accepted());
            });
        };
    }

    const nav = win.navigator;
    if (nav && typeof nav.sendBeacon === 'function') {
        const nativeBeacon = nav.sendBeacon.bind(nav);
        nav.sendBeacon = function sendBeacon(url, data) {
            const target = String(url);
            const kind = collectorOf(target, originOf());
            if (!kind) return nativeBeacon(url, data);
            if (kind === 'drop') return true;
            const source = bodyAsText(data);
            const send = (bodyText) => {
                if (bodyText === null) return;
                const clean = sanitizeAnalyticsRequest(kind, target, bodyText, originOf());
                if (!clean) return;
                try {
                    nativeBeacon(clean.url, rebuildBody(clean.body, source));
                } catch {
                    // Non inviato: meglio perso che inviato con i dati originali.
                }
            };
            if (source.blob) source.blob.text().then(send, () => {});
            else send(source.text);
            return true;
        };
    }

    // XMLHttpRequest: open non fa rete, quindi si apre subito con l'URL
    // ripulito (GA4) e si decide all'invio, quando c'è il corpo. Una richiesta
    // che non deve partire resta aperta e non inviata: nessun evento, nessuna rete.
    const XhrClass = win.XMLHttpRequest;
    if (typeof XhrClass === 'function' && XhrClass.prototype) {
        const nativeOpen = XhrClass.prototype.open;
        const nativeSend = XhrClass.prototype.send;
        XhrClass.prototype.open = function open(method, url, ...rest) {
            const target = String(url);
            const kind = collectorOf(target, originOf());
            this[XHR_STATE] = kind ? { kind, url: target } : null;
            return nativeOpen.call(this, method, kind === 'ga' ? cleanGaUrl(target, originOf()) : url, ...rest);
        };
        XhrClass.prototype.send = function send(body) {
            const state = this[XHR_STATE];
            if (!state) return nativeSend.call(this, body);
            if (state.kind === 'drop') return undefined;
            const source = bodyAsText(body);
            const go = (bodyText) => {
                if (bodyText === null) return;
                const clean = sanitizeAnalyticsRequest(state.kind, state.url, bodyText, originOf());
                if (!clean) return;
                try {
                    nativeSend.call(this, rebuildBody(clean.body, source));
                } catch {
                    // Non inviato: meglio perso che inviato con i dati originali.
                }
            };
            if (source.blob) source.blob.text().then(go, () => {});
            else go(source.text);
            return undefined;
        };
    }

    // Pixel a immagine (new Image().src = …): tutti i dati sono nell'URL.
    const imageProto = win.HTMLImageElement?.prototype;
    const src = imageProto ? Object.getOwnPropertyDescriptor(imageProto, 'src') : undefined;
    if (src?.set && src.configurable) {
        Object.defineProperty(imageProto, 'src', {
            configurable: true,
            enumerable: src.enumerable,
            get: src.get,
            set(value) {
                const target = String(value);
                const kind = collectorOf(target, originOf());
                if (!kind) {
                    src.set.call(this, value);
                    return;
                }
                const clean = kind === 'ga' ? sanitizeGaRequest(target, undefined, originOf()) : null;
                if (clean) src.set.call(this, clean.url);
            },
        });
    }
    return true;
}
