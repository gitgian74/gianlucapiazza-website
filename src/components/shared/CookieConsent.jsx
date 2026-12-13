import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { Button } from './Button';
import { LangLink as Link } from './LangLink';
import { CONSENT_REOPEN_EVENT, isConsentCurrent, setStoredConsent } from './analyticsConsent';

const DETAILS_TEXT_ID = 'cookie-consent-text';
const DETAILS_MARKETING_ID = 'cookie-consent-marketing';

// Banner cookie in barra bassa (proposta §2.3, nota a H1): su desktop una sola
// fascia alta al massimo ~64 px; sotto i 1024 px il testo si può chiudere e
// riaprire con «Dettagli». Parte aperto, così l'informativa breve è sempre
// visibile prima della scelta. L'altezza reale va in --cookie-banner-h e la
// hero della home la usa come spazio sotto i pulsanti.
export function CookieConsent() {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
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
                    className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 shadow-[0_-8px_30px_rgba(2,6,23,0.25)] backdrop-blur-lg"
                    style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
                >
                    <div className="mx-auto flex max-w-[96rem] flex-col gap-2 px-3 py-2 sm:px-4 lg:flex-row lg:items-center lg:gap-5 lg:py-1.5">
                        <div className="text-xs leading-snug text-slate-600 lg:flex-1 lg:text-[11px] lg:leading-tight xl:text-xs xl:leading-tight">
                            {/* Sotto i 1024 px: apre e chiude il testo del banner. */}
                            {(t.cookieConsent.text || t.cookieConsent.marketingText) && (
                                <button
                                    type="button"
                                    onClick={() => setIsCollapsed((value) => !value)}
                                    aria-expanded={!isCollapsed}
                                    aria-controls={`${DETAILS_TEXT_ID} ${DETAILS_MARKETING_ID}`}
                                    className="float-right mb-1 ml-3 inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-300 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 lg:hidden"
                                >
                                    {t.cookieConsent.details}
                                    <ChevronDown
                                        size={14}
                                        aria-hidden="true"
                                        className={`transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                                    />
                                </button>
                            )}
                            <p>
                                {t.cookieConsent.title && (
                                    <strong className="text-slate-950 font-semibold">
                                        {t.cookieConsent.title}.{' '}
                                    </strong>
                                )}
                                <span id={DETAILS_TEXT_ID} className={isCollapsed ? 'hidden lg:inline' : undefined}>
                                    {t.cookieConsent.text}{' '}
                                </span>
                                <Link to="/privacy" className="text-red-700 hover:text-red-800 underline">
                                    {t.cookieConsent.learnMore}
                                </Link>.
                                {t.cookieConsent.marketingText && (
                                    <span
                                        id={DETAILS_MARKETING_ID}
                                        className={`${isCollapsed ? 'hidden' : 'mt-1 block'} text-slate-500 lg:mt-0 lg:inline`}
                                    >
                                        {' '}{t.cookieConsent.marketingText}
                                    </span>
                                )}
                            </p>
                        </div>
                        <div className="grid w-full grid-cols-3 items-stretch gap-2 lg:flex lg:w-auto lg:shrink-0 lg:items-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleDecline}
                                className="min-h-10 border-slate-300 px-2 py-2 text-xs text-slate-700 hover:bg-slate-50 sm:text-sm lg:min-h-0 lg:px-3 lg:py-1.5 lg:text-xs"
                            >
                                {t.cookieConsent.decline}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleAcceptAnalytics}
                                className="min-h-10 border-slate-300 px-2 py-2 text-xs text-slate-800 hover:bg-slate-50 sm:text-sm lg:min-h-0 lg:px-3 lg:py-1.5 lg:text-xs"
                            >
                                {t.cookieConsent.acceptAnalytics}
                            </Button>
                            <Button
                                size="sm"
                                onClick={handleAcceptAll}
                                className="min-h-10 bg-[var(--us-red)] px-2 py-2 text-xs text-white shadow-lg shadow-red-900/15 hover:bg-[var(--us-red)]/90 sm:text-sm lg:min-h-0 lg:px-3 lg:py-1.5 lg:text-xs"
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
