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
const TITLE_SIZES = {
    short: 'text-4xl md:text-5xl lg:text-6xl',
    long: 'text-3xl md:text-4xl lg:text-5xl',
    longest: 'text-[1.625rem] md:text-4xl lg:text-[2.75rem]',
};

export function PageHeader({ title, subtitle, children, className, backgroundImage, imagePosition, tag }) {
    const titleLength = typeof title === 'string' ? title.length : 0;
    const isShortTitle = typeof title === 'string' && titleLength < 60;
    const titleSize = isShortTitle ? TITLE_SIZES.short : titleLength < 100 ? TITLE_SIZES.long : TITLE_SIZES.longest;

    return (
        <div className={`relative flex min-h-[55vh] flex-col justify-end overflow-hidden border-b border-border px-6 pb-12 pt-32 md:min-h-[65vh] md:px-12 lg:px-16 ${className || ''}`}>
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
            <div className="relative z-10 w-full lg:grid lg:grid-cols-2 lg:items-end">
                <div>
                    {isShortTitle ? (
                        <AnimatedHeading
                            text={title}
                            charDelay={title.length >= 40 ? 15 : 30}
                            className={`${titleSize} font-normal leading-[1.08] text-foreground mb-4`}
                        />
                    ) : (
                        <FadeIn>
                            <h1 className={`${titleSize} font-normal leading-[1.08] tracking-tight text-foreground mb-4`}>
                                {title}
                            </h1>
                        </FadeIn>
                    )}
                    <FadeIn delay={800}>
                        <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
                            {subtitle}
                        </p>
                    </FadeIn>
                    {children && (
                        <FadeIn delay={1200} className="mt-6">
                            {children}
                        </FadeIn>
                    )}
                </div>
                {tag && (
                    <FadeIn delay={1400} className="flex items-end justify-start lg:justify-end">
                        <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl mt-8 lg:mt-0">
                            <span className="text-lg md:text-xl font-light text-white">{tag}</span>
                        </div>
                    </FadeIn>
                )}
            </div>
        </div>
    );
}
