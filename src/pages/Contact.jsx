import { useLanguage } from '../hooks/use-language';
import { MapPin, Mail } from 'lucide-react';
import { PageHeader } from '../components/shared/PageHeader';
import { Section } from '../components/shared/Section';
import { Card } from '../components/shared/Card';
import { SocialLinks } from '../components/shared/SocialLinks';
import { ContactForm } from '../components/shared/ContactForm';
import { founderLinkedIn } from '../lib/socialLinks';
import { CONTACT_EMAIL } from '../lib/siteLinks';

// Riga della scheda contatti: icona + etichetta + valore. Le etichette sono
// termini (dt) e i valori le relative definizioni (dd) per i lettori di schermo.
function InfoRow({ icon: Icon, label, children }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-900/20 text-indigo-400 rounded-xl">
                <Icon size={24} aria-hidden="true" />
            </div>
            <div className="min-w-0">
                <dt className="text-sm font-medium text-muted-foreground mb-1">{label}</dt>
                <dd>{children}</dd>
            </div>
        </div>
    );
}

export function Contact() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <PageHeader
                title={t.contact.title}
                subtitle={t.contact.subtitle}
                backgroundImage="/images/heroes/miami.jpg"
            />

            <Section className="max-w-6xl">
                <div className="grid md:grid-cols-12 gap-8">

                    {/* Contact Info Column */}
                    <div className="md:col-span-5 space-y-6">
                        <Card
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="liquid-glass border-white/20 p-8 h-full"
                        >
                            <h2 className="text-2xl font-bold text-white mb-8">{t.contact.info.title}</h2>

                            <dl className="space-y-6">
                                <InfoRow icon={Mail} label={t.contact.info.emailLabel}>
                                    <a
                                        href={`mailto:${CONTACT_EMAIL}`}
                                        className="text-lg font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-white break-all"
                                    >
                                        {CONTACT_EMAIL}
                                    </a>
                                </InfoRow>
                                <InfoRow icon={MapPin} label={t.contact.info.locationLabel}>
                                    <p className="text-lg font-medium text-white">{t.contact.info.location}</p>
                                </InfoRow>
                            </dl>

                            <div className="mt-8 border-t border-border pt-8">
                                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t.contact.info.followSocial}</h3>
                                <SocialLinks showLabels linkClassName="bg-slate-950/30" />
                                <p className="mt-4 text-sm">
                                    <a
                                        href={founderLinkedIn.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground underline underline-offset-4 hover:text-white"
                                    >
                                        {t.contact.info.founderLinkedin}
                                    </a>
                                </p>
                            </div>

                        </Card>
                    </div>

                    {/* Contact Form Column: stesso modulo della sezione finale della home. */}
                    <div className="md:col-span-7">
                        <Card
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="liquid-glass border-white/20 p-8 md:p-10 shadow-xl shadow-black/20"
                        >
                            <ContactForm withBooking />
                        </Card>
                    </div>
                </div>

            </Section>
        </div>
    );
}
