import React from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { LangLink as Link } from './LangLink';
import { Button } from './Button';
import { getLeadAttribution, trackSiteEvent } from './tracking';
import { ANALYTICS_EVENTS } from './analyticsEvents';
import { BOOKING_URL, hasBooking } from '../../lib/bookingLink';
import { TURNSTILE_SITEKEY, useTurnstile } from './useTurnstile';

// Modulo di contatto, unico per tutto il sito: pagina Contatti e sezione finale
// della home (#contatto) usano questo stesso componente, quindi stesso endpoint
// (/api/contact), stessa validazione, stesso Turnstile, stessa informativa e
// stessi eventi GA4 (decisione di Gian del 12/12/2026, cta-home.md).
// Le opzioni servono solo a ciò che cambia tra le due pagine.

const messageLengthBucket = (message) =>
    message.length < 250 ? 'short' : message.length < 1000 ? 'medium' : 'long';

// Canale di riserva quando l'invio fallisce: senza, un errore fa sparire il
// contatto e basta. Reso opzionale di proposito, cosi' l'indirizzo lo decidi
// tu e non finisce nel codice per svista.
const FALLBACK_EMAIL = import.meta.env.VITE_CONTACT_FALLBACK_EMAIL;

const EMPTY_FORM = { name: '', email: '', company: '', message: '', website: '' };

/**
 * @param {object} props
 * @param {string} [props.idPrefix] prefisso degli id dei campi (unici nella pagina)
 * @param {string} [props.submitLabel] testo del pulsante; di default t.contact.form.send
 * @param {string} [props.placement] aggiunto agli eventi GA4 per sapere da dove arriva il lead
 * @param {boolean} [props.lazyTurnstile] carica Turnstile alla prima interazione con il modulo
 * @param {boolean} [props.showNextStep] mostra la riga t.contact.form.nextStep sotto il pulsante
 * @param {boolean} [props.withBooking] dopo l'invio apre il calendario (solo se VITE_BOOKING_URL)
 * @param {string} [props.labelledBy] id del titolo che dà il nome al modulo
 */
