import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, Check, ChevronDown, Factory, Sofa, Store } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { LangLink } from '../../components/shared/LangLink';
import { PageHeader } from '../../components/shared/PageHeader';
import { Seo } from '../../components/shared/Seo';
import { trackSiteEvent } from '../../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../../components/shared/analyticsEvents';
import { servicePages } from '../services/servicePageData';
import { buildMarketAreaJsonLd, marketAreaPages } from './marketAreaData';

// Pagina area di mercato (blocco 3, proposta §4bis.2). Ordine fisso:
// H1 + riga sotto → «Perché quest'area» → i servizi in breve, con link alle
// pagine servizio → zone (o settori) dell'area → FAQ → bottone CTA.
// Le sezioni senza voci non compaiono (area Caraibi: H1 + testo di §4bis.3,
// servizi, bottone). Testi in marketAreaData.js; etichette in t.markets.page,
// t.home.areas e t.services.page; il bottone è la CTA unica del sito
// (t.cta.button → /contact, cta-home.md), senza righe introduttive.
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderMarketAreaFallback).

const SERVICE_ICONS = {
    salesChannel: Store,
    productionSite: Factory,
    commercialOffice: Building2,
    events: CalendarDays,
    pmContractFurniture: Sofa,
};

const ctaClass = 'inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-8';

// Sezione a due colonne (titolo a sinistra, contenuto a destra da lg in su),
// come nelle pagine servizio.
function AreaSection({ id, title, muted = false, children }) {
    return (
        <section
            aria-labelledby={id}
            className={`px-4 py-14 md:px-6 md:py-20 ${muted ? 'bg-secondary/30' : 'bg-background'}`}
        >
            <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                <h2 id={id} className="mb-6 text-2xl font-bold tracking-tight text-foreground md:text-4xl lg:mb-0">
                    {title}
                </h2>
                <div className="lg:col-span-2">{children}</div>
            </div>
        </section>
    );
}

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

    const trackCta = () => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
        cta_id: 'market_area_contact',
        area_id: id,
        destination: '/contact',
        placement: 'market_area_page',
    });

    return (
        <>
            <Seo title={content.title} description={content.description} jsonLd={jsonLd} />
            <div className="min-h-screen bg-background pb-12">
                <PageHeader title={content.h1} subtitle={content.sub} backgroundImage={page.heroImage || undefined} />

                <nav aria-label="Breadcrumb" className="px-4 pt-8 md:px-6">
                    <ol className="mx-auto flex max-w-6xl flex-wrap items-center text-sm text-muted-foreground">
                        <li>
                            <LangLink to="/" className="underline-offset-4 hover:text-foreground hover:underline">
                                {t.nav.home}
                            </LangLink>
                        </li>
                        <li aria-current="page" className="text-foreground">
                            <span className="mx-2 text-muted-foreground" aria-hidden="true">/</span>
                            {content.h1}
                        </li>
                    </ol>
                </nav>

                {content.why.length > 0 && (
                    <AreaSection id="area-why" title={labels.why} muted={muted('why')}>
                        <ul className="divide-y divide-border border-y border-border">
                            {content.why.map((item) => (
                                <li key={item} className="flex gap-4 py-5">
                                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--us-red)]" aria-hidden="true"></span>
                                    <p className="text-base leading-relaxed text-slate-200 md:text-lg">{item}</p>
                                </li>
                            ))}
                        </ul>
                    </AreaSection>
                )}

                <AreaSection id="area-services" title={t.home.areas.title} muted={muted('services')}>
                    <ul className="grid gap-4 sm:grid-cols-2">
                        {page.services.map((serviceId) => {
                            const Icon = SERVICE_ICONS[serviceId] || Check;
                            const service = servicePages[serviceId];
                            const item = t.home.areas.items.find((area) => area.id === serviceId);
                            const to = service.paths[language];
                            return (
                                <li
                                    key={serviceId}
                                    className="group relative flex flex-col rounded-[1.5rem] border border-border/60 bg-card p-6 shadow-sm transition-colors focus-within:border-[var(--us-red)]/70 hover:border-[var(--us-red)]/70"
                                >
                                    <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--us-red)]/15 text-[var(--us-red)]">
                                        <Icon size={22} aria-hidden="true" />
                                    </span>
                                    <h3 className="text-lg font-bold leading-tight text-foreground md:text-xl">
                                        {/* Un solo link per card: lo pseudo-elemento lo estende a tutta la card.
                                            Percorso completo per lingua (slug tradotti): Link, non LangLink. */}
                                        <Link
                                            to={to}
                                            onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                                service_id: service.trackingId,
                                                area_id: id,
                                                destination: to,
                                                placement: 'market_area_page',
                                            })}
                                            className="after:absolute after:inset-0 after:rounded-[1.5rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--us-red)]"
                                        >
                                            {item.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                                        {service[language].sub}
                                    </p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-400" aria-hidden="true">
                                        {t.home.areas.learnMore}
                                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </AreaSection>

                {content.zones.length > 0 && (
                    <AreaSection id="area-zones" title={labels[page.zonesLabel]} muted={muted('zones')}>
                        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                            {content.zones.map((zone) => (
                                <li key={zone.name} className="border-l-2 border-[var(--us-red)]/60 pl-5">
                                    <h3 className="text-lg font-semibold text-foreground">{zone.name}</h3>
                                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{zone.note}</p>
                                </li>
                            ))}
                        </ul>
                    </AreaSection>
                )}

                {content.faqs.length > 0 && (
                    <AreaSection id="area-faq" title={t.services.page.faqs} muted={muted('faqs')}>
                        <div className="divide-y divide-border border-y border-border">
                            {content.faqs.map(([question, answer]) => (
                                <details key={question} className="group">
                                    <summary className="cursor-pointer list-none rounded-lg py-5 text-left text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--us-red)] md:text-lg [&::-webkit-details-marker]:hidden">
                                        <span className="flex items-center justify-between gap-4">
                                            <span>{question}</span>
                                            <ChevronDown size={20} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                                        </span>
                                    </summary>
                                    <p className="pb-6 text-base leading-relaxed text-muted-foreground md:text-lg">{answer}</p>
                                </details>
                            ))}
                        </div>
                    </AreaSection>
                )}

                <div className="px-4 py-14 md:px-6 md:py-16">
                    <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                        <div className="lg:col-span-2 lg:col-start-2">
                            <LangLink to="/contact" onClick={trackCta} className={ctaClass}>
                                {t.cta.button}
                                <ArrowRight size={18} aria-hidden="true" />
                            </LangLink>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
