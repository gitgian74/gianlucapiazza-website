#!/usr/bin/env python3
"""Validate the GP & Partners marketing execution implementation."""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import zlib
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(relative: str) -> str:
    return (ROOT / relative).read_text(encoding="utf-8")


def assert_contains(relative: str, needle: str) -> None:
    content = read(relative)
    assert needle in content, f"{relative} must contain: {needle}"


def main() -> None:
    # Blocco 5 (proposta §6, §1): meta di default di index.html = home italiana;
    # JSON-LD di sito senza il vecchio posizionamento; niente tag dell'icona
    # touch (iOS cerca da solo il file alla radice, che resta in public/).
    assert_contains("index.html", "<title>Canali di vendita, sedi ed eventi USA | GP & Partners</title>")
    # Fase 4 (testi di Marketing del 14/12/2026, punto 1): description nuova della home.
    assert_contains("index.html", "Aiutiamo le aziende italiane ed europee a entrare nel mercato USA: vendite, sede produttiva, ufficio, eventi e project management contract. Scrivici.")
    index_html = read("index.html")
    for stale in ("USA Market Entry Partner operativo", "pipeline commerciale reale", "Temporary Export Manager", "touch-icon"):
        assert stale not in index_html, f"index.html must not contain: {stale}"
    assert any((ROOT / "public").glob("*-touch-icon.png")), "the touch icon file must stay at the site root"
    assert_contains("src/lib/siteJsonLd.js", "export function buildSiteJsonLd")
    assert_contains("scripts/generate_seo_html.mjs", "withSiteJsonLd")

    # Home riposizionata (blocco 1, proposta §6): title approvato.
    assert_contains("src/lib/coreMeta.js", "Canali di vendita, sedi ed eventi USA | GP & Partners")
    assert_contains("src/lib/coreMeta.js", "US Sales Channels, Sites, Offices & Events | GP & Partners")
    assert_contains("index.html", "structured-data-site")
    assert_contains("index.html", "classList.add('js')")
    assert_contains("src/index.css", "html.js .seo-static-fallback")
    assert_contains("src/App.jsx", "/buyer-readiness-usa")

    robots = read("public/robots.txt")
    for agent in ("GPTBot", "OAI-SearchBot", "ClaudeBot", "Claude-User", "PerplexityBot", "Perplexity-User"):
        assert f"User-agent: {agent}\nAllow: /" in robots, f"robots.txt must allow AI crawler: {agent}"
    assert "Disallow: /" not in robots, "robots.txt must not disallow any crawler (GEO policy 2026-07-03)"

    # Blocco 3 (proposta §4bis.4): llms.txt elenca le 6 aree (URL IT ed EN) e
    # nessuna delle URL città rediretta.
    llms = read("public/llms.txt")
    for it_path, en_path in AREA_URLS:
        for path in (it_path, en_path):
            assert re.search(rf"https://gianlucapiazza\.com{re.escape(path)}(?![\w/-])", llms), f"llms.txt must list market area page: {path}"
    for source in CITY_REDIRECTS:
        assert not re.search(rf"https://gianlucapiazza\.com{re.escape(source)}(?![\w/-])", llms), f"llms.txt must not list redirected city page: {source}"

    for needle in ("renderHomeFallback", "buildCorePageHtml"):
        assert_contains("scripts/generate_seo_html.mjs", needle)
    assert_contains("src/pages/seo/seoPageData.js", "buyerReadinessUsa")
    assert_contains("src/pages/seo/seoPageData.js", "Il problema non è trovare un buyer. È arrivare pronto quando risponde.")
    # Blocco 5 (proposta §6): title delle guide e delle pagine settore; un solo
    # builder del JSON-LD per la pagina React e per l'HTML statico.
    for title in ("Ricerca distributori USA | GP & Partners", "US Distributor Search | GP & Partners",
                  "Retail partnership USA | GP & Partners", "US Retail Partnerships | GP & Partners",
                  "Buyer readiness USA: checklist | GP & Partners", "Buyer Readiness USA: Checklist | GP & Partners",
                  "Agente o distributore negli USA | GP & Partners", "Agent vs Distributor in the USA | GP & Partners",
                  "Food, beverage e vino negli USA | GP & Partners", "Food, Beverage & Wine in the USA | GP & Partners",
                  "Moda e design negli USA | GP & Partners", "Fashion and Design in the USA | GP & Partners"):
        assert_contains("src/pages/seo/seoPageData.js", title)
    assert_contains("src/pages/seo/seoPageData.js", "export function buildSeoPageJsonLd")
    assert_contains("src/pages/seo/SeoLandingPage.jsx", "buildSeoPageJsonLd(page, language, t)")
    assert_contains("scripts/generate_seo_html.mjs", "buildSeoPageJsonLd(page, lang, translations[lang])")
    # Blocco 2 (proposta §3, §3.5, §5.1, §6): quattro pagine servizio con slug
    # per lingua, indice Servizi rivisto, pagine unite nel servizio 1 tolte.
    seo_data = read("src/pages/seo/seoPageData.js")
    for key in ("usaMarketEntryItalianCompanies", "businessDevelopmentUsa", "vendereProdottiItalianiUsa", "temporaryExportManagerUsa"):
        assert key not in seo_data, f"merged page must be removed from seoPageData.js: {key}"
    service_data = read("src/pages/services/servicePageData.js")
    for needle in ("Un canale di vendita USA, offline e online", "A US sales channel, offline and online",
                   "Aprire una sede produttiva negli USA", "Opening a production site in the US",
                   "Aprire un ufficio commerciale negli USA", "Opening a US commercial office",
                   "Eventi di alto livello, aziendali e pubblici, negli USA", "High-level corporate and public events in the US",
                   # Blocco 9: quinta pagina servizio (testi di Marketing del 14/12/2026).
                   "h1: 'Project Management Contract e Furniture'", "h1: 'Project Management Contract & Furniture'",
                   "buildServicePageJsonLd"):
        assert needle in service_data, f"servicePageData.js must contain: {needle}"
    assert_contains("src/App.jsx", "SERVICE_ROUTES")
    assert_contains("src/lib/coreMeta.js", "Servizi USA: canale, sede, ufficio, eventi | GP & Partners")
    assert_contains("src/lib/coreMeta.js", "Services: US Channel, Site, Office, Events | GP & Partners")
    app = read("src/App.jsx")
    for component in ("MarketResearch", "UsaMarketEntryItalianCompanies", "BusinessDevelopmentUsa", "TemporaryExportManagerUsa", "VendereProdottiItalianiUsa"):
        assert f"<{component}" not in app, f"merged page must not be routed in App.jsx: {component}"
        assert not (ROOT / "src/pages" / f"{component}.jsx").exists() and not (ROOT / "src/pages/seo" / f"{component}.jsx").exists(), f"merged page file must be removed: {component}"
    assert_contains("src/components/shared/analyticsEvents.js", "'download_checklist'")
    assert_contains("src/components/shared/analyticsEvents.js", "'book_call'")
    assert_contains("src/components/shared/analyticsEvents.js", "'landing_cta_click'")
    assert_contains("src/components/shared/analyticsEvents.js", "'landing_scroll_75'")
    assert_contains("src/components/shared/analyticsEvents.js", "'form_submit'")
    assert_contains("src/components/shared/analyticsEvents.js", "'click_linkedin'")
    assert_contains("src/pages/seo/SeoLandingPage.jsx", "ANALYTICS_EVENTS.DOWNLOAD_CHECKLIST")
    assert_contains("src/pages/seo/SeoLandingPage.jsx", "ANALYTICS_EVENTS.BOOK_CALL")
    assert_contains("src/pages/seo/SeoLandingPage.jsx", "ANALYTICS_EVENTS.LANDING_CTA_CLICK")
    assert_contains("src/App.jsx", "ANALYTICS_EVENTS.LANDING_SCROLL_75")
    # Il modulo contatti è un componente unico, usato da /contact e dalla
    # sezione #contatto della home (blocco 1, cta-home.md): gli eventi stanno lì.
    assert_contains("src/components/shared/ContactForm.jsx", "ANALYTICS_EVENTS.FORM_SUBMIT")
    for page in ("src/pages/Contact.jsx", "src/pages/Home.jsx"):
        assert_contains(page, "<ContactForm")
    phone_haystack = (
        read("src/translations.js")
        + read("src/pages/Contact.jsx")
        + read("src/components/shared/ContactForm.jsx")
        + read("scripts/generate_seo_html.mjs")
    )
    for phone in ("337 303431", "548-0002", "tel:"):
        assert phone not in phone_haystack, f"phone reference must stay removed: {phone}"
    assert_contains("src/components/shared/SocialLinks.jsx", "ANALYTICS_EVENTS.CLICK_LINKEDIN")

    # Il footer elenca le 6 aree di mercato al posto delle 12 città (blocco 1, proposta §2.3 H9).
    assert_contains("src/components/Layout.jsx", "MARKET_AREAS")
    # Blocco 3 (proposta §4bis): 6 pagine area con slug per lingua al posto
    # delle 12 pagine città, che non esistono più (301 in vercel.json).
    assert_contains("src/App.jsx", "AREA_ROUTES")
    assert_contains("scripts/generate_seo_html.mjs", "buildMarketAreaPageHtml")
    for removed in ("MarketLandingPage.jsx", "marketLandingData.js", "marketRoutes.js"):
        assert not (ROOT / "src/pages/markets" / removed).exists(), f"city page file must be removed: {removed}"
    site_links = read("src/lib/siteLinks.js")
    for it_path, en_path in AREA_URLS:
        assert f"it: '{it_path}', en: '{en_path}'" in site_links, f"MARKET_AREAS must pair {it_path} with {en_path}"
    assert "...MARKET_AREAS" in site_links, "LOCALIZED_PAGES must include MARKET_AREAS (hreflang and language switch)"
    area_data = read("src/pages/markets/marketAreaData.js")
    for h1 in AREA_H1:
        assert f'h1: "{h1}"' in area_data, f"marketAreaData.js must contain the approved H1: {h1}"
    for needle in ("buildMarketAreaJsonLd", "faqNode"):
        assert needle in area_data, f"marketAreaData.js must contain: {needle}"

    # Blocco 4 (proposta §4.3, §4ter.4, §5.1): pagina FAQ nuova (/faq, /en/faq);
    # Contatti con solo email, «Miami, Florida» e modulo, senza calendario né
    # social; titolare della privacy senza indirizzo stradale e con mail@.
    assert_contains("src/App.jsx", "path: '/faq'")
    assert_contains("scripts/generate_seo_html.mjs", "renderFaqFallback")
    assert_contains("src/lib/coreMeta.js", "FAQ: aprire una presenza negli USA | GP & Partners")
    assert_contains("src/lib/coreMeta.js", "FAQ: Opening a Presence in the US | GP & Partners")
    assert not (ROOT / "src/lib/bookingLink.js").exists(), "booking calendar module must stay removed"
    for relative in ("src/pages/Contact.jsx", "src/components/shared/ContactForm.jsx", "src/components/shared/ConversionTracker.jsx"):
        text = read(relative)
        for needle in ("BOOKING_URL", "withBooking", "SocialLinks", "founderLinkedIn"):
            assert needle not in text, f"{relative} must not contain {needle} (Contact: email, Miami, form only)"
    # Controllo generico, senza ripetere qui il vecchio indirizzo: niente
    # numero civico + via, niente Stato + CAP USA; in tutti questi file una
    # sola email del dominio, quella di CONTACT_EMAIL (src/lib/siteLinks.js).
    street_address = re.compile(r"\b\d{2,5} [A-Z][a-z]+ (?:Cir|St|Ave|Blvd|Rd|Dr|Ln|Way|Ct)\b|\b[A-Z]{2} \d{5}\b")
    domain_emails = set()
    for relative in ("src/lib/siteLinks.js", "src/translations.js", "src/pages/Contact.jsx", "src/pages/Privacy.jsx",
                     "scripts/generate_seo_html.mjs", "public/llms.txt"):
        text = read(relative)
        match = street_address.search(text)
        assert not match, f"{relative} must not contain a street address: {match.group(0) if match else ''}"
        domain_emails |= set(re.findall(r"[\w.+-]+@gianlucapiazza\.com", text))
    assert len(domain_emails) == 1, f"the site must use one contact email only (CONTACT_EMAIL), found {len(domain_emails)}"

    lead_magnet = ROOT / "public/lead-magnets/buyer-distributor-readiness-checklist.md"
    assert lead_magnet.exists(), "lead magnet checklist source must exist"
    checklist = lead_magnet.read_text(encoding="utf-8")
    assert "Scoring" in checklist
    assert "Buyer/Distributor Readiness" in checklist

    lead_magnet_pdf = ROOT / "public/lead-magnets/buyer-distributor-readiness-checklist.pdf"
    assert lead_magnet_pdf.exists(), "branded lead magnet PDF must exist (scripts/generate_lead_magnet_pdf.py)"
    assert lead_magnet_pdf.stat().st_size > 50_000, "lead magnet PDF looks truncated"
    # Blocco 7, punto 6: anche il testo del PDF, non solo presenza e dimensione.
    validate_lead_magnet_pdf(lead_magnet_pdf)
    assert_contains("src/pages/seo/seoPageData.js", "buyer-distributor-readiness-checklist.pdf")

    queue_path = ROOT / "content/editorial/gp-partners-linkedin-queue.json"
    assert queue_path.exists(), "LinkedIn editorial queue must exist"
    queue = json.loads(queue_path.read_text(encoding="utf-8"))
    assert len(queue["posts"]) >= 10, "editorial queue must contain at least 10 LinkedIn posts"
    assert all(post.get("landing") for post in queue["posts"]), "each post must have a landing destination"

    comment_strategy = ROOT / "content/editorial/daily-comment-strategy.json"
    assert comment_strategy.exists(), "daily comment strategy must exist"
    strategy = json.loads(comment_strategy.read_text(encoding="utf-8"))
    assert len(strategy["daily_targets"]) >= 5

    validate_redirects()
    validate_dist_meta()
    print("marketing execution validation passed")



