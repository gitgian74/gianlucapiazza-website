import { ArrowRight } from 'lucide-react';
import { LangLink } from '../components/shared/LangLink';
import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { CtaRow, DotList, Lead, PageSection, ctaClass } from '../components/shared/PageSections';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';

// Esperienza (riposizionamento, blocco 4; proposta §4.2). URL invariato
// /projects. Ordine: i 4 casi retail → «Cosa abbiamo coordinato» →
// «Tecnologia e innovazione» con i 3 progetti tecnologici → bottone unico
// (t.cta.button → /contact, senza righe introduttive).
// Testi dei casi: quelli già pubblicati (t.projects.project1..7).
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderProjectsFallback).

// Design fase 1 (P0.3, quick win 13-14): schede di solo testo, senza
// l'immagine con gli ologrammi e senza foto caricate da un dominio esterno.
// Design fase 2 (P1.1, P1.2): la pagina è fatta come le pagine attività. Ogni
// caso è una sezione a due colonne: a sinistra mercato e titolo, a destra
// obiettivo, risultati (elenco con filetti e pallino rosso) e competenze su
// una riga di testo. Le etichette sono quelle esistenti (market, objective,
// results). Non ci sono più card dentro card, effetto vetro, pillole, icone,
// blu e arancio fuori palette, né la fascia blu della tecnologia. Nessuna
// immagine oltre alla foto della testata, servita dal sito.

// Casi retail, nell'ordine di project1..4.
const RETAIL = ['project1', 'project2', 'project3', 'project4'];

// Progetti tecnologici (§4.2, punto 3).
const TECHNOLOGY = ['project5', 'project6', 'project7'];

const labelClass = 'text-sm font-semibold text-foreground';

// Mercato: etichetta e valore su una riga.
function Market({ project, className = '' }) {
    return (
        <p className={`text-sm leading-relaxed text-muted-foreground ${className}`}>
            <span className="font-semibold">{project.market}</span> {project.marketName}
        </p>
    );
}

// Competenze: una riga di testo, voci separate da un punto mediano (via CSS).
function Skills({ items }) {
    return (
        <ul className="mt-6 flex flex-col gap-y-1 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-3">
            {items.map((skill) => (
                <li key={skill} className="after:text-slate-500 sm:after:ml-3 sm:after:content-['·'] sm:last:after:content-none">
                    {skill}
                </li>
            ))}
        </ul>
    );
}

export function Projects() {
    const { t } = useLanguage();
    const p = t.projects;

    return (
        <div className="min-h-screen bg-background pb-12">
            <PageHeader
                title={p.title}
                subtitle={p.subtitle}
                backgroundImage="/images/heroes/san-diego.jpg"
            />

            {/* Casi retail */}
            {RETAIL.map((key, index) => {
                const project = p[key];
                return (
                    <PageSection
                        key={key}
                        as="article"
                        id={`projects-${key}`}
                        title={project.title}
                        size="sm"
                        muted={index % 2 === 1}
                        before={<Market project={project} className="mb-3" />}
                    >
                        <h3 className={labelClass}>{project.objective}</h3>
                        <Lead className="mt-2">{project.objectiveText}</Lead>
                        <h3 className={`mt-8 ${labelClass}`}>{project.results}</h3>
                        <DotList className="mt-3" items={project.resultsList} />
                        <Skills items={project.skillsList} />
                    </PageSection>
                );
            })}

            {/* §4.2: «Cosa abbiamo coordinato», dopo i casi retail */}
            <PageSection id="projects-coordinated" title={p.coordinated.title}>
                <DotList items={p.coordinated.items} />
            </PageSection>

            {/* §4.2, punti 1-4: titolo e riga di introduzione a sinistra, i tre
                progetti a destra, uno sotto l'altro con un filetto fra loro:
                etichetta, titolo, descrizione già pubblicata, mercato,
                risultati, competenze. */}
            <PageSection
                id="projects-technology"
                title={p.technology.title}
                muted
                after={<p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{p.technology.intro}</p>}
            >
                <ul className="divide-y divide-border border-y border-border">
                    {TECHNOLOGY.map((key) => {
                        const project = p[key];
                        return (
                            <li key={key} className="py-8">
                                <p className="text-sm font-semibold text-muted-foreground">{p.technology.label}</p>
                                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-foreground md:text-2xl md:leading-snug">
                                    {project.title}
                                </h3>
                                <p className="mt-3 text-base leading-relaxed text-slate-200 md:text-lg">
                                    {project.objectiveText}
                                </p>
                                <Market project={project} className="mt-3" />
                                <h4 className={`mt-6 ${labelClass}`}>{project.results}</h4>
                                <DotList plain className="mt-3" items={project.resultsList} />
                                <Skills items={project.skillsList} />
                            </li>
                        );
                    })}
                </ul>
            </PageSection>

            {/* Bottone unico (cta-home.md): niente righe introduttive. */}
            <CtaRow>
                <LangLink
                    to="/contact"
                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                        cta_id: 'projects_contact',
                        destination: '/contact',
                        placement: 'projects_page',
                    })}
                    className={ctaClass}
                >
                    {t.cta.button}
                    <ArrowRight size={18} aria-hidden="true" />
                </LangLink>
            </CtaRow>
        </div>
    );
}
