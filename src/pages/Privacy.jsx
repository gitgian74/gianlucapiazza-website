import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/use-language';
import { PageHeader } from '../components/shared/PageHeader';
import { Section } from '../components/shared/Section';
import { Card } from '../components/shared/Card';

export function Privacy() {
    const { t } = useLanguage();
    const listSections = [
        t.privacy.collection,
        t.privacy.purpose,
        t.privacy.legalBasis,
        t.privacy.cookies,
        t.privacy.sharing,
        t.privacy.retention,
    ];

    return (
        <div className="min-h-screen bg-background pb-20">
            <PageHeader
                title={t.privacy.title}
                subtitle={t.privacy.lastUpdated + ' ' + new Date().toLocaleDateString()}
                backgroundImage="/images/heroes/washington-dc.jpg"
            />

            <Section className="max-w-4xl">
                <Card className="liquid-glass border-white/20 p-8 md:p-12 space-y-8">
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {t.privacy.intro}
                        </p>

                        <div className="mt-8 space-y-8">
                            {/* Data Controller */}
                            <section className="liquid-glass p-6 rounded-2xl border border-white/20">
                                <h2 className="text-xl font-bold text-foreground mb-4">{t.privacy.controller.title}</h2>
                                <p className="text-muted-foreground mb-2">{t.privacy.controller.text}</p>
                                <div className="text-muted-foreground">
                                    <p className="font-semibold text-foreground">{t.privacy.controller.name}</p>
                                    <p>{t.privacy.controller.address}</p>
                                    {t.privacy.controller.vat && <p>{t.privacy.controller.vat}</p>}
                                    <p className="mt-2">Email: <a href={`mailto:${t.privacy.controller.email}`} className="text-red-400 underline underline-offset-4 transition-colors hover:text-red-300">{t.privacy.controller.email}</a></p>
                                </div>
                            </section>

                            {listSections.map((section) => (
                                <section key={section.title}>
                                    <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
                                    <p className="text-muted-foreground leading-relaxed mb-4">
                                        {section.text}
                                    </p>
                                    <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                                        {(section.list || section.types).map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                    {section.management && (
                                        <p className="text-muted-foreground italic">
                                            {section.management}
                                        </p>
                                    )}
                                    {section.transfer && (
                                        <p className="text-muted-foreground leading-relaxed">
                                            {section.transfer}
                                        </p>
                                    )}
                                </section>
                            ))}

                            {/* Blocco 9: paragrafo di Marketing (14/12/2026) su
                                numero di cellulare e WhatsApp, tale e quale:
                                titoletto in grassetto e testo, un paragrafo. */}
                            <section>
                                <p className="text-muted-foreground leading-relaxed">
                                    <strong className="font-semibold text-foreground">{t.privacy.whatsapp.lead}</strong> {t.privacy.whatsapp.text}
                                </p>
                            </section>

                            {/* Rights. La sezione sullo strumento AI Market
                                Research (pagina rimossa) è stata tolta nel
                                blocco 6, punto 8. */}
                            <section>
                                <h2 className="text-2xl font-bold text-foreground mb-4">{t.privacy.rights.title}</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    {t.privacy.rights.text}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-foreground mb-4">{t.privacy.usPrivacy.title}</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    {t.privacy.usPrivacy.text}
                                </p>
                            </section>

                            {/* Contact */}
                            <section className="pt-8 border-t border-border">
                                <h2 className="text-xl font-bold text-foreground mb-4">{t.privacy.contact.title}</h2>
                                <p className="text-muted-foreground">
                                    {t.privacy.contact.text} <a href={`mailto:${t.privacy.controller.email}`} className="text-red-400 underline underline-offset-4 transition-colors hover:text-red-300">{t.privacy.controller.email}</a>
                                </p>
                            </section>
                        </div>
                    </div>
                </Card>
            </Section>
        </div>
    );
}