# Blocco 5: un solo elenco dei termini vietati, condiviso con
# scripts/check_seo_dist.mjs (che fa anche il grep senza distinzione tra
# maiuscole e minuscole su src/, public/, scripts/ e dist/). Qui, come prima:
# parola intera, maiuscole comprese, su pagine costruite e file llms.
_FORBIDDEN = json.loads((ROOT / "scripts/forbidden-terms.json").read_text(encoding="utf-8"))
CLIENT_NAMES = tuple(_FORBIDDEN["names"] + _FORBIDDEN["references"] + _FORBIDDEN["phrases"] + _FORBIDDEN["manualReview"])
# Nel PDF come nel grep di check_seo_dist.mjs: senza distinzione tra maiuscole e
# minuscole; i termini di «manualReview» come nelle pagine (parola intera, con
# la maiuscola). «phrases» comprende la vecchia CTA della checklist.
PDF_FORBIDDEN = tuple(_FORBIDDEN["names"] + _FORBIDDEN["references"] + _FORBIDDEN["phrases"])
PDF_FORBIDDEN_WORDS = tuple(_FORBIDDEN["manualReview"])
# Frasi che il testo estratto deve contenere: se mancano, l'estrazione non ha
# funzionato e l'assenza dei termini vietati non dimostrerebbe nulla.
PDF_ANCHORS = ("Buyer/Distributor", "Readiness Checklist", "gianlucapiazza.com")
# Blocco 8, punto 5: ogni pagina. Il piè di pagina del generatore
# (scripts/generate_lead_magnet_pdf.py) scrive «gianlucapiazza.com · n/N»:
# N è il numero di pagine atteso, stampato dal PDF stesso quando è stato
# generato. Una copia con la sola prima pagina dice ancora «1/3».
PDF_FOOTER = re.compile(r"gianlucapiazza\.com\s*·\s*(\d+)\s*/\s*(\d+)")
PDF_RUNNING_TITLE = "GP & Partners — Buyer/Distributor Readiness Checklist"
# Lettere minime di una pagina qualunque, piè di pagina escluso: sotto, la
# pagina è vuota o illeggibile.
PDF_MIN_PAGE_LETTERS = 100
# Blocco 8b, punto 3: il testo atteso di ogni pagina del PDF attuale. Per ogni
# pagina, nell'ordine:
#   - min_letters: lettere minime, piè di pagina e titolo corrente esclusi.
#     Circa l'85% di quelle del PDF attuale (874, 799 e 477, uguali con
#     pdftotext e con la lettura in Python): una pagina quasi vuota con il piè
#     di pagina intatto non passa;
#   - phrases: frasi di controllo, all'inizio, a metà e in fondo alla pagina,
#     che devono esserci tutte (spazi normalizzati). Ognuna sta su una riga del
#     PDF, così le due letture le estraggono uguali.
# Se il PDF viene rigenerato con un'altra impaginazione, questa tabella va
# aggiornata insieme al PDF.
PDF_PAGES = (
    {
        "min_letters": 740,
        "phrases": ("Buyer/Distributor Readiness Checklist", "Prodotto e categoria",
                    "Sai spiegare in 20 secondi", "Canale e partner",
                    "Hai una lista corta di canali prioritari"),
    },
    {
        "min_letters": 675,
        "phrases": ("Prezzo, margini e operatività", "Il pricing regge margini USA",
                    "Materiali buyer-ready", "Follow-up e misurazione",
                    "scalare il mercato USA", "Totale"),
    },
    {
        "min_letters": 400,
        "phrases": ("Come leggere il tuo punteggio", "Non iniziare outreach",
                    "Trasforma il tuo score in un piano operativo", "Storia dei contatti USA",
                    "Parliamo del tuo progetto"),
    },
)


