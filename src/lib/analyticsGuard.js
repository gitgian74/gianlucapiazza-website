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
//   - Vercel, nel JSON: o (pagina) = origine + route nota, r (referrer) = solo
//     origine; dp e ogni altro percorso = route nota; ogni altro URL assoluto
//     ridotto allo stesso modo. Endpoint (blocco 8b, punto 1): quelli
//     predefiniti (/_vercel/insights/…, *.vercel-insights.com) e quelli che la
//     libreria @vercel/analytics passa allo script che inietta, anche con la
//     configurazione dinamica (vedi vercelEndpoints). In più, una richiesta
//     verso il proprio dominio con un corpo che ha la forma di Vercel si
//     ripulisce anche se il percorso non è dichiarato da nessuna parte.
// Un corpo che non si può leggere non parte (fail closed). A chi chiama si
// risponde sempre «inviato» (fetch e sendBeacon): così nessuno ripiega su un
// altro canale con i dati originali. Un pixel impostato con setAttribute('src')
// invece che con la proprietà src non passa dal guardiano.
// L'header Referer di queste richieste non lo decide il guardiano: lo riduce
// all'origine la Referrer-Policy della pagina («strict-origin», in vercel.json
// e nel meta di index.html, blocco 8b), che vale per tutti i canali, anche
// sendBeacon, XMLHttpRequest e il caricamento degli script.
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
// Script iniettati da @vercel/analytics: inject() li marca con data-sdkn
// «@vercel/analytics/<framework>» (dist/react/index.mjs, loadProps).
const VERCEL_SCRIPT_SELECTOR = 'script[data-sdkn]';
const VERCEL_SDK_NAME = '@vercel/analytics';
const VERCEL_ENDPOINT_KEYS = ['viewEndpoint', 'eventEndpoint', 'sessionEndpoint'];
// Campi del protocollo di Vercel Web Analytics accanto a «o» (pagina).
const VERCEL_BODY_FIELDS = ['ts', 'sv', 'sdkn', 'sdkv', 'en', 'ed', 'r', 'dp'];
const GUARD_FLAG = '__gpAnalyticsGuard';
// Su ogni XMLHttpRequest aperto verso un collector, o verso il proprio dominio
// (kind null: si guarda il corpo all'invio): { kind, url } originali.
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

function absoluteUrl(value, origin) {
    if (typeof value !== 'string' || value === '') return null;
    try {
        return new URL(value, origin);
    } catch {
        return null;
    }
}

/**
 * Endpoint di Vercel Web Analytics dichiarati nella pagina (blocco 8b, punto 1).
 * @vercel/analytics 2.0.1 (inject() → loadProps in dist/react/index.mjs) mette
 * tutta la configurazione sullo script che aggiunge, anche quella dinamica
 * (props basePath e configString, o le variabili *_VERCEL_OBSERVABILITY_BASEPATH
 * e *_VERCEL_OBSERVABILITY_CLIENT_CONFIG): src (scriptSrc, «<basePath>/insights/
 * script.js» o «/_vercel/insights/script.js»), data-endpoint (endpoint o
 * «<basePath>/insights»), data-view-endpoint, data-event-endpoint,
 * data-session-endpoint. Lo script manda i dati lì; senza endpoint, nella
 * cartella da cui è caricato. Restituisce { prefixes, exact }: URL assoluti,
 * i prefissi finiscono con «/». La radice «/» non è mai un prefisso.
 */
export function vercelEndpoints(doc, origin) {
    const prefixes = [];
    const exact = [];
    if (!doc || typeof doc.querySelectorAll !== 'function') return { prefixes, exact };
    const addPrefix = (url) => {
        if (!url) return;
        const folder = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
        if (folder !== '/') prefixes.push(`${url.origin}${folder}`);
    };
    for (const script of doc.querySelectorAll(VERCEL_SCRIPT_SELECTOR)) {
        const data = script.dataset || {};
        if (!String(data.sdkn || '').startsWith(VERCEL_SDK_NAME)) continue;
        addPrefix(absoluteUrl(data.endpoint, origin));
        for (const key of VERCEL_ENDPOINT_KEYS) {
            const url = absoluteUrl(data[key], origin);
            if (url) exact.push(`${url.origin}${url.pathname}`);
        }
        const src = absoluteUrl(typeof script.getAttribute === 'function' ? script.getAttribute('src') : script.src, origin);
        if (src) addPrefix(new URL(src.pathname.replace(/[^/]*$/, ''), src));
    }
    return { prefixes, exact };
}

/**
 * Collector di una richiesta: 'ga' e 'vercel' (da ripulire), 'drop' (altri
 * collector Google: non parte), null (non è analytics: passa com'è).
 * doc: il documento in cui cercare gli endpoint di Vercel dichiarati dalla
 * libreria (vercelEndpoints); senza, valgono solo quelli predefiniti.
 */
