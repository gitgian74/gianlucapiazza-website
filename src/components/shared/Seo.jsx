import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/use-language';
import { resolveSeoHead, SITE_URL } from '../../lib/seoHead';

const DEFAULT_IMAGE = `${SITE_URL}/images/og-default.jpg`;
const HREFLANGS = ['it', 'en', 'x-default'];

function upsertMeta(selector, attributes) {
    let element = document.head.querySelector(selector);
    if (!element) {
        element = document.createElement('meta');
        document.head.appendChild(element);
    }

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });
}

function upsertLink(rel, href) {
    let element = document.head.querySelector(`link[rel="${rel}"]`);
    if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
    }
    element.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
    let element = document.getElementById(id);
    if (!element) {
        element = document.createElement('script');
        element.id = id;
        element.type = 'application/ld+json';
        document.head.appendChild(element);
    }
    element.textContent = JSON.stringify(data);
}

function removeElementById(id) {
    const element = document.getElementById(id);
    if (element) {
        element.remove();
    }
}

function upsertAlternate(hreflang, href) {
    const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
    let element = document.head.querySelector(selector);
    if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', 'alternate');
        element.setAttribute('hreflang', hreflang);
        document.head.appendChild(element);
    }
    element.setAttribute('href', href);
}

function removeHeadElement(selector) {
    const element = document.head.querySelector(selector);
    if (element) {
        element.remove();
    }
}

// La testa della pagina la calcola resolveSeoHead (src/lib/seoHead.js),
// funzione pura condivisa con gli script di verifica; qui si applica al
// documento.
export function Seo({ title, description, keywords, jsonLd } = {}) {
    const location = useLocation();
    const { language, t } = useLanguage();

    useEffect(() => {
        const head = resolveSeoHead({ pathname: location.pathname, language, t, title, description, keywords, jsonLd });

        document.documentElement.lang = language;
        document.title = head.title;

        upsertMeta('meta[name="description"]', { name: 'description', content: head.description });
        if (head.keywords) {
            upsertMeta('meta[name="keywords"]', { name: 'keywords', content: head.keywords });
        } else {
            removeHeadElement('meta[name="keywords"]');
        }
        upsertMeta('meta[name="robots"]', { name: 'robots', content: head.robots });
        upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
        upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'GP & Partners' });
        upsertMeta('meta[property="og:title"]', { property: 'og:title', content: head.title });
        upsertMeta('meta[property="og:description"]', { property: 'og:description', content: head.description });
        upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_IMAGE });
        upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
        upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: head.title });
        upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: head.description });
        upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_IMAGE });

        // 404: nessun canonical, og:url o hreflang (blocco 6, punto 7).
        if (head.canonical) {
            upsertMeta('meta[property="og:url"]', { property: 'og:url', content: head.canonical });
            upsertLink('canonical', head.canonical);
        } else {
            removeHeadElement('meta[property="og:url"]');
            removeHeadElement('link[rel="canonical"]');
        }
        HREFLANGS.forEach((hreflang) => {
            if (head.alternates) {
                upsertAlternate(hreflang, head.alternates[hreflang]);
            } else {
                removeHeadElement(`link[rel="alternate"][hreflang="${hreflang}"]`);
            }
        });

        // JSON-LD di pagina (blocco 6, punto 9): oggetto = si scrive, null = si
        // toglie (404), undefined = resta quello scritto dalla pagina stessa.
        if (head.pageJsonLd) {
            upsertJsonLd('structured-data-page', head.pageJsonLd);
        } else if (head.pageJsonLd === null) {
            removeElementById('structured-data-page');
        }
    }, [description, jsonLd, keywords, language, location.pathname, t, title]);

    return null;
}