# ── Testo del PDF (blocco 7, punto 6) ────────────────────────────────────────
# pdftotext (poppler-utils) se c'è; altrimenti una lettura in Python dei flussi
# di testo: oggetti del file (anche dentro gli /ObjStm), flussi FlateDecode,
# operatori di testo (Tf, Tj, TJ, ', ") decodificati con le CMap /ToUnicode dei
# font, Form XObject compresi. Basta per i PDF di Chromium (Playwright), che
# disegnano ogni riga in un blocco BT…ET, con gli spazi come glifi.
# Se nessuno dei due legge il testo, il controllo fallisce con un messaggio chiaro.

_PDF_WS = b" \t\r\n\f\x00"
_PDF_DELIM = b"()<>[]{}/%"
_PDF_REF = re.compile(rb"\s+(\d+)\s+R(?=[\s()<>\[\]{}/%]|$)")
_PDF_OBJ = re.compile(rb"(\d+)\s+(\d+)\s+obj\b")
_PDF_LENGTH = re.compile(rb"/Length\s+(\d+)\b(?!\s+\d+\s+R\b)")
_PDF_EI = re.compile(rb"\sEI(?=[\s/]|$)")


class _PdfRef(tuple):
    """Riferimento indiretto «n g R»."""


class _PdfName(str):
    """Nome PDF, per esempio /Font."""


class _PdfOp(str):
    """Parola chiave: operatore di un flusso di contenuto, true, false, null."""


def _pdf_skip(buf: bytes, i: int) -> int:
    n = len(buf)
    while i < n:
        if buf[i] in _PDF_WS:
            i += 1
        elif buf[i] == 0x25:  # commento fino a fine riga
            while i < n and buf[i] not in b"\r\n":
                i += 1
        else:
            break
    return i


