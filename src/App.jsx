import React, { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from './hooks/use-language';
import { Layout } from './components/Layout';
import { GoogleAnalytics } from './components/shared/GoogleAnalytics';
import { ConversionTracker } from './components/shared/ConversionTracker';
import { ScrollToTop } from './components/shared/ScrollToTop';
import { MetaPixel } from './components/shared/MetaPixel';
import { Seo } from './components/shared/Seo';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { CONSENT_EVENT, hasAnalyticsConsent } from './components/shared/analyticsConsent';
import { rememberAttribution, stripVercelEventUrl, trackSiteEvent } from './components/shared/tracking';
import { ANALYTICS_EVENTS } from './components/shared/analyticsEvents';
import { installAnalyticsGuard } from './lib/analyticsGuard';
import { seoPages } from './pages/seo/seoPageData';
import { SERVICE_IDS, servicePages } from './pages/services/servicePageData';
import { MARKET_AREAS } from './lib/siteLinks';
import { LANGS, langPath, splitLangPath } from './lib/locale';
import './index.css';

// Lazy load pages
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Projects = lazy(() => import('./pages/Projects').then(module => ({ default: module.Projects })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Services = lazy(() => import('./pages/Services').then(module => ({ default: module.Services })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const Privacy = lazy(() => import('./pages/Privacy').then(module => ({ default: module.Privacy })));
const FaqPage = lazy(() => import('./pages/faq/FaqPage').then(module => ({ default: module.FaqPage })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));
const MarketAreaPage = lazy(() => import('./pages/markets/MarketAreaPage').then(module => ({ default: module.MarketAreaPage })));
const ServicePage = lazy(() => import('./pages/services/ServicePage').then(module => ({ default: module.ServicePage })));
const RicercaDistributoriUsa = lazy(() => import('./pages/seo/RicercaDistributoriUsa').then(module => ({ default: module.RicercaDistributoriUsa })));
const UsRetailPartnerships = lazy(() => import('./pages/seo/UsRetailPartnerships').then(module => ({ default: module.UsRetailPartnerships })));
const BuyerReadinessUsa = lazy(() => import('./pages/seo/BuyerReadinessUsa').then(module => ({ default: module.BuyerReadinessUsa })));
const FoodBeverageUsa = lazy(() => import('./pages/seo/FoodBeverageUsa').then(module => ({ default: module.FoodBeverageUsa })));
const ModaDesignUsa = lazy(() => import('./pages/seo/ModaDesignUsa').then(module => ({ default: module.ModaDesignUsa })));
const AgenteVsDistributoreUsa = lazy(() => import('./pages/seo/AgenteVsDistributoreUsa').then(module => ({ default: module.AgenteVsDistributoreUsa })));

const SEO_LANDING_PATHS = new Set(Object.values(seoPages).map((page) => page.path));
// Pagine area (blocco 3): slug diversi per lingua, quindi percorsi completi.
const MARKET_AREA_PATHS = new Set(MARKET_AREAS.flatMap((area) => [area.it, area.en]));

// Le guide si confrontano sul percorso senza prefisso di lingua, altrimenti
// ogni landing sotto /en verrebbe classificata come 'site'; le aree sul
// percorso completo (/mercati/florida, /en/markets/florida).
const getPageGroup = (pathname) => {
  const { path } = splitLangPath(pathname);
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return MARKET_AREA_PATHS.has(clean) || SEO_LANDING_PATHS.has(path)
    ? 'market_landing'
    : 'site';
};

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-text"></div>
  </div>
);

function VercelAnalyticsWithConsent() {
  const [isAllowed, setIsAllowed] = useState(hasAnalyticsConsent);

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

  // Blocco 8, punto 2: lo script di Vercel manda il referrer che legge da
  // document.referrer, e beforeSend non lo può cambiare. Il guardiano
  // (lib/analyticsGuard.js) lo riduce all'origine nella richiesta. Effetto di
  // layout: React lo esegue prima degli effetti normali, quindi prima che
  // <Analytics> aggiunga lo script.
  useLayoutEffect(() => {
    if (isAllowed) installAnalyticsGuard();
  }, [isAllowed]);

  if (!isAllowed) {
    return null;
  }

  // Blocco 6, punto 2: pageview ed eventi escono senza query string né hash.
  return <Analytics beforeSend={stripVercelEventUrl} />;
}

function EngagementTracker() {
  const location = useLocation();
  // Con la query string: serve solo a ricordare le UTM della visita.
  const trackedPath = `${location.pathname}${location.search}`;
  // Ad analytics va il solo percorso (blocco 6, punto 2).
  const pagePath = location.pathname;
  const pageGroup = getPageGroup(location.pathname);

  useEffect(() => {
    rememberAttribution();
  }, [trackedPath]);

  useEffect(() => {
    const thresholds = new Set();

    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) {
        return;
      }

      const scrollPercent = Math.round((window.scrollY / scrollableHeight) * 100);

      [50, 90].forEach((threshold) => {
        if (scrollPercent >= threshold && !thresholds.has(threshold)) {
          thresholds.add(threshold);
          trackSiteEvent(ANALYTICS_EVENTS.SCROLL_DEPTH, {
            depth_percent: threshold,
            page_path: pagePath,
          });
        }
      });

      if (scrollPercent >= 75 && !thresholds.has(ANALYTICS_EVENTS.LANDING_SCROLL_75)) {
        thresholds.add(ANALYTICS_EVENTS.LANDING_SCROLL_75);
        trackSiteEvent(ANALYTICS_EVENTS.LANDING_SCROLL_75, {
          depth_percent: 75,
          page_path: pagePath,
          page_group: pageGroup,
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pagePath, pageGroup]);

  return null;
}

// Elenco unico delle pagine. Serve a emettere ogni route due volte, una per
// lingua, senza duplicare a mano quaranta righe di JSX.
const PAGES = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/projects', element: <Projects /> },
  { path: '/contact', element: <Contact /> },
  // Blocco 4 (proposta §5.1): FAQ delle quattro pagine servizio, stesso slug
  // nelle due lingue (/faq, /en/faq).
  { path: '/faq', element: <FaqPage /> },
  { path: '/privacy', element: <Privacy /> },
  { path: '/ricerca-distributori-usa', element: <RicercaDistributoriUsa /> },
  { path: '/us-retail-partnerships', element: <UsRetailPartnerships /> },
  { path: '/buyer-readiness-usa', element: <BuyerReadinessUsa /> },
  { path: '/food-beverage-usa', element: <FoodBeverageUsa /> },
  { path: '/moda-design-usa', element: <ModaDesignUsa /> },
  { path: '/agente-vs-distributore-usa', element: <AgenteVsDistributoreUsa /> },
];

// Le quattro pagine servizio (blocco 2) hanno slug diversi per lingua
// (/services/canale-di-vendita-usa ↔ /en/services/us-sales-channel): una route
// per lingua con il percorso completo, fuori dal raddoppio automatico di PAGES.
// Le vecchie pagine unite nel servizio 1 (/usa-market-entry-italian-companies,
// /business-development-usa, /temporary-export-manager-usa,
// /vendere-prodotti-italiani-usa, /market-research) hanno un 301 in vercel.json.
const SERVICE_ROUTES = SERVICE_IDS.flatMap((id) => LANGS.map((lang) => ({
  path: servicePages[id].paths[lang],
  element: <ServicePage id={id} />,
})));

// Le sei pagine area (blocco 3, proposta §4bis): stesso schema dei servizi,
// /mercati/florida ↔ /en/markets/florida. Le 12 vecchie pagine città
// (24 URL) non hanno più route: 23 vanno in 301 in vercel.json (§4bis.4),
// /mercati/caraibi resta ed è la pagina IT dell'area Caraibi.
const AREA_ROUTES = MARKET_AREAS.flatMap((area) => LANGS.map((lang) => ({
  path: area[lang],
  element: <MarketAreaPage id={area.id} />,
})));

function App() {
  return (
    <Router>
      <LanguageProvider>
        <ScrollToTop />
        <Seo />
        <Layout>
          <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Ogni pagina esiste due volte: alla radice in italiano e sotto
                  /en in inglese. Prima erano URL sole italiane e i contenuti
                  inglesi non avevano indirizzo, quindi nessun motore poteva
                  vederli. */}
              {PAGES.flatMap(({ path, element }) => [
                <Route key={path} path={path} element={element} />,
                <Route key={`en${path}`} path={langPath(path, 'en')} element={element} />,
              ])}
              {SERVICE_ROUTES.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
              {AREA_ROUTES.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          </ErrorBoundary>
        </Layout>
        <EngagementTracker />
        <ConversionTracker />
        <VercelAnalyticsWithConsent />
        <GoogleAnalytics />
        <MetaPixel />
      </LanguageProvider>
    </Router>
  );
}

export default App;
