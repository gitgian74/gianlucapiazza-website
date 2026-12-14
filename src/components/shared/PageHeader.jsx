import React from 'react';
import { AnimatedHeading } from '../vex/AnimatedHeading';
import { FadeIn } from '../vex/FadeIn';

// imagePosition (blocco 9b): classe object-* per la foto quando il centro non
// va bene. La foto della pagina PM Contract ha una striscia luminosa in alto:
// ancorata in alto (object-top) resta fra la barra e il titolo a ogni larghezza.
//
// Design fase 1 (14/12/2026):
// - P1.13: l'H1 ha un peso solo (400). La lunghezza del titolo non decide più
//   il peso: decide il corpo (i titoli lunghi scendono di una o due misure).
// - Interlinea dell'H1 1,08 (era 1,0: su più righe le lettere si toccavano).
// - P0.1: sulla foto tre veli. Uno uniforme minimo su tutta la testata, uno in
//   alto sotto la barra di navigazione, uno dal basso verso il fondo pagina.
//   Il sottotitolo è slate-200, come in home: su foto il grigio delle
//   etichette non arrivava a 4,5:1. Misure: .cache/verifica-design-fase1.
//
// Design fase 2 (14/12/2026):
// - Il contenuto sta nel contenitore delle pagine (1152 px, stessi margini
//   delle sezioni): a 1440 l'H1 parte a x 144 come il testo sotto, non più a 64.
// - `children` è il posto del bottone (hero = H1, sottotitolo, un bottone): lo
//   usano /about, le guide e, da questa fase, le pagine attività e mercato
//   (P1.7). A 390 lo spazio sopra il titolo è quello della barra fissa.
// - La radice è un <header> (dentro <main>: intestazione della pagina, non un
//   secondo banner), così il bottone della testata si distingue da quelli del
//   corpo.
// - `compact`: testata bassa, senza altezza minima e con il titolo di una
//   misura più piccolo, per /contact (P1.11) e /faq (P1.12).
//
// Design fase 3 (14/12/2026): Libre Franklin è più largo del font di sistema
// di prima (circa il 12%), quindi a 390 l'H1 scende di una misura. Corpi
// dell'H1 (text-3xl e text-4xl valgono 32 e 40 px, index.css): 32/48/60 per i
// titoli corti, 28/40/48 per i lunghi, 26/32/40 per i più lunghi. Il
// sottotitolo è nel colore del testo (--foreground).
const TITLE_SIZES = {
    short: 'text-3xl md:text-5xl lg:text-6xl',
    long: 'text-[1.75rem] md:text-4xl lg:text-5xl',
    longest: 'text-[1.625rem] md:text-3xl lg:text-4xl',
};

const COMPACT_TITLE_SIZES = {
    short: 'text-[1.625rem] md:text-4xl lg:text-5xl',
    long: 'text-[1.625rem] md:text-3xl lg:text-4xl',
    longest: 'text-2xl md:text-3xl lg:text-4xl',
};

export function PageHeader({ title, subtitle, children, className, backgroundImage, imagePosition, compact = false }) {
    const titleLength = typeof title === 'string' ? title.length : 0;
    const isShortTitle = typeof title === 'string' && titleLength < 60;
    const sizes = compact ? COMPACT_TITLE_SIZES : TITLE_SIZES;
    const titleSize = isShortTitle ? sizes.short : titleLength < 100 ? sizes.long : sizes.longest;
    const frame = compact
        ? 'pb-6 pt-[4.5rem] md:pb-12 md:pt-32'
        : 'min-h-[55vh] pb-10 pt-24 md:min-h-[65vh] md:pb-12 md:pt-32';

    return (
        <header
            data-page-header={compact ? 'compact' : 'tall'}
            className={`relative flex flex-col justify-end overflow-hidden border-b border-border px-4 md:px-6 ${frame} ${className || ''}`}
        >
            {backgroundImage && (
                <div className="absolute inset-0 z-0">
                    <img
                        src={backgroundImage}
                        alt=""
                        className={`w-full h-full object-cover ${imagePosition || ''}`}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-slate-950/40"></div>
                    <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/75 via-slate-950/40 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-background via-background/65 to-transparent"></div>
                </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-px us-red-rule opacity-80"></div>
            <div className="relative z-10 mx-auto w-full max-w-6xl">
                <div className="max-w-3xl">
                    {isShortTitle ? (
                        <AnimatedHeading
                            text={title}
                            charDelay={title.length >= 40 ? 15 : 30}
                            className={`${titleSize} font-normal leading-[1.08] text-foreground ${compact ? 'mb-3' : 'mb-4'}`}
                        />
                    ) : (
                        <FadeIn>
                            <h1 className={`${titleSize} font-normal leading-[1.08] tracking-tight text-foreground ${compact ? 'mb-3' : 'mb-4'}`}>
                                {title}
                            </h1>
                        </FadeIn>
                    )}
                </div>
                <FadeIn delay={800}>
                    <p className="text-base md:text-lg text-foreground leading-relaxed max-w-2xl">
                        {subtitle}
                    </p>
                </FadeIn>
                {children && (
                    <FadeIn delay={1200} className="mt-6">
                        {children}
                    </FadeIn>
                )}
            </div>
        </header>
    );
}
