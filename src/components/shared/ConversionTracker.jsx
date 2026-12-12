import { useEffect } from 'react';
import { splitLangPath } from '../../lib/locale';
import { CONTACT_ANCHOR } from '../../lib/siteLinks';
import { ANALYTICS_EVENTS } from './analyticsEvents';
import { analyticsPagePath, trackSiteEvent } from './tracking';

// Conversioni per le campagne, in un punto solo.
//
// Ascolta i clic sui link dell'intero sito, quindi copre anche i pulsanti
// aggiunti in futuro senza doverli collegare uno per uno:
//   - link verso /contact (o /en/contact)        -> book_call_click
//   - link all'ancora #contatto (modulo in fondo
//     alla home, dove porta la CTA della home)   -> book_call_click
//   - link mailto:                               -> contact_click
// Il calendario di prenotazione non c'è più (blocco 4, proposta §4.3).
// trackSiteEvent controlla comunque il consenso analytics: senza consenso non
// parte nulla. Gli eventi vanno solo a GA4 (vercel: false).
function placementOf(link) {
    if (link.closest('#mobile-navigation')) return 'mobile_menu';
    if (link.closest('footer')) return 'footer';
    if (link.closest('nav')) return 'header';
    if (link.closest('form') || link.closest('[role="status"]')) return 'contact_form';
    return 'page';
}

function classifyLink(link, currentPath) {
    const href = link.getAttribute('href') || '';

    if (href.startsWith('mailto:')) {
        // Le richieste privacy non sono contatti commerciali: nessun contact_click
        // sulle pagine privacy (/privacy, /en/privacy). Dal blocco 4 anche la
        // privacy usa mail@ (proposta §4ter.4), quindi conta solo la pagina.
        if (splitLangPath(currentPath).path === '/privacy') {
            return null;
        }
        return { event: ANALYTICS_EVENTS.CONTACT_CLICK, destination: 'mailto' };
    }

    // La CTA della home porta al modulo nella stessa pagina: vale come un
    // link a /contact, altrimenti la conversione principale della home sparisce.
    if (href === `#${CONTACT_ANCHOR}`) {
        return { event: ANALYTICS_EVENTS.BOOK_CALL_CLICK, destination: href };
    }

    let url;
    try {
        url = new URL(link.href, window.location.href);
    } catch {
        return null;
    }

    if (url.origin === window.location.origin) {
        const { path } = splitLangPath(url.pathname);
        // Un clic su /contact mentre si e' gia' su /contact non e' un invito
        // all'azione: non e' una conversione.
        if (path === '/contact' && splitLangPath(currentPath).path !== '/contact') {
            return { event: ANALYTICS_EVENTS.BOOK_CALL_CLICK, destination: '/contact' };
        }
    }

    return null;
}

// Testo del link da mandare a GA4 senza mai includere un indirizzo email: per i
// mailto il testo visibile e' l'indirizzo stesso, quindi si manda 'email'.
function ctaTextOf(link) {
    const href = link.getAttribute('href') || '';
    if (href.trim().toLowerCase().startsWith('mailto:')) return 'email';
    const text = (link.textContent || '').trim().replace(/\s+/g, ' ');
    if (text.includes('@')) return 'email';
    return text.slice(0, 60);
}

export function ConversionTracker() {
    useEffect(() => {
        const handleClick = (event) => {
            const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!link) {
                return;
            }
            // data-no-conversion: il link non e' un contatto commerciale (per esempio
            // l'indirizzo per le richieste privacy) e non deve gonfiare le conversioni.
            if (link.hasAttribute('data-no-conversion')) {
                return;
            }

            const match = classifyLink(link, window.location.pathname);
            if (!match) {
                return;
            }

            trackSiteEvent(match.event, {
                destination: match.destination,
                placement: placementOf(link),
                cta_text: ctaTextOf(link),
                // Solo il percorso di una route nota, senza query string
                // (blocco 6, punto 2); «/404» sulle pagine sconosciute (blocco 7).
                page_path: analyticsPagePath(),
            }, { vercel: false });
        };

        document.addEventListener('click', handleClick, true);
        return () => document.removeEventListener('click', handleClick, true);
    }, []);

    return null;
}
