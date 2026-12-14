import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Building2,
    CalendarDays,
    Check,
    Factory,
    Globe,
    Map as MapIcon,
    Pause,
    Play,
    Route,
    Sofa,
    Store,
} from 'lucide-react';
import { useLanguage } from '../hooks/use-language';
import { LangLink } from '../components/shared/LangLink';
import { ContactForm } from '../components/shared/ContactForm';
import { trackSiteEvent } from '../components/shared/tracking';
import { ANALYTICS_EVENTS } from '../components/shared/analyticsEvents';
import { AnimatedHeading } from '../components/vex/AnimatedHeading';
import { FadeIn } from '../components/vex/FadeIn';
import { CONTACT_ANCHOR, CONTACT_EMAIL, serviceAreaPath } from '../lib/siteLinks';
import { BALANCED_GRID_CLASS, balancedItemClass } from '../lib/gridBalance';

// Home riposizionata (proposta §2, variante A). Ordine dei blocchi:
// hero → fascia di fiducia → chi siamo → le aree (#aree / #areas; cinque card
// dal blocco 9, con «Project Management Contract e Furniture») →
// come lavoriamo → esperienza → fascia readiness → sezione finale #contatto
// con il modulo. I testi stanno in translations.js (t.home) e sono quelli
// approvati. CTA (decisione di Gian 12/12, cta-home.md): un solo bottone,
// quello dell'hero, verso #contatto; i testi CTA stanno solo in t.cta.

const HERO_VIDEO = '/videos/miami-downtown-night.mp4';
const HERO_POSTER = '/videos/miami-downtown-night-poster.jpg';

// useReducedMotion di framer-motion legge la preferenza una volta sola, al
// montaggio: per il video serve anche il valore aggiornato.
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const prefersReducedMotion = () => typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia(REDUCED_MOTION_QUERY).matches;

// Sotto questa opacità il testo dell'hero, la CTA e il bottone del video sono
// considerati invisibili: niente clic e (per CTA e bottone) niente Tab.
const HERO_HIDDEN_OPACITY = 0.05;

const TRUST_ICONS = [Globe, MapIcon, Route];
const AREA_ICONS = {
    salesChannel: Store,
    productionSite: Factory,
    commercialOffice: Building2,
    events: CalendarDays,
    pmContractFurniture: Sofa,
};
const AREA_TRACKING_IDS = {
    salesChannel: 'us_sales_channel',
    productionSite: 'us_production_site',
    commercialOffice: 'us_commercial_office',
    events: 'us_events',
    pmContractFurniture: 'us_pm_contract_furniture',
};

// Clic sulla CTA dell'hero: stessa coppia di eventi della vecchia CTA principale,
// senza dati personali (solo id, destinazione e posizione). La conversione
// book_call_click la aggiunge ConversionTracker, che conta anche i link a #contatto.
function trackHeroCta() {
    const payload = { cta_id: 'home_hero_cta', destination: `#${CONTACT_ANCHOR}`, placement: 'home_hero' };
    trackSiteEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, payload);
    trackSiteEvent(ANALYTICS_EVENTS.BOOK_CALL, payload);
}

