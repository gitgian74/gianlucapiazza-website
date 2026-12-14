import React from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '../../hooks/use-language';
import { LangLink as Link } from './LangLink';
import { Button } from './Button';
import { createMetaActionTicket, getLeadAttribution, trackSiteEvent } from './tracking';
import { ANALYTICS_EVENTS } from './analyticsEvents';
import { TURNSTILE_SITEKEY, turnstileCanSubmit, useTurnstile } from './useTurnstile';
import { CONTACT_LIMITS, validateContactForm } from '../../lib/contactValidation';

// Modulo di contatto, unico per tutto il sito: pagina Contatti e sezione finale
// della home (#contatto) usano questo stesso componente, quindi stesso endpoint
// (/api/contact), stessa validazione, stesso Turnstile, stessa informativa e
// stessi eventi GA4 (decisione di Gian del 12/12/2026, cta-home.md).
// Le opzioni servono solo a ciò che cambia tra le due pagine.
// Blocco 4 (proposta §4.3): niente calendario né prenotazione dopo l'invio
// («metti email e basta», Gian 12/12/2026).
// Blocco 9 (testi di Marketing del 14/12/2026, sezione 3): nome e cognome
// separati, azienda facoltativa, cellulare con prefisso internazionale
// (facoltativo, obbligatorio solo con il consenso WhatsApp, sempre validato se
// compilato), casella del consenso WhatsApp non preselezionata, segnaposto
// nei campi. La validazione è del modulo (noValidate), con i messaggi di
// Marketing sotto ogni campo; le stesse regole valgono in api/contact.js.
// Negli eventi di analytics non entra nessun valore dei campi: solo il nome
// del primo campo toccato, se l'azienda è compilata e la fascia di lunghezza
// del messaggio.
// Blocco 6 (punto 1): con Turnstile attivo il bottone d'invio resta disattivato
// finché il widget non dà un token valido; sotto il bottone una riga di stato
// (aria-live) dice che la verifica è in corso, oppure che non è riuscita o è
// scaduta, con «Riprova».
// Blocco 9b (14/12/2026):
//  - dopo un invio riuscito il token è già stato usato e Turnstile rifà la
//    verifica: finché c'è il messaggio di successo la riga di stato di
//    Turnstile resta vuota (prima compariva «Verifica in corso…» accanto al
//    successo). Alla prima modifica del modulo comincia un messaggio nuovo: il
//    successo sparisce e lo stato della verifica torna visibile, con
//    «Riprova» se serve;
//  - le righe di stato vuote non occupano spazio (empty:…), così gli spazi
//    tra i blocchi sono tutti uguali; il testo guida (nextStep) sta sotto il
//    messaggio, prima del bottone;
//  - sotto il cellulare c'è sempre l'aiuto sul prefisso internazionale: è la
//    stringa di Marketing dell'errore di formato (errors.phone), non una
//    copia. Quando quell'errore scatta, la riga compare una volta sola, come
//    errore.

const messageLengthBucket = (message) =>
    message.length < 250 ? 'short' : message.length < 1000 ? 'medium' : 'long';

// Canale di riserva quando l'invio fallisce: senza, un errore fa sparire il
// contatto e basta. Reso opzionale di proposito, cosi' l'indirizzo lo decidi
// tu e non finisce nel codice per svista.
const FALLBACK_EMAIL = import.meta.env.VITE_CONTACT_FALLBACK_EMAIL;

const EMPTY_FORM = {
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    whatsappConsent: false,
    message: '',
    website: '',
};

// Ordine dei campi nel modulo: il primo con un errore riceve il focus.
const FIELD_ORDER = ['firstName', 'lastName', 'email', 'phone', 'message'];

// Design fase 1 (quick win 10-11, P1.9, P1.10): niente blu. Bordo #64748b
// (3:1 sul fondo), bordo #ff6467 sui campi con aria-invalid, fuoco bianco,
// segnaposto nel colore delle etichette. Il fondo del campo è quello delle
// card (#1e293b) e non più #334155: lì il segnaposto si fermava a 4,04:1,
// qui è a 5,7:1; il campo lo delimita il bordo.
// Design fase 2: scroll-mt-32, così il campo che riceve il fuoco dopo un invio
// con errori non finisce sotto la barra fissa.
// Design fase 3: gli stessi colori, presi dai token di index.css. border-field
// è #64748b (--field-border), border-red-text è #ff6467 (--red-text), il fondo
// del campo è la superficie (--card, ora #0f172a: segnaposto a 6,96:1, bordo
// a 3,75:1 sul campo e 3,98:1 sul fondo della pagina).
const inputClass = 'scroll-mt-32 w-full px-6 py-4 bg-card border border-field rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white aria-[invalid=true]:border-red-text transition-all text-foreground';
const labelClass = 'text-sm font-medium text-muted-foreground ml-1';

