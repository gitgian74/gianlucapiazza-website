import { track } from '@vercel/analytics/react';
import { hasAnalyticsConsent, hasMarketingConsent, getStoredConsent } from './analyticsConsent';
import { analyticsPathFor, knownRoutePath } from '../../lib/analyticsPath';

const ATTRIBUTION_STORAGE_KEY = 'siteAttribution';
const SESSION_STORAGE_KEY = 'siteSession';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

// Lunghezza massima dei campi di attribuzione: gli stessi limiti dello schema di
// api/contact.js. Un valore più lungo (per esempio un URL di provenienza con una
// query enorme) viene tagliato qui e di nuovo sul server, invece di far
// rifiutare un modulo valido con un 400 (blocco 6, punto 3).
const ATTRIBUTION_LIMITS = {
    utm_source: 200,
    utm_medium: 200,
    utm_campaign: 200,
    utm_term: 200,
    utm_content: 200,
    first_landing_page: 500,
    first_referrer: 500,
    first_seen_at: 50,
    last_landing_page: 500,
    last_referrer: 500,
    last_seen_at: 50,
    current_page: 500,
    current_path: 500,
    session_id: 100,
};

export function clampAttribution(attribution) {
    return Object.fromEntries(Object.entries(attribution).map(([key, value]) => [
        key,
        typeof value === 'string' && ATTRIBUTION_LIMITS[key] ? value.slice(0, ATTRIBUTION_LIMITS[key]) : value,
    ]));
}

// Analytics (GA4, Vercel, Meta) riceve solo il percorso della pagina: niente
// query string, che può contenere dati personali (per esempio ?email=…), e
// niente hash (blocco 6, punto 2). E solo il percorso di una route nota: sulle
// pagine 404 «/404», mai il percorso richiesto (blocco 7, punto 2).
export function analyticsPagePath() {
    return typeof window === 'undefined' ? '' : analyticsPathFor(window.location.pathname);
}

export function analyticsPageLocation() {
    return typeof window === 'undefined' ? '' : `${window.location.origin}${analyticsPagePath()}`;
}

/** true se la pagina aperta è una route nota, false su una 404. */
export function isKnownAnalyticsPage() {
    return typeof window !== 'undefined' && knownRoutePath(window.location.pathname) !== null;
}

// Referrer per GA4 (blocco 7, punto 2): da un altro sito solo l'origine
// (schema e host); dal sito stesso solo il percorso della route nota («/404»
// se sconosciuta). Mai query, hash o percorsi di altri siti.
export function analyticsReferrer() {
    if (typeof document === 'undefined' || !document.referrer) return '';
    let url;
    try {
        url = new URL(document.referrer);
    } catch {
        return '';
    }
    if (typeof window !== 'undefined' && url.origin === window.location.origin) {
        return analyticsPathFor(url.pathname);
    }
    return url.host ? `${url.protocol}//${url.host}` : '';
}

// Vercel Analytics (pageview ed eventi): l'URL esce come origine + route nota
// («/404» sulle pagine sconosciute), senza query string né hash. Un URL non
// leggibile non parte (null annulla l'evento).
export function stripVercelEventUrl(event) {
    let url;
    try {
        url = new URL(event.url);
    } catch {
        return null;
    }
    return { ...event, url: `${url.origin}${analyticsPathFor(url.pathname)}` };
}

function nowIso() {
    return new Date().toISOString();
}
function safeString(value, maxLength = 500) {
    if (typeof value !== 'string') {
        return '';
    }

    return value.trim().slice(0, maxLength);
}

function readSearchParams() {
    if (typeof window === 'undefined') {
        return {};
    }

    const params = new URLSearchParams(window.location.search);

    return UTM_KEYS.reduce((acc, key) => {
        const value = safeString(params.get(key) || '', 200);
        if (value) {
            acc[key] = value;
        }
        return acc;
    }, {});
}

function hasUtmParams(params) {
    return UTM_KEYS.some((key) => Boolean(params[key]));
}

function getSessionId() {
    if (typeof window === 'undefined') {
        return '';
    }

    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) {
        return existing;
    }

    const nextId = typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    window.sessionStorage.setItem(SESSION_STORAGE_KEY, nextId);
    return nextId;
}

export function clearStoredAttribution() {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
        // Storage non disponibile (modalita' privata, quota esaurita): nulla da fare.
    }
}

export function rememberAttribution() {
    if (typeof window === 'undefined') {
        return null;
    }

    // L'attribution non e' un identificatore tecnico necessario: contiene UTM,
    // storico dei referrer e un session id persistente. L'art. 122 del Codice
    // Privacy la assimila ai cookie non tecnici, quindi senza consenso analytics
    // non va scritta — e se il consenso viene revocato, va rimossa.
    if (!hasAnalyticsConsent()) {
        clearStoredAttribution();
        return null;
    }

    const existing = getStoredAttribution();
    const utm = readSearchParams();
    const shouldUpdate = !existing || hasUtmParams(utm);

    const attribution = {
        ...(existing || {}),
        ...utm,
        first_landing_page: existing?.first_landing_page || safeString(window.location.href, ATTRIBUTION_LIMITS.first_landing_page),
        first_referrer: existing?.first_referrer || safeString(document.referrer, ATTRIBUTION_LIMITS.first_referrer),
        first_seen_at: existing?.first_seen_at || nowIso(),
        last_landing_page: safeString(window.location.href, ATTRIBUTION_LIMITS.last_landing_page),
        last_referrer: safeString(document.referrer, ATTRIBUTION_LIMITS.last_referrer),
        last_seen_at: nowIso(),
        session_id: getSessionId(),
    };

    if (shouldUpdate || existing?.last_landing_page !== attribution.last_landing_page) {
        window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(attribution));
    }

    return attribution;
}

export function getStoredAttribution() {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function getLeadAttribution() {
    if (typeof window === 'undefined') {
        return {};
    }

    const attribution = rememberAttribution() || {};
    const consent = getStoredConsent();

    // Attribuzione per l'email interna del lead (non va ad analytics): ogni campo
    // entro il limite del server.
    return clampAttribution({
        ...attribution,
        current_page: window.location.href,
        current_path: `${window.location.pathname}${window.location.search}`,
        consent_analytics: consent.analytics === true,
        consent_marketing: consent.marketing === true,
    });
}

export function trackSiteEvent(name, properties = {}, options = {}) {
    if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
        return;
    }

    // Percorsi solo di route note (o «/404»), anche quando li passa il
    // chiamante (per esempio gli eventi di scroll con location.pathname).
    const eventProperties = {
        ...properties,
        path: properties.path ? analyticsPathFor(String(properties.path)) : analyticsPagePath(),
        ...('page_path' in properties
            ? { page_path: properties.page_path ? analyticsPathFor(String(properties.page_path)) : analyticsPagePath() }
            : {}),
    };

    // Le conversioni per le campagne passano solo da GA4 (options.vercel ===
    // false): niente eventi personalizzati in piu' sul piano Vercel Analytics.
    if (options.vercel !== false) {
        track(name, eventProperties);
    }

    if (typeof window.gtag === 'function') {
        // page_location esplicito: senza, gtag allega l'URL completo della
        // pagina, query string compresa.
        window.gtag('event', name, { ...eventProperties, page_location: analyticsPageLocation() });
    }

    if (options.metaEvent && hasMarketingConsent() && typeof window.fbq === 'function') {
        window.fbq('track', options.metaEvent, eventProperties);
    }
}
