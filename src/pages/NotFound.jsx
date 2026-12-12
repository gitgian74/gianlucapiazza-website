import React from 'react';
import { LangLink as Link } from '../components/shared/LangLink';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { Section } from '../components/shared/Section';

// Pagina d'errore utile (blocco 4, proposta §5.1: «un vero 404 con pagina
// d'errore utile, link a Servizi, FAQ, Contatti»). Vercel serve dist/404.html
// con stato 404 (scripts/generate_seo_html.mjs, build404Html, stessi link);
// poi React mostra questa pagina per la route "*".
// Percorso senza prefisso di lingua (LangLink aggiunge /en) ed etichetta in t.nav.
const USEFUL_LINKS = [
    { to: '/services', navKey: 'services' },
    { to: '/faq', navKey: 'faq' },
    { to: '/contact', navKey: 'contact' },
];

export function NotFound() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-background pb-20">
            <PageHeader
                title={t.notFound.title}
                subtitle={t.notFound.subtitle}
            />
            <Section className="max-w-3xl text-center">
                <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg">
                    {USEFUL_LINKS.map(({ to, navKey }) => (
                        <li key={to}>
                            <Link
                                to={to}
                                className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                {t.nav[navKey]}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link
                    to="/"
                    className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-8 py-3 font-medium text-slate-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    <ArrowLeft size={20} aria-hidden="true" />
                    {t.notFound.cta}
                </Link>
            </Section>
        </div>
    );
}
