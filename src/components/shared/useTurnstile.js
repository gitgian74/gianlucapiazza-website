import { useCallback, useEffect, useRef } from 'react';

// Cloudflare Turnstile con rendering ESPLICITO nel contenitore indicato.
// Stessa logica del modulo della pagina Contatti: lo script si carica solo
// quando serve e il widget si ridisegna a ogni navigazione SPA (il rendering
// implicito scandisce il DOM una sola volta al caricamento dello script).
//
// /api/contact è fail-closed quando TURNSTILE_SECRET è impostato: senza token
// l'invio viene rifiutato. Per questo ogni modulo che scrive a /api/contact
// deve mostrare il widget quando VITE_TURNSTILE_SITEKEY è presente.

export const TURNSTILE_SITEKEY = import.meta.env.VITE_TURNSTILE_SITEKEY;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
const POLL_INTERVAL_MS = 150;
// Se lo script non arriva (rete assente, blocco dei contenuti) smette di
// controllare invece di girare per sempre.
const POLL_LIMIT_MS = 20000;

/**
 * @param {{ current: HTMLElement | null }} containerRef contenitore del widget
 * @param {{ enabled?: boolean, theme?: 'dark' | 'light' | 'auto' }} options
 *   enabled=false non carica nulla: il modulo della home lo attiva alla prima
 *   interazione, così chi non usa il modulo non scarica lo script.
 * @returns {{ reset: () => void }}
 */
export function useTurnstile(containerRef, { enabled = true, theme = 'dark' } = {}) {
    const widgetIdRef = useRef(null);

    useEffect(() => {
        if (!TURNSTILE_SITEKEY || !enabled) return undefined;
        let cancelled = false;

        const render = () => {
            if (cancelled || !window.turnstile || !containerRef.current || widgetIdRef.current !== null) return;
            widgetIdRef.current = window.turnstile.render(containerRef.current, {
                sitekey: TURNSTILE_SITEKEY,
                theme,
            });
        };

        if (!document.querySelector(`script[src="${TURNSTILE_SRC}"]`)) {
            const script = document.createElement('script');
            script.src = TURNSTILE_SRC;
            script.async = true;
            script.defer = true;
            script.onload = render;
            document.head.appendChild(script);
        }
        // Copre il caso in cui lo script sia già presente (visite successive).
        const startedAt = Date.now();
        const timer = setInterval(() => {
            if (window.turnstile) {
                render();
                clearInterval(timer);
            } else if (Date.now() - startedAt > POLL_LIMIT_MS) {
                clearInterval(timer);
            }
        }, POLL_INTERVAL_MS);

        return () => {
            cancelled = true;
            clearInterval(timer);
            if (widgetIdRef.current !== null && window.turnstile) {
                try { window.turnstile.remove(widgetIdRef.current); } catch { /* noop */ }
            }
            widgetIdRef.current = null;
        };
    }, [containerRef, enabled, theme]);

    const reset = useCallback(() => {
        if (window.turnstile && widgetIdRef.current !== null) {
            try { window.turnstile.reset(widgetIdRef.current); } catch { /* noop */ }
        }
    }, []);

    return { reset };
}
