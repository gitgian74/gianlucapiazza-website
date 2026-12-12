import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CONSENT_EVENT, hasMarketingConsent } from './analyticsConsent';
import { analyticsPageLocation, analyticsPagePath, isKnownAnalyticsPage } from './tracking';

const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;
let isMetaPixelInitialized = false;

function setupMetaPixel() {
    if (!META_PIXEL_ID || isMetaPixelInitialized) {
        return;
    }

    window.fbq = window.fbq || function fbq() {
        if (window.fbq.callMethod) {
            window.fbq.callMethod.apply(window.fbq, arguments);
            return;
        }

        window.fbq.queue.push(arguments);
    };

    if (!window._fbq) {
        window._fbq = window.fbq;
    }

    window.fbq.push = window.fbq;
    window.fbq.loaded = true;
    window.fbq.version = '2.0';
    window.fbq.queue = window.fbq.queue || [];
    // Blocco 7, punto 2: niente PageView automatici del pixel ai cambi di
    // cronologia della SPA (pushState, «Indietro»): userebbero l'URL completo,
    // anche quello di una 404. I PageView li manda solo l'effetto qui sotto,
    // e solo sulle route note.
    window.fbq.disablePushState = true;
    window.fbq('init', META_PIXEL_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    isMetaPixelInitialized = true;
}

export function MetaPixel() {
    const location = useLocation();
    const [isAllowed, setIsAllowed] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }

        return hasMarketingConsent();
    });

    useEffect(() => {
        const handleConsentChange = () => {
            setIsAllowed(hasMarketingConsent());
        };

        window.addEventListener(CONSENT_EVENT, handleConsentChange);
        window.addEventListener('storage', handleConsentChange);

        return () => {
            window.removeEventListener(CONSENT_EVENT, handleConsentChange);
            window.removeEventListener('storage', handleConsentChange);
        };
    }, []);

    useEffect(() => {
        if (!META_PIXEL_ID || !isAllowed) {
            return;
        }

        // Blocco 7, punto 2: sulle pagine 404 nessun PageView, e il pixel non
        // si carica se non c'è già. Il pixel allega da solo l'URL completo
        // della pagina, quindi «/404» nei parametri non basterebbe: il percorso
        // richiesto, che può contenere dati personali, non deve uscire.
        if (!isKnownAnalyticsPage()) {
            return;
        }

        setupMetaPixel();

        // Blocco 6, punto 2: come per GA4, solo il percorso, senza query string.
        window.fbq('track', 'PageView', {
            page_path: analyticsPagePath(),
            page_title: document.title,
            page_location: analyticsPageLocation(),
        });
    }, [isAllowed, location.pathname]);

    return null;
}