def _pdf_literal(buf: bytes, i: int) -> tuple[bytes, int]:
    escapes = {0x6E: 0x0A, 0x72: 0x0D, 0x74: 0x09, 0x62: 0x08, 0x66: 0x0C}
    out = bytearray()
    depth = 0
    i += 1
    n = len(buf)
    while i < n:
        c = buf[i]
        if c == 0x5C:  # barra rovesciata
            i += 1
            if i >= n:
                break
            e = buf[i]
            if e in escapes:
                out.append(escapes[e])
                i += 1
            elif 0x30 <= e <= 0x37:
                j = i
                while j < n and j < i + 3 and 0x30 <= buf[j] <= 0x37:
                    j += 1
                out.append(int(buf[i:j], 8) & 0xFF)
                i = j
            elif e in b"\r\n":
                i += 2 if buf[i:i + 2] == b"\r\n" else 1
            else:
                out.append(e)
                i += 1
        elif c == 0x28:
            depth += 1
            out.append(c)
            i += 1
        elif c == 0x29:
            if depth == 0:
                return bytes(out), i + 1
            depth -= 1
            out.append(c)
            i += 1
        else:
            out.append(c)
            i += 1
    return bytes(out), i


def _pdf_parse(buf: bytes, i: int):
    """Un oggetto PDF a partire da buf[i]: (valore, indice dopo il valore)."""
    i = _pdf_skip(buf, i)
    if i >= len(buf):
        raise ValueError("unexpected end of PDF data")
    if buf.startswith(b"<<", i):
        out = {}
        i += 2
        while True:
            i = _pdf_skip(buf, i)
            if i >= len(buf):
                raise ValueError("unterminated PDF dictionary")
            if buf.startswith(b">>", i):
                return out, i + 2
            key, i = _pdf_parse(buf, i)
            value, i = _pdf_parse(buf, i)
            out[key] = value
    c = buf[i]
    if c == 0x5B:  # [
        out = []
        i += 1
        while True:
            i = _pdf_skip(buf, i)
            if i >= len(buf):
                raise ValueError("unterminated PDF array")
            if buf[i] == 0x5D:
                return out, i + 1
            value, i = _pdf_parse(buf, i)
            out.append(value)
    if c == 0x28:  # (
        return _pdf_literal(buf, i)
    if c == 0x3C:  # < stringa esadecimale
        j = buf.index(b">", i)
        digits = bytes(b for b in buf[i + 1:j] if b not in _PDF_WS)
        if len(digits) % 2:
            digits += b"0"
        return bytes.fromhex(digits.decode("ascii")), j + 1
    j = i + 1 if c == 0x2F else i
    while j < len(buf) and buf[j] not in _PDF_WS and buf[j] not in _PDF_DELIM:
        j += 1
    if c == 0x2F:  # /Nome
        return _PdfName(buf[i + 1:j].decode("latin-1")), j
    if j == i:  # delimitatore isolato (per esempio «}»): lo si salta
        return _PdfOp(chr(c)), i + 1
    token = buf[i:j]
    try:
        number = float(token) if b"." in token else int(token)
    except ValueError:
        return _PdfOp(token.decode("latin-1")), j
    ref = _PDF_REF.match(buf, j) if isinstance(number, int) else None
    if ref:
        return _PdfRef((number, int(ref.group(1)))), ref.end()
    return number, j


def _pdf_inflate(head, raw: bytes):
    filters = head.get("Filter") if isinstance(head, dict) else None
    filters = [filters] if isinstance(filters, str) else list(filters or [])
    for name in filters:
        if name not in ("FlateDecode", "Fl"):
            return None  # filtri delle immagini: non servono per il testo
        raw = zlib.decompressobj().decompress(raw)
    return raw


def _pdf_objects(data: bytes) -> dict:
    """numero dell'oggetto -> (valore, dati del flusso già decompressi o None)."""
    objects: dict = {}
    pos = 0
    while True:
        m = _PDF_OBJ.search(data, pos)
        if not m:
            break
        start = m.end()
        stream_at = data.find(b"stream", start)
        end_at = data.find(b"endobj", start)
        if stream_at != -1 and (end_at == -1 or stream_at < end_at):
            head, _ = _pdf_parse(data[start:stream_at], 0)
            body = stream_at + len(b"stream")
            body += 2 if data[body:body + 2] == b"\r\n" else 1
            length = _PDF_LENGTH.search(data, start, stream_at)
            stop = body + int(length.group(1)) if length else data.find(b"endstream", body)
            objects[int(m.group(1))] = (head, _pdf_inflate(head, data[body:stop]))
            end_at = data.find(b"endobj", stop)
        else:
            if end_at == -1:
                break
            try:
                objects[int(m.group(1))] = (_pdf_parse(data[start:end_at], 0)[0], None)
            except ValueError:
                pass
        pos = end_at + len(b"endobj") if end_at != -1 else len(data)
    # Oggetti compressi negli /ObjStm (PDF 1.5).
    for head, stream in list(objects.values()):
        if isinstance(head, dict) and head.get("Type") == "ObjStm" and stream:
            first = int(head["First"])
            numbers = [int(x) for x in stream[:first].split()]
            for k in range(0, len(numbers) - 1, 2):
                objects.setdefault(numbers[k], (_pdf_parse(stream, first + numbers[k + 1])[0], None))
    return objects


