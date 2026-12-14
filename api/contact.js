import nodemailer from 'nodemailer';
import { z } from 'zod';
import { emailSchema, enforceJsonBody, escapeHtml, getClientId, hasControlChars, isRateLimited, normalizePhone, plainText } from './_security.js';

const CHECKLIST_URL =
    process.env.CHECKLIST_PDF_URL ||
    'https://gianlucapiazza.com/lead-magnets/buyer-distributor-readiness-checklist.pdf';

// L'indirizzo mittente deve appartenere a un dominio verificato su Resend.
function senderAddress() {
    return process.env.MAIL_FROM;
}

function missingMailEnv() {
    const missing = ['RESEND_API_KEY'].filter((k) => !process.env[k]);
    if (!senderAddress()) {
        missing.push('MAIL_FROM');
    }
    return missing;
}

// Trasporto SMTP di Resend. Sostituisce Gmail con OAuth2, che si e' rivelato
// fragile: il client OAuth e' stato cancellato lato Google e da quel momento
// ogni invio falliva con EAUTH / deleted_client, senza che nulla lo segnalasse.
// Una chiave API non ha quel tipo di dipendenza.
function createTransport() {
    return nodemailer.createTransport({
        host: 'smtp.resend.com',
        port: 465,
        secure: true,
        auth: {
            user: 'resend',
            pass: process.env.RESEND_API_KEY,
        },
    });
}

