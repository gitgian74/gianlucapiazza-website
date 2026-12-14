import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { ContactForm } from '../components/shared/ContactForm';
import { LangLink } from '../components/shared/LangLink';
import { CONTACT_EMAIL } from '../lib/siteLinks';

// Contatti (riposizionamento, blocco 4; proposta §4.3). Nella pagina solo:
// H1 e riga sotto, il modulo (lo stesso della home), la riga «Oppure scrivici
// a mail@gianlucapiazza.com · Miami, Florida» e il link alla FAQ. Niente
// telefono, indirizzo, calendario o social (decisione di Gian, 12/12/2026).
// Stesso contenuto nell'HTML statico (scripts/generate_seo_html.mjs,
// renderContactFallback), modulo escluso.
// Design fase 2 (P1.11): testata bassa e modulo subito sotto, senza la card
// con effetto vetro: a 390 il primo campo sta entro y 320, a 1440 nel primo
// schermo. Il modulo è nel contenitore delle altre pagine, allineato all'H1;
// da lg in su la riga dell'email e il link alla FAQ stanno nella colonna
// accanto (due colonne, come le sezioni delle pagine attività).
export function Contact() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-background">
            <PageHeader
                compact
                title={t.contact.title}
                subtitle={t.contact.subtitle}
                backgroundImage="/images/heroes/miami.jpg"
            />

            {/* Design fase 3: sotto il modulo lo spazio delle sezioni (section-b);
                sopra, a 390 resta stretto perché il primo campo stia in alto. */}
            <div className="section-b px-4 pt-6 md:px-6 md:pt-20">
                <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-3 lg:gap-16">
                    <div className="lg:col-span-2">
                        {/* Blocco 9 (Marketing, 14/12/2026): «Azienda» è facoltativa
                            anche qui, come nella home. */}
                        <ContactForm
                            idPrefix="contact"
                            submitLabel={t.cta.formSubmit}
                            placement="contact_page"
                        />
                    </div>

                    <div className="mt-12 border-t border-border pt-8 lg:mt-0 lg:border-t-0 lg:pt-7">
                        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                            {t.cta.contactEmailLead}{' '}
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="font-medium text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white inline-block max-w-full break-words"
                            >
                                {CONTACT_EMAIL}
                            </a>
                            {' · '}
                            {t.contact.location}
                        </p>
                        <p className="mt-4 text-base">
                            <LangLink
                                to="/faq"
                                className="inline-flex min-h-11 items-center font-medium text-red-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                            >
                                {t.faq.title}
                            </LangLink>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
