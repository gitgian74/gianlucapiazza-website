import { z } from 'zod';

const buckets = new Map();

export const emailSchema = z.string().trim().email().max(254).toLowerCase();

export function getClientId(req) {
    // Traffic is fronted by Cloudflare, which sets cf-connecting-ip to the real
    // client IP and overwrites any client-supplied value — trustworthy.
    const cfIp = req.headers['cf-connecting-ip'];
    if (typeof cfIp === 'string' && cfIp.trim()) {
        return cfIp.trim();
    }

    // Vercel sets x-real-ip to the connecting IP (not client-forgeable).
    const realIp = req.headers['x-real-ip'];
    if (typeof realIp === 'string' && realIp.trim()) {
        return realIp.trim();
    }

    const forwardedFor = req.headers['x-forwarded-for'];
    if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
        return forwardedFor.split(',')[0].trim();
    }

    return req.socket?.remoteAddress || 'unknown';
}

export function isRateLimited(key, { limit, windowMs }) {
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return false;
    }

    bucket.count += 1;
    return bucket.count > limit;
}

export function enforceJsonBody(req, maxBytes = 10_000) {
    const contentLength = Number(req.headers['content-length'] || 0);
    if (contentLength > maxBytes) {
        return { error: { status: 413, message: 'Payload too large' } };
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return { error: { status: 400, message: 'Invalid request body' } };
    }

    return { body: req.body };
}

export function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

// Blocco 9: CR, LF e ogni altro carattere di controllo. Un campo che finisce
// in un header o nell'oggetto della mail e ne contiene uno viene rifiutato,
// non ripulito. Per codice, così nel sorgente non ci sono caratteri invisibili:
// C0 (0-31), DEL e C1 (127-159), separatori di riga e di paragrafo Unicode
// (8232, 8233).
function isControlCode(code) {
    return code <= 31 || (code >= 127 && code <= 159) || code === 8232 || code === 8233;
}

export function hasControlChars(value) {
    const text = String(value ?? '');
    for (let index = 0; index < text.length; index += 1) {
        if (isControlCode(text.charCodeAt(index))) return true;
    }
    return false;
}

// Cellulare con prefisso internazionale (blocco 9): stessa regola di
// src/lib/contactValidation.js, ripetuta qui perché le funzioni in api/ non
// importano da src/. Separatori ammessi e tolti: spazi, trattini, punti e
// parentesi. Deve restare «+» e da 8 a 15 cifre, la prima diversa da zero.
const PHONE_SEPARATORS = /[\s\-.()]/g;
const PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

/** Numero normalizzato («+390212345678») o null se non è valido. */
export function normalizePhone(value) {
    if (typeof value !== 'string') return null;
    const compact = value.trim().replace(PHONE_SEPARATORS, '');
    return PHONE_PATTERN.test(compact) ? compact : null;
}

export function plainText(value) {
    return String(value ?? '').replace(/\r\n/g, '\n').trim();
}
