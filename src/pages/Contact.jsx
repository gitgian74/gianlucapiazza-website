import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { Section } from '../components/shared/Section';
import { Card } from '../components/shared/Card';
import { ContactForm } from '../components/shared/ContactForm';
import { LangLink } from '../components/shared/LangLink';
import { CONTACT_EMAIL } from '../lib/siteLinks';

// Contatti (riposizionamento, blocco 4; proposta §4.3). Nella pagina solo:
// H1 e riga sotto, il modulo (lo stesso della home), la riga «Oppure scrivici
// a mail@gianlucapiazza.com · Miami, Florida» e il link alla FAQ. Niente
// telefono, indirizzo, calendario o social (decisione di Gian, 12/12/2026).
// Stesso contenuto nell'HTML statico (scripts/generate_seo_html.mjs,
// renderContactFallback), modulo escluso.
export function Contact() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-background pb-20">
            <PageHeader
                title={t.contact.title}
                subtitle={t.contact.subtitle}
                backgroundImage="/images/heroes/miami.jpg"
            />

            <Section className="max-w-3xl">
                <Card
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="liquid-glass border-white/20 p-8 md:p-10 shadow-xl shadow-black/20"
                >
                    {/* Blocco 9 (Marketing, 14/12/2026): «Azienda» è facoltativa
                        anche qui, come nella home. */}
                    <ContactForm
                        idPrefix="contact"
                        submitLabel={t.cta.formSubmit}
                        placement="contact_page"
                    />
                </Card>

                <p className="mt-10 text-center text-base leading-relaxed text-muted-foreground md:text-lg">
                    {t.cta.contactEmailLead}{' '}
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white break-all"
                    >
                        {CONTACT_EMAIL}
                    </a>
                    {' · '}
                    {t.contact.location}
                </p>
                <p className="mt-4 text-center text-base">
                    <LangLink
                        to="/faq"
                        className="inline-flex min-h-11 items-center font-semibold text-red-400 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--us-red)]"
                    >
                        {t.faq.title}
                    </LangLink>
                </p>
            </Section>
        </div>
    );
}
