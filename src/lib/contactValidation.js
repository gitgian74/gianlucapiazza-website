// Regole del modulo di contatto (blocco 9, 14/12/2026). Funzioni pure: le usa
// ContactForm.jsx; api/contact.js applica le stesse regole lato server
// (normalizePhone è ripetuta in api/_security.js, perché le funzioni in api/
// non importano da src/). Se una regola cambia qui, cambia anche lì.
//
// Campi: nome e cognome obbligatori; email obbligatoria e valida; azienda
// facoltativa; cellulare facoltativo, obbligatorio solo con il consenso
// WhatsApp, e se compilato sempre validato; messaggio obbligatorio.

/** Lunghezze massime, uguali a quelle dello schema di api/contact.js. */
export const CONTACT_LIMITS = {
    firstName: 80,
    lastName: 80,
    email: 254,
    company: 160,
    phone: 32,
    message: 3000,
};

// La stessa espressione che usa zod (v3) per `.email()` in api/_security.js:
// così un indirizzo accettato qui non viene rifiutato dal server.
const EMAIL_PATTERN = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i;

// Separatori ammessi nel numero e tolti nella forma normalizzata: spazi,
// trattini, punti e parentesi.
const PHONE_SEPARATORS = /[\s\-.()]/g;
// Prefisso internazionale: «+» e da 8 a 15 cifre in tutto (E.164), la prima
// diversa da zero.
const PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

/**
 * Numero in forma normalizzata («+390212345678»), oppure null se non è valido:
 * deve iniziare con «+» e contenere da 8 a 15 cifre.
 * ('+39 02 1234-5678') -> '+390212345678'   ('02 1234 5678') -> null
 */
export function normalizePhone(value) {
    if (typeof value !== 'string') return null;
    const compact = value.trim().replace(PHONE_SEPARATORS, '');
    return PHONE_PATTERN.test(compact) ? compact : null;
}

export function isValidEmail(value) {
    return typeof value === 'string' && value.trim().length <= CONTACT_LIMITS.email && EMAIL_PATTERN.test(value.trim());
}

/**
 * Errori del modulo: { campo: chiave di t.contact.form.errors }. Vuoto = valido.
 * Chiavi: 'required', 'email', 'phone' (numero non valido o senza prefisso),
 * 'phoneRequired' (consenso WhatsApp spuntato senza numero).
 */
export function validateContactForm({ firstName, lastName, email, phone, whatsappConsent, message }) {
    const errors = {};
    if (!String(firstName ?? '').trim()) errors.firstName = 'required';
    if (!String(lastName ?? '').trim()) errors.lastName = 'required';
    if (!String(email ?? '').trim()) errors.email = 'required';
    else if (!isValidEmail(email)) errors.email = 'email';
    if (!String(phone ?? '').trim()) {
        if (whatsappConsent) errors.phone = 'phoneRequired';
    } else if (!normalizePhone(phone)) {
        errors.phone = 'phone';
    }
    if (!String(message ?? '').trim()) errors.message = 'required';
    return errors;
}
