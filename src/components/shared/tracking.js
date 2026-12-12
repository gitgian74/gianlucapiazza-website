import { track } from '@vercel/analytics/react';
import { hasAnalyticsConsent, hasMarketingConsent, getStoredConsent } from './analyticsConsent';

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
// niente hash (blocco 6, punto 2).
export function analyticsPagePath() {
    return typeof window === 'undefined' ? '' : window.location.pathname;
}

export function analyticsPageLocation() {
    return typeof window === 'undefined' ? '' : `${window.location.origin}${window.location.pathname}`;
}

// Difesa in più per i percorsi passati dagli eventi: tutto ciò che segue «?» o «#» va via.
const withoutQuery = (value) => (typeof value === 'string' ? value.split(/[?#]/)[0] : value);

// Referrer per GA4, anche lui senza query: una pagina del sito aperta con
// ?email=… e ricaricata finirebbe altrimenti in page_referrer.
export function analyticsReferrer() {
    return typeof document === 'undefined' ? '' : withoutQuery(document.referrer || '');
}

// Vercel Analytics (pageview ed eventi): l'URL esce senza query string né hash.
export function stripVercelEventUrl(event) {
    return { ...event, url: withoutQuery(event.url) };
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

    const eventProperties = {
        ...properties,
        path: withoutQuery(properties.path) || analyticsPagePath(),
        ...('page_path' in properties ? { page_path: withoutQuery(properties.page_path) } : {}),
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
