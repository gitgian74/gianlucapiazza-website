import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../hooks/use-language';
import { Button } from './Button';
import { LangLink as Link } from './LangLink';
import { CONSENT_REOPEN_EVENT, isConsentCurrent, setStoredConsent } from './analyticsConsent';

export function CookieConsent() {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);
    const bannerRef = useRef(null);

    useEffect(() => {
        if (!isConsentCurrent()) {
            // Show banner after a short delay
            const timer = setTimeout(() => setIsVisible(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        const reopen = () => setIsVisible(true);
        window.addEventListener(CONSENT_REOPEN_EVENT, reopen);
        return () => window.removeEventListener(CONSENT_REOPEN_EVENT, reopen);
    }, []);

    // Pubblica l'altezza reale del banner in --cookie-banner-h (su <html>):
    // la hero della home e il fondo pagina la usano per tenere i pulsanti
    // principali sopra il banner, senza che il banner perda la sua posizione
    // fissa in basso. L'altezza viene letta dal DOM, quindi segue lingua,
    // larghezza dello schermo e a capo del testo.
    useEffect(() => {
        const root = document.documentElement;
        const node = bannerRef.current;
        if (!isVisible || !node) {
            // Se la scelta non c'e' ancora, il banner sta per comparire e
            // index.html ha gia' messo una stima: la si tiene per non far
            // saltare la hero. Con una scelta valida lo spazio non serve.
            if (isConsentCurrent()) {
                root.style.removeProperty('--cookie-banner-h');
            }
            return undefined;
        }
        const publish = () => {
            root.style.setProperty('--cookie-banner-h', `${Math.ceil(node.getBoundingClientRect().height)}px`);
        };
        publish();
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(publish) : null;
        observer?.observe(node);
        return () => {
            observer?.disconnect();
            root.style.removeProperty('--cookie-banner-h');
        };
    }, [isVisible]);

    const handleDecline = () => {
        setStoredConsent({
            analytics: false,
            marketing: false,
        });
        setIsVisible(false);
    };

    const handleAcceptAnalytics = () => {
        setStoredConsent({
            analytics: true,
            marketing: false,
        });
        setIsVisible(false);
    };

    const handleAcceptAll = () => {
        setStoredConsent({
            analytics: true,
            marketing: true,
        });
        setIsVisible(false);
    };

    // Safety check: return null if translations aren't loaded yet
    if (!t || !t.cookieConsent) {
        return null;
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <Motion.div
                    ref={bannerRef}
                    role="region"
                    aria-label={t.cookieConsent.title}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-3 md:p-4"
                >
                    <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-lg border border-slate-200 rounded-xl shadow-2xl px-3 py-3 md:px-5 md:py-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 lg:gap-6">
                        <div className="flex-1 text-xs leading-snug text-slate-600">
                            <p>
                                {t.cookieConsent.title && (
                                    <strong className="text-slate-950 font-semibold">
                                        {t.cookieConsent.title}.{' '}
                                    </strong>
                                )}
                                {t.cookieConsent.text}{' '}
                                <Link to="/privacy" className="text-red-700 hover:text-red-800 underline">
                                    {t.cookieConsent.learnMore}
                                </Link>.
                                {t.cookieConsent.marketingText && (
                                    <span className="block mt-1 text-[11px] text-slate-500">
                                        {t.cookieConsent.marketingText}
                                    </span>
                                )}
                            </p>
                        </div>
                        <div className="grid grid-cols-3 items-stretch gap-2 w-full lg:w-auto lg:flex lg:items-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleDecline}
                                className="border-slate-300 hover:bg-slate-50 text-slate-700 px-2 py-2 text-xs sm:text-sm lg:px-4"
                            >
                                {t.cookieConsent.decline}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleAcceptAnalytics}
                                className="border-slate-300 hover:bg-slate-50 text-slate-800 px-2 py-2 text-xs sm:text-sm lg:px-4"
                            >
                                {t.cookieConsent.acceptAnalytics}
                            </Button>
                            <Button
                                size="sm"
                                onClick={handleAcceptAll}
                                className="bg-[var(--us-red)] hover:bg-[var(--us-red)]/90 text-white shadow-lg shadow-red-900/15 px-2 py-2 text-xs sm:text-sm lg:px-4"
                            >
                                {t.cookieConsent.acceptAll}
                            </Button>
                        </div>
                    </div>
                </Motion.div>
            )}
        </AnimatePresence>
    );
}