export function collectorOf(url, origin, doc = typeof document === 'undefined' ? undefined : document) {
    const parsed = absoluteUrl(url, origin);
    if (!parsed) return null;
    const { hostname, pathname } = parsed;
    if ((parsed.origin === origin && pathname.startsWith(VERCEL_PATH)) || VERCEL_HOST.test(hostname)) return 'vercel';
    const { prefixes, exact } = vercelEndpoints(doc, origin);
    const target = `${parsed.origin}${pathname}`;
    if (exact.includes(target) || prefixes.some((prefix) => target.startsWith(prefix))) return 'vercel';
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

/** true se l'URL (anche relativo) è del sito stesso. */
function isSameOriginUrl(value, origin) {
    return absoluteUrl(value, origin)?.origin === origin;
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
        } else if (typeof value === 'string' && (/^[a-z][a-z0-9+.-]*:\/\//i.test(value) || value.startsWith('//'))) {
            // Un altro URL assoluto: del sito → route nota; esterno → solo origine.
            const url = absoluteUrl(value, origin);
            out[key] = url?.origin === origin ? reducePageUrl(url.href, origin) : reduceReferrer(url?.href);
        } else if (typeof value === 'string' && value.startsWith('/')) {
            // Ogni altro percorso del sito: route nota o «/404».
            out[key] = analyticsPathFor(value);
        } else {
            out[key] = value;
        }
    }
    return out;
}

/**
 * true se il testo è un corpo di Vercel Web Analytics: un oggetto JSON (o un
 * elenco di oggetti) con «o» = URL di una pagina del sito e almeno un altro
 * campo del protocollo (ts, sv, sdkn, sdkv, en, ed, r, dp). Serve a riconoscere
 * le richieste di Vercel verso il proprio dominio su percorsi non dichiarati
 * (blocco 8b, punto 1). Il corpo di /api/contact non ha «o»: non è toccato.
 */
