import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Target, Trophy } from 'lucide-react';
import { LangLink } from '../components/shared/LangLink';
import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { Section } from '../components/shared/Section';
import { Card } from '../components/shared/Card';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';

// Esperienza (riposizionamento, blocco 4; proposta §4.2). URL invariato
// /projects. Ordine: i 4 casi retail → «Cosa abbiamo coordinato» → fascia
// scura «Tecnologia e innovazione» con i 3 progetti tecnologici in card
// grandi → bottone unico (t.cta.button → /contact, senza righe introduttive).
// Testi dei casi: quelli già pubblicati (t.projects.project1..7).
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderProjectsFallback).

// Casi retail: immagine e punto focale, nell'ordine di project1..4.
const RETAIL = [
    { key: 'project1', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', position: 'center 60%' },
    { key: 'project2', image: '/images/project-mineral-water.jpg', position: 'center center' },
    { key: 'project3', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=800', position: 'center center' },
    { key: 'project4', image: 'https://images.unsplash.com/photo-1568689595552-ae5eb971f704?auto=format&fit=crop&q=80&w=800', position: 'center center' },
];

// Progetti tecnologici (§4.2, punto 3). Il caso VR usa l'immagine di lavoro
// immersivo già in uso nella pagina About: la foto di prima mostrava un logo
// leggibile del produttore e due volti (controllo §4.4, punto 6).
const TECHNOLOGY = [
    { key: 'project5', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', position: 'center center' },
    { key: 'project6', image: '/images/vr-work-strategy-room.webp', position: 'center center' },
    { key: 'project7', image: '/images/project-railway-surveillance.jpg', position: 'center 32%' },
];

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
            <Section className="max-w-6xl">
                <div className="grid gap-8">
                    {RETAIL.map(({ key, image, position }, index) => {
                        const project = p[key];
                        return (
                            <Card
                                key={key}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                hoverEffect={true}
                                className="group liquid-glass border-white/20 flex flex-col md:flex-row md:items-stretch md:min-h-[26rem] lg:min-h-[28rem]"
                            >
                                <div className="relative h-64 overflow-hidden bg-slate-950 md:w-1/3 md:h-auto md:self-stretch">
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent z-10"></div>
                                    <img
                                        src={image}
                                        alt={project.title}
                                        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        style={{ objectPosition: position }}
                                        loading="lazy"
                                    />
                                    <div className="absolute bottom-4 left-4 z-20 flex items-start gap-3">
                                        <div className="p-2 bg-card/80 backdrop-blur-sm rounded-lg text-muted-foreground">
                                            <MapPin size={16} aria-hidden="true" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{project.market}</p>
                                            <p className="text-white font-medium text-sm">{project.marketName}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 md:p-10 md:w-2/3 flex flex-col">
                                    <div className="mb-6">
                                        <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                            {project.title}
                                        </h2>
                                        <div className="h-1 w-12 bg-blue-500 rounded-full mt-4"></div>
                                    </div>

                                    <div className="space-y-6 flex-grow">
                                        <div className="bg-blue-900/10 rounded-2xl p-5 border border-blue-900/30">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Target size={18} className="text-blue-400" aria-hidden="true" />
                                                <h3 className="font-bold text-blue-100 text-sm uppercase tracking-wide">{project.objective}</h3>
                                            </div>
                                            <p className="text-muted-foreground text-sm leading-relaxed">
                                                {project.objectiveText}
                                            </p>
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2 mb-3">
                                                <Trophy size={18} className="text-orange-400" aria-hidden="true" />
                                                <h3 className="font-bold text-orange-100 text-sm uppercase tracking-wide">{project.results}</h3>
                                            </div>
                                            <ul className="grid sm:grid-cols-2 gap-3">
                                                {project.resultsList.map((result) => (
                                                    <li key={result} className="flex items-start gap-2">
                                                        <span className="mt-1.5 w-1.5 h-1.5 bg-orange-400 rounded-full flex-shrink-0" aria-hidden="true"></span>
                                                        <p className="text-muted-foreground text-sm leading-relaxed">{result}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <ul className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border">
                                        {project.skillsList.map((skill) => (
                                            <li
                                                key={skill}
                                                className="px-3 py-1 bg-white text-slate-600 rounded-full text-xs font-medium border border-sky-100"
                                            >
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </Section>

            {/* §4.2: «Cosa abbiamo coordinato», dopo i casi retail */}
            <section aria-labelledby="projects-coordinated" className="px-4 py-14 md:px-6 md:py-20">
                <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                    <h2 id="projects-coordinated" className="mb-6 text-2xl font-bold tracking-tight text-foreground md:text-4xl lg:mb-0">
                        {p.coordinated.title}
                    </h2>
                    <ul className="divide-y divide-border border-y border-border lg:col-span-2">
                        {p.coordinated.items.map((item) => (
                            <li key={item} className="flex gap-4 py-5">
                                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--us-red)]" aria-hidden="true"></span>
                                <p className="text-base leading-relaxed text-slate-200 md:text-lg">{item}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* §4.2, punti 1-4: fascia a tutta larghezza su blu scuro, card grandi
                (affiancate da lg in su, una sotto l'altra prima), immagine in alto,
                etichetta, titolo grande e descrizione già pubblicata. */}
            <section
                aria-labelledby="projects-technology"
                className="border-y border-blue-300/20 bg-blue-950 px-4 py-16 text-white md:px-6 md:py-24"
            >
                <div className="mx-auto max-w-6xl">
                    <h2 id="projects-technology" className="text-3xl font-bold tracking-tight md:text-5xl">
                        {p.technology.title}
                    </h2>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100/90 md:text-xl">
                        {p.technology.intro}
                    </p>
                    <ul className="mt-12 grid gap-8 lg:grid-cols-3">
                        {TECHNOLOGY.map(({ key, image, position }, index) => {
                            const project = p[key];
                            return (
                                <motion.li
                                    key={key}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08 }}
                                    className="flex flex-col overflow-hidden rounded-[1.5rem] border border-blue-200/15 bg-slate-950/45 shadow-2xl shadow-slate-950/40"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                                        <img
                                            src={image}
                                            alt={project.title}
                                            className="h-full w-full object-cover"
                                            style={{ objectPosition: position }}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col p-7 md:p-8">
                                        <p className="text-sm font-semibold text-blue-200">{p.technology.label}</p>
                                        <h3 className="mt-2 text-2xl font-bold leading-tight text-white md:text-[1.75rem]">
                                            {project.title}
                                        </h3>
                                        <p className="mt-4 text-base leading-relaxed text-blue-50/90">
                                            {project.objectiveText}
                                        </p>
                                        <p className="mt-4 text-sm text-blue-200/80">
                                            <span className="font-semibold">{project.market}</span> {project.marketName}
                                        </p>
                                        <h4 className="mt-6 text-sm font-semibold text-blue-100">{project.results}</h4>
                                        <ul className="mt-3 space-y-2">
                                            {project.resultsList.map((result) => (
                                                <li key={result} className="flex items-start gap-2 text-sm leading-relaxed text-blue-50/80">
                                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" aria-hidden="true"></span>
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <ul className="mt-auto flex flex-wrap gap-2 border-t border-blue-200/15 pt-6">
                                            {project.skillsList.map((skill) => (
                                                <li key={skill} className="rounded-full border border-blue-200/20 px-3 py-1 text-xs font-medium text-blue-50">
                                                    {skill}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* Bottone unico (cta-home.md): niente righe introduttive. */}
            <div className="px-4 py-14 text-center md:px-6 md:py-16">
                <LangLink
                    to="/contact"
                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                        cta_id: 'projects_contact',
                        destination: '/contact',
                        placement: 'projects_page',
                    })}
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-8"
                >
                    {t.cta.button}
                    <ArrowRight size={18} aria-hidden="true" />
                </LangLink>
            </div>
        </div>
    );
}
