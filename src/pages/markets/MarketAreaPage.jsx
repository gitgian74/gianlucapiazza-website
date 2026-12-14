import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { LangLink } from '../../components/shared/LangLink';
import { PageHeader } from '../../components/shared/PageHeader';
import { CtaRow, DotList, FaqList, LinkRows, PageSection, ctaClass } from '../../components/shared/PageSections';
import { Seo } from '../../components/shared/Seo';
import { trackSiteEvent } from '../../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../../components/shared/analyticsEvents';
import { servicePages } from '../services/servicePageData';
import { buildMarketAreaJsonLd, marketAreaPages } from './marketAreaData';
import { splitSourceLinks } from '../../lib/sourceLinks';

// Correzioni di Marketing alla preview della PR #52 (A4): il nome della fonte
// dopo «Fonte: » / «Source: » è un link esterno; le parole non cambiano.
function withSourceLinks(text) {
    const parts = splitSourceLinks(text);
    if (parts.length === 1) return text;
    return parts.map((part) => (part.href ? (
        <a
            key={part.text}
            href={part.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
            {part.text}
        </a>
    ) : part.text));
}

// Pagina area di mercato (blocco 3, proposta §4bis.2). Ordine fisso:
// H1 + riga sotto → «Perché quest'area» → i servizi in breve, con link alle
// pagine servizio → zone (o settori) dell'area → FAQ → bottone CTA.
// Le sezioni senza voci non compaiono (area Caraibi: H1 + testo di §4bis.3,
// servizi, bottone). Testi in marketAreaData.js; etichette in t.markets.page,
// t.home.areas e t.services.page; il bottone è la CTA unica del sito
// (t.cta.button → /contact, cta-home.md), senza righe introduttive.
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderMarketAreaFallback).
// Design fase 2: il bottone è anche nella testata, nel primo schermo (P1.7); i
// servizi sono righe-link con filetti, non più card con riquadro-icona in una
// griglia da due (con 5 o 3 voci l'ultima restava orfana, P1.4); le briciole di
// pane stanno su una riga, come nelle pagine attività. Le sezioni sono quelle
// condivise con le altre pagine (PageSections.jsx).

export function MarketAreaPage({ id }) {
    const { language, t } = useLanguage();
    const page = marketAreaPages[id];
    const content = page[language];
    const labels = t.markets.page;
    const jsonLd = useMemo(() => buildMarketAreaJsonLd(id, language, t), [id, language, t]);

    // Sezioni presenti, per alternare lo sfondo anche quando ne manca qualcuna.
    const sections = [
        content.why.length > 0 && 'why',
        'services',
        content.zones.length > 0 && 'zones',
        content.faqs.length > 0 && 'faqs',
    ].filter(Boolean);
    const muted = (key) => sections.indexOf(key) % 2 === 1;

    const trackCta = (placement) => () => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
        cta_id: 'market_area_contact',
        area_id: id,
        destination: '/contact',
        placement,
    });

    // Un solo link per riga. Percorso completo per lingua (slug tradotti):
    // Link, non LangLink.
    const serviceRows = page.services.map((serviceId) => {
        const service = servicePages[serviceId];
        const item = t.home.areas.items.find((area) => area.id === serviceId);
        const to = service.paths[language];
        return {
            to,
            label: item.title,
            text: service[language].sub,
            more: t.home.areas.learnMore,
            onClick: () => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                service_id: service.trackingId,
                area_id: id,
                destination: to,
                placement: 'market_area_page',
            }),
        };
    });

    return (
        <>
            <Seo title={content.title} description={content.description} jsonLd={jsonLd} />
            <div className="min-h-screen bg-background">
                <PageHeader title={content.h1} subtitle={content.sub} backgroundImage={page.heroImage || undefined}>
                    <LangLink to="/contact" onClick={trackCta('market_area_hero')} className={ctaClass}>
                        {t.cta.button}
                        <ArrowRight size={18} aria-hidden="true" />
                    </LangLink>
                </PageHeader>

                <nav aria-label="Breadcrumb" className="px-4 pt-8 md:px-6">
                    {/* Una riga sola; se non ci sta, si tronca l'ultima voce (la
                        pagina corrente, già nell'H1), come nelle pagine attività. */}
                    <ol className="mx-auto flex max-w-6xl items-center text-sm text-muted-foreground">
                        <li className="shrink-0">
                            <LangLink to="/" className="underline-offset-4 hover:text-foreground hover:underline">
                                {t.nav.home}
                            </LangLink>
                        </li>
                        <li aria-current="page" className="min-w-0 truncate text-foreground">
                            <span className="mx-2 text-muted-foreground" aria-hidden="true">/</span>
                            {content.h1}
                        </li>
                    </ol>
                </nav>

                {content.why.length > 0 && (
                    <PageSection id="area-why" title={labels.why} muted={muted('why')}>
                        <DotList items={content.why} renderItem={withSourceLinks} />
                    </PageSection>
                )}

                {/* Fase 4: il titolo della home parla di cinque attività; qui
                    resta quello di prima (listTitle), l'area Caraibi ne ha tre. */}
                <PageSection id="area-services" title={t.home.areas.listTitle} muted={muted('services')}>
                    <LinkRows items={serviceRows} LinkComponent={Link} />
                </PageSection>

                {content.zones.length > 0 && (
                    <PageSection id="area-zones" title={labels[page.zonesLabel]} muted={muted('zones')}>
                        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                            {content.zones.map((zone) => (
                                <li key={zone.name} className="border-t border-border pt-5">
                                    <h3 className="text-lg font-bold text-foreground">{zone.name}</h3>
                                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{zone.note}</p>
                                </li>
                            ))}
                        </ul>
                    </PageSection>
                )}

                {content.faqs.length > 0 && (
                    <PageSection id="area-faq" title={t.services.page.faqs} muted={muted('faqs')}>
                        <FaqList faqs={content.faqs.map(([question, answer]) => [question, withSourceLinks(answer)])} />
                    </PageSection>
                )}

                <CtaRow>
                    <LangLink to="/contact" onClick={trackCta('market_area_page')} className={ctaClass}>
                        {t.cta.button}
                        <ArrowRight size={18} aria-hidden="true" />
                    </LangLink>
                </CtaRow>
            </div>
        </>
    );
}
