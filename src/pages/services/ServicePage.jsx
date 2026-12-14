import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { LangLink } from '../../components/shared/LangLink';
import { PageHeader } from '../../components/shared/PageHeader';
import { ctaClass } from '../../components/shared/PageSections';
import { Seo } from '../../components/shared/Seo';
import { trackSiteEvent } from '../../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../../components/shared/analyticsEvents';
import { MARKET_AREAS } from '../../lib/siteLinks';
import { buildServicePageJsonLd, servicePages } from './servicePageData';

// Pagina servizio (blocco 2, proposta §3). Ordine fisso per le quattro pagine:
// H1 + sottotitolo → il problema → esperienza → come lavoriamo (passi) → a chi
// serve → bottone CTA → FAQ; nel servizio 1 in fondo le guide collegate (§5.1),
// nel servizio 2 le pagine area California e Texas (§4bis.6, blocco 3).
// Testi in servicePageData.js (proposta, alla lettera); etichette in
// t.services.page; il bottone è la CTA unica del sito (t.cta.button →
// /contact, cta-home.md), senza righe introduttive.
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderServiceFallback).
// Blocco 9 (testi di Marketing del 14/12/2026):
//  - dopo «A chi serve» e prima delle FAQ c'è il blocco di supporto, una fascia
//    a sé uguale in tutte le pagine tranne la riga di aggancio
//    (content.supportLead); dentro, il box «Problem solving» con sfondo più
//    chiaro e l'etichetta sopra il titoletto (H3). Blocco 9b (review di design,
//    P2.1): bordo intero sottile e raggio uniforme al posto della barra
//    laterale di 4 px, etichetta a testo semplice (text-red-300: almeno 5.5:1
//    anche sulla fascia chiara). Nessun bottone nel blocco;
//  - le sezioni senza testo non compaiono (la pagina «Project Management
//    Contract e Furniture» ha solo i 6 blocchi, nella sezione dei passi); lo
//    sfondo si alterna sulle sezioni presenti. Senza «A chi serve» il bottone
//    sta sotto i passi.

// Design fase 3: il bottone è ctaClass di PageSections (uno solo per tutto il
// sito); colori, corpi, raggi e spazi dai token di index.css. L'etichetta del
// box «Problem solving» è in --red-text a 14 px (era 12).

// Sezione a due colonne (titolo a sinistra, contenuto a destra da lg in su),
// come «Esperienza scelta» nella home.
function ServiceSection({ id, title, muted = false, children }) {
    return (
        <section
            aria-labelledby={id}
            className={`section-y px-4 md:px-6 ${muted ? 'bg-card' : 'bg-background'}`}
        >
            <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                <h2 id={id} className="mb-6 text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:mb-0">
                    {title}
                </h2>
                <div className="lg:col-span-2">{children}</div>
            </div>
        </section>
    );
}