/**
 * @param {object} props
 * @param {string} [props.idPrefix] prefisso degli id dei campi (unici nella pagina)
 * @param {string} [props.submitLabel] testo del pulsante; di default t.cta.formSubmit («Invia»)
 * @param {string} [props.placement] aggiunto agli eventi GA4 per sapere da dove arriva il lead
 * @param {boolean} [props.lazyTurnstile] carica Turnstile alla prima interazione con il modulo
 * @param {boolean} [props.showNextStep] mostra la riga t.contact.form.nextStep sotto il campo del messaggio
 * @param {string} [props.labelledBy] id del titolo che dà il nome al modulo
 */
export function ContactForm({
    idPrefix = 'contact',
    submitLabel,
    placement,
    lazyTurnstile = false,
    showNextStep = true,
    labelledBy,
}) {
    const { t } = useLanguage();
    const [formData, setFormData] = React.useState(EMPTY_FORM);
    const [status, setStatus] = React.useState('idle'); // idle, sending, success, error
    // Errori di validazione: { campo: chiave di t.contact.form.errors }.
    const [errors, setErrors] = React.useState({});
    const hasTrackedFormStart = React.useRef(false);
    const extra = placement ? { placement } : {};

    // Turnstile con rendering esplicito (vedi useTurnstile). Nella home parte
    // alla prima interazione, così chi non usa il modulo non scarica lo script.
    const turnstileRef = React.useRef(null);
    const [turnstileWanted, setTurnstileWanted] = React.useState(!lazyTurnstile);
    const {
        status: verification,
        getToken: getTurnstileToken,
        reset: resetTurnstile,
        retry: retryTurnstile,
    } = useTurnstile(turnstileRef, { enabled: turnstileWanted });
    const wakeTurnstile = () => {
        if (TURNSTILE_SITEKEY && !turnstileWanted) setTurnstileWanted(true);
    };
    const submitBlocked = status === 'sending' || !turnstileCanSubmit(verification);
    const verifyStatusId = `${idPrefix}-verify-status`;

    const handleChange = (e) => {
        if (!hasTrackedFormStart.current && e.target.name !== 'website') {
            hasTrackedFormStart.current = true;
            trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_START, {
                field_name: e.target.name,
                ...extra,
            });
        }

        // Dopo un invio riuscito, la prima modifica apre un messaggio nuovo:
        // via il messaggio di successo, torna lo stato della verifica.
        if (status === 'success') setStatus('idle');

        const { name, type, checked, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // L'errore del campo sparisce appena lo si corregge; togliendo il
        // consenso WhatsApp sparisce anche «inserisci il tuo cellulare».
        setErrors((prev) => {
            const next = { ...prev };
            delete next[name];
            if (name === 'whatsappConsent' && !checked && next.phone === 'phoneRequired') delete next.phone;
            return next;
        });
    };

    // Campo con errore: stato e collegamento al messaggio sotto il campo. Se il
    // campo ha anche una riga di aiuto (helpId), aria-describedby le elenca
    // entrambe, prima l'errore.
    const errorId = (field) => `${idPrefix}-${field}-error`;
    const errorProps = (field, helpId) => {
        const describedBy = [errors[field] && errorId(field), helpId].filter(Boolean).join(' ');
        return {
            ...(errors[field] ? { 'aria-invalid': 'true' } : {}),
            ...(describedBy ? { 'aria-describedby': describedBy } : {}),
        };
    };
    // Aiuto del cellulare: la stringa di errors.phone. Con l'errore di formato
    // la stessa riga è già mostrata come errore, quindi l'aiuto non si ripete.
    const phoneHelpId = errors.phone === 'phone' ? undefined : `${idPrefix}-phone-help`;
    const messageHelpId = showNextStep ? `${idPrefix}-message-help` : undefined;
    const helpClass = 'ml-1 text-sm text-muted-foreground';
    const fieldError = (field) => errors[field] && (
        <p id={errorId(field)} className="ml-1 text-sm text-red-text">{t.contact.form.errors[errors[field]]}</p>
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Il bottone è già disattivato: questo copre l'invio con Invio da tastiera
        // o da script mentre la verifica non è pronta.
        if (submitBlocked) return;
        // Validazione del modulo (blocco 9): con un errore non parte nulla, né
        // la richiesta né gli eventi di invio; il primo campo sbagliato riceve
        // il focus.
        const found = validateContactForm(formData);
        setErrors(found);
        const firstInvalid = FIELD_ORDER.find((field) => found[field]);
        if (firstInvalid) {
            e.currentTarget.elements.namedItem(firstInvalid)?.focus();
            return;
        }
        const turnstileToken = TURNSTILE_SITEKEY
            ? (getTurnstileToken() || String(new FormData(e.currentTarget).get('cf-turnstile-response') || ''))
            : '';
        // Biglietto del Lead per Meta, preso quando si preme «Invia» (blocco 8,
        // punto 1; blocco 8b, punto 2): un solo Lead per invio, e solo se,
        // quando arriva la risposta del server, non si è mai usciti da questa
        // pagina (tornare alla stessa route non basta).
        const metaTicket = createMetaActionTicket();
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
                setErrors({});
                trackSiteEvent(ANALYTICS_EVENTS.CONTACT_FORM_SUCCESS, {
                    has_company: Boolean(formData.company.trim()),
                    message_length_bucket: messageLengthBucket(formData.message),
                    ...extra,
                });
                // Il Lead di Meta parte solo con generate_lead (blocco 8b, punto 2).
                trackSiteEvent(ANALYTICS_EVENTS.GENERATE_LEAD, {
                    source: 'contact_form',
                    has_company: Boolean(formData.company.trim()),
                    ...extra,
                }, {
                    metaEvent: 'Lead',
                    metaTicket,
                });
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
            noValidate
            className="space-y-6"
        >
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-firstName`} className={labelClass}>{t.contact.form.firstName}</label>
                    <input
                        id={`${idPrefix}-firstName`}
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        maxLength={CONTACT_LIMITS.firstName}
                        autoComplete="given-name"
                        placeholder={t.contact.form.placeholders.firstName}
                        className={inputClass}
                        {...errorProps('firstName')}
                    />
                    {fieldError('firstName')}
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-lastName`} className={labelClass}>{t.contact.form.lastName}</label>
                    <input
                        id={`${idPrefix}-lastName`}
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        maxLength={CONTACT_LIMITS.lastName}
                        autoComplete="family-name"
                        placeholder={t.contact.form.placeholders.lastName}
                        className={inputClass}
                        {...errorProps('lastName')}
                    />
                    {fieldError('lastName')}
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-email`} className={labelClass}>{t.contact.form.email}</label>
                    <input
                        id={`${idPrefix}-email`}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        maxLength={CONTACT_LIMITS.email}
                        autoComplete="email"
                        placeholder={t.contact.form.placeholders.email}
                        className={inputClass}
                        {...errorProps('email')}
                    />
                    {fieldError('email')}
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${idPrefix}-company`} className={labelClass}>{t.contact.form.company}</label>
                    <input
                        id={`${idPrefix}-company`}
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        maxLength={CONTACT_LIMITS.company}
                        autoComplete="organization"
                        placeholder={t.contact.form.placeholders.company}
                        className={inputClass}
                    />
                </div>
            </div>

            {/* Cellulare: facoltativo, obbligatorio solo con il consenso WhatsApp
                (l'etichetta cambia). Subito sotto, la casella del consenso,
                facoltativa e non preselezionata. */}
            <div className="space-y-2">
                <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
                    {formData.whatsappConsent ? t.contact.form.phoneRequired : t.contact.form.phoneOptional}
                </label>
                <input
                    id={`${idPrefix}-phone`}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required={formData.whatsappConsent}
                    maxLength={CONTACT_LIMITS.phone}
                    autoComplete="tel"
                    placeholder={t.contact.form.placeholders.phone}
                    className={inputClass}
                    {...errorProps('phone', phoneHelpId)}
                />
                {phoneHelpId && (
                    <p id={phoneHelpId} className={helpClass}>{t.contact.form.errors.phone}</p>
                )}
                {fieldError('phone')}
            </div>

            <div className="flex items-start gap-3">
                <input
                    id={`${idPrefix}-whatsappConsent`}
                    type="checkbox"
                    name="whatsappConsent"
                    checked={formData.whatsappConsent}
                    onChange={handleChange}
                    className="h-6 w-6 shrink-0 border border-input bg-input accent-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                />
                <label htmlFor={`${idPrefix}-whatsappConsent`} className="pt-0.5 text-sm text-muted-foreground">
                    {t.contact.form.whatsappConsent}
                </label>
            </div>

            <div className="space-y-2">
                <label htmlFor={`${idPrefix}-message`} className={labelClass}>{t.contact.form.message}</label>
                <textarea
                    id={`${idPrefix}-message`}
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={CONTACT_LIMITS.message}
                    placeholder={t.contact.form.placeholders.message}
                    className={`${inputClass} resize-none`}
                    {...errorProps('message', messageHelpId)}
                ></textarea>
                {messageHelpId && (
                    <p id={messageHelpId} className={helpClass}>{t.contact.form.nextStep}</p>
                )}
                {fieldError('message')}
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

            {/* Vuoto finché il widget non disegna qualcosa: senza margine, così
                non lascia uno spazio doppio sopra il bottone (blocco 9b). */}
            {TURNSTILE_SITEKEY && (
                <div ref={turnstileRef} className="flex justify-center empty:mb-0"></div>
            )}

            <Button
                type="submit"
                disabled={submitBlocked}
                aria-disabled={submitBlocked}
                aria-describedby={TURNSTILE_SITEKEY ? verifyStatusId : undefined}
                className="w-full py-4 text-lg shadow-none hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'sending' ? t.contact.form.sending : (submitLabel || t.cta.formSubmit)}
                <Send size={20} />
            </Button>

            {/* Stato della verifica antispam, sotto il bottone (blocco 6, punto 1).
                «Verifica in corso…» solo da quando il caricamento è partito
                (blocco 7, punto 1): nella home, prima del primo focus o tocco nel
                modulo, il bottone è disattivato e la riga resta vuota.
                Blocco 9b: vuota anche finché c'è il messaggio di successo (il
                token nuovo serve solo al messaggio successivo); da vuota non
                occupa spazio. */}
            {TURNSTILE_SITEKEY && (
                <div id={verifyStatusId} role="status" aria-live="polite" className="text-center text-sm text-muted-foreground empty:mb-0">
                    {status !== 'success' && verification === 'loading' && (
                        <p>{t.contact.form.verifying}</p>
                    )}
                    {status !== 'success' && (verification === 'error' || verification === 'expired') && (
                        <p className="text-red-text">
                            {verification === 'expired' ? t.contact.form.verifyExpired : t.contact.form.verifyError}{' '}
                            <button
                                type="button"
                                onClick={retryTurnstile}
                                className="rounded-lg font-medium text-foreground underline underline-offset-2 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                            >
                                {t.contact.form.verifyRetry}
                            </button>
                        </p>
                    )}
                </div>
            )}

            {/* Informativa al punto di raccolta (art. 13 GDPR): fino a ora
                l'unico link all'informativa era nel footer. */}
            <p className="text-center text-sm text-muted-foreground">
                {t.contact.form.privacyNoticePre}
                <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
                    {t.contact.form.privacyNoticeLink}
                </Link>
                .
            </p>

            {/* Da vuota non occupa spazio: il margine negativo toglie quello
                lasciato dalla riga sopra (blocco 9b). */}
            <div role="status" aria-live="polite" className="empty:-mt-6">
                {status === 'success' && (
                    <div className="text-center">
                        <p className="text-green-400 font-medium">{t.contact.form.success}</p>
                    </div>
                )}
                {status === 'error' && (
                    <div className="text-center">
                        <p className="text-red-text font-medium">{t.contact.form.error}</p>
                        {FALLBACK_EMAIL && (
                            <p className="mt-2 text-sm">
                                <a
                                    className="text-foreground underline underline-offset-2"
                                    href={`mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(t.contact.form.fallbackSubject)}&body=${encodeURIComponent(`${formData.message}\n\n---\n${formData.firstName} ${formData.lastName}${formData.company ? ` — ${formData.company}` : ''}\n${formData.email}${formData.phone ? `\n${formData.phone}` : ''}`)}`}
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
