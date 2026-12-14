import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/use-language';
import { ArrowRight, Award, Briefcase, CheckCircle2, MapPin, Target, TrendingUp } from 'lucide-react';
import { LangLink } from '../components/shared/LangLink';
import { Section } from '../components/shared/Section';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';
import { FadeIn } from '../components/vex/FadeIn';
import { servicePages } from './services/servicePageData';

// About (riposizionamento, blocco 4; proposta §4.1 e §4.4). Ordine:
// hero (H1, intro, bottone unico, link «Vedi i lavori scelti», riquadro
// tipografico al posto di una foto) → immagine → blocchi 01-04 (cosa portiamo,
// esperienza, tratto distintivo, trend) con metodo, «Come lavoriamo» e
// competenze → le quattro aree con link alle pagine servizio.
// Nessuna foto di persone e nessun segnaposto per un volto (§4.4).
// Stesso contenuto, nello stesso ordine, nell'HTML statico
// (scripts/generate_seo_html.mjs, renderAboutFallback).

export function About() {
    const { language, t } = useLanguage();
    const about = t.about;
    const profileCards = [
        {
            icon: Briefcase,
            title: about.experienceTitle,
            body: [about.experience],
            accent: 'blue',
        },
        {
            icon: Award,
            title: about.projectsTitle,
            body: [about.projects, about.projectsMore],
            accent: 'red',
        },
        {
            icon: Target,
            title: about.backgroundTitle,
            body: [about.background],
            accent: 'green',
        },
        {
            icon: TrendingUp,
            title: about.trendsTitle,
            body: [about.trends],
            accent: 'blue',
        },
    ];

    return (
        <div className="min-h-screen overflow-x-hidden bg-background pb-16">
            <header className="relative min-h-[82vh] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/heroes/new-york.jpg"
                        alt=""
                        className="h-full w-full object-cover object-[58%_center]"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-slate-950/62 to-slate-950/25"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent"></div>
                </div>

                <div className="container relative z-10 mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-36">
                    <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                        <div className="max-w-4xl">
                            <FadeIn>
                                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-blue-300">
                                    {about.heroKicker}
                                </p>
                                <h1 className="max-w-4xl text-[2.35rem] font-bold leading-[1.04] tracking-tight text-white [overflow-wrap:break-word] sm:text-5xl md:text-6xl md:leading-[0.98] lg:text-7xl">
                                    {about.heroHeadline}
                                </h1>
                            </FadeIn>
                            <FadeIn delay={800}>
                                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
                                    {about.intro}
                                </p>
                            </FadeIn>
                            {/* Un solo bottone (CTA unica del sito, cta-home.md); il secondo
                                invito di §4.1 è un link testuale verso /projects. */}
                            <FadeIn delay={1200} className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                                <LangLink
                                    to="/contact"
                                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                                        cta_id: 'about_hero_contact',
                                        destination: '/contact',
                                        placement: 'about_hero',
                                    })}
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-semibold text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                                >
                                    {t.cta.button}
                                    <ArrowRight size={18} aria-hidden="true" />
                                </LangLink>
                                <LangLink
                                    to="/projects"
                                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CTA_CLICK, {
                                        cta_id: 'about_hero_projects',
                                        destination: '/projects',
                                        placement: 'about_hero',
                                    })}
                                    className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    {about.selectedWorkLink}
                                </LangLink>
                            </FadeIn>
                        </div>

                        {/* Riquadro tipografico (§4.4): fatti già pubblicati, nessun ritratto. */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.12, duration: 0.55 }}
                            className="liquid-glass relative overflow-hidden rounded-[1.35rem] border border-white/20 p-6 shadow-2xl shadow-slate-950/30 sm:p-7"
                        >
                            <div className="absolute inset-x-0 top-0 h-px us-red-rule"></div>
                            <p className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                                {about.heroCard}
                            </p>
                            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                                {about.facts.map((fact) => (
                                    <li key={fact} className="py-3.5 text-lg font-semibold leading-snug text-white">
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </header>

            <Section className="relative z-20 -mt-8 max-w-6xl">
                <motion.figure
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-2xl shadow-slate-950/30"
                >
                    <img
                        src="/images/vr-work-strategy-room.webp"
                        alt={about.imageAlt}
                        className="aspect-[16/9] w-full object-cover"
                        loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-950/42 via-transparent to-blue-950/12"></div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/50 to-transparent"></div>
                </motion.figure>
            </Section>

            <Section className="relative z-10 max-w-6xl">
                <div className="grid gap-8 lg:grid-cols-12">

                    {/* Colonna principale: blocchi 01-04 */}
                    <div className="space-y-5 lg:col-span-8">
                        {profileCards.map((card, index) => {
                            const Icon = card.icon;
                            const accentClasses = {
                                blue: 'border-blue-400/35 bg-blue-400/10 text-blue-200',
                                red: 'border-[var(--us-red)]/45 bg-[var(--us-red)]/12 text-rose-100',
                                green: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-100',
                            }[card.accent];

                            return (
                                <motion.article
                                    key={card.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08 }}
                                    className="group liquid-glass relative overflow-hidden rounded-[1.35rem] border border-white/20 p-6 shadow-xl shadow-slate-950/15 md:p-8"
                                >
                                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[var(--us-red)] via-blue-400/70 to-transparent opacity-70"></div>
                                    <div className="absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-white/18 to-transparent"></div>
                                    <div className="grid gap-5 md:grid-cols-[8rem_1fr] md:gap-8">
                                        <div className="flex items-start justify-between gap-4 md:block">
                                            <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${accentClasses}`}>
                                                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                                            </div>
                                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 md:block" aria-hidden="true">
                                                0{index + 1}
                                            </span>
                                        </div>
                                        <div>
                                            <h2 className="max-w-2xl text-[clamp(1.35rem,5vw,2rem)] font-semibold leading-tight tracking-tight text-white">
                                                {card.title}
                                            </h2>
                                            <div className="mt-5 space-y-5 text-base leading-relaxed text-slate-300 md:text-lg">
                                                {card.body.map((paragraph) => (
                                                    <p key={paragraph}>{paragraph}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>

                    {/* Colonna laterale: metodo, come lavoriamo, competenze */}
                    <div className="space-y-8 lg:col-span-4">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative overflow-hidden rounded-[1.35rem] border border-blue-300/18 bg-gradient-to-br from-blue-600 to-slate-950 p-7 text-white shadow-xl shadow-blue-950/20"
                        >
                            <div className="absolute inset-x-0 top-0 h-px us-red-rule opacity-90"></div>
                            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-blue-100/85">{about.philosophyTitle}</h3>
                            <blockquote className="mb-6 text-2xl font-semibold leading-tight sm:text-3xl">
                                {about.philosophyQuote}
                            </blockquote>
                            <p className="text-sm leading-relaxed text-blue-100/90">
                                {about.philosophy}
                            </p>
                        </motion.div>

                        <motion.article
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="liquid-glass rounded-[1.35rem] border border-white/20 p-6 shadow-xl shadow-slate-950/10 md:p-7"
                        >
                            <h2 className="mb-6 flex items-center gap-3 text-xl font-semibold text-white">
                                <MapPin className="h-5 w-5 text-blue-300" aria-hidden="true" />
                                {about.principlesTitle}
                            </h2>
                            <ul className="space-y-4">
                                {about.principles.map((principle) => (
                                    <li key={principle} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                                        <span>{principle}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.article>

                        <motion.article
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="liquid-glass rounded-[1.35rem] border border-white/20 p-6 shadow-xl shadow-slate-950/10 md:p-7"
                        >
                            <h2 className="mb-6 text-xl font-semibold text-white">{about.skillsTitle}</h2>
                            <ul className="flex flex-wrap gap-2">
                                {about.skills.map((skill) => (
                                    <li key={skill} className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-slate-200">
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>

                    </div>
                </div>
            </Section>

            {/* §4.1: sezione nuova «Le quattro aree», un link per pagina servizio
                (cinque dal blocco 9, con «Project Management Contract e Furniture»).
                Titolo e titoli delle card della home, riga breve della pagina servizio. */}
            <section aria-labelledby="about-areas" className="px-4 pt-10 md:px-6 md:pt-16">
                <div className="mx-auto max-w-6xl">
                    <h2 id="about-areas" className="mb-8 text-2xl font-bold tracking-tight text-foreground md:text-4xl">
                        {t.home.areas.title}
                    </h2>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {t.home.areas.items.map((item) => {
                            const service = servicePages[item.id];
                            const to = service.paths[language];
                            return (
                                <li
                                    key={item.id}
                                    className="group relative flex flex-col rounded-[1.5rem] border border-border/60 bg-card p-6 shadow-sm transition-colors focus-within:border-[var(--us-red)]/70 hover:border-[var(--us-red)]/70"
                                >
                                    <h3 className="text-lg font-bold leading-tight text-foreground">
                                        {/* Un solo link per card, esteso a tutta la card. Percorso
                                            completo per lingua (slug tradotti): Link, non LangLink. */}
                                        <Link
                                            to={to}
                                            onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                                service_id: service.trackingId,
                                                destination: to,
                                                placement: 'about_page',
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
                </div>
            </section>
        </div>
    );
}