export function looksLikeVercelBody(text, origin) {
    if (typeof text !== 'string' || !/^\s*[[{]/.test(text)) return false;
    let data;
    try {
        data = JSON.parse(text);
    } catch {
        return false;
    }
    const items = Array.isArray(data) ? data : [data];
    return items.length > 0 && items.every((item) => item && typeof item === 'object' && !Array.isArray(item)
        && typeof item.o === 'string' && isSameOrigin(item.o, origin)
        && VERCEL_BODY_FIELDS.some((key) => key in item));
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

function isTextualBlob(blob) {
    const type = String(blob.type || '').toLowerCase();
    return type === '' || type.startsWith('application/json') || type.startsWith('text/plain');
}

// Richiesta verso il proprio dominio che non va a un endpoint dichiarato
// (blocco 8b): se il corpo, testo o Blob testuale, ha la forma di Vercel, la
// richiesta è di Vercel e va ripulita. Restituisce { kind: 'vercel' | null,
// text } subito per un corpo testo, una Promise dello stesso oggetto per un
// Blob, null se non c'è niente da guardare (altro dominio, senza corpo, corpo
// binario o illeggibile).
function sniffVercel(url, source, origin) {
    if (!isSameOriginUrl(url, origin)) return null;
    if (typeof source.text === 'string') {
        return { kind: looksLikeVercelBody(source.text, origin) ? 'vercel' : null, text: source.text };
    }
    if (source.blob && isTextualBlob(source.blob)) {
        return source.blob.text().then(
            (text) => ({ kind: looksLikeVercelBody(text, origin) ? 'vercel' : null, text }),
            () => ({ kind: null }),
        );
    }
    return null;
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
    const collectorFor = (url) => collectorOf(url, originOf(), win.document);
    const ResponseClass = win.Response || (typeof Response === 'undefined' ? undefined : Response);
    const accepted = () => (ResponseClass ? new ResponseClass(null, { status: 204 }) : undefined);

    if (typeof win.fetch === 'function') {
        const nativeFetch = win.fetch.bind(win);
        win.fetch = function fetch(input, init) {
            let url = null;
            if (typeof input === 'string') url = input;
            else if (typeof URL !== 'undefined' && input instanceof URL) url = input.href;
            const requestUrl = url ?? (input && typeof input.url === 'string' ? input.url : null);
            const kind = requestUrl ? collectorFor(requestUrl) : null;
            // Invio ripulito; sempre una Promise.
            const forward = (collector, source, bodyText) => {
                if (bodyText === null) return Promise.resolve(accepted());
                const clean = sanitizeAnalyticsRequest(collector, url, bodyText, originOf());
                if (!clean) return Promise.resolve(accepted());
                return nativeFetch(clean.url, { ...init, body: rebuildBody(clean.body, source) }).catch(() => accepted());
            };
            if (!kind) {
                // Blocco 8b: un corpo di Vercel verso il proprio dominio, su un
                // percorso non dichiarato, si ripulisce lo stesso.
                const source = url === null ? null : bodyAsText(init?.body);
                const sniffed = source && sniffVercel(url, source, originOf());
                if (!sniffed) return nativeFetch(input, init);
                if (typeof sniffed.then !== 'function') {
                    return sniffed.kind ? forward(sniffed.kind, source, sniffed.text) : nativeFetch(input, init);
                }
                return sniffed.then((found) => (found.kind ? forward(found.kind, source, found.text) : nativeFetch(input, init)));
            }
            // Altri collector Google, o una Request già costruita (il corpo non
            // si può riscrivere): non parte.
            if (kind === 'drop' || url === null) return Promise.resolve(accepted());
            const source = bodyAsText(init?.body);
            const text = source.blob ? source.blob.text().catch(() => null) : Promise.resolve(source.text);
            return text.then((bodyText) => forward(kind, source, bodyText));
        };
    }

    const nav = win.navigator;
    if (nav && typeof nav.sendBeacon === 'function') {
        const nativeBeacon = nav.sendBeacon.bind(nav);
        nav.sendBeacon = function sendBeacon(url, data) {
            const target = String(url);
            const kind = collectorFor(target);
            const source = bodyAsText(data);
            const send = (collector, bodyText) => {
                if (bodyText === null) return;
                const clean = sanitizeAnalyticsRequest(collector, target, bodyText, originOf());
                if (!clean) return;
                try {
                    nativeBeacon(clean.url, rebuildBody(clean.body, source));
                } catch {
                    // Non inviato: meglio perso che inviato con i dati originali.
                }
            };
            if (!kind) {
                // Blocco 8b: corpo di Vercel verso il proprio dominio (vedi fetch).
                const sniffed = sniffVercel(target, source, originOf());
                if (!sniffed) return nativeBeacon(url, data);
                if (typeof sniffed.then !== 'function') {
                    if (!sniffed.kind) return nativeBeacon(url, data);
                    send(sniffed.kind, sniffed.text);
                    return true;
                }
                sniffed.then((found) => {
                    if (found.kind) {
                        send(found.kind, found.text);
                        return;
                    }
                    try {
                        nativeBeacon(url, data);
                    } catch {
                        // Come un invio non accodato.
                    }
                });
                return true;
            }
            if (kind === 'drop') return true;
            if (source.blob) source.blob.text().then((text) => send(kind, text), () => {});
            else send(kind, source.text);
            return true;
        };
    }

    // XMLHttpRequest: open non fa rete, quindi si apre subito con l'URL
    // ripulito (GA4) e si decide all'invio, quando c'è il corpo. Una richiesta
    // che non deve partire resta aperta e non inviata: nessun evento, nessuna rete.
    // Verso il proprio dominio senza endpoint dichiarato (kind null) si guarda
    // il corpo all'invio (blocco 8b).
    const XhrClass = win.XMLHttpRequest;
    if (typeof XhrClass === 'function' && XhrClass.prototype) {
        const nativeOpen = XhrClass.prototype.open;
        const nativeSend = XhrClass.prototype.send;
        XhrClass.prototype.open = function open(method, url, ...rest) {
            const target = String(url);
            const kind = collectorFor(target);
            this[XHR_STATE] = (kind || isSameOriginUrl(target, originOf())) ? { kind, url: target } : null;
            return nativeOpen.call(this, method, kind === 'ga' ? cleanGaUrl(target, originOf()) : url, ...rest);
        };
        XhrClass.prototype.send = function send(body) {
            const state = this[XHR_STATE];
            if (!state) return nativeSend.call(this, body);
            if (state.kind === 'drop') return undefined;
            const source = bodyAsText(body);
            const go = (collector, bodyText) => {
                if (bodyText === null) return;
                const clean = sanitizeAnalyticsRequest(collector, state.url, bodyText, originOf());
                if (!clean) return;
                try {
                    nativeSend.call(this, rebuildBody(clean.body, source));
                } catch {
                    // Non inviato: meglio perso che inviato con i dati originali.
                }
            };
            if (!state.kind) {
                const sniffed = sniffVercel(state.url, source, originOf());
                if (!sniffed) return nativeSend.call(this, body);
                if (typeof sniffed.then !== 'function') {
                    if (!sniffed.kind) return nativeSend.call(this, body);
                    go(sniffed.kind, sniffed.text);
                    return undefined;
                }
                sniffed.then((found) => {
                    if (found.kind) {
                        go(found.kind, found.text);
                        return;
                    }
                    try {
                        nativeSend.call(this, body);
                    } catch {
                        // Richiesta chiusa nel frattempo.
                    }
                });
                return undefined;
            }
            if (source.blob) source.blob.text().then((text) => go(state.kind, text), () => {});
            else go(state.kind, source.text);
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
                const kind = collectorFor(target);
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
