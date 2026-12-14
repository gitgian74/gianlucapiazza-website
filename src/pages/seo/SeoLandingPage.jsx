import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LangLink } from '../../components/shared/LangLink';
import { langPath } from '../../lib/locale';
import { Seo } from '../../components/shared/Seo';
import { PageHeader } from '../../components/shared/PageHeader';
import { CtaRow, DotList, FaqList, LinkRows, PageSection, StepList, ctaClass, textLinkClass } from '../../components/shared/PageSections';
import { useLanguage } from '../../hooks/use-language';
import { trackSiteEvent } from '../../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../../components/shared/analyticsEvents';
import { buildSeoPageJsonLd } from './seoPageData';

// Design fase 1 (P0.1): la foto della testata non ruota più su un elenco di
// città: ogni guida ha la sua (page.heroImage in seoPageData.js), verificata a
// contrasto a 390 e 1440.
// Design fase 2 (P1.1): la guida è fatta come le pagine attività. Testata con
// il bottone; la risposta breve come paragrafo d'apertura; poi sezioni a due
// colonne con filetti: metodo (passi numerati), controlli (elenco con pallino
// rosso), percorsi collegati (righe-link), FAQ (domande a scomparsa); in fondo
// il bottone. Non ci sono più card con effetto vetro, icone, occhielli
// maiuscoli, pillole né animazioni all'ingresso. Dove la guida ha la checklist
// da scaricare, accanto al bottone c'è un link testuale, non un secondo
// bottone. I testi sono quelli di prima, nello stesso ordine.

// Le pagine unite nel servizio 1 (blocco 2: /usa-market-entry-italian-companies,
// /temporary-export-manager-usa, /business-development-usa,
// /vendere-prodotti-italiani-usa) non sono più qui: hanno un 301 in vercel.json.
const relatedPages = [
  {
    path: '/ricerca-distributori-usa',
    it: 'Ricerca distributori USA',
    en: 'US Distributor Search',
  },
  {
    path: '/us-retail-partnerships',
    it: 'US Retail Partnerships',
    en: 'US Retail Partnerships',
  },
  {
    path: '/buyer-readiness-usa',
    it: 'Buyer Readiness USA',
    en: 'Buyer Readiness USA',
  },
  {
    path: '/food-beverage-usa',
    it: 'Food, Beverage & Wine USA',
    en: 'Food, Beverage & Wine USA',
  },
  {
    path: '/moda-design-usa',
    it: 'Moda e Design USA',
    en: 'Fashion and Design USA',
  },
  {
    path: '/agente-vs-distributore-usa',
    it: 'Agente vs distributore USA',
    en: 'Agent vs Distributor USA',
  },
];

export function SeoLandingPage({ page }) {
  // CTA: il bottone unico del sito (t.cta.button, cta-home.md 12:48) al posto
  // del vecchio «Parla del tuo progetto USA / Discuss your US project».
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const content = page[language] || page.it;
  // Stesso builder dell'HTML statico (blocco 5): URL della lingua corrente.
  const pageJsonLd = buildSeoPageJsonLd(page, language, t);
  const openContact = (placement) => {
    const eventPayload = {
      cta_id: 'seo_landing_market_readiness_call',
      destination: '/contact',
      source_page: page.path,
      placement,
      offer: 'market_readiness_call',
    };

    trackSiteEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, eventPayload);
    trackSiteEvent(ANALYTICS_EVENTS.BOOK_CALL, eventPayload);
    // Questi pulsanti usano navigate(), quindi il ConversionTracker (che
    // ascolta i link) non li vede: la conversione va emessa qui.
    trackSiteEvent(ANALYTICS_EVENTS.BOOK_CALL_CLICK, { ...eventPayload, cta_text: 'seo_landing_button' }, { vercel: false });
    // LangLink copre solo i link dichiarativi: navigate() lo aggira e
    // riportava chi era in inglese sulla pagina contatti italiana.
    navigate(langPath('/contact', language));
  };

  const trackChecklistDownload = (placement) => {
    trackSiteEvent(ANALYTICS_EVENTS.DOWNLOAD_CHECKLIST, {
      asset_id: 'buyer_distributor_readiness_checklist',
      asset_path: page.downloadPath,
      source_page: page.path,
      placement,
    });
  };

  // Il bottone e, se la guida ha la checklist, il link testuale per scaricarla.
  const actions = (placement) => (
    <>
      <button type="button" onClick={() => openContact(placement)} className={ctaClass}>
        <span>{t.cta.button}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      {page.downloadPath && content.secondaryCta && (
        <a
          href={page.downloadPath}
          download
          onClick={() => trackChecklistDownload(placement)}
          className={textLinkClass}
        >
          <span>{content.secondaryCta}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      )}
    </>
  );

  const relatedRows = relatedPages
    .filter((relatedPage) => relatedPage.path !== page.path)
    .map((relatedPage) => ({
      to: relatedPage.path,
      label: relatedPage[language] || relatedPage.it,
      onClick: () => trackSiteEvent(ANALYTICS_EVENTS.SEO_PATH_CLICK, {
        destination: relatedPage.path,
        source_page: page.path,
        placement: 'seo_landing_related_paths',
      }),
    }));

  return (
    <>
      <Seo
        title={content.title}
        description={content.description}
        keywords={page.keywords}
        jsonLd={pageJsonLd}
      />
      <div className="min-h-screen bg-background">
        <PageHeader
          title={content.hero}
          subtitle={content.subtitle}
          backgroundImage={page.heroImage}
        >
          <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            {actions('seo_landing_hero')}
          </div>
        </PageHeader>

        {/* La risposta breve: paragrafo d'apertura, a tutta larghezza di lettura. */}
        <div className="section-t px-4 md:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="max-w-4xl text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
              {content.answer}
            </p>
          </div>
        </div>

        {/* Design fase 1 (P0.2): tolti l'occhiello «Process» e la frase fissa di
            servizio. Fase 4 (testi di Marketing del 14/12/2026, punto 2): al
            loro posto la riga «Come lavoriamo» sopra il titolo e la frase
            sotto, uguali su tutte le guide (t.guides), nella colonna del
            titolo come mercato e introduzione di /projects. */}
        <PageSection
          id="guide-process"
          title={content.processTitle}
          before={<p className="mb-3 text-sm font-medium text-muted-foreground">{t.guides.processEyebrow}</p>}
          after={<p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{t.guides.processNote}</p>}
        >
          <StepList items={content.process} />
        </PageSection>

        <PageSection id="guide-proof" title={content.proofTitle} muted>
          <DotList items={content.proof} />
        </PageSection>

        <PageSection id="guide-related" title={language === 'it' ? 'Percorsi collegati' : 'Related paths'}>
          <LinkRows items={relatedRows} LinkComponent={LangLink} TitleTag="p" />
        </PageSection>

        <PageSection id="guide-faq" title="FAQ" muted>
          <FaqList faqs={content.faqs} />
        </PageSection>

        {/* Solo il bottone, senza titolo né righe introduttive (cta-home.md). */}
        <CtaRow>{actions('seo_landing_bottom')}</CtaRow>
      </div>
    </>
  );
}
