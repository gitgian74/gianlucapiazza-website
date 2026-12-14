import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/use-language';
import { LangLink } from '../components/shared/LangLink';
import { PageHeader } from '../components/shared/PageHeader';
import { DotList, Lead, LinkRows, PageSection, ctaClass, textLinkClass } from '../components/shared/PageSections';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';
import { servicePages } from './services/servicePageData';

// About (riposizionamento, blocco 4; proposta §4.1 e §4.4). Ordine:
// testata (H1, intro, bottone unico) → frase «Non consulenza da
// presentazione…» con i tre fatti e il link «Vedi i lavori scelti» → i quattro
// blocchi (cosa portiamo, esperienza, tratto distintivo, trend) → metodo →
// «Come lavoriamo» → competenze → le aree con link alle pagine attività.
// Design fase 1 (P0.3): la testata è PageHeader, come le altre pagine (H1 peso
// 400, niente occhiello sopra l'H1); tolta l'immagine con gli ologrammi.
// Design fase 2 (P1.1): la pagina è fatta come le pagine attività. Ogni blocco
// è una sezione a due colonne (titolo a sinistra, testo a destra) con filetti;
// le competenze sono un elenco a due colonne, le aree righe-link. Non ci sono
// più card con effetto vetro, sfumature, riquadri-icona, numeri 01-04, pillole
// né blu e verde fuori palette.
// Fase 4 (testi di Marketing del 14/12/2026, punto 3): H1 corto e sottotitolo
// nella testata; il paragrafo che prima faceva da sottotitolo (about.intro,
// riscritto) apre la pagina sotto la testata; riquadro, metodo e le 14
// competenze riscritti. La struttura delle sezioni non cambia.
// Nessuna foto di persone e nessun segnaposto per un volto (§4.4).
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderAboutFallback).

export function About() {
    const { language, t } = useLanguage();
    const about = t.about;
    const blocks = [
        { id: 'about-experience', title: about.experienceTitle, body: [about.experience] },
        { id: 'about-projects', title: about.projectsTitle, body: [about.projects, about.projectsMore] },
        { id: 'about-background', title: about.backgroundTitle, body: [about.background] },
        { id: 'about-trends', title: about.trendsTitle, body: [about.trends] },
    ];
    const areaRows = t.home.areas.items.map((item) => {
        const service = servicePages[item.id];
        const to = service.paths[language];
        return {
            to,
            label: item.title,
            text: service[language].sub,
            more: t.home.areas.learnMore,
            onClick: () => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                service_id: service.trackingId,
                destination: to,
                placement: 'about_page',
            }),
        };
    });

    return (
        <div className="min-h-screen bg-background">
            {/* Un solo bottone nella testata (CTA unica del sito, cta-home.md). */}
            <PageHeader
                title={about.heroHeadline}
                subtitle={about.heroSubtitle}
                backgroundImage="/images/heroes/new-york.jpg"
            >
                <LangLink
                    to="/contact"
                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                        cta_id: 'about_hero_contact',
                        destination: '/contact',
                        placement: 'about_hero',
                    })}
                    className={ctaClass}
                >
                    {t.cta.button}
                    <ArrowRight size={18} aria-hidden="true" />
                </LangLink>
            </PageHeader>

            {/* Fase 4 (testi di Marketing, punto 3): il paragrafo sotto la
                testata, come il paragrafo d'apertura delle guide. */}
            <div className="section-t px-4 md:px-6">
                <div className="mx-auto max-w-6xl">
                    <p className="max-w-4xl text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
                        {about.intro}
                    </p>
                </div>
            </div>

            {/* §4.4: fatti già pubblicati al posto di un ritratto. Sotto, il
                secondo invito di §4.1: link testuale verso /projects. */}
            <div className="section-y px-4 md:px-6">
                <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                    <p className="mb-8 text-xl font-bold leading-snug text-foreground md:text-2xl md:leading-snug lg:mb-0">
                        {about.heroCard}
                    </p>
                    <div className="lg:col-span-2">
                        <ul className="divide-y divide-border border-y border-border">
                            {about.facts.map((fact) => (
                                <li key={fact} className="py-4 text-lg leading-snug text-foreground md:text-xl">
                                    {fact}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6">
                            <LangLink
                                to="/projects"
                                onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                                    cta_id: 'about_hero_projects',
                                    destination: '/projects',
                                    placement: 'about_hero',
                                })}
                                className={textLinkClass}
                            >
                                {about.selectedWorkLink}
                            </LangLink>
                        </p>
                    </div>
                </div>
            </div>

            {/* I quattro blocchi di §4.1. */}
            {blocks.map((block, index) => (
                <PageSection key={block.id} id={block.id} title={block.title} muted={index % 2 === 0}>
                    {block.body.map((paragraph, position) => (
                        <Lead key={paragraph} className={position > 0 ? 'mt-5' : ''}>{paragraph}</Lead>
                    ))}
                </PageSection>
            ))}

            <PageSection id="about-method" title={about.philosophyTitle} muted>
                <blockquote className="text-2xl font-medium leading-snug text-foreground md:text-3xl md:leading-snug">
                    {about.philosophyQuote}
                </blockquote>
                <Lead className="mt-5">{about.philosophy}</Lead>
            </PageSection>

            <PageSection id="about-principles" title={about.principlesTitle}>
                <DotList items={about.principles} />
            </PageSection>

            <PageSection id="about-skills" title={about.skillsTitle} muted>
                <ul className="grid gap-x-10 border-b border-border sm:grid-cols-2">
                    {about.skills.map((skill) => (
                        <li key={skill} className="border-t border-border py-3.5 text-base leading-snug text-foreground md:text-lg">
                            {skill}
                        </li>
                    ))}
                </ul>
            </PageSection>

            {/* §4.1: le aree, una riga-link per pagina attività (cinque dal
                blocco 9). Titolo e titoli delle voci della home, riga breve
                della pagina attività. */}
            <PageSection id="about-areas" title={t.home.areas.listTitle}>
                <LinkRows items={areaRows} LinkComponent={Link} />
            </PageSection>
        </div>
    );
}