export function ServicePage({ id }) {
    const { language, t } = useLanguage();
    const page = servicePages[id];
    const content = page[language];
    const labels = t.services.page;
    const jsonLd = useMemo(() => buildServicePageJsonLd(id, language, t), [id, language, t]);

    const support = t.services.support;
    const hasFaqs = content.faqs.length > 0;

    // Sezioni presenti, nell'ordine della pagina, per alternare lo sfondo.
    const sections = [
        content.problem && 'problem',
        content.experience && 'experience',
        'steps',
        content.audience && 'audience',
        'support',
        hasFaqs && 'faqs',
        page.relatedGuides.length > 0 && 'guides',
        page.relatedAreas.length > 0 && 'areas',
    ].filter(Boolean);
    const muted = (key) => sections.indexOf(key) % 2 === 1;

    const trackCta = (placement) => () => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
        cta_id: 'service_page_contact',
        service_id: page.trackingId,
        destination: '/contact',
        placement,
    });
    // Il bottone nel corpo della pagina: in «A chi serve», oppure sotto i passi.
    const cta = (
        <LangLink to="/contact" onClick={trackCta('service_page')} className={`mt-8 ${ctaClass}`}>
            {t.cta.button}
            <ArrowRight size={18} aria-hidden="true" />
        </LangLink>
    );

    return (
        <>
            <Seo title={content.title} description={content.description} jsonLd={jsonLd} />
            <div className="min-h-screen bg-background">
                {/* Design fase 2 (P1.7): la stessa CTA anche nella testata, nel
                    primo schermo (hero = H1, sottotitolo, un bottone). */}
                <PageHeader
                    title={content.h1}
                    subtitle={content.sub}
                    backgroundImage={page.heroImage}
                    imagePosition={page.heroImagePosition}
                >
                    <LangLink to="/contact" onClick={trackCta('service_page_hero')} className={ctaClass}>
                        {t.cta.button}
                        <ArrowRight size={18} aria-hidden="true" />
                    </LangLink>
                </PageHeader>

                <nav aria-label="Breadcrumb" className="px-4 pt-8 md:px-6">
                    {/* Blocco 9b (P2.8): una riga sola; se non ci sta, si tronca
                        l'ultima voce (la pagina corrente, già nell'H1). */}
                    <ol className="mx-auto flex max-w-6xl items-center text-sm text-muted-foreground">
                        <li className="shrink-0">
                            <LangLink to="/" className="underline-offset-4 hover:text-foreground hover:underline">
                                {t.nav.home}
                            </LangLink>
                        </li>
                        <li className="shrink-0">
                            <span className="mx-2" aria-hidden="true">/</span>
                            <LangLink to="/services" className="underline-offset-4 hover:text-foreground hover:underline">
                                {t.nav.services}
                            </LangLink>
                        </li>
                        <li aria-current="page" className="min-w-0 truncate text-foreground">
                            <span className="mx-2 text-muted-foreground" aria-hidden="true">/</span>
                            {content.h1}
                        </li>
                    </ol>
                </nav>

                {content.problem && (
                    <ServiceSection id="service-problem" title={labels.problem} muted={muted('problem')}>
                        <p className="text-lg leading-relaxed text-foreground md:text-xl">{content.problem}</p>
                    </ServiceSection>
                )}

                {content.experience && (
                    <ServiceSection id="service-experience" title={labels.experience} muted={muted('experience')}>
                        <p className="text-lg leading-relaxed text-foreground md:text-xl">{content.experience}</p>
                    </ServiceSection>
                )}

                <ServiceSection id="service-steps" title={labels.steps} muted={muted('steps')}>
                    {/* Sequenza vera: lista ordinata; il numero visivo è decorativo
                        (lo legge già la lista). */}
                    <ol className="divide-y divide-border border-y border-border">
                        {content.steps.map((step, index) => (
                            <li key={step.title} className="flex gap-5 py-5">
                                <span
                                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-text/15 text-sm font-medium text-red-text"
                                    aria-hidden="true"
                                >
                                    {index + 1}
                                </span>
                                <p className="text-base leading-relaxed text-foreground md:text-lg">
                                    <strong className="font-bold text-foreground">{step.title}.</strong> {step.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                    {!content.audience && cta}
                </ServiceSection>

                {content.audience && (
                    <ServiceSection id="service-audience" title={labels.audience} muted={muted('audience')}>
                        <p className="text-lg leading-relaxed text-foreground md:text-xl">{content.audience}</p>
                        {cta}
                    </ServiceSection>
                )}

                {/* Blocco di supporto (blocco 9): riga di aggancio dell'attività,
                    testo standard e box «Problem solving» in evidenza. */}
                <ServiceSection id="service-support" title={support.title} muted={muted('support')}>
                    <p className="text-lg leading-relaxed text-foreground md:text-xl">{content.supportLead}</p>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{support.text}</p>
                    {/* Design fase 3: il riquadro ha il fondo opposto a quello della fascia
                        (pagina o superficie), così l'etichetta #ff6467 resta sopra 5,5:1. */}
                    <div className={`mt-8 rounded-lg border border-red-text/40 p-6 md:p-8 ${muted('support') ? 'bg-background' : 'bg-card'}`}>
                        <p className="text-sm font-medium text-red-text">{support.badge}</p>
                        <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground md:text-2xl">
                            {support.heading}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">{support.body}</p>
                    </div>
                </ServiceSection>

                {hasFaqs && (
                <ServiceSection id="service-faq" title={labels.faqs} muted={muted('faqs')}>
                    <div className="divide-y divide-border border-y border-border">
                        {content.faqs.map(([question, answer]) => (
                            <details key={question} className="group">
                                <summary className="cursor-pointer list-none rounded-lg py-5 text-left text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground md:text-lg [&::-webkit-details-marker]:hidden">
                                    <span className="flex items-center justify-between gap-4">
                                        <span>{question}</span>
                                        <ChevronDown size={20} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                                    </span>
                                </summary>
                                <p className="pb-6 text-base leading-relaxed text-muted-foreground md:text-lg">{answer}</p>
                            </details>
                        ))}
                    </div>
                </ServiceSection>
                )}

                {page.relatedGuides.length > 0 && (
                    <ServiceSection id="service-guides" title={t.footer.guides} muted={muted('guides')}>
                        <ul className="flex flex-wrap gap-3">
                            {page.relatedGuides.map((guidePath) => (
                                <li key={guidePath}>
                                    <LangLink
                                        to={guidePath}
                                        onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SEO_PATH_CLICK, {
                                            destination: guidePath,
                                            source_page: page.paths[language],
                                            placement: 'service_page_guides',
                                        })}
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-red-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                                    >
                                        {t.footer.guideLabels[guidePath]}
                                        <ArrowRight size={15} aria-hidden="true" />
                                    </LangLink>
                                </li>
                            ))}
                        </ul>
                    </ServiceSection>
                )}

                {page.relatedAreas.length > 0 && (
                    <ServiceSection id="service-areas" title={t.footer.marketAreas} muted={muted('areas')}>
                        <ul className="flex flex-wrap gap-3">
                            {page.relatedAreas.map((areaId) => {
                                // Percorso completo per lingua (slug tradotti): Link, non LangLink.
                                const to = MARKET_AREAS.find((area) => area.id === areaId)[language];
                                return (
                                    <li key={areaId}>
                                        <Link
                                            to={to}
                                            onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SEO_PATH_CLICK, {
                                                destination: to,
                                                source_page: page.paths[language],
                                                placement: 'service_page_areas',
                                            })}
                                            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-red-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                                        >
                                            {t.footer.areaLabels[areaId]}
                                            <ArrowRight size={15} aria-hidden="true" />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </ServiceSection>
                )}
            </div>
        </>
    );
}
