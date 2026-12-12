import { useCallback, useEffect, useReducer, useRef, useState } from 'react';

// Cloudflare Turnstile con rendering ESPLICITO nel contenitore indicato.
// Stessa logica del modulo della pagina Contatti: lo script si carica solo
// quando serve e il widget si ridisegna a ogni navigazione SPA (il rendering
// implicito scandisce il DOM una sola volta al caricamento dello script).
//
// /api/contact è fail-closed quando TURNSTILE_SECRET è impostato: senza token
// l'invio viene rifiutato. Per questo ogni modulo che scrive a /api/contact
// deve mostrare il widget quando VITE_TURNSTILE_SITEKEY è presente, e (blocco 6,
// punto 1) tenere il bottone d'invio disattivato finché il widget non ha dato
// un token valido.

export const TURNSTILE_SITEKEY = import.meta.env.VITE_TURNSTILE_SITEKEY;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
const POLL_INTERVAL_MS = 150;
// Se lo script non arriva (rete assente, blocco dei contenuti) smette di
// controllare invece di girare per sempre, e lo segnala come errore.
const POLL_LIMIT_MS = 20000;

/**
 * Stato della verifica:
 *   'off'      Turnstile non configurato (nessuna VITE_TURNSTILE_SITEKEY): invio libero;
 *   'idle'     modulo della home non ancora usato: lo script non è ancora caricato;
 *   'loading'  script o verifica in corso;
 *   'ready'    token valido: si può inviare;
 *   'expired'  token scaduto o verifica interrotta per tempo: va rifatta;
 *   'error'    script non caricato o errore del widget.
 * Transizioni (azioni): 'token' → ready; 'expired', 'timeout' → expired;
 * 'error' → error; 'retry', 'reset' → loading.
 */
export function turnstileReducer(status, action) {
    switch (action) {
        case 'token':
            return 'ready';
        case 'expired':
        case 'timeout':
            return 'expired';
        case 'error':
            return 'error';
        case 'retry':
        case 'reset':
            return 'loading';
        default:
            return status;
    }
}

/** Si invia solo senza Turnstile o con un token valido. */
export function turnstileCanSubmit(status) {
    return status === 'off' || status === 'ready';
}

/**
 * @param {{ current: HTMLElement | null }} containerRef contenitore del widget
 * @param {{ enabled?: boolean, theme?: 'dark' | 'light' | 'auto' }} options
 *   enabled=false non carica nulla: il modulo della home lo attiva alla prima
 *   interazione, così chi non usa il modulo non scarica lo script.
 * @returns {{ status: string, getToken: () => string, reset: () => void, retry: () => void }}
 */
export function useTurnstile(containerRef, { enabled = true, theme = 'dark' } = {}) {
    const widgetIdRef = useRef(null);
    const tokenRef = useRef('');
    const [status, dispatch] = useReducer(turnstileReducer, 'loading');
    // Cambia a ogni «Riprova» quando lo script non è mai arrivato: l'effetto
    // riparte da capo e lo carica di nuovo.
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (!TURNSTILE_SITEKEY || !enabled) return undefined;
        let cancelled = false;
        const update = (action, token = '') => {
            if (cancelled) return;
            tokenRef.current = token;
            dispatch(action);
        };

        const render = () => {
            if (cancelled || !window.turnstile || !containerRef.current || widgetIdRef.current !== null) return;
            try {
                widgetIdRef.current = window.turnstile.render(containerRef.current, {
                    sitekey: TURNSTILE_SITEKEY,
                    theme,
                    callback: (token) => update('token', token),
                    'expired-callback': () => update('expired'),
                    'timeout-callback': () => update('timeout'),
                    'error-callback': () => update('error'),
                });
            } catch {
                update('error');
            }
        };

        let script = document.querySelector(`script[src="${TURNSTILE_SRC}"]`);
        if (!script) {
            script = document.createElement('script');
            script.src = TURNSTILE_SRC;
            script.async = true;
            script.defer = true;
            document.head.appendChild(script);
        }
        // Script non caricato: lo si toglie, così «Riprova» lo richiede da capo.
        const onScriptError = () => {
            script.remove();
            update('error');
        };
        script.addEventListener('load', render);
        script.addEventListener('error', onScriptError);

        // Copre il caso in cui lo script sia già presente (visite successive).
        const startedAt = Date.now();
        const timer = setInterval(() => {
            if (window.turnstile) {
                render();
                clearInterval(timer);
            } else if (Date.now() - startedAt > POLL_LIMIT_MS) {
                clearInterval(timer);
                update('error');
            }
        }, POLL_INTERVAL_MS);

        return () => {
            cancelled = true;
            clearInterval(timer);
            script.removeEventListener('load', render);
            script.removeEventListener('error', onScriptError);
            if (widgetIdRef.current !== null && window.turnstile) {
                try { window.turnstile.remove(widgetIdRef.current); } catch { /* noop */ }
            }
            widgetIdRef.current = null;
            tokenRef.current = '';
        };
    }, [containerRef, enabled, theme, attempt]);

    // Dopo un invio il token è già stato usato: il widget rifà la verifica e il
    // bottone resta disattivato fino al token nuovo.
    const reset = useCallback(() => {
        if (window.turnstile && widgetIdRef.current !== null) {
            try { window.turnstile.reset(widgetIdRef.current); } catch { /* noop */ }
            tokenRef.current = '';
            dispatch('reset');
        }
    }, []);

    // «Riprova» dopo un errore o un token scaduto: si rifà la verifica nel widget
    // se c'è, altrimenti si ricarica lo script.
    const retry = useCallback(() => {
        tokenRef.current = '';
        dispatch('retry');
        if (window.turnstile && widgetIdRef.current !== null) {
            try {
                window.turnstile.reset(widgetIdRef.current);
                return;
            } catch { /* si riparte da capo, sotto */ }
        }
        setAttempt((value) => value + 1);
    }, []);

    const getToken = useCallback(() => tokenRef.current, []);

    const effectiveStatus = !TURNSTILE_SITEKEY ? 'off' : (enabled ? status : 'idle');
    return { status: effectiveStatus, getToken, reset, retry };
}
