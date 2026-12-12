import { useCallback, useEffect, useReducer, useRef } from 'react';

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
//
// Blocco 7, punto 1: «Riprova» dopo un timeout o un errore ricrea davvero script
// e widget. Lo script ha un caricatore unico per la pagina (sotto): se non è
// arrivato, «Riprova» toglie il tag rimasto in sospeso, azzera il caricatore e
// lo richiede da capo; il widget viene sempre tolto e ridisegnato.
// Ogni tentativo ha un URL suo (parametri documentati di Turnstile per il
// rendering esplicito: render=explicit e una callback onload numerata). Con lo
// stesso URL Chromium, se la prima richiesta è ancora in sospeso, la riusa
// anche dopo che il tag è stato tolto, e «Riprova» non richiederebbe niente
// (verificato nel browser con Playwright).

export const TURNSTILE_SITEKEY = import.meta.env.VITE_TURNSTILE_SITEKEY;
export const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
const POLL_INTERVAL_MS = 150;
// Se lo script non arriva (rete assente, blocco dei contenuti) smette di
// aspettare invece di girare per sempre, e lo segnala come errore.
const POLL_LIMIT_MS = 20000;
const ONLOAD_PREFIX = '__gpTurnstileReady';

// ── Caricatore dello script ──────────────────────────────────────────────────
// null = mai partito o azzerato; altrimenti { script, promise, failed, cancel }.
let loader = null;
// Numero del tentativo: rende unico l'URL dello script e la callback onload.
let scriptAttempt = 0;

const scriptSelector = `script[src^="${TURNSTILE_SRC}"]`;

/** URL dello script per il tentativo n (1, 2, …): diverso a ogni tentativo. */
export function turnstileScriptUrl(attempt) {
    return `${TURNSTILE_SRC}?render=explicit&onload=${ONLOAD_PREFIX}${attempt}`;
}

/**
 * Toglie lo script di Turnstile rimasto in sospeso e azzera il caricatore: la
 * chiamata successiva a loadTurnstileScript fa una richiesta nuova.
 */
export function resetTurnstileLoader() {
    if (loader) {
        loader.cancel();
        loader = null;
    }
    if (typeof document !== 'undefined') {
        document.querySelectorAll(scriptSelector).forEach((node) => node.remove());
    }
}

/**
 * Carica api.js una volta sola per la pagina. Si risolve quando window.turnstile
 * c'è; fallisce con l'errore dello script o dopo limitMs senza window.turnstile.
 * Dopo un fallimento la chiamata successiva riparte da capo (tag e URL nuovi).
 * @param {{ limitMs?: number }} [options] limitMs diverso solo nei test
 * @returns {Promise<object>}
 */
export function loadTurnstileScript({ limitMs = POLL_LIMIT_MS } = {}) {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (loader && !loader.failed) return loader.promise;
    // Fallito prima, o tag lasciato da un caricamento precedente: si riparte.
    resetTurnstileLoader();

    scriptAttempt += 1;
    const onloadName = `${ONLOAD_PREFIX}${scriptAttempt}`;
    const script = document.createElement('script');
    script.src = turnstileScriptUrl(scriptAttempt);
    script.async = true;
    script.defer = true;

    const current = { script, failed: false, promise: null, cancel: () => {} };
    current.promise = new Promise((resolve, reject) => {
        const startedAt = Date.now();
        let timer = null;
        // I gestori chiamano succeed/fail solo dopo, a evento arrivato.
        // onReady: callback onload di Turnstile ed evento load dello script.
        const onReady = () => {
            if (window.turnstile) succeed();
        };
        const onError = () => fail();
        const stop = () => {
            clearInterval(timer);
            script.removeEventListener('load', onReady);
            script.removeEventListener('error', onError);
            // Callback onload di un tentativo chiuso: resta una funzione vuota,
            // così uno script arrivato in ritardo la chiama senza effetti.
            window[onloadName] = () => {};
        };
        const succeed = () => {
            stop();
            resolve(window.turnstile);
        };
        const fail = () => {
            stop();
            current.failed = true;
            reject(new Error('Turnstile script not loaded'));
        };
        // Turnstile chiama window[onloadName] quando è pronto (parametro onload).
        window[onloadName] = onReady;
        script.addEventListener('load', onReady);
        script.addEventListener('error', onError);
        // Copre anche lo script arrivato senza evento load e fa da limite di tempo.
        timer = setInterval(() => {
            if (window.turnstile) succeed();
            else if (Date.now() - startedAt > limitMs) fail();
        }, POLL_INTERVAL_MS);
        // Azzerato da «Riprova»: niente più callback da questo tentativo.
        current.cancel = stop;
    });

    loader = current;
    document.head.appendChild(script);
    return current.promise;
}

// ── Widget ───────────────────────────────────────────────────────────────────

