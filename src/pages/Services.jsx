import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../hooks/use-language';
import { LangLink } from '../components/shared/LangLink';
import { PageHeader } from '../components/shared/PageHeader';
import { DotList, ctaClass } from '../components/shared/PageSections';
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
// Blocco 9: quinta attività «Project Management Contract e Furniture» (testi
// di Marketing del 14/12/2026), stesso componente delle altre.
// Design fase 2 (P1.4): le attività sono cinque, quindi non più una griglia di
// card da due (la quinta restava orfana) ma un elenco a righe con filetti: a
// sinistra il titolo, a destra il testo e «Cosa include», come le sezioni a due
// colonne delle pagine attività. Senza riquadri-icona.

// Design fase 3: bottone da PageSections (ctaClass), colori, raggi e spazi dai
// token di index.css; ogni blocco dista 80 px dal precedente (56 sui telefoni).

export function Services() {
    const { language, t } = useLanguage();
    const s = t.services;

    const trackContact = (ctaId, placement) => () => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
        cta_id: ctaId,
        destination: '/contact',
        placement,
    });

    return (
        <div className="min-h-screen bg-background">
            <PageHeader
                title={s.title}
                subtitle={s.subtitle}
                backgroundImage="/images/heroes/washington-dc.jpg"
            />

            {/* Intro e blocco «Modulare e scalabile» */}
            <section aria-labelledby="services-modular-title" className="section-t px-4 md:px-6">
                <div className="mx-auto grid max-w-6xl items-start gap-8 md:gap-12 lg:grid-cols-[1.1fr_1fr]">
                    <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                        {s.intro}
                    </p>
                    <div className="rounded-lg border border-border bg-card p-6 md:p-8">
                        <div className="us-red-rule mb-5 h-1 w-20 rounded-full" aria-hidden="true"></div>
                        <p className="mb-3 text-sm font-medium text-red-text">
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
                                <li key={step} className="rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground">
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Le attività: una riga per attività, tutta la riga porta alla sua
                pagina (un solo link per riga, esteso dallo pseudo-elemento). */}
            <div className="section-t px-4 md:px-6">
                <ul className="mx-auto max-w-6xl divide-y divide-border border-y border-border">
                    {t.home.areas.items.map((item) => {
                        const page = servicePages[item.id];
                        const to = serviceAreaPath(item.id, language);
                        return (
                            <li key={item.id} className="group relative py-10 lg:grid lg:grid-cols-3 lg:gap-16">
                                <h2 className="mb-4 text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl lg:mb-0">
                                    <Link
                                        to={to}
                                        onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                            service_id: page.trackingId,
                                            destination: to,
                                            placement: 'services_index',
                                        })}
                                        className="underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-foreground"
                                    >
                                        {item.title}
                                    </Link>
                                </h2>
                                {/* Stesso ordine nel codice di prima (testo, «Cosa include»,
                                    invito): da md l'invito torna sotto il testo, a sinistra. */}
                                <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 md:grid-rows-[auto_1fr] lg:col-span-2">
                                    <p className="text-base leading-relaxed text-foreground md:text-lg">
                                        {item.text}
                                    </p>
                                    <div className="md:row-span-2">
                                        <h3 className="text-sm font-bold text-foreground">{s.includes}</h3>
                                        <DotList plain className="mt-3" items={servicesIndexItems(item.id, language)} />
                                    </div>
                                    <span className="inline-flex items-center gap-2 self-start font-medium text-red-text md:col-start-1" aria-hidden="true">
                                        {t.home.areas.learnMore}
                                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Problem solving: voce secondaria dopo le quattro aree (§3.5). */}
            <section aria-labelledby="problem-solving-title" className="section-t px-4 md:px-6">
                {/* Design fase 1 (P0.3): tolta l'illustrazione; restano due colonne
                    di testo (titolo e testo a sinistra, elenco e bottone a destra). */}
                <div className="mx-auto grid max-w-6xl gap-8 rounded-lg border border-border bg-card p-6 md:p-10 lg:grid-cols-2 lg:gap-14">
                    <div>
                        <h2 id="problem-solving-title" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                            {s.problemSolving.title}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                            {s.problemSolving.text}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-foreground">{s.includes}</h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                            {s.problemSolving.items.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                    <Check size={16} className="mt-0.5 shrink-0 text-red-text" aria-hidden="true" />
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
            <nav aria-labelledby="services-paths-title" className="section-t px-4 md:px-6">
                <div className="mx-auto max-w-6xl border-y border-border py-8">
                    <h2 id="services-paths-title" className="mb-5 text-sm font-bold text-red-text">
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
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-red-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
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
            <div className="section-y flex justify-center px-4 md:px-6">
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