def _pdf_cmap(stream: bytes) -> tuple[dict, list]:
    """CMap /ToUnicode: codice (byte) -> testo, e lunghezze dei codici."""
    def utf16(hex_digits: bytes) -> str:
        return bytes.fromhex(hex_digits.decode("ascii")).decode("utf-16-be", "replace")

    mapping: dict = {}
    lengths = set()
    for block in re.findall(rb"begincodespacerange(.*?)endcodespacerange", stream, re.S):
        for low in re.findall(rb"<([0-9A-Fa-f]+)>\s*<[0-9A-Fa-f]+>", block):
            lengths.add(len(low) // 2)
    for block in re.findall(rb"beginbfchar(.*?)endbfchar", stream, re.S):
        for src, dst in re.findall(rb"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]*)>", block):
            mapping[bytes.fromhex(src.decode("ascii"))] = utf16(dst)
            lengths.add(len(src) // 2)
    for block in re.findall(rb"beginbfrange(.*?)endbfrange", stream, re.S):
        for low, high, dst in re.findall(rb"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(<[0-9A-Fa-f]*>|\[[^\]]*\])", block):
            first, last, width = int(low, 16), int(high, 16), len(low) // 2
            lengths.add(width)
            if dst.startswith(b"["):
                for k, target in enumerate(re.findall(rb"<([0-9A-Fa-f]*)>", dst)):
                    mapping[(first + k).to_bytes(width, "big")] = utf16(target)
            else:
                base = bytes.fromhex(dst[1:-1].decode("ascii"))
                for k in range(last - first + 1):
                    value = (int.from_bytes(base, "big") + k).to_bytes(len(base), "big")
                    mapping[(first + k).to_bytes(width, "big")] = value.decode("utf-16-be", "replace")
    return mapping, sorted(lengths or {1}, reverse=True)


def _pdf_page_text(objects: dict, content: bytes, resources, out: list, depth: int = 0) -> None:
    def resolve(value):
        seen = 0
        while isinstance(value, _PdfRef) and seen < 32:
            value = objects.get(value[0], (None, None))[0]
            seen += 1
        return value

    resources = resolve(resources) or {}
    fonts = resolve(resources.get("Font")) or {}
    xobjects = resolve(resources.get("XObject")) or {}
    decoders: dict = {}

    def decoder(name):
        if name not in decoders:
            font = resolve(fonts.get(name)) or {}
            unicode_ref = font.get("ToUnicode")
            stream = objects.get(unicode_ref[0], (None, None))[1] if isinstance(unicode_ref, _PdfRef) else None
            if stream:
                decoders[name] = (*_pdf_cmap(stream), True)
            else:  # senza ToUnicode: font semplice letto come Latin-1, Type0 illeggibile
                decoders[name] = ({}, [2] if font.get("Subtype") == "Type0" else [1], font.get("Subtype") != "Type0")
        return decoders[name]

    def decode(raw: bytes, font) -> str:
        mapping, lengths, readable = font
        text = []
        i = 0
        while i < len(raw):
            for width in lengths:
                if raw[i:i + width] in mapping:
                    text.append(mapping[raw[i:i + width]])
                    i += width
                    break
            else:
                width = lengths[-1]
                text.append(raw[i:i + width].decode("latin-1") if readable and width == 1 else "�")
                i += width
        return "".join(text)

    font = ({}, [1], True)
    operands: list = []
    last_y = None
    i = 0
    while True:
        i = _pdf_skip(content, i)
        if i >= len(content):
            break
        value, i = _pdf_parse(content, i)
        if not isinstance(value, _PdfOp):
            operands.append(value)
            continue
        if value == "BT":
            out.append("\n")
            last_y = None
        elif value == "ET":
            out.append("\n")
        elif value == "Tf" and len(operands) >= 2:
            font = decoder(operands[-2])
        elif value in ("Tj", "'", '"') and operands and isinstance(operands[-1], bytes):
            if value != "Tj":
                out.append("\n")
            out.append(decode(operands[-1], font))
        elif value == "TJ" and operands and isinstance(operands[-1], list):
            for item in operands[-1]:
                if isinstance(item, bytes):
                    out.append(decode(item, font))
                elif isinstance(item, (int, float)) and item < -250:
                    out.append(" ")
        elif value in ("Td", "TD") and len(operands) >= 2 and operands[-1] != 0:
            out.append("\n")
        elif value == "T*":
            out.append("\n")
        elif value == "Tm" and len(operands) >= 6:
            if last_y is not None and operands[-1] != last_y:
                out.append("\n")
            last_y = operands[-1]
        elif value == "Do" and operands and isinstance(operands[-1], str) and depth < 8:
            ref = xobjects.get(operands[-1])
            head, stream = objects.get(ref[0], (None, None)) if isinstance(ref, _PdfRef) else (None, None)
            if isinstance(head, dict) and head.get("Subtype") == "Form" and stream:
                _pdf_page_text(objects, stream, head.get("Resources") or resources, out, depth + 1)
        elif value == "ID":  # immagine in linea: dati binari fino a EI
            end = _PDF_EI.search(content, i)
            i = end.end() if end else len(content)
        operands.clear()


def pdf_text_python(data: bytes) -> str:
    """Testo di un PDF letto in Python (vedi sopra); ValueError se non è un PDF leggibile."""
    if not data.startswith(b"%PDF-"):
        raise ValueError("not a PDF file")
    objects = _pdf_objects(data)

    def resolve(value):
        while isinstance(value, _PdfRef):
            value = objects.get(value[0], (None, None))[0]
        return value

    pages: list = []

    def walk(node, inherited, depth=0):
        node = resolve(node)
        if not isinstance(node, dict) or depth > 32:
            return
        resources = node.get("Resources", inherited)
        if node.get("Type") == "Pages" or "Kids" in node:
            for kid in resolve(node.get("Kids")) or []:
                walk(kid, resources, depth + 1)
        else:
            pages.append((node, resources))

    catalogs = [head for head, _ in objects.values() if isinstance(head, dict) and head.get("Type") == "Catalog"]
    if catalogs:
        walk(catalogs[0].get("Pages"), None)
    if not pages:  # senza catalogo leggibile: le pagine nell'ordine del file
        pages = [(head, head.get("Resources")) for _, (head, _) in sorted(objects.items())
                 if isinstance(head, dict) and head.get("Type") == "Page"]
    if not pages:
        raise ValueError("no pages found")
    out: list = []
    for page, resources in pages:
        contents = resolve(page.get("Contents"))
        refs = contents if isinstance(contents, list) else [page.get("Contents")]
        streams = [objects.get(ref[0], (None, None))[1] for ref in refs if isinstance(ref, _PdfRef)]
        content = b"\n".join(stream for stream in streams if stream)
        _pdf_page_text(objects, content, resources, out)
        out.append("\n\f")
    return "".join(out)


def pdf_page_count(data: bytes) -> int:
    """Pagine dichiarate dal PDF: foglie dell'albero delle pagine, che deve
    coincidere con il /Count della radice. AssertionError se non si legge."""
    if not data.startswith(b"%PDF-"):
        raise AssertionError("not a PDF file")
    objects = _pdf_objects(data)

    def resolve(value):
        seen = 0
        while isinstance(value, _PdfRef) and seen < 32:
            value = objects.get(value[0], (None, None))[0]
            seen += 1
        return value

    catalogs = [head for head, _ in objects.values() if isinstance(head, dict) and head.get("Type") == "Catalog"]
    assert catalogs, "no document catalog found"
    root = resolve(catalogs[0].get("Pages"))
    assert isinstance(root, dict), "no page tree found"

    def leaves(node, depth=0) -> int:
        node = resolve(node)
        assert isinstance(node, dict) and depth <= 32, "unreadable page tree"
        if node.get("Type") == "Pages" or "Kids" in node:
            return sum(leaves(kid, depth + 1) for kid in resolve(node.get("Kids")) or [])
        return 1

    found = leaves(root)
    declared = root.get("Count")
    assert declared == found, f"page tree inconsistent: /Count {declared}, {found} pages found"
    return found


def pdf_pages(text: str) -> list[str]:
    """Testo di ogni pagina: pdftotext e la lettura in Python chiudono ogni
    pagina con un form feed; una pagina vuota resta una stringa vuota."""
    body = text.rstrip(" \t\r\n")
    if body.endswith("\f"):
        body = body[:-1]
    return body.split("\f") if body else []


def pdf_text(pdf: Path) -> tuple[str, str]:
    """(testo, strumento): pdftotext se c'è, altrimenti la lettura in Python."""
    problems = []
    tool = shutil.which("pdftotext")
    if tool:
        result = subprocess.run([tool, "-enc", "UTF-8", str(pdf), "-"], capture_output=True, check=False)
        if result.returncode == 0:
            return result.stdout.decode("utf-8", "replace"), "pdftotext"
        problems.append(f"pdftotext exit {result.returncode}: {result.stderr.decode('utf-8', 'replace').strip()[:200]}")
    else:
        problems.append("pdftotext not found")
    try:
        return pdf_text_python(pdf.read_bytes()), "python"
    except Exception as error:  # qualunque errore di lettura: messaggio unico sotto
        problems.append(f"Python reader failed: {error}")
    raise AssertionError(
        f"{pdf.name}: cannot extract the PDF text, so forbidden terms cannot be checked "
        f"({'; '.join(problems)}). Install poppler-utils (pdftotext) and run the validator again."
    )


def validate_lead_magnet_pdf(pdf: Path, text_source=pdf_text) -> str:
    """Blocco 7, punto 6: nel testo del PDF nessun termine vietato (scripts/forbidden-terms.json),
    compresa la vecchia CTA della checklist. Blocco 8, punto 5: prima, ogni
    pagina: tutte estratte, nell'ordine, ciascuna con testo leggibile, e tante
    quante ne dice il piè di pagina. Blocco 8b, punto 3: ogni pagina con il suo
    testo atteso (PDF_PAGES: lettere minime e frasi di controllo).
    Restituisce lo strumento usato."""
    text, tool = text_source(pdf)
    try:
        declared = pdf_page_count(pdf.read_bytes())
    except Exception as error:  # struttura illeggibile: il PDF non si può controllare
        raise AssertionError(f"{pdf.name}: cannot read the page tree ({error}), so the pages cannot be checked") from error
    pages = pdf_pages(text)
    assert len(pages) == declared, (
        f"{pdf.name}: text extracted with {tool} has {len(pages)} pages, the PDF declares {declared}: "
        f"some pages were not extracted"
    )
    for number, page in enumerate(pages, start=1):
        footers = PDF_FOOTER.findall(page)
        assert footers, f"{pdf.name}: page {number} has no footer «gianlucapiazza.com · n/N» (text extracted with {tool})"
        expected = int(footers[-1][1])
        assert (int(footers[-1][0]), expected) == (number, declared), (
            f"{pdf.name}: page {number} of {declared} says {footers[-1][0]}/{expected}: "
            f"the PDF is truncated, padded or out of order (expected {expected} pages)"
        )
    assert declared == len(PDF_PAGES), (
        f"{pdf.name}: the PDF has {declared} pages, the expected text (PDF_PAGES in this validator) describes "
        f"{len(PDF_PAGES)}: if the PDF was regenerated on purpose, update PDF_PAGES"
    )
    for number, (page, expect) in enumerate(zip(pages, PDF_PAGES), start=1):
        content = PDF_FOOTER.sub(" ", page).replace(PDF_RUNNING_TITLE, " ")
        letters = sum(ch.isalpha() for ch in content)
        unreadable = page.count("�")
        minimum = max(PDF_MIN_PAGE_LETTERS, expect["min_letters"])
        assert letters >= minimum and unreadable == 0, (
            f"{pdf.name}: page {number} is empty or unreadable with {tool} "
            f"({letters} letters besides the footer, at least {minimum} expected; {unreadable} undecoded glyphs)"
        )
        flat_page = " ".join(content.split()).replace(PDF_RUNNING_TITLE, " ")
        missing = [phrase for phrase in expect["phrases"] if phrase not in flat_page]
        assert not missing, (
            f"{pdf.name}: page {number} does not contain its expected text with {tool} (missing {missing}): "
            f"the page is incomplete or out of place; if the PDF was regenerated on purpose, update PDF_PAGES"
        )
    flat = " ".join(text.split())
    missing = [anchor for anchor in PDF_ANCHORS if anchor not in flat]
    assert not missing, (
        f"{pdf.name}: text extracted with {tool} is not readable (missing {missing}), so forbidden "
        f"terms cannot be checked. Install poppler-utils (pdftotext) and run the validator again."
    )
    lowered = flat.lower()
    found = [term for term in PDF_FORBIDDEN if term.lower() in lowered]
    found += [term for term in PDF_FORBIDDEN_WORDS if re.search(rf"\b{re.escape(term)}\b", flat)]
    assert not found, f"{pdf.name} (text extracted with {tool}) contains forbidden terms: {found}"
    return tool

# Blocco 2 (proposta §5.1): pagine unite nel servizio 1 e tolte con un 301.
MERGED_PAGES = (
    "/usa-market-entry-italian-companies",
    "/business-development-usa",
    "/temporary-export-manager-usa",
    "/vendere-prodotti-italiani-usa",
    "/market-research",
)
SERVICE_1 = {"it": "/services/canale-di-vendita-usa", "en": "/en/services/us-sales-channel"}
SERVICE_URLS = (
    "/services/canale-di-vendita-usa", "/en/services/us-sales-channel",
    "/services/sede-produttiva-usa", "/en/services/us-production-site",
    "/services/ufficio-commerciale-usa", "/en/services/us-commercial-office",
    "/services/eventi-usa", "/en/services/us-events",
    # Blocco 9: stesso slug nelle due lingue.
    "/services/project-management-contract-furniture", "/en/services/project-management-contract-furniture",
)

# Blocco 3 (proposta §4bis.1): le 6 aree, coppie IT/EN, e gli H1 approvati.
AREA_URLS = (
    ("/mercati/florida", "/en/markets/florida"),
    ("/mercati/texas", "/en/markets/texas"),
    ("/mercati/california", "/en/markets/california"),
    ("/mercati/tri-state", "/en/markets/tri-state"),
    ("/mercati/nevada", "/en/markets/nevada"),
    ("/mercati/caraibi", "/en/markets/caribbean"),
)
AREA_H1 = (
    "Aprire in Florida", "Opening in Florida",
    "Aprire in Texas", "Opening in Texas",
    "Aprire in California", "Opening in California",
    "Aprire nella Tri-State area", "Opening in the Tri-State area",
    "Aprire in Nevada", "Opening in Nevada",
    # Fase 4 (testi di Marketing del 14/12/2026, punto 5): H1 corto.
    "Area Caraibi",
    "Caribbean area",
)
# Blocco 3 (proposta §4bis.4): 23 redirect 301 delle pagine città, una sola
# tappa. /mercati/caraibi resta (pagina IT dell'area Caraibi).
CITY_REDIRECTS = {
    "/mercati/miami": "/mercati/florida", "/en/mercati/miami": "/en/markets/florida",
    "/mercati/new-york": "/mercati/tri-state", "/en/mercati/new-york": "/en/markets/tri-state",
    "/mercati/los-angeles": "/mercati/california", "/en/mercati/los-angeles": "/en/markets/california",
    "/mercati/san-diego": "/mercati/california", "/en/mercati/san-diego": "/en/markets/california",
    "/mercati/silicon-valley": "/mercati/california", "/en/mercati/silicon-valley": "/en/markets/california",
    "/mercati/dallas": "/mercati/texas", "/en/mercati/dallas": "/en/markets/texas",
    "/mercati/houston": "/mercati/texas", "/en/mercati/houston": "/en/markets/texas",
    "/mercati/san-antonio": "/mercati/texas", "/en/mercati/san-antonio": "/en/markets/texas",
    "/mercati/las-vegas": "/mercati/nevada", "/en/mercati/las-vegas": "/en/markets/nevada",
    "/en/mercati/caraibi": "/en/markets/caribbean",
    "/mercati/chicago": "/services", "/en/mercati/chicago": "/en/services",
    "/mercati/boston": "/services", "/en/mercati/boston": "/en/services",
}


WWW_HOST = "www.gianlucapiazza.com"
APEX_HOST = "gianlucapiazza.com"
APEX_URL = f"https://{APEX_HOST}"


def _is_www(rule: dict) -> bool:
    return any(h.get("type") == "host" and h.get("value") == WWW_HOST for h in rule.get("has", []))


def _redirect_target(redirects: list, host: str, path: str) -> str | None:
    """URL assoluto della prima regola che risponde (ordine di vercel.json), o None."""
    for rule in redirects:
        hosts = [h.get("value") for h in rule.get("has", []) if h.get("type") == "host"]
        if hosts and host not in hosts:
            continue
        if rule["source"] == "/(.*)":
            destination = rule["destination"].replace("$1", path.lstrip("/"))
        elif rule["source"] == path:
            destination = rule["destination"]
        else:
            continue
        return destination if destination.startswith("https://") else f"https://{host}{destination}"
    return None


def validate_redirects() -> None:
    config = json.loads(read("vercel.json"))
    redirects = config.get("redirects", [])
    # Blocco 8b, punto 4: una regola senza «has» con destinazione assoluta
    # sull'apex vale per ogni host (apex e www) in un solo passaggio, se sta
    # prima della regola generica www: non ha bisogno della gemella www.
    any_host = [r for r in redirects if not r.get("has") and r["destination"].startswith(f"{APEX_URL}/")]
    apex = [r for r in redirects if not r.get("has") and r not in any_host]
    www = [r for r in redirects if _is_www(r)]
    assert len(any_host) + len(apex) + len(www) == len(redirects), "every redirect must be an apex rule (no has), a rule for any host (no has, absolute apex destination) or a www host rule"
    # Blocco 6, punto 6: il www arriva alla destinazione finale in un solo
    # passaggio. Una regola www per ogni vecchia URL, tutte prima della regola
    # generica www → apex, che resta una sola.
    generic = [r for r in www if r.get("source") == "/(.*)"]
    assert len(generic) == 1, "vercel.json must redirect www.gianlucapiazza.com to the apex with exactly one generic rule"
    rule = generic[0]
    assert rule.get("statusCode") == 301, "www redirect must be a 301 (not permanent:true, which Vercel sends as 308)"
    assert rule["destination"] == "https://gianlucapiazza.com/$1"
    generic_index = redirects.index(rule)
    www_legacy = [r for r in www if r is not rule]
    assert all(redirects.index(r) < generic_index for r in www_legacy), "www legacy rules must come before the generic www rule"
    assert all(redirects.index(r) < generic_index for r in any_host), "rules for any host must come before the generic www rule"
    any_host_sources = [r["source"] for r in any_host]
    assert len(set(any_host_sources)) == len(any_host_sources), "one rule per source for any host"
    assert not set(any_host_sources) & {r["source"] for r in apex + www_legacy}, "a source with a rule for any host must not have apex or www rules too"
    www_by_source = {r["source"]: r for r in www_legacy}
    assert len(www_by_source) == len(www_legacy), "one www rule per legacy source"
    assert set(www_by_source) == {r["source"] for r in apex}, "each legacy source needs its own www rule"
    for legacy in apex:
        twin = www_by_source[legacy["source"]]
        assert twin["destination"] == f"{APEX_URL}{legacy['destination']}", f"www{legacy['source']} must go straight to {APEX_URL}{legacy['destination']}"
        assert twin.get("statusCode") == legacy.get("statusCode") and twin.get("permanent") == legacy.get("permanent"), f"www{legacy['source']} must keep the status of the apex rule"
    # Simulazione: ogni vecchia URL, su www e su apex, arriva a una URL apex
    # che non è a sua volta rediretta (nessuna catena, nessun loop); una
    # pagina normale su www fa un solo passaggio verso la stessa pagina apex.
    probes = [(host, r["source"]) for r in apex + any_host for host in (WWW_HOST, APEX_HOST)]
    probes += [(WWW_HOST, path) for path in ("/", "/about", "/en/services", "/mercati/caraibi")]
    for host, path in probes:
        target = _redirect_target(redirects, host, path)
        assert target, f"{host}{path} must redirect"
        assert target.startswith(f"{APEX_URL}/"), f"{host}{path} must land on {APEX_URL}: {target}"
        landing = target[len(APEX_URL):]
        assert _redirect_target(redirects, APEX_HOST, landing) is None, f"{host}{path} → {target} is a chain (second hop)"
    for path in ("/", "/about", "/mercati/caraibi", "/contact"):
        assert _redirect_target(redirects, APEX_HOST, path) is None, f"{APEX_HOST}{path} must not redirect"
    # Blocco 7, punto 4: un redirect verso un file statico (per esempio
    # un'immagine rinominata) deve portare a un file che esiste in public/.
    # Se il file viene tolto, si toglie anche la regola (apex e www): il
    # vecchio URL dà 404 invece di un redirect verso un 404.
    for rule in redirects:
        target = rule["destination"].replace(APEX_URL, "", 1)
        if "$" not in target and re.search(r"\.[A-Za-z0-9]{2,5}$", target):
            assert (ROOT / "public" / target.lstrip("/")).is_file(), f"redirect {rule['source']} -> {rule['destination']}: file missing in public/"
    for old in MERGED_PAGES:
        for lang, source in (("it", old), ("en", f"/en{old}")):
            rules = [r for r in apex if r.get("source") == source]
            assert len(rules) == 1, f"vercel.json must redirect {source} exactly once"
            assert rules[0].get("destination") == SERVICE_1[lang], f"{source} must redirect to {SERVICE_1[lang]}"
            assert rules[0].get("statusCode") == 301, f"{source} redirect must be a 301 (statusCode, not permanent:true)"
    # Blocco 3: 23 redirect città, 301, una sola tappa (la destinazione non è a
    # sua volta rediretta); la pagina IT /mercati/caraibi non è rediretta.
    assert len(CITY_REDIRECTS) == 23
    sources = {r.get("source") for r in apex}
    for source, destination in CITY_REDIRECTS.items():
        rules = [r for r in apex if r.get("source") == source]
        assert len(rules) == 1, f"vercel.json must redirect {source} exactly once"
        assert rules[0].get("destination") == destination, f"{source} must redirect to {destination}"
        assert rules[0].get("statusCode") == 301, f"{source} redirect must be a 301 (statusCode, not permanent:true)"
        assert destination not in sources, f"{source} → {destination} must be a single hop"
    assert "/mercati/caraibi" not in sources, "/mercati/caraibi stays: it is the Italian Caribbean area page"
    # Blocco 4 (proposta §5.1): /contatti → /contact, 301, una sola tappa.
    rules = [r for r in apex if r.get("source") == "/contatti"]
    assert len(rules) == 1, "vercel.json must redirect /contatti exactly once"
    assert rules[0].get("destination") == "/contact", "/contatti must redirect to /contact"
    assert rules[0].get("statusCode") == 301, "/contatti redirect must be a 301 (statusCode, not permanent:true)"
    assert "/contact" not in sources, "/contatti → /contact must be a single hop"


def validate_dist_meta() -> None:
    """Title <= 60, description <= 155, no duplicate titles, no client names.

    Runs only when dist/ exists: CI builds before running this script.
    """
    dist = ROOT / "dist"
    if not dist.exists():
        print("dist/ not found: skipping built-page meta checks (run pnpm build first)")
        return
    titles: dict[str, str] = {}
    for page in sorted(dist.rglob("index.html")):
        html = page.read_text(encoding="utf-8")
        route = "/" + page.parent.relative_to(dist).as_posix()
        title = unescape(re.search(r"<title>(.*?)</title>", html, re.S).group(1))
        desc = unescape(re.search(r'<meta name="description" content="(.*?)"', html, re.S).group(1))
        assert len(title) <= 60, f"{route}: title is {len(title)} chars (max 60): {title}"
        assert len(desc) <= 155, f"{route}: description is {len(desc)} chars (max 155, proposta §6)"
        assert title not in titles, f"{route}: title duplicates {titles[title]}: {title}"
        titles[title] = route
    texts = [p.read_text(encoding="utf-8") for p in dist.rglob("*.html")]
    texts += [(dist / name).read_text(encoding="utf-8") for name in ("llms.txt", "llms-full.txt")]
    for name in CLIENT_NAMES:
        pattern = re.compile(rf"\b{re.escape(name)}\b")
        assert not any(pattern.search(text) for text in texts), f"client name must not reappear: {name}"
    # /blog resta un 404 vero (proposta §5.1): nessun link interno.
    for blocked in ("/blog",):
        assert not any(re.search(rf'href="{blocked}"|href="/en{blocked}"', text) for text in texts), f"no internal link to {blocked} (page does not exist)"
    # Blocco 4: la FAQ esiste in dist e in sitemap, in entrambe le lingue; la
    # pagina 404 porta a Servizi, FAQ e Contatti (IT ed EN).
    sitemap_text = (dist / "sitemap.xml").read_text(encoding="utf-8")
    for path in ("/faq", "/en/faq"):
        assert (dist / path.lstrip("/") / "index.html").exists(), f"FAQ page must be built: {path}"
        assert f"<loc>https://gianlucapiazza.com{path}</loc>" in sitemap_text, f"FAQ page must be in sitemap: {path}"
    not_found = (dist / "404.html").read_text(encoding="utf-8")
    for path in ("/services", "/faq", "/contact", "/en/services", "/en/faq", "/en/contact"):
        assert f'href="{path}"' in not_found, f"404 page must link to {path}"
    # Blocco 2: le pagine unite non esistono più (301) e nessuno le linka; le
    # quattro pagine servizio esistono in dist e in sitemap, in entrambe le lingue.
    sitemap = (dist / "sitemap.xml").read_text(encoding="utf-8")
    for old in MERGED_PAGES:
        for path in (old, f"/en{old}"):
            assert not (dist / path.lstrip("/") / "index.html").exists(), f"merged page must not be built: {path}"
            assert f"https://gianlucapiazza.com{path}<" not in sitemap and f'https://gianlucapiazza.com{path}"' not in sitemap, f"merged page must not be in sitemap: {path}"
            assert not any(re.search(rf'href="(https://gianlucapiazza\.com)?{re.escape(path)}"', text) for text in texts), f"no internal link to merged page {path} (301)"
            assert f"https://gianlucapiazza.com{path})" not in read("public/llms.txt"), f"llms.txt must not list merged page {path}"
    for path in SERVICE_URLS:
        assert (dist / path.lstrip("/") / "index.html").exists(), f"service page must be built: {path}"
        assert f"<loc>https://gianlucapiazza.com{path}</loc>" in sitemap, f"service page must be in sitemap: {path}"
    # Blocco 3: le URL città rediritte non sono costruite, non sono in sitemap
    # né in llms.txt / llms-full.txt, e nessuna pagina le linka; le 6 aree
    # esistono in dist e in sitemap, in entrambe le lingue.
    for path in CITY_REDIRECTS:
        url = re.escape(f"https://gianlucapiazza.com{path}")
        assert not (dist / path.lstrip("/") / "index.html").exists(), f"city page must not be built: {path}"
        assert not re.search(rf"{url}(?![\w/-])", sitemap), f"city page must not be in sitemap: {path}"
        assert not any(re.search(rf'href="(https://gianlucapiazza\.com)?{re.escape(path)}"', text) for text in texts), f"no internal link to city page {path} (301)"
        assert not any(re.search(rf"{url}(?![\w/-])", text) for text in texts), f"city URL must not appear in built pages, llms.txt or llms-full.txt: {path}"
    for it_path, en_path in AREA_URLS:
        for path in (it_path, en_path):
            assert (dist / path.lstrip("/") / "index.html").exists(), f"market area page must be built: {path}"
            assert f"<loc>https://gianlucapiazza.com{path}</loc>" in sitemap, f"market area page must be in sitemap: {path}"


if __name__ == "__main__":
    main()