export function ContactForm({
    idPrefix = 'contact',
    submitLabel,
    placement,
    lazyTurnstile = false,
    showNextStep = true,
    withBooking = false,
    labelledBy,
}) {
    const { t } = useLanguage();
    const [formData, setFormData] = React.useState(EMPTY_FORM);
    const [status, setStatus] = React.useState('idle'); // idle, sending, success, error
    const hasTrackedFormStart = React.useRef(false);
    const booking = withBooking && hasBooking;
    const extra = placement ? { placement } : {};

    // Turnstile con rendering esplicito (vedi useTurnstile). Nella home parte
    // alla prima interazione, così chi non usa il modulo non scarica lo script.
    const turnstileRef = React.useRef(null);
    const [turnstileWanted, setTurnstileWanted] = React.useState(!lazyTurnstile);
    const { reset: resetTurnstile } = useTurnstile(turnstileRef, { enabled: turnstileWanted });
    const wakeTurnstile = () => {
        if (TURNSTILE_SITEKEY && !turnstileWanted) setTurnstileWanted(true);
    };

    const handleChange = (e) => {
        if (!hasTrackedFormStart.current && e.target.name !== 'website') {
            hasTrackedFormStart.current = true;
            trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_START, {
                field_name: e.target.name,
                ...extra,
            });
        }

        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const turnstileToken = TURNSTILE_SITEKEY
            ? String(new FormData(e.currentTarget).get('cf-turnstile-response') || '')
            : '';
        setStatus('sending');
        const formTrackingPayload = {
            form_id: 'market_readiness_contact',
            form_name: 'Market Readiness Contact',
            has_company: Boolean(formData.company.trim()),
            message_length_bucket: messageLengthBucket(formData.message),
            ...extra,
        };
        trackSiteEvent(ANALYTICS_EVENTS.FORM_SUBMIT, formTrackingPayload);
        trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_SUBMIT, formTrackingPayload);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    turnstileToken,
                    attribution: getLeadAttribution(),
                }),
            });

            if (response.ok) {
                setStatus('success');
                setFormData(EMPTY_FORM);
                trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_SUCCESS, {
                    has_company: Boolean(formData.company.trim()),
                    message_length_bucket: messageLengthBucket(formData.message),
                    ...extra,
                }, {
                    metaEvent: 'Lead',
                });
                trackSiteEvent(ANALYTICS_EVENTS.GENERATE_LEAD, {
                    source: 'contact_form',
                    has_company: Boolean(formData.company.trim()),
                    ...extra,
                }, {
                    metaEvent: 'Lead',
                });
                // After the email is sent, start the call-booking flow.
                if (booking) {
                    trackSiteEvent(ANALYTICS_EVENTS.BOOK_CALL, {
                        cta_id: 'contact_form_success',
                        placement: 'contact_form',
                        destination: BOOKING_URL,
                        offer: 'market_readiness_call',
                    });
                    // Best-effort auto-open; popup blockers may defer this to the
                    // fallback button shown in the success message.
                    window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
                }
            } else {
                const data = await response.json().catch(() => ({}));
                console.error('Server Error:', data);
                setStatus('error');
                trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_ERROR, {
                    error_type: 'server',
                    status_code: response.status,
                    // Il codice applicativo distingue un rifiuto Turnstile da un
                    // limite di frequenza da un guasto del trasporto mail: senza
                    // questo restiamo a indovinare come e' successo finora.
                    error_code: typeof data?.error === 'string' ? data.error.slice(0, 60) : 'unknown',
                    ...extra,
                });
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
            trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_ERROR, {
                error_type: 'network',
                ...extra,
            });
        } finally {
            resetTurnstile();
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            onFocusCapture={lazyTurnstile ? wakeTurnstile : undefined}
            onPointerDownCapture={lazyTurnstile ? wakeTurnstile : undefined}
            aria-labelledby={labelledBy}
            className="space-y-6"
        >
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-name`} className="text-sm font-semibold text-muted-foreground ml-1">{t.contact.form.name}</label>
                    <input
                        id={`${idPrefix}-name`}
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={120}
                        className="w-full px-6 py-4 bg-input border border-input rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white placeholder:text-muted-foreground/50"
                        placeholder="John Doe"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-email`} className="text-sm font-semibold text-muted-foreground ml-1">{t.contact.form.email}</label>
                    <input
                        id={`${idPrefix}-email`}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 bg-input border border-input rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white placeholder:text-muted-foreground/50"
                        placeholder="john@example.com"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor={`${idPrefix}-company`} className="text-sm font-semibold text-muted-foreground ml-1">{t.contact.form.company}</label>
                <input
                    id={`${idPrefix}-company`}
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-input border border-input rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white placeholder:text-muted-foreground/50"
                    placeholder="Company Ltd."
                />
            </div>

            <div className="space-y-2">
                <label htmlFor={`${idPrefix}-message`} className="text-sm font-semibold text-muted-foreground ml-1">{t.contact.form.message}</label>
                <textarea
                    id={`${idPrefix}-message`}
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={3000}
                    className="w-full px-6 py-4 bg-input border border-input rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none text-white placeholder:text-muted-foreground/50"
                    placeholder="How can I help you?"
                ></textarea>
            </div>

            <div className="sr-only" aria-hidden="true">
                <label htmlFor={`${idPrefix}-website`}>{t.contact.form.website}</label>
                <input
                    id={`${idPrefix}-website`}
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            {TURNSTILE_SITEKEY && (
                <div ref={turnstileRef} className="flex justify-center"></div>
            )}

            <Button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 text-lg shadow-lg shadow-blue-500/20 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'sending' ? t.contact.form.sending : (submitLabel || t.contact.form.send)}
                <Send size={20} />
            </Button>

            {showNextStep && (
                <p className="text-center text-sm text-muted-foreground">{t.contact.form.nextStep}</p>
            )}

            {/* Informativa al punto di raccolta (art. 13 GDPR): fino a ora
                l'unico link all'informativa era nel footer. */}
            <p className="text-center text-xs text-muted-foreground">
                {t.contact.form.privacyNoticePre}
                <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
                    {t.contact.form.privacyNoticeLink}
                </Link>
                .
            </p>

            <div role="status" aria-live="polite">
                {status === 'success' && (
                    <div className="text-center">
                        <p className="text-green-400 font-medium">{t.contact.form.success}</p>
                        {booking && (
                            <a
                                href={BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                            >
                                {t.home.ctaButton} →
                            </a>
                        )}
                    </div>
                )}
                {status === 'error' && (
                    <div className="text-center">
                        <p className="text-red-400 font-medium">{t.contact.form.error}</p>
                        {FALLBACK_EMAIL && (
                            <p className="mt-2 text-sm">
                                <a
                                    className="text-white underline underline-offset-2"
                                    href={`mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(t.contact.form.fallbackSubject)}&body=${encodeURIComponent(`${formData.message}\n\n---\n${formData.name}${formData.company ? ` — ${formData.company}` : ''}\n${formData.email}`)}`}
                                    onClick={() => trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_ERROR, { error_type: 'fallback_mailto_used', ...extra })}
                                >
                                    {t.contact.form.fallbackLink}
                                </a>
                            </p>
                        )}
                    </div>
                )}
            </div>
        </form>
    );
}
