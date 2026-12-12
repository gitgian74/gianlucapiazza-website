import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CONSENT_EVENT, hasAnalyticsConsent } from './analyticsConsent';
import { analyticsPageLocation, analyticsPagePath, analyticsReferrer } from './tracking';
import { installAnalyticsGuard, OWN_EVENT_PARAM, OWN_EVENT_VALUE } from '../../lib/analyticsGuard';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

function setupGoogleAnalytics() {
    // Blocco 8, punto 2: il guardiano va installato prima di gtag.js. Ripulisce
    // dl e dr di ogni richiesta a GA4 e ferma gli eventi automatici, compresi
    // i page_view ai cambi di cronologia della misurazione avanzata, che dal
    // codice non si spengono (lib/analyticsGuard.js).
    installAnalyticsGuard();
    if (!GA_MEASUREMENT_ID || document.querySelector(`script[src*="${GA_MEASUREMENT_ID}"]`)) {
        return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
        window.dataLayer.push(arguments);
    };

    // Il default e' negato su tutti i segnali. Questa funzione gira soltanto
    // dopo il consenso analytics, ma partire da 'granted' rendeva la conformita'
    // dipendente da *dove* viene chiamata: bastava anticiparla per avere
    // tracking prima del consenso. Con default negato + update esplicito il
    // comportamento resta corretto ovunque la si sposti.
    window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
    });
    // I segnali pubblicitari restano negati anche con consenso marketing:
    // il marketing sul sito passa dal Meta Pixel, non da Google.
    window.gtag('consent', 'update', {
        analytics_storage: 'granted',
    });
    window.gtag('js', new Date());
    // send_page_view: false toglie solo il page_view automatico della config:
    // i page_view li manda l'effetto qui sotto. page_location e page_referrer
    // espliciti anche qui (blocco 8, punto 2): gtag non usa mai l'URL o il
    // referrer completi della pagina.
    window.gtag('config', GA_MEASUREMENT_ID, {
        send_page_view: false,
        anonymize_ip: true,
        page_location: analyticsPageLocation(),
        page_referrer: analyticsReferrer(),
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
}

export function GoogleAnalytics() {
    const location = useLocation();
    const [isAllowed, setIsAllowed] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }
        return hasAnalyticsConsent();
    });

    useEffect(() => {
        const handleConsentChange = () => {
            setIsAllowed(hasAnalyticsConsent());
        };

        window.addEventListener(CONSENT_EVENT, handleConsentChange);
        window.addEventListener('storage', handleConsentChange);

        return () => {
            window.removeEventListener(CONSENT_EVENT, handleConsentChange);
            window.removeEventListener('storage', handleConsentChange);
        };
    }, []);

    useEffect(() => {
        if (!GA_MEASUREMENT_ID || !isAllowed) {
            return;
        }

        setupGoogleAnalytics();

        // Blocco 6, punto 2: GA4 riceve solo il percorso, mai la query string
        // (può contenere dati personali, per esempio ?email=…) né l'hash.
        // Blocco 7, punto 2: solo percorsi di route note, «/404» sulle pagine
        // sconosciute. Blocco 8, punto 2: referrer sempre ridotto all'origine;
        // page_location e page_referrer in 'set' e nel page_view. Il marcatore
        // dice al guardiano che questo page_view è del sito: quelli che gtag
        // manda da solo ai cambi di cronologia non partono.
        const pageLocation = analyticsPageLocation();
        const pageReferrer = analyticsReferrer();
        window.gtag('set', { page_location: pageLocation, page_referrer: pageReferrer });
        window.gtag('event', 'page_view', {
            page_path: analyticsPagePath(),
            page_title: document.title,
            page_location: pageLocation,
            page_referrer: pageReferrer,
            [OWN_EVENT_PARAM]: OWN_EVENT_VALUE,
        });
    }, [isAllowed, location.pathname]);

    return null;
}
