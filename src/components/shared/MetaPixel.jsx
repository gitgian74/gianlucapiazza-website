import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CONSENT_EVENT, hasMarketingConsent } from './analyticsConsent';
import { META_PIXEL_ID, sendMetaEvent } from './tracking';
import { knownRoutePath } from '../../lib/analyticsPath';

// Meta Pixel, solo con il consenso marketing.
// Blocco 8, punto 1: lo script fbevents.js non si carica più. Allegava da solo
// a ogni evento l'URL e il referrer completi della pagina (dl, rl), e non c'è
// un modo documentato per sceglierli. I PageView li manda sendMetaEvent
// (tracking.js) come pixel a immagine con soli parametri controllati: route
// nota, referrer ridotto all'origine, niente sulle 404 (blocco 7, punto 2).
// Senza fbevents.js non ci sono nemmeno PageView automatici ai cambi di
// cronologia, né altri eventi automatici del pixel.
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

        // Un PageView per pagina nota. La route di questa pagina deve essere
        // ancora quella corrente quando la richiesta parte (sendMetaEvent).
        sendMetaEvent('PageView', {}, { actionPath: knownRoutePath(location.pathname) });
    }, [isAllowed, location.pathname]);

    return null;
}
