import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, Check, Factory, Sofa, Store } from 'lucide-react';
import { useLanguage } from '../hooks/use-language';
import { LangLink } from '../components/shared/LangLink';
import { PageHeader } from '../components/shared/PageHeader';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';
import { GUIDE_PATHS, serviceAreaPath } from '../lib/siteLinks';
import { servicePages, servicesIndexItems } from './services/servicePageData';

// Indice Servizi (blocco 2, proposta §3.5). Ordine: H1 e sottotitolo → intro e
// blocco «Modulare e scalabile» → le quattro aree, con link alle pagine
// servizio → card secondaria «Problem solving» (al posto di Litigation) →
// «Percorsi USA» (guide) → bottone finale. Titolo e testo delle aree sono
// quelli approvati della home (t.home.areas); «Cosa include» elenca 4 passi
// approvati di ogni pagina servizio (servicesIndexItems, blocco 6, punto 10:
// gli ultimi quattro di «Come lavoriamo»). Tutti i bottoni sono la CTA unica
// (t.cta.button → /contact, cta-home.md), senza righe introduttive.
// Stessi testi, stesso ordine nell'HTML statico (generate_seo_html.mjs).
// Blocco 9: quinta card «Project Management Contract e Furniture» (testi di
// Marketing del 14/12/2026), stesso componente delle altre.

const AREA_ICONS = {
    salesChannel: Store,
    productionSite: Factory,
    commercialOffice: Building2,
    events: CalendarDays,
    pmContractFurniture: Sofa,
};

const ctaClass = 'inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-8';

export function Services() {
    const { language, t } = useLanguage();
    const s = t.services;

    const trackContact = (ctaId, placement) => () => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
        cta_id: ctaId,
        destination: '/contact',
        placement,
    });

    return (
        <div className="min-h-screen bg-background pb-20">
            <PageHeader
                title={s.title}
                subtitle={s.subtitle}
                backgroundImage="/images/heroes/washington-dc.jpg"
            />

            {/* Intro e blocco «Modulare e scalabile» */}
            <section aria-labelledby="services-modular-title" className="px-4 pt-14 md:px-6 md:pt-20">
                <div className="mx-auto grid max-w-6xl items-start gap-8 md:gap-12 lg:grid-cols-[1.1fr_1fr]">
                    <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                        {s.intro}
                    </p>
                    <div className="liquid-glass rounded-3xl border border-white/20 p-6 md:p-8">
                        <div className="us-red-rule mb-5 h-1 w-20 rounded-full" aria-hidden="true"></div>
                        <p className="mb-3 text-sm font-semibold text-red-400">
                            {s.modular.eyebrow}
                        </p>
                        <h2 id="services-modular-title" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                            {s.modular.title}
                        </h2>
                        <p className="mb-6 leading-relaxed text-muted-foreground">
                            {s.modular.text}
                        </p>
                        <ul className="grid gap-3 sm:grid-cols-3">
                            {s.modular.steps.map((step) => (
                                <li key={step} className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm font-medium text-foreground">
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Le quattro aree: ogni card porta alla sua pagina servizio. */}
            <div className="px-4 pt-14 md:px-6 md:pt-20">
                <ul className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 md:gap-6">
                    {t.home.areas.items.map((item) => {
                        const Icon = AREA_ICONS[item.id] || Check;
                        const page = servicePages[item.id];
                        const to = serviceAreaPath(item.id, language);
                        return (
                            <li
                                key={item.id}
                                className="group relative flex flex-col rounded-[1.75rem] border border-border/60 bg-card p-6 shadow-sm transition-colors focus-within:border-[var(--us-red)]/70 hover:border-[var(--us-red)]/70 md:p-9"
                            >
                                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--us-red)]/15 text-[var(--us-red)]">
                                    <Icon size={24} aria-hidden="true" />
                                </span>
                                <h2 className="text-xl font-bold leading-tight text-foreground md:text-2xl">
                                    {/* Un solo link per card: lo pseudo-elemento lo estende a tutta la card. */}
                                    <Link
                                        to={to}
                                        onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                            service_id: page.trackingId,
                                            destination: to,
                                            placement: 'services_index',
                                        })}
                                        className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--us-red)]"
                                    >
                                        {item.title}
                                    </Link>
                                </h2>
                                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                                    {item.text}
                                </p>
                                <h3 className="mt-6 text-sm font-semibold text-foreground">{s.includes}</h3>
                                <ul className="mt-3 flex-1 space-y-2">
                                    {servicesIndexItems(item.id, language).map((title) => (
                                        <li key={title} className="flex items-start gap-3 text-sm text-muted-foreground">
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--us-red)]" aria-hidden="true"></span>
                                            <span>{title}</span>
                                        </li>
                                    ))}
                                </ul>
                                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-red-400" aria-hidden="true">
                                    {t.home.areas.learnMore}
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Problem solving: voce secondaria dopo le quattro aree (§3.5). */}
            <section aria-labelledby="problem-solving-title" className="px-4 pt-12 md:px-6 md:pt-16">
                <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[1.75rem] border border-border/60 bg-card/60 lg:grid-cols-[2fr_3fr]">
                    <img
                        src="/images/service-strategy.jpg"
                        alt="Problem solving"
                        loading="lazy"
                        decoding="async"
                        className="h-56 w-full object-cover sm:h-72 lg:h-full"
                    />
                    <div className="p-6 md:p-10">
                        <h2 id="problem-solving-title" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                            {s.problemSolving.title}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                            {s.problemSolving.text}
                        </p>
                        <h3 className="mt-6 text-sm font-semibold text-foreground">{s.includes}</h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                            {s.problemSolving.items.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                    <Check size={16} className="mt-0.5 shrink-0 text-[var(--us-red)]" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <LangLink
                            to="/contact"
                            onClick={trackContact('services_problem_solving_contact', 'services_problem_solving')}
                            className={`mt-8 ${ctaClass}`}
                        >
                            {t.cta.button}
                            <ArrowRight size={18} aria-hidden="true" />
                        </LangLink>
                    </div>
                </div>
            </section>

            {/* Percorsi USA: le guide (§3.5, «US paths»). */}
            <nav aria-labelledby="services-paths-title" className="px-4 pt-14 md:px-6 md:pt-20">
                <div className="mx-auto max-w-6xl border-y border-border/70 py-8">
                    <h2 id="services-paths-title" className="mb-5 text-sm font-semibold text-red-400">
                        {s.pathsTitle}
                    </h2>
                    <ul className="flex flex-wrap gap-3">
                        {GUIDE_PATHS.map((guidePath) => (
                            <li key={guidePath}>
                                <LangLink
                                    to={guidePath}
                                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SEO_PATH_CLICK, {
                                        destination: guidePath,
                                        label: t.footer.guideLabels[guidePath],
                                        placement: 'services_us_paths',
                                    })}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/70 bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-[var(--us-red)] hover:text-[var(--us-red)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--us-red)]"
                                >
                                    {t.footer.guideLabels[guidePath]}
                                    <ArrowRight size={15} aria-hidden="true" />
                                </LangLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Bottone finale: solo il bottone, senza titolo né testo (cta-home.md). */}
            <div className="flex justify-center px-4 pt-14 md:px-6 md:pt-20">
                <LangLink
                    to="/contact"
                    onClick={trackContact('services_bottom_contact', 'services_bottom_cta')}
                    className={ctaClass}
                >
                    {t.cta.button}
                    <ArrowRight size={18} aria-hidden="true" />
                </LangLink>
            </div>
        </div>
    );
}
