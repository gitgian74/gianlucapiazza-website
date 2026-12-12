import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/use-language';
import { seoPages } from '../../pages/seo/seoPageData';
import { SERVICE_IDS, servicePages, serviceMetaKey } from '../../pages/services/servicePageData';
import { MARKET_AREA_IDS, marketAreaMeta, marketAreaMetaKey } from '../../pages/markets/marketAreaMeta';
import { coreMetaByLang } from '../../lib/coreMeta';
import { alternatePath, langPath, splitLangPath } from '../../lib/locale';

const SITE_URL = 'https://gianlucapiazza.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/og-default.jpg`;

const seoLandingMeta = (lang) => Object.values(seoPages).reduce((acc, page) => {
    acc[page.path] = {
        title: page[lang].title,
        description: page[lang].description,
        keywords: page.keywords,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

// Pagine servizio (blocco 2): slug diversi per lingua, quindi la chiave è il
// percorso della lingua senza prefisso (/services/us-sales-channel in inglese).
const serviceMeta = (lang) => SERVICE_IDS.reduce((acc, id) => {
    acc[serviceMetaKey(id, lang)] = {
        title: servicePages[id][lang].title,
        description: servicePages[id][lang].description,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

// Pagine area (blocco 3): come i servizi, chiave = percorso della lingua senza
// prefisso (/markets/florida in inglese, /mercati/florida in italiano).
const marketAreaMetaByPath = (lang) => MARKET_AREA_IDS.reduce((acc, id) => {
    acc[marketAreaMetaKey(id, lang)] = {
        title: marketAreaMeta[id][lang].title,
        description: marketAreaMeta[id][lang].description,
        hasPageJsonLd: true,
    };

    return acc;
}, {});

// Le pagine core hanno meta solo in italiano: in inglese si ricade su quelle,
// meglio di una descrizione mancante. Le landing invece sono gia' bilingui.
const META_BY_PATH = {
    it: { ...coreMetaByLang.it, ...seoLandingMeta('it'), ...serviceMeta('it'), ...marketAreaMetaByPath('it') },
    en: { ...coreMetaByLang.en, ...seoLandingMeta('en'), ...serviceMeta('en'), ...marketAreaMetaByPath('en') },
};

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

export function Seo({ title, description, keywords, jsonLd } = {}) {
    const location = useLocation();
    const { language } = useLanguage();

    useEffect(() => {
        const raw = location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '');
        const { path: pathname } = splitLangPath(raw);
        const pathMeta = META_BY_PATH[language][pathname];
        const meta = {
            ...(pathMeta || META_BY_PATH[language]['/']),
            ...(title ? { title } : {}),
            ...(description ? { description } : {}),
            ...(keywords ? { keywords } : {}),
        };
        // Il canonical punta all'URL della lingua corrente, non alla radice:
        // altrimenti le pagine /en si dichiarerebbero duplicati di quelle
        // italiane e non verrebbero indicizzate.
        const selfPath = langPath(pathname, language);
        const canonical = `${SITE_URL}${selfPath === '/' ? '/' : selfPath}`;
        const isKnownPath = Boolean(pathMeta || title || description);

        document.documentElement.lang = language;
        document.title = meta.title;

        upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
        if (meta.keywords) {
            upsertMeta('meta[name="keywords"]', { name: 'keywords', content: meta.keywords });
        } else {
            removeHeadElement('meta[name="keywords"]');
        }
        upsertMeta('meta[name="robots"]', { name: 'robots', content: isKnownPath ? 'index, follow' : 'noindex, follow' });
        upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
        upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'GP & Partners' });
        upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
        upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
        upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
        upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_IMAGE });
        upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
        upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
        upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
        upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_IMAGE });
        upsertLink('canonical', canonical);

        // Ogni pagina dichiara la propria controparte nell'altra lingua.
        // x-default va all'italiano, che vive alla radice. alternatePath
        // conosce anche le pagine con slug tradotto (servizi e aree).
        const itHref = `${SITE_URL}${alternatePath(raw, 'it')}`;
        const enHref = `${SITE_URL}${alternatePath(raw, 'en')}`;
        upsertAlternate('it', itHref);
        upsertAlternate('en', enHref);
        upsertAlternate('x-default', itHref);

        // Organization/Person/WebSite JSON-LD is static in index.html
        // (structured-data-site) so no-JS crawlers see it; only the
        // route-dependent blocks are managed client-side.
        // Le pagine con JSON-LD proprio (guide, servizi e aree) hanno già una
        // BreadcrumbList completa (Home → Servizi → pagina): la generica a due
        // livelli sarebbe un secondo breadcrumb diverso sulla stessa pagina.
        if (jsonLd || pathMeta?.hasPageJsonLd) {
            removeElementById('structured-data-breadcrumbs');
        } else {
            upsertJsonLd('structured-data-breadcrumbs', {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: `${SITE_URL}${language === 'en' ? '/en' : '/'}`,
                    },
                    ...(pathname === '/'
                        ? []
                        : [{
                            '@type': 'ListItem',
                            position: 2,
                            name: meta.title.replace(' | GP & Partners', '').replace(' | Gianluca Piazza', ''),
                            item: canonical,
                        }]),
                ],
            });
        }

        if (jsonLd) {
            upsertJsonLd('structured-data-page', jsonLd);
        } else if (!pathMeta?.hasPageJsonLd) {
            removeElementById('structured-data-page');
        }
    }, [description, jsonLd, keywords, language, location.pathname, title]);

    return null;
}