async function fetchChecklist() {
    const res = await fetch(CHECKLIST_URL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`checklist fetch failed: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
}

// Cloudflare Turnstile. Fail-closed once TURNSTILE_SECRET is configured;
// inert (returns true) before the secret is set so rollout doesn't break the form.
async function verifyTurnstile(token, ip) {
    const secret = process.env.TURNSTILE_SECRET;
    if (!secret) return true;
    if (!token) {
        // Empty token while enforcing = a bot, OR a misconfig where the
        // frontend has no VITE_TURNSTILE_SITEKEY (build) to produce one.
        console.error('Turnstile: empty token with secret set (bot, or missing VITE_TURNSTILE_SITEKEY at build time)');
        return false;
    }
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.append('remoteip', ip);
    try {
        const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body,
            signal: AbortSignal.timeout(8000),
        });
        const data = await res.json();
        return data.success === true;
    } catch (err) {
        console.error('Turnstile siteverify failed:', err?.name || err);
        return false;
    }
}

// Campi di attribuzione: un valore oltre il limite (per esempio un URL di
// provenienza molto lungo) viene tagliato, non fa rifiutare il modulo con un
// 400 (blocco 6, punto 3). Il client li taglia già agli stessi limiti
// (src/components/shared/tracking.js). Il tipo resta controllato: deve essere
// una stringa.
const clipped = (max) => z.string().transform((value) => value.slice(0, max));

// Campi su una riga (blocco 9): CR, LF e caratteri di controllo fanno
// rifiutare la richiesta. Il controllo è sul valore ricevuto, prima del trim:
// un «a capo» in coda non viene tolto in silenzio. Nome, cognome ed email
// finiscono nell'oggetto e negli header della mail (Subject, Reply-To, To).
const singleLine = (max) => z.string()
    .max(max * 2)
    .refine((value) => !hasControlChars(value))
    .transform((value) => value.trim())
    .pipe(z.string().max(max));

// Stesse regole del modulo (src/lib/contactValidation.js) e stesse lunghezze
// massime (CONTACT_LIMITS): nome e cognome obbligatori; email obbligatoria e
// valida; azienda facoltativa; cellulare facoltativo, obbligatorio solo con il
// consenso WhatsApp e, se compilato, sempre con prefisso internazionale;
// consenso WhatsApp facoltativo, vero solo se arriva `true`; messaggio
// obbligatorio (a capo ammessi, altri caratteri di controllo no).
const contactSchema = z.object({
    firstName: singleLine(80).pipe(z.string().min(1)),
    lastName: singleLine(80).pipe(z.string().min(1)),
    email: z.string().max(508).refine((value) => !hasControlChars(value)).pipe(emailSchema),
    company: singleLine(160).optional().default(''),
    phone: singleLine(32).optional().default(''),
    whatsappConsent: z.boolean().optional().default(false),
    message: z.string()
        .max(6_000)
        .refine((value) => !hasControlChars(value.replace(/[\r\n\t]/g, '')))
        .transform((value) => value.trim())
        .pipe(z.string().min(1).max(3_000)),
    website: z.string().trim().max(0).optional().default(''),
    turnstileToken: z.string().max(4_096).optional().default(''),
    attribution: z.object({
        utm_source: clipped(200).optional(),
        utm_medium: clipped(200).optional(),
        utm_campaign: clipped(200).optional(),
        utm_term: clipped(200).optional(),
        utm_content: clipped(200).optional(),
        first_landing_page: clipped(500).optional(),
        first_referrer: clipped(500).optional(),
        first_seen_at: clipped(50).optional(),
        last_landing_page: clipped(500).optional(),
        last_referrer: clipped(500).optional(),
        last_seen_at: clipped(50).optional(),
        current_page: clipped(500).optional(),
        current_path: clipped(500).optional(),
        session_id: clipped(100).optional(),
        consent_analytics: z.boolean().optional(),
        consent_marketing: z.boolean().optional(),
    }).optional().default({}),
}).superRefine((data, ctx) => {
    if (!data.phone) {
        if (data.whatsappConsent) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['phone'], message: 'phone required with WhatsApp consent' });
        }
    } else if (!normalizePhone(data.phone)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['phone'], message: 'phone needs country code' });
    }
});

const RATE_LIMIT = {
    limit: 5,
    windowMs: 60 * 60 * 1000,
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const limited = isRateLimited(`contact:${getClientId(req)}`, RATE_LIMIT);
    if (limited) {
        return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }

    const { body, error } = enforceJsonBody(req, 16_000);
    if (error) {
        return res.status(error.status).json({ error: error.message });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
        return res.status(400).json({ error: 'Invalid contact request' });
    }

    const humanVerified = await verifyTurnstile(parsed.data.turnstileToken, getClientId(req));
    if (!humanVerified) {
        return res.status(403).json({ error: 'Human verification failed. Please retry.' });
    }

    const missingEnv = missingMailEnv();
    if (missingEnv.length) {
        console.error('Mail env missing:', missingEnv.join(', '));
        return res.status(500).json({ error: 'Server configuration error: mail transport not configured' });
    }

    const { firstName, lastName, email, company, whatsappConsent, message, attribution } = parsed.data;
    const name = `${firstName} ${lastName}`;
    // Cellulare in forma normalizzata; consenso WhatsApp con data e ora (ISO
    // UTC, quelle del server al momento della richiesta) solo se è «sì», per
    // poterlo dimostrare insieme alla richiesta (blocco 9).
    const phone = normalizePhone(parsed.data.phone) || '';
    const consentLabel = whatsappConsent ? 'sì' : 'no';
    const consentAt = whatsappConsent ? new Date().toISOString() : '';
    const safeName = escapeHtml(name);
    const safeFirstName = escapeHtml(firstName);
    const safeLastName = escapeHtml(lastName);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || 'N/A');
    const safePhone = escapeHtml(phone || 'N/A');
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');
    const textMessage = plainText(message);
    const textCompany = plainText(company || 'N/A');
    const attributionEntries = Object.entries(attribution)
        .filter(([, value]) => value !== undefined && value !== '')
        .map(([key, value]) => `${key}: ${value}`);
    const textAttribution = attributionEntries.length ? attributionEntries.join('\n') : 'N/A';
    const safeAttribution = attributionEntries.length
        ? attributionEntries.map((entry) => escapeHtml(entry)).join('<br>')
        : 'N/A';

    const sender = senderAddress();
    const ownerInbox = process.env.CONTACT_TO || sender;
    const fromOwner = `GP & Partners Website <${sender}>`;
    const fromUser = `Gianluca Piazza <${sender}>`;

    // Un fallimento SMTP e' quasi sempre transitorio (timeout, throttling di
    // Gmail, token OAuth rinnovato male). Un solo tentativo in piu', distanziato,
    // recupera la maggior parte dei casi senza rendere l'endpoint una via per
    // amplificare traffico verso il provider.
    const sendWithRetry = async (transporter, mail) => {
        try {
            return await transporter.sendMail(mail);
        } catch (firstError) {
            console.error('Mail send failed, retrying once:', firstError?.code || firstError?.message);
            await new Promise((resolve) => setTimeout(resolve, 1_200));
            return transporter.sendMail(mail);
        }
    };

    try {
        const transporter = createTransport();

        // 1. Send notification to owner (Critical)
        await sendWithRetry(transporter, {
            from: fromOwner,
            to: ownerInbox,
            replyTo: email,
            subject: `New Contact Form Submission from ${name}`,
            text: [
                'New Contact Request',
                '',
                `First name: ${firstName}`,
                `Last name: ${lastName}`,
                `Email: ${email}`,
                `Company: ${textCompany}`,
                `Mobile: ${phone || 'N/A'}`,
                `Consenso WhatsApp: ${consentLabel}`,
                ...(consentAt ? [`Data e ora del consenso (UTC): ${consentAt}`] : []),
                '',
                'Attribution:',
                textAttribution,
                '',
                'Message:',
                textMessage,
            ].join('\n'),
            html: `
        <h1>New Contact Request</h1>
        <p><strong>First name:</strong> ${safeFirstName}</p>
        <p><strong>Last name:</strong> ${safeLastName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Mobile:</strong> ${safePhone}</p>
        <p><strong>Consenso WhatsApp:</strong> ${consentLabel}</p>${consentAt ? `
        <p><strong>Data e ora del consenso (UTC):</strong> ${consentAt}</p>` : ''}
        <p><strong>Attribution:</strong></p>
        <p>${safeAttribution}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
        });

        // 2. Send confirmation to user with the readiness checklist attached
        //    (Non-critical / Best Effort — never fails the request)
        try {
            let attachments = [];
            try {
                attachments = [{
                    filename: 'GP-Partners-Buyer-Distributor-Readiness-Checklist.pdf',
                    content: await fetchChecklist(),
                    contentType: 'application/pdf',
                }];
            } catch (pdfError) {
                console.error('Checklist attachment skipped (Non-critical):', pdfError);
            }

            await transporter.sendMail({
                from: fromUser,
                to: email,
                subject: 'Thank you for contacting me — your readiness checklist inside',
                attachments,
                text: [
                    `Hello ${name},`,
                    '',
                    'Thank you for reaching out. I have received your message and will get back to you as soon as possible.',
                    '',
                    'In the meantime, you will find the Buyer/Distributor Readiness Checklist attached to this email.',
                    '',
                    'Best regards,',
                    'Gianluca Piazza',
                    'GP & Partners — USA Market Entry',
                ].join('\n'),
                html: `
            <h1>Hello ${safeName},</h1>
            <p>Thank you for reaching out. I have received your message and will get back to you as soon as possible.</p>
            <p>In the meantime, you'll find the <strong>Buyer/Distributor Readiness Checklist</strong> attached to this email.</p>
            <p>Best regards,</p>
            <p><strong>Gianluca Piazza</strong><br>GP &amp; Partners — USA Market Entry</p>
          `,
            });
        } catch (confError) {
            console.error('Confirmation Email Failed (Non-critical):', confError);
            // Do not fail the request if confirmation fails
        }

        return res.status(200).json({ success: true });
    } catch (error) {
        // Volutamente NON registriamo il contenuto del modulo: sarebbe un
        // archivio di dati personali dentro i log. Registriamo solo cosa e'
        // andato storto, che e' quello che serve per intervenire.
        console.error('Mail send error after retry:', {
            code: error?.code,
            command: error?.command,
            responseCode: error?.responseCode,
            message: error?.message,
        });
        return res.status(502).json({ error: 'mail_transport_failed' });
    }
}