export function Home() {
    const { t, language } = useLanguage();
    const { hero, trust, intro, areas, method, experience, readiness } = t.home;
    const shouldReduceMotion = useReducedMotion();

    // Defer the hero video until after first paint so the poster is the LCP and
    // the video download doesn't inflate Speed Index / block the initial render.
    const [showVideo, setShowVideo] = useState(false);
    useEffect(() => {
        if (shouldReduceMotion) return;
        // Il video hero pesa oltre 5 MB. Chi ha attivato il risparmio dati sta
        // chiedendo esplicitamente di non scaricare contenuti non essenziali:
        // in quel caso resta il poster, che pesa 136 KB e mostra la stessa
        // immagine. L'API non esiste su Safari, quindi in assenza di segnale il
        // video viene caricato come prima.
        if (navigator.connection?.saveData === true) return;
        // Blocco 6, punto 5: la preferenza si ricontrolla al momento di partire.
        const start = () => {
            if (!prefersReducedMotion()) setShowVideo(true);
        };
        if (document.readyState === 'complete') {
            const id = setTimeout(start, 600);
            return () => clearTimeout(id);
        }
        window.addEventListener('load', start, { once: true });
        return () => window.removeEventListener('load', start);
    }, [shouldReduceMotion]);

    // Se «riduci movimento» viene attivato con la pagina aperta, il video si
    // toglie e resta il poster.
    useEffect(() => {
        if (typeof window.matchMedia !== 'function') return undefined;
        const query = window.matchMedia(REDUCED_MOTION_QUERY);
        const stopVideo = () => {
            if (query.matches) setShowVideo(false);
        };
        query.addEventListener?.('change', stopVideo);
        return () => query.removeEventListener?.('change', stopVideo);
    }, []);

    // Bottone pausa/riproduci (WCAG 2.2.2). Parte da «in pausa»: diventa
    // «in riproduzione» solo quando il video parte davvero, così se il browser
    // blocca l'autoplay il bottone non mente.
    const videoRef = useRef(null);
    const [videoPaused, setVideoPaused] = useState(true);
    const videoOn = showVideo && !shouldReduceMotion;
    const toggleVideo = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            video.play()?.catch(() => {});
        } else {
            video.pause();
        }
    };

    // Scroll-linked veil: the hero dims gradually as the content scrolls over
    // it, fully solid after ~1.2 viewport heights.
    const { scrollY } = useScroll();
    const [viewportH] = useState(
        () => (typeof window !== 'undefined' ? window.innerHeight : 800)
    );
    const veilOpacity = useTransform(scrollY, [0, viewportH * 1.2], [0, 1]);
    // Hero text fades out early so it never clashes with the content scrolling over it
    const heroContentOpacity = useTransform(scrollY, [0, viewportH * 0.35], [1, 0]);
    const heroPointerEvents = useTransform(heroContentOpacity, (o) => (o < HERO_HIDDEN_OPACITY ? 'none' : 'auto'));
    // Blocco 7, punto 3: quando la hero è sfumata (scroll oltre ~35% del
    // viewport) il bottone del video è invisibile, quindi esce dall'ordine di
    // tabulazione e dall'albero di accessibilità; tornando su torna focusabile.
    // Blocco 8, punto 4: lo stesso per la CTA dell'hero. Stessa soglia dei
    // pointer-events, dallo stesso MotionValue.
    const [heroHidden, setHeroHidden] = useState(
        () => heroContentOpacity.get() < HERO_HIDDEN_OPACITY
    );
    useMotionValueEvent(heroContentOpacity, 'change', (o) => {
        setHeroHidden(o < HERO_HIDDEN_OPACITY);
    });

    return (
        <div className="min-h-screen">
            {/* H1 — Hero. Video senza audio con immagine di anteprima. La classe
                home-hero (index.css) la blocca sullo schermo solo dove il testo
                ci sta sempre; hero-safe-bottom lascia sotto il bottone lo spazio
                del banner cookie, così la CTA non viene mai coperta. L'hero ha
                solo titolo, sottotitolo e un bottone: la riga micro sopra il
                titolo è stata tolta (correzione di Gian, 12/12 13:38). In più,
                solo con il video acceso, il piccolo bottone a icona per mettere
                in pausa il video (blocco 6, punto 5). */}
            <section className="home-hero z-0">
                <div className="absolute inset-0" aria-hidden="true">
                    {!videoOn ? (
                        <img
                            className="h-full w-full object-cover"
                            src={HERO_POSTER}
                            alt=""
                            fetchPriority="high"
                            decoding="async"
                        />
                    ) : (
                        <video
                            ref={videoRef}
                            className="h-full w-full object-cover"
                            src={HERO_VIDEO}
                            poster={HERO_POSTER}
                            autoPlay
                            loop
                            muted
                            playsInline
                            onPlay={() => setVideoPaused(false)}
                            onPause={() => setVideoPaused(true)}
                        />
                    )}
                </div>
                <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/10"
                    aria-hidden="true"
                ></div>

                <motion.div
                    className="relative z-10 flex flex-1 flex-col justify-end px-6 pt-20 md:pt-32 hero-safe-bottom"
                    style={{ opacity: heroContentOpacity, pointerEvents: heroPointerEvents }}
                >
                    {/* Design fase 2: il testo sta nel contenitore delle pagine
                        (1152 px): a 1440 l'H1 parte a x 144 come le sezioni sotto. */}
                    <div className="mx-auto w-full max-w-6xl">
                    <div className="max-w-4xl">
                        {/* Design fase 1 (P1.5): a 390 l'H1 (26 px) non è più piccolo
                            degli H2 della pagina, scesi a 24 px sotto sm. */}
                        <AnimatedHeading
                            text={hero.title}
                            charDelay={14}
                            className="mb-4 text-balance text-[1.625rem] font-normal leading-[1.1] text-white drop-shadow-[0_2px_18px_rgba(2,6,23,0.6)] sm:mb-5 sm:text-4xl sm:leading-[1.08] md:text-5xl xl:text-6xl"
                        />
                        <FadeIn delay={700} duration={900}>
                            {/* Blocco 9b (P2.7): 16 px da 390 px di larghezza in su. */}
                            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-white/90 drop-shadow-[0_2px_16px_rgba(2,6,23,0.7)] min-[390px]:text-base sm:mb-7 md:text-lg">
                                {hero.subtitle}
                            </p>
                        </FadeIn>
                        <FadeIn delay={1000} duration={900}>
                            {/* Unica CTA della home: porta al modulo in fondo alla pagina.
                                Blocco 8, punto 4: con la hero sfumata è invisibile, quindi
                                come il bottone del video ha inert, tabIndex -1 e
                                aria-hidden (più visibility: hidden in index.css). */}
                            <a
                                href={`#${CONTACT_ANCHOR}`}
                                onClick={trackHeroCta}
                                inert={heroHidden}
                                tabIndex={heroHidden ? -1 : undefined}
                                aria-hidden={heroHidden ? 'true' : undefined}
                                className="hero-cta inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-8 sm:text-base"
                            >
                                {t.cta.button}
                                <ArrowRight size={18} aria-hidden="true" />
                            </a>
                        </FadeIn>
                    </div>
                    </div>
                </motion.div>

                {/* Blocco 6, punto 5: pausa/riproduci del video. Piccolo bottone a
                    icona in basso a destra, fuori dal gruppo della CTA; c'è solo
                    quando c'è il video (con «riduci movimento» resta il poster).
                    Etichetta fissa, lo stato è in aria-pressed (premuto = in pausa).
                    Blocco 7, punto 3: invisibile → inert, tabIndex -1 e
                    aria-hidden (più visibility: hidden in index.css). */}
                {videoOn && (
                    <motion.button
                        type="button"
                        onClick={toggleVideo}
                        aria-label={hero.videoPause}
                        aria-pressed={videoPaused}
                        inert={heroHidden}
                        tabIndex={heroHidden ? -1 : undefined}
                        aria-hidden={heroHidden ? 'true' : undefined}
                        className="hero-video-toggle flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/55 text-white/90 ring-1 ring-white/25 backdrop-blur-sm hover:bg-slate-950/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        style={{ opacity: heroContentOpacity, pointerEvents: heroPointerEvents }}
                    >
                        {videoPaused
                            ? <Play size={16} aria-hidden="true" />
                            : <Pause size={16} aria-hidden="true" />}
                    </motion.button>
                )}
            </section>

            {/* Scroll-linked veil: dims the hero as you scroll down */}
            <motion.div
                className="pointer-events-none fixed inset-0 z-[1] bg-background"
                style={{ opacity: veilOpacity }}
                aria-hidden="true"
            ></motion.div>

            {/* Post-hero content scrolls up over the hero */}
            <div className="relative z-10">

                {/* H2 — Fascia di fiducia */}
                <div className="px-4 pt-12 md:px-6 md:pt-16">
                    <ul className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3 md:gap-5">
                        {trust.map((line, index) => {
                            const Icon = TRUST_ICONS[index] || Check;
                            return (
                                <li
                                    key={line}
                                    className="liquid-glass flex items-center gap-4 rounded-2xl border border-white/15 px-5 py-4 md:px-6 md:py-5"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--us-red)]/15 text-red-400">
                                        <Icon size={20} aria-hidden="true" />
                                    </span>
                                    <span className="text-sm font-medium leading-snug text-white md:text-base">{line}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* H3 — Chi siamo e cosa facciamo */}
                <div className="px-6 py-12 md:py-16">
                    <p className="mx-auto max-w-3xl text-center text-base font-light leading-relaxed text-slate-100 drop-shadow-[0_1px_12px_rgba(2,6,23,0.8)] md:text-xl">
                        {intro}
                    </p>
                </div>

                {/* H4 — Le quattro aree, con l'ancora #aree / #areas (blocco-1-home.md). */}
                <section
                    id={areas.anchor}
                    aria-labelledby="home-areas-title"
                    className="scroll-mt-24 bg-secondary/30 px-4 py-16 md:px-6 md:py-24"
                >
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-10 max-w-3xl md:mb-14">
                            <h2 id="home-areas-title" className="text-2xl font-bold sm:text-3xl tracking-tight text-foreground md:text-5xl">
                                {areas.title}
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground md:text-xl">{areas.intro}</p>
                        </div>

                        {/* Design fase 2 (P1.4): le attività sono cinque. Da lg tre
                            card più due centrate; tra md e lg due per riga con la
                            quinta centrata: nessuna card orfana. */}
                        <ul className={BALANCED_GRID_CLASS}>
                            {areas.items.map((item, index) => {
                                const Icon = AREA_ICONS[item.id] || Check;
                                const to = serviceAreaPath(item.id, language);
                                return (
                                    <li
                                        key={item.id}
                                        className={`group relative flex flex-col rounded-[1.75rem] border border-border/60 bg-card p-6 shadow-sm transition-colors focus-within:border-[var(--us-red)]/70 hover:border-[var(--us-red)]/70 md:p-8 lg:p-7 ${balancedItemClass(index, areas.items.length)}`}
                                    >
                                        <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--us-red)]/15 text-red-400">
                                            <Icon size={24} aria-hidden="true" />
                                        </span>
                                        <h3 className="text-xl font-bold leading-tight text-foreground md:text-2xl">
                                            {/* Il titolo è il link; lo pseudo-elemento lo estende a
                                                tutta la card, così c'è un solo link per card. */}
                                            <Link
                                                to={to}
                                                onClick={() => trackSiteEvent(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, {
                                                    service_id: AREA_TRACKING_IDS[item.id],
                                                    destination: to,
                                                    placement: 'home_areas',
                                                })}
                                                className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--us-red)]"
                                            >
                                                {item.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                                            {item.text}
                                        </p>
                                        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-red-400" aria-hidden="true">
                                            {areas.learnMore}
                                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>

                {/* H5 — Come lavoriamo */}
                <section aria-labelledby="home-method-title" className="bg-background px-4 py-16 md:px-6 md:py-24">
                    <div className="mx-auto max-w-6xl">
                        <h2 id="home-method-title" className="mb-10 text-2xl font-bold sm:text-3xl tracking-tight text-foreground md:mb-14 md:text-5xl">
                            {method.title}
                        </h2>
                        <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
                            {method.items.map((line) => (
                                <li key={line} className="flex gap-4 border-t border-border py-5">
                                    <Check size={20} className="mt-1 shrink-0 text-red-400" aria-hidden="true" />
                                    <span className="text-base leading-relaxed text-slate-200 md:text-lg">{line}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* H6 — Esperienza scelta */}
                <section aria-labelledby="home-experience-title" className="bg-secondary/30 px-4 py-16 md:px-6 md:py-24">
                    <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                        <h2 id="home-experience-title" className="mb-8 text-2xl font-bold sm:text-3xl tracking-tight text-foreground md:text-5xl lg:mb-0">
                            {experience.title}
                        </h2>
                        <div className="lg:col-span-2">
                            <ul className="divide-y divide-border border-y border-border">
                                {experience.items.map((line) => (
                                    <li key={line} className="py-5 text-base leading-relaxed text-slate-200 md:text-lg">
                                        {line}
                                    </li>
                                ))}
                            </ul>
                            <LangLink
                                to="/projects"
                                onClick={() => trackSiteEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, {
                                    cta_id: 'home_experience_all_work',
                                    destination: '/projects',
                                    placement: 'home_experience',
                                })}
                                className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-red-400 underline-offset-4 hover:underline"
                            >
                                {experience.cta}
                                <ArrowRight size={18} aria-hidden="true" />
                            </LangLink>
                        </div>
                    </div>
                </section>

                {/* H7 — Fascia readiness */}
                <section aria-labelledby="home-readiness-title" className="bg-background px-4 py-16 md:px-6 md:py-24">
                    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-center shadow-2xl shadow-primary/20 md:rounded-[3rem] md:px-16 md:py-20">
                        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/25" aria-hidden="true"></div>
                        <h2 id="home-readiness-title" className="relative mx-auto max-w-4xl text-2xl font-bold tracking-tight text-primary-foreground md:text-5xl">
                            {readiness.title}
                        </h2>
                        <p className="relative mx-auto mt-6 max-w-3xl text-base font-light text-primary-foreground md:text-xl">
                            {readiness.text}
                        </p>
                        {/* Niente bottoni qui (una sola CTA nella home): la checklist è un link testuale. */}
                        <LangLink
                            to="/buyer-readiness-usa"
                            onClick={() => trackSiteEvent(ANALYTICS_EVENTS.LANDING_CTA_CLICK, {
                                cta_id: 'home_bottom_checklist',
                                destination: '/buyer-readiness-usa',
                                placement: 'home_bottom_cta',
                                offer: 'buyer_readiness_checklist',
                            })}
                            className="relative mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-foreground underline decoration-primary-foreground/50 underline-offset-4 transition-colors hover:decoration-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground md:text-lg"
                        >
                            {readiness.checklistLink}
                            <ArrowRight size={20} aria-hidden="true" />
                        </LangLink>
                    </div>
                </section>

                {/* H8 — Sezione finale #contatto (cta-home.md): titolo, modulo della
                    pagina Contatti (stesso componente) e riga con l'email. */}
                <section
                    id={CONTACT_ANCHOR}
                    aria-labelledby="home-contact-title"
                    className="scroll-mt-24 bg-background px-4 pb-20 pt-4 md:px-6 md:pb-28"
                >
                    <div className="mx-auto max-w-3xl">
                        <h2 id="home-contact-title" className="text-2xl font-bold sm:text-3xl tracking-tight text-foreground md:text-5xl">
                            {t.cta.sectionTitle}
                        </h2>
                        <div className="mt-8 rounded-[1.75rem] border border-white/15 bg-card/60 p-6 shadow-xl shadow-black/20 md:mt-10 md:p-10">
                            <ContactForm
                                idPrefix="home-contact"
                                submitLabel={t.cta.formSubmit}
                                placement="home_contact"
                                lazyTurnstile
                                showNextStep={false}
                                labelledBy="home-contact-title"
                            />
                        </div>
                        <p className="mt-6 text-base text-muted-foreground md:text-lg">
                            {t.cta.emailLead}{' '}
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="break-all font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                            >
                                {CONTACT_EMAIL}
                            </a>
                        </p>
                    </div>
                </section>

            </div>
        </div>
    );
}
