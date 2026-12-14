import { ArrowRight, ChevronDown } from 'lucide-react';

// Design fase 2 (P1.1): i mattoni delle pagine attività (ServicePage), in un
// posto solo, così /about, /projects, le guide, i mercati e la FAQ sono fatte
// degli stessi pezzi: sezione a due colonne (titolo a sinistra, contenuto a
// destra da lg in su) nel contenitore da 1152 px, elenchi con filetti, pallino
// rosso, passi numerati, domande a scomparsa, righe-link. Niente card, pillole,
// sfumature, effetto vetro o riquadri-icona.

//
// Design fase 3: colori, corpi, raggi e spazi vengono dai token di index.css.
// Rosso #e30613 (primary) solo per le azioni; pallini, numeri, frecce e gli
// altri segni rossi sono in --red-text (#ff6467). Pesi: 500 per bottoni,
// link e domande, 700 per i titoli. Spazio delle sezioni: section-y (80 px
// da md in su, 56 px sotto).

// Il bottone della CTA unica (t.cta.button → /contact), in un posto solo per
// tutto il sito: chiaro a riposo, rosso dell'azione al passaggio del puntatore.
export const ctaClass = 'inline-flex min-h-12 items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-base font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-8';

// Link testuale accanto o sotto il bottone (mai un secondo bottone).
export const textLinkClass = 'inline-flex min-h-11 items-center gap-2 font-medium text-foreground underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground';

// H2 delle sezioni: un corpo solo in tutto il sito (24 px, 32 da md in su).
const TITLE_SIZES = {
    lg: 'text-2xl md:text-3xl',
    md: 'text-2xl md:text-3xl',
    sm: 'text-xl leading-snug md:text-2xl md:leading-snug',
};

// Sezione a due colonne. `before` e `after` stanno nella colonna del titolo
// (una riga sopra il titolo, un testo sotto); `muted` alterna lo sfondo.
export function PageSection({ id, title, muted = false, size = 'lg', before, after, as: Tag = 'section', children }) {
    const column = Boolean(before || after);
    const heading = (
        <h2 id={id} className={`${TITLE_SIZES[size]} font-bold tracking-tight text-foreground ${column ? '' : 'mb-6 lg:mb-0'}`}>
            {title}
        </h2>
    );
    return (
        <Tag
            aria-labelledby={id}
            className={`section-y px-4 md:px-6 ${muted ? 'bg-card' : 'bg-background'}`}
        >
            <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                {column ? (
                    <div className="mb-6 lg:mb-0">
                        {before}
                        {heading}
                        {after}
                    </div>
                ) : heading}
                <div className="lg:col-span-2">{children}</div>
            </div>
        </Tag>
    );
}

// Paragrafo d'apertura di una sezione (come «Il problema» nelle pagine attività).
export function Lead({ children, className = '' }) {
    return <p className={`text-lg leading-relaxed text-foreground md:text-xl ${className}`}>{children}</p>;
}

// Elenco con filetti e pallino rosso. `plain`: versione stretta senza filetti,
// per un elenco dentro una riga che ha già i suoi.
export function DotList({ items, className = '', plain = false, renderItem }) {
    if (plain) {
        return (
            <ul className={`space-y-2 ${className}`}>
                {items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed text-foreground">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-text" aria-hidden="true"></span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        );
    }
    return (
        <ul className={`divide-y divide-border border-y border-border ${className}`}>
            {items.map((item) => (
                <li key={item} className="flex gap-4 py-5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red-text" aria-hidden="true"></span>
                    <p className="text-base leading-relaxed text-foreground md:text-lg">{renderItem ? renderItem(item) : item}</p>
                </li>
            ))}
        </ul>
    );
}

// Sequenza numerata: lista ordinata, il numero visivo è decorativo.
export function StepList({ items }) {
    return (
        <ol className="divide-y divide-border border-y border-border">
            {items.map((item, index) => (
                <li key={item} className="flex gap-5 py-5">
                    <span
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-text/15 text-sm font-medium text-red-text"
                        aria-hidden="true"
                    >
                        {index + 1}
                    </span>
                    <p className="text-base leading-relaxed text-foreground md:text-lg">{item}</p>
                </li>
            ))}
        </ol>
    );
}

// Domande a scomparsa, come nelle pagine attività.
export function FaqList({ faqs }) {
    return (
        <div className="divide-y divide-border border-y border-border">
            {faqs.map(([question, answer]) => (
                <details key={question} className="group">
                    <summary className="cursor-pointer list-none rounded-lg py-5 text-left text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground md:text-lg [&::-webkit-details-marker]:hidden">
                        <span className="flex items-center justify-between gap-4">
                            <span>{question}</span>
                            <ChevronDown size={20} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                        </span>
                    </summary>
                    <p className="pb-6 text-base leading-relaxed text-muted-foreground md:text-lg">{answer}</p>
                </details>
            ))}
        </div>
    );
}

// Righe-link: una riga per voce, con filetti; tutta la riga è il link (un solo
// link per riga, esteso dallo pseudo-elemento). `LinkComponent` è Link (percorso
// completo per lingua) o LangLink (percorso senza prefisso). Ogni voce ha
// `label`, e se servono `text` (una riga di descrizione) e `more` (l'invito
// «Scopri di più», decorativo: sta a destra da sm in su, sotto il testo prima).
export function LinkRows({ items, LinkComponent, TitleTag = 'h3', className = '' }) {
    return (
        <ul className={`divide-y divide-border border-y border-border ${className}`}>
            {items.map((item) => (
                <li
                    key={item.to}
                    className={`group relative flex gap-x-8 gap-y-3 py-5 ${item.more ? 'flex-col sm:flex-row sm:items-center sm:justify-between' : 'items-center justify-between'}`}
                >
                    <div className="max-w-xl">
                        <TitleTag className="text-base font-bold leading-snug text-foreground md:text-lg">
                            <LinkComponent
                                to={item.to}
                                onClick={item.onClick}
                                className="underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-foreground"
                            >
                                {item.label}
                            </LinkComponent>
                        </TitleTag>
                        {item.text && (
                            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.text}</p>
                        )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-red-text" aria-hidden="true">
                        {item.more}
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </span>
                </li>
            ))}
        </ul>
    );
}

// Bottone di chiusura della pagina, allineato alla colonna del contenuto.
export function CtaRow({ children }) {
    return (
        <div className="section-y px-4 md:px-6">
            <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center lg:col-span-2 lg:col-start-2">
                    {children}
                </div>
            </div>
        </div>
    );
}