/**
 * Stato della verifica:
 *   'off'      Turnstile non configurato (nessuna VITE_TURNSTILE_SITEKEY): invio libero;
 *   'idle'     caricamento non ancora partito (nella home, prima del primo uso del modulo);
 *   'loading'  script o verifica in corso: solo da quando il caricamento è partito;
 *   'ready'    token valido: si può inviare;
 *   'expired'  token scaduto o verifica interrotta per tempo: va rifatta;
 *   'error'    script non caricato o errore del widget.
 * Transizioni (azioni): 'start', 'retry', 'reset' → loading; 'token' → ready;
 * 'expired', 'timeout' → expired; 'error' → error.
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
        case 'start':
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
 * Un widget Turnstile nel contenitore, con caricamento, «Riprova» e reset.
 * Senza React, così la logica si prova anche fuori dal browser.
 *
 * Blocco 8, punto 3: ogni tentativo ha un identificatore (attempt). Lo
 * ricevono le callback del suo widget e la sua attesa dello script; cambia a
 * ogni avvio, a ogni «Riprova» (widget tolto) e alla chiusura. Una callback
 * arrivata in ritardo da un widget già tolto (token, scadenza, timeout,
 * errore) ha un identificatore vecchio e non cambia né lo stato né il token
 * del tentativo nuovo.
 * @param {{ container: HTMLElement, sitekey: string, theme?: string,
 *   onAction: (action: string) => void, limitMs?: number }} options
 */
export function createTurnstileSession({ container, sitekey, theme = 'dark', onAction, limitMs }) {
    let widgetId = null;
    let token = '';
    let closed = false;
    let attempt = 0;

    const isCurrent = (id) => !closed && id === attempt;

    // Azione del tentativo id: ignorata se il tentativo non è più quello corrente.
    const emit = (id, action, value = '') => {
        if (!isCurrent(id)) return;
        token = action === 'token' ? value : '';
        onAction(action);
    };

    // Toglie il widget e invalida le sue callback.
    const removeWidget = () => {
        attempt += 1;
        if (widgetId !== null && window.turnstile) {
            try { window.turnstile.remove(widgetId); } catch { /* noop */ }
        }
        widgetId = null;
        token = '';
    };

    const render = (id) => {
        if (!isCurrent(id) || widgetId !== null || !window.turnstile) return;
        try {
            widgetId = window.turnstile.render(container, {
                sitekey,
                theme,
                callback: (value) => emit(id, 'token', value),
                'expired-callback': () => emit(id, 'expired'),
                'timeout-callback': () => emit(id, 'timeout'),
                'error-callback': () => emit(id, 'error'),
            });
        } catch {
            widgetId = null;
            emit(id, 'error');
        }
    };

    const start = () => {
        if (closed) return;
        attempt += 1;
        const id = attempt;
        // 'loading' (e «Verifica in corso…») solo da qui: il caricamento è partito.
        emit(id, 'start');
        loadTurnstileScript({ limitMs }).then(
            () => render(id),
            () => emit(id, 'error'),
        );
    };

    // «Riprova» dopo un errore, un timeout o un token scaduto: il widget si
    // toglie (con le sue callback) e si ridisegna; se lo script non è mai
    // arrivato, si toglie il tag in sospeso, si azzera il caricatore e lo si
    // richiede.
    const retry = () => {
        if (closed) return;
        removeWidget();
        if (!window.turnstile) resetTurnstileLoader();
        start();
    };

    // Dopo un invio il token è già stato usato: il widget rifà la verifica e
    // il bottone resta disattivato fino al token nuovo. Stesso widget, quindi
    // stesso tentativo: le sue callback restano valide.
    const reset = () => {
        if (closed || widgetId === null || !window.turnstile) return;
        try {
            window.turnstile.reset(widgetId);
            emit(attempt, 'reset');
        } catch {
            retry();
        }
    };

    return {
        start,
        retry,
        reset,
        getToken: () => token,
        destroy: () => {
            removeWidget();
            closed = true;
        },
    };
}

/**
 * @param {{ current: HTMLElement | null }} containerRef contenitore del widget
 * @param {{ enabled?: boolean, theme?: 'dark' | 'light' | 'auto' }} options
 *   enabled=false non carica nulla: il modulo della home lo attiva alla prima
 *   interazione, così chi non usa il modulo non scarica lo script.
 * @returns {{ status: string, getToken: () => string, reset: () => void, retry: () => void }}
 */
export function useTurnstile(containerRef, { enabled = true, theme = 'dark' } = {}) {
    const sessionRef = useRef(null);
    const [status, dispatch] = useReducer(turnstileReducer, 'idle');

    useEffect(() => {
        if (!TURNSTILE_SITEKEY || !enabled || !containerRef.current) return undefined;
        const session = createTurnstileSession({
            container: containerRef.current,
            sitekey: TURNSTILE_SITEKEY,
            theme,
            onAction: dispatch,
        });
        sessionRef.current = session;
        session.start();
        return () => {
            session.destroy();
            if (sessionRef.current === session) sessionRef.current = null;
        };
    }, [containerRef, enabled, theme]);

    const reset = useCallback(() => sessionRef.current?.reset(), []);
    const retry = useCallback(() => sessionRef.current?.retry(), []);
    const getToken = useCallback(() => sessionRef.current?.getToken() || '', []);

    const effectiveStatus = !TURNSTILE_SITEKEY ? 'off' : (enabled ? status : 'idle');
    return { status: effectiveStatus, getToken, reset, retry };
}
