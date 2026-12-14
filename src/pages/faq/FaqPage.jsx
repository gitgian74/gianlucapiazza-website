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
import { coreMetaByLang } from '../../lib/coreMeta';
import { FAQ_PATH, buildFaqPageJsonLd, faqGroups } from './faqPageData';

// Pagina FAQ (riposizionamento, blocco 4; proposta §5.1): /faq e /en/faq.
// H1 e riga sotto (t.faq) → un gruppo per pagina servizio, nell'ordine della
// home, con il titolo che porta alla pagina servizio e le sue FAQ → bottone
// unico (t.cta.button → /contact). Dati e JSON-LD in faqPageData.js, gli
// stessi dell'HTML statico (scripts/generate_seo_html.mjs, renderFaqFallback).

// Design fase 3: bottone da PageSections (ctaClass), colori e spazi dai token.

export function FaqPage() {
    const { language, t } = useLanguage();
    const meta = coreMetaByLang[language][FAQ_PATH];
    const groups = faqGroups(language, t);
    const jsonLd = useMemo(() => buildFaqPageJsonLd(language, t), [language, t]);

    return (
        <>
            <Seo title={meta.title} description={meta.description} jsonLd={jsonLd} />
            <div className="min-h-screen bg-background">
                {/* Design fase 2 (P1.12): testata bassa, le domande salgono. */}
                <PageHeader compact title={t.faq.title} subtitle={t.faq.subtitle} />

                {groups.map((group, index) => (
                    <section
                        key={group.id}
                        aria-labelledby={`faq-${group.id}`}
                        className={`section-y px-4 md:px-6 ${index % 2 === 1 ? 'bg-card' : 'bg-background'}`}
                    >
                        <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                            <h2 id={`faq-${group.id}`} className="mb-6 text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:mb-0">
                                {/* Percorso completo per lingua (slug tradotti): Link, non LangLink. */}
                                <Link
                                    to={group.path}
                                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                        service_id: group.trackingId,
                                        destination: group.path,
                                        placement: 'faq_page',
                                    })}
                                    className="group inline underline decoration-red-text/50 underline-offset-[6px] transition-colors hover:decoration-red-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                                >
                                    {/* Design fase 1: la freccia resta legata all'ultima parola
                                        del titolo, così non va a capo da sola. */}
                                    {group.title.slice(0, group.title.lastIndexOf(' ') + 1)}
                                    <span className="whitespace-nowrap">
                                        {group.title.slice(group.title.lastIndexOf(' ') + 1)}
                                        <ArrowRight size={22} className="ml-2 inline-block align-[-0.15em] text-red-text transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            </h2>
                            <div className="divide-y divide-border border-y border-border lg:col-span-2">
                                {group.faqs.map(([question, answer]) => (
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
                        </div>
                    </section>
                ))}

                <div className="section-y px-4 md:px-6">
                    <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                        <div className="lg:col-span-2 lg:col-start-2">
                            <LangLink
                                to="/contact"
                                onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                                    cta_id: 'faq_contact',
                                    destination: '/contact',
                                    placement: 'faq_page',
                                })}
                                className={ctaClass}
                            >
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
