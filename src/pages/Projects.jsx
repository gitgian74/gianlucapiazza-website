import { ArrowRight } from 'lucide-react';
import { LangLink } from '../components/shared/LangLink';
import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { CtaRow, DotList, PageSection, ctaClass } from '../components/shared/PageSections';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';

// Esperienza (riposizionamento, blocco 4; proposta §4.2). URL invariato
// /projects. Ordine: i 4 casi retail → «Cosa abbiamo coordinato» →
// «Tecnologia e innovazione» con i 3 progetti tecnologici → bottone unico
// (t.cta.button → /contact, senza righe introduttive).
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderProjectsFallback).

// Design fase 1 (P0.3, quick win 13-14): schede di solo testo, senza
// l'immagine con gli ologrammi e senza foto caricate da un dominio esterno.
// Design fase 2 (P1.1, P1.2): la pagina è fatta come le pagine attività. Ogni
// caso è una sezione a due colonne: a sinistra mercato e titolo, a destra il
// contenuto. Non ci sono card dentro card, effetto vetro, pillole, icone, blu
// e arancio fuori palette, né la fascia blu della tecnologia. Nessuna immagine
// oltre alla foto della testata, servita dal sito.
// Fase 4 (testi di Marketing del 14/12/2026, punto 7): ogni caso ha tre campi
// uguali (contesto, cosa abbiamo fatto, risultato: t.projects.labels) al posto
// di obiettivo, elenco dei risultati e competenze applicate. Nei casi retail i
// tre campi sono tre righe con filetti, come gli altri elenchi del sito (prima
// i filetti erano quelli dell'elenco dei risultati). Il mercato resta la riga
// sopra il titolo (le card non hanno più una foto dalla fase 1).

// Casi retail, nell'ordine di project1..4.
const RETAIL = ['project1', 'project2', 'project3', 'project4'];

// Progetti tecnologici (§4.2, punto 3).
const TECHNOLOGY = ['project5', 'project6', 'project7'];

const FIELDS = ['context', 'did', 'outcome'];

const labelClass = 'text-sm font-bold text-foreground';

// Mercato: etichetta e valore su una riga.
function Market({ label, project, className = '' }) {
    return (
        <p className={`text-sm leading-relaxed text-muted-foreground ${className}`}>
            <span className="font-medium">{label}</span> {project.marketName}
        </p>
    );
}

export function Projects() {
    const { t } = useLanguage();
    const p = t.projects;

    return (
        <div className="min-h-screen bg-background">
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
                        before={<Market label={p.labels.market} project={project} className="mb-3" />}
                    >
                        <div className="divide-y divide-border border-y border-border">
                            {FIELDS.map((field) => (
                                <div key={field} className="py-5">
                                    <h3 className={labelClass}>{p.labels[field]}</h3>
                                    <p className="mt-2 text-base leading-relaxed text-foreground md:text-lg">
                                        {project[field]}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </PageSection>
                );
            })}

            {/* §4.2: «Cosa abbiamo coordinato», dopo i casi retail */}
            <PageSection id="projects-coordinated" title={p.coordinated.title}>
                <DotList items={p.coordinated.items} />
            </PageSection>

            {/* §4.2, punti 1-4: titolo e riga di introduzione a sinistra, i tre
                progetti a destra, uno sotto l'altro con un filetto fra loro:
                etichetta, titolo, mercato e gli stessi tre campi dei casi retail. */}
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
                                <p className="text-sm font-medium text-muted-foreground">{p.technology.label}</p>
                                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-foreground md:text-2xl md:leading-snug">
                                    {project.title}
                                </h3>
                                <Market label={p.labels.market} project={project} className="mt-3" />
                                {FIELDS.map((field) => (
                                    <div key={field} className="mt-6">
                                        <h4 className={labelClass}>{p.labels[field]}</h4>
                                        <p className="mt-2 text-base leading-relaxed text-foreground md:text-lg">
                                            {project[field]}
                                        </p>
                                    </div>
                                ))}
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
