#!/usr/bin/env python3
"""Validate the GP & Partners marketing execution implementation."""
from __future__ import annotations

import json
import re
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
    assert_contains("index.html", "Aiutiamo le aziende italiane ed europee a entrare nel mercato USA: canale di vendita, sede produttiva, ufficio commerciale o evento. Scrivici.")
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
    "Area Caraibi: Repubblica Dominicana, Costa Rica, Porto Rico e Messico",
    "Caribbean area: Dominican Republic, Costa Rica, Puerto Rico and Mexico",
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
    apex = [r for r in redirects if not r.get("has")]
    www = [r for r in redirects if _is_www(r)]
    assert len(apex) + len(www) == len(redirects), "every redirect must be an apex rule (no has) or a www host rule"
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
    probes = [(host, r["source"]) for r in apex for host in (WWW_HOST, APEX_HOST)]
    probes += [(WWW_HOST, path) for path in ("/", "/about", "/en/services", "/mercati/caraibi")]
    for host, path in probes:
        target = _redirect_target(redirects, host, path)
        assert target, f"{host}{path} must redirect"
        assert target.startswith(f"{APEX_URL}/"), f"{host}{path} must land on {APEX_URL}: {target}"
        landing = target[len(APEX_URL):]
        assert _redirect_target(redirects, APEX_HOST, landing) is None, f"{host}{path} → {target} is a chain (second hop)"
    for path in ("/", "/about", "/mercati/caraibi", "/contact"):
        assert _redirect_target(redirects, APEX_HOST, path) is None, f"{APEX_HOST}{path} must not redirect"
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
