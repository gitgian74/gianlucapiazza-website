import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSeoPageJsonLd, seoPages } from '../src/pages/seo/seoPageData.js';
import { POSITIONING, buildSiteJsonLd } from '../src/lib/siteJsonLd.js';
import { MARKET_AREA_IDS, buildMarketAreaJsonLd, marketAreaPages } from '../src/pages/markets/marketAreaData.js';
import { translations } from '../src/translations.js';
import { coreMetaByLang } from '../src/lib/coreMeta.js';
import { buildCorePageJsonLd } from '../src/lib/corePageJsonLd.js';
import { alternatePath, langPath, LANGS } from '../src/lib/locale.js';
import { CONTACT_ANCHOR, CONTACT_EMAIL, GUIDE_PATHS, MARKET_AREAS, serviceAreaPath } from '../src/lib/siteLinks.js';
import { SERVICE_IDS, buildServicePageJsonLd, servicePages, servicesIndexItems } from '../src/pages/services/servicePageData.js';
import { FAQ_PATH, buildFaqPageJsonLd, faqGroups } from '../src/pages/faq/faqPageData.js';
import { splitSourceLinks } from '../src/lib/sourceLinks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const siteUrl = 'https://gianlucapiazza.com';
const defaultImage = `${siteUrl}/images/og-default.jpg`;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('\n', ' ');
}

// Guide e pagine settore: il JSON-LD viene da buildSeoPageJsonLd
// (src/pages/seo/seoPageData.js), lo stesso builder della pagina React.
function renderFallback(page, content, lang) {
  const t = translations[lang];
  const bullets = [...content.process, ...content.proof]
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const faqs = content.faqs
    .map(([question, answer]) => (
      `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`
    ))
    .join('');
  const secondaryCta = page.downloadPath && content.secondaryCta
    ? `<p><a href="${escapeAttr(page.downloadPath)}" download>${escapeHtml(content.secondaryCta)}</a></p>`
    : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb">
          <a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <a href="${escapeAttr(langPath('/services', lang))}">${escapeHtml(t.nav.services)}</a> / <span>${escapeHtml(content.hero)}</span>
        </nav>
        <h1>${escapeHtml(content.hero)}</h1>
        <p>${escapeHtml(content.subtitle)}</p>
        <p>${escapeHtml(content.answer)}</p>
        <p>${escapeHtml(t.guides.processEyebrow)}</p>
        <h2>${escapeHtml(content.processTitle)}</h2>
        <p>${escapeHtml(t.guides.processNote)}</p>
        <ul>${bullets}</ul>
        <h2>FAQ</h2>
        ${faqs}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
        ${secondaryCta}
      </main>
    `;
}

function setTag(html, pattern, replacement) {
  return html.replace(pattern, replacement);
}

function escapeJsonLd(s) {
  return String(s)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

// JSON-LD di sito (Organization, Person, WebSite) nella lingua della pagina
// (blocco 5). Il modello index.html ha la versione italiana: qui viene
// sostituita con quella del builder unico (src/lib/siteJsonLd.js).
const SITE_JSON_LD_PATTERN = /<script type="application\/ld\+json" id="structured-data-site">[\s\S]*?<\/script>/;

function withSiteJsonLd(html, lang) {
  if (!SITE_JSON_LD_PATTERN.test(html)) {
    throw new Error('index.html: script#structured-data-site not found');
  }
  const json = escapeJsonLd(JSON.stringify(buildSiteJsonLd(lang, translations[lang])));
  return html.replace(SITE_JSON_LD_PATTERN, () => `<script type="application/ld+json" id="structured-data-site">${json}</script>`);
}

// selfPath: URL completo della pagina nella sua lingua; serve per le pagine
// con slug tradotto (servizi), dove l'inglese non è «/en + slug italiano».
function applyMeta(template, { title, description, pageUrl, image, jsonLd, fallback, lang, basePath, selfPath }) {
  let html = withSiteJsonLd(template, lang);
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  // hreflang reciproci: senza questi le due lingue si fanno concorrenza
  // invece di dichiararsi l'una l'alternativa dell'altra.
  const ownPath = selfPath || langPath(basePath, lang);
  const itHref = `${siteUrl}${alternatePath(ownPath, 'it')}`;
  const enHref = `${siteUrl}${alternatePath(ownPath, 'en')}`;
  html = html.replace('</head>', [
    `    <link rel="alternate" hreflang="it" href="${itHref}" />`,
    `    <link rel="alternate" hreflang="en" href="${enHref}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${itHref}" />`,
    '  </head>',
  ].join('\n'));
  html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${pageUrl}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${pageUrl}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`);
  html = setTag(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`);
  html = setTag(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${image}" />`);
  html = html.replace(
    '</head>',
    `    <script type="application/ld+json" id="structured-data-page">${escapeJsonLd(jsonLd)}</script>\n  </head>`,
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);

  return html;
}

function buildPageHtml(template, page, lang) {
  const content = page[lang];
  const pageUrl = `${siteUrl}${langPath(page.path, lang)}`;

  return applyMeta(template, {
    title: escapeAttr(content.title),
    description: escapeAttr(content.description),
    pageUrl,
    image: defaultImage,
    jsonLd: JSON.stringify(buildSeoPageJsonLd(page, lang, translations[lang])),
    fallback: renderFallback(page, content, lang),
    lang,
    basePath: page.path,
  });
}

// Pagina area di mercato (blocco 3, proposta §4bis.2): stesso ordine di
// src/pages/markets/MarketAreaPage.jsx (H1 e riga sotto → «Perché quest'area»
// → servizi con link alle pagine servizio → zone o settori → FAQ → bottone
// unico). Le sezioni senza voci non compaiono, come nella pagina React.
// Nome della fonte come link esterno (correzioni Marketing PR #52, A4), come
// in MarketAreaPage.jsx: stesse parole, stessi URL (src/lib/sourceLinks.js).
function sourceHtml(text) {
  return splitSourceLinks(text)
    .map((part) => (part.href
      ? `<a href="${escapeAttr(part.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(part.text)}</a>`
      : escapeHtml(part.text)))
    .join('');
}

function renderMarketAreaFallback(id, t, lang) {
  const page = marketAreaPages[id];
  const c = page[lang];
  const labels = t.markets.page;
  const why = c.why.length
    ? `<h2>${escapeHtml(labels.why)}</h2>
        <ul>${c.why.map((item) => `<li>${sourceHtml(item)}</li>`).join('')}</ul>`
    : '';
  const services = page.services
    .map((serviceId) => {
      const item = t.home.areas.items.find((area) => area.id === serviceId);
      const service = servicePages[serviceId];
      return `<li><h3><a href="${escapeAttr(service.paths[lang])}">${escapeHtml(item.title)}</a></h3><p>${escapeHtml(service[lang].sub)}</p></li>`;
    })
    .join('');
  const zones = c.zones.length
    ? `<h2>${escapeHtml(labels[page.zonesLabel])}</h2>
        <ul>${c.zones.map((zone) => `<li><h3>${escapeHtml(zone.name)}</h3><p>${escapeHtml(zone.note)}</p></li>`).join('')}</ul>`
    : '';
  const faqs = c.faqs.length
    ? `<h2>${escapeHtml(t.services.page.faqs)}</h2>
        ${c.faqs.map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${sourceHtml(answer)}</p></article>`).join('')}`
    : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb">
          <a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(c.h1)}</span>
        </nav>
        <h1>${escapeHtml(c.h1)}</h1>
        <p>${escapeHtml(c.sub)}</p>
        ${why}
        <h2>${escapeHtml(t.home.areas.listTitle)}</h2>
        <ul>${services}</ul>
        ${zones}
        ${faqs}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
      </main>
    `;
}

function buildMarketAreaPageHtml(template, id, lang) {
  const page = marketAreaPages[id];
  const content = page[lang];
  const urlPath = page.paths[lang];

  return applyMeta(template, {
    title: escapeAttr(content.title),
    description: escapeAttr(content.description),
    pageUrl: `${siteUrl}${urlPath}`,
    image: page.heroImage ? `${siteUrl}${page.heroImage}` : defaultImage,
    jsonLd: JSON.stringify(buildMarketAreaJsonLd(id, lang, translations[lang])),
    fallback: renderMarketAreaFallback(id, translations[lang], lang),
    lang,
    selfPath: urlPath,
  });
}

// Core pages are prerendered too: AI crawlers (GPTBot, ClaudeBot,
// PerplexityBot, OAI-SearchBot) do not execute JavaScript, so without a
// static fallback they see an empty <div id="root"> on the most important
// pages of the site.
// I fallback core sono ora bilingui: ogni renderer riceve il dizionario
// della lingua richiesta invece di leggere sempre translations.it.

function listItems(items) {
  return (items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
}

// Home (proposta di riposizionamento, §2): stessi testi e stesso ordine della
// pagina React (src/pages/Home.jsx). L'H1 è la stessa stringa che il browser
// mostra dopo il caricamento (t.home.hero.title).
function renderHomeFallback(t, lang) {
  const home = t.home;
  const contactPath = langPath('/contact', lang);
  // Percorsi completi per lingua: gli slug di servizi e aree cambiano tra IT ed EN.
  const areaItems = home.areas.items
    .map((item) => `<li><h3><a href="${escapeAttr(serviceAreaPath(item.id, lang))}">${escapeHtml(item.title)}</a></h3><p>${escapeHtml(item.text)}</p></li>`)
    .join('');
  const guideLinks = GUIDE_PATHS
    .map((guidePath) => `<li><a href="${escapeAttr(langPath(guidePath, lang))}">${escapeHtml(t.footer.guideLabels[guidePath])}</a></li>`)
    .join('');
  const marketAreaLinks = MARKET_AREAS
    .map((area) => `<li><a href="${escapeAttr(area[lang])}">${escapeHtml(t.footer.areaLabels[area.id])}</a></li>`)
    .join('');

  // CTA unica (cta-home.md): un solo bottone, verso la sezione finale #contatto.
  return `
      <main class="seo-static-fallback">
        <h1>${escapeHtml(home.hero.title)}</h1>
        <p>${escapeHtml(home.hero.subtitle)}</p>
        <p><a href="#${escapeAttr(CONTACT_ANCHOR)}">${escapeHtml(t.cta.button)}</a></p>
        <ul>${listItems(home.trust)}</ul>
        <p>${escapeHtml(home.intro)}</p>
        <section id="${escapeAttr(home.areas.anchor)}">
          <h2>${escapeHtml(home.areas.title)}</h2>
          <p>${escapeHtml(home.areas.intro)}</p>
          <ul>${areaItems}</ul>
        </section>
        <h2>${escapeHtml(home.method.title)}</h2>
        <ul>${listItems(home.method.items)}</ul>
        <h2>${escapeHtml(home.experience.title)}</h2>
        <ul>${listItems(home.experience.items)}</ul>
        <p><a href="${escapeAttr(langPath('/projects', lang))}">${escapeHtml(home.experience.cta)}</a></p>
        <h2>${escapeHtml(home.readiness.title)}</h2>
        <p>${escapeHtml(home.readiness.text)}</p>
        <p><a href="${escapeAttr(langPath('/buyer-readiness-usa', lang))}">${escapeHtml(home.readiness.checklistLink)}</a></p>
        <section id="${escapeAttr(CONTACT_ANCHOR)}">
          <h2>${escapeHtml(t.cta.sectionTitle)}</h2>
          <p><a href="${escapeAttr(contactPath)}">${escapeHtml(t.nav.contact)}</a></p>
          <p>${escapeHtml(t.cta.emailLead)} <a href="mailto:${escapeAttr(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a></p>
        </section>
        <h2>${escapeHtml(t.footer.guides)}</h2>
        <ul>${guideLinks}</ul>
        <h2>${escapeHtml(t.footer.marketAreas)}</h2>
        <ul>${marketAreaLinks}</ul>
      </main>
    `;
}

// About (blocco 4, proposta §4.1 e §4.4): stessi testi e stesso ordine di
// src/pages/About.jsx. Il link CTA è il bottone unico; poi riquadro
// tipografico, «Vedi i lavori scelti» (porta a /projects), blocchi 01-04,
// metodo, competenze e le aree con link alle pagine servizio.
// Design fase 1 (14/12/2026): testata come le altre pagine (H1, sottotitolo,
// bottone), senza l'occhiello sopra l'H1; riquadro e secondo link sotto.
// Fase 4 (testi di Marketing del 14/12/2026): sottotitolo nuovo nella testata
// (a.heroSubtitle); il paragrafo a.intro sta sotto il bottone, come in pagina.
function renderAboutFallback(t, lang) {
  const a = t.about;
  const areas = t.home.areas.items
    .map((item) => `<li><h3><a href="${escapeAttr(servicePages[item.id].paths[lang])}">${escapeHtml(item.title)}</a></h3><p>${escapeHtml(servicePages[item.id][lang].sub)}</p></li>`)
    .join('');

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(a.title)}</span></nav>
        <h1>${escapeHtml(a.heroHeadline)}</h1>
        <p>${escapeHtml(a.heroSubtitle)}</p>
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
        <p>${escapeHtml(a.intro)}</p>
        <p>${escapeHtml(a.heroCard)}</p>
        <ul>${listItems(a.facts)}</ul>
        <p><a href="${escapeAttr(langPath('/projects', lang))}">${escapeHtml(a.selectedWorkLink)}</a></p>
        <h2>${escapeHtml(a.experienceTitle)}</h2>
        <p>${escapeHtml(a.experience)}</p>
        <h2>${escapeHtml(a.projectsTitle)}</h2>
        <p>${escapeHtml(a.projects)}</p>
        <p>${escapeHtml(a.projectsMore)}</p>
        <h2>${escapeHtml(a.backgroundTitle)}</h2>
        <p>${escapeHtml(a.background)}</p>
        <h2>${escapeHtml(a.trendsTitle)}</h2>
        <p>${escapeHtml(a.trends)}</p>
        <h3>${escapeHtml(a.philosophyTitle)}</h3>
        <p>${escapeHtml(a.philosophyQuote)}</p>
        <p>${escapeHtml(a.philosophy)}</p>
        <h2>${escapeHtml(a.principlesTitle)}</h2>
        <ul>${listItems(a.principles)}</ul>
        <h2>${escapeHtml(a.skillsTitle)}</h2>
        <ul>${listItems(a.skills)}</ul>
        <h2>${escapeHtml(t.home.areas.listTitle)}</h2>
        <ul>${areas}</ul>
      </main>
    `;
}

// Indice Servizi (blocco 2, proposta §3.5): stessi testi e stesso ordine di
// src/pages/Services.jsx. Le quattro aree hanno titolo e testo della home e,
// come «Cosa include», 4 passi approvati della pagina servizio
// (servicesIndexItems, blocco 6, punto 10).
function renderServicesFallback(t, lang) {
  const s = t.services;
  const contactLink = `<p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>`;
  const areas = t.home.areas.items
    .map((item) => {
      const includes = listItems(servicesIndexItems(item.id, lang));
      return `<article><h2><a href="${escapeAttr(serviceAreaPath(item.id, lang))}">${escapeHtml(item.title)}</a></h2><p>${escapeHtml(item.text)}</p><h3>${escapeHtml(s.includes)}</h3><ul>${includes}</ul></article>`;
    })
    .join('');
  const guideLinks = GUIDE_PATHS
    .map((guidePath) => `<li><a href="${escapeAttr(langPath(guidePath, lang))}">${escapeHtml(t.footer.guideLabels[guidePath])}</a></li>`)
    .join('');

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(s.title)}</span></nav>
        <h1>${escapeHtml(s.title)}</h1>
        <p>${escapeHtml(s.subtitle)}</p>
        <p>${escapeHtml(s.intro)}</p>
        <p>${escapeHtml(s.modular.eyebrow)}</p>
        <h2>${escapeHtml(s.modular.title)}</h2>
        <p>${escapeHtml(s.modular.text)}</p>
        <ul>${listItems(s.modular.steps)}</ul>
        ${areas}
        <article>
          <h2>${escapeHtml(s.problemSolving.title)}</h2>
          <p>${escapeHtml(s.problemSolving.text)}</p>
          <h3>${escapeHtml(s.includes)}</h3>
          <ul>${listItems(s.problemSolving.items)}</ul>
        </article>
        <h2>${escapeHtml(s.pathsTitle)}</h2>
        <ul>${guideLinks}</ul>
        ${contactLink}
      </main>
    `;
}

// Pagina servizio (blocco 2, proposta §3): stesso ordine di
// src/pages/services/ServicePage.jsx. Il link CTA è il bottone unico.
// Blocco 9: dopo «A chi serve» e prima delle FAQ il blocco di supporto (riga
// di aggancio dell'attività, testo standard, «Problem solving» con il badge);
// le sezioni senza testo non compaiono e, senza «A chi serve», il link CTA sta
// dopo i passi (pagina «Project Management Contract e Furniture»).
function renderServiceFallback(id, t, lang) {
  const page = servicePages[id];
  const c = page[lang];
  const labels = t.services.page;
  const support = t.services.support;
  const cta = `<p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>`;
  const textSection = (title, text) => (text
    ? `<h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(text)}</p>`
    : '');
  const steps = c.steps
    .map((step) => `<li><strong>${escapeHtml(step.title)}.</strong> ${escapeHtml(step.text)}</li>`)
    .join('');
  const faqs = c.faqs.length
    ? `<h2>${escapeHtml(labels.faqs)}</h2>
        ${c.faqs.map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join('')}`
    : '';
  const guides = page.relatedGuides.length
    ? `<h2>${escapeHtml(t.footer.guides)}</h2>
        <ul>${page.relatedGuides.map((guidePath) => `<li><a href="${escapeAttr(langPath(guidePath, lang))}">${escapeHtml(t.footer.guideLabels[guidePath])}</a></li>`).join('')}</ul>`
    : '';
  // Servizio 2: pagine area California e Texas (§4bis.6, blocco 3).
  const areas = page.relatedAreas.length
    ? `<h2>${escapeHtml(t.footer.marketAreas)}</h2>
        <ul>${page.relatedAreas.map((areaId) => `<li><a href="${escapeAttr(MARKET_AREAS.find((area) => area.id === areaId)[lang])}">${escapeHtml(t.footer.areaLabels[areaId])}</a></li>`).join('')}</ul>`
    : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb">
          <a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <a href="${escapeAttr(langPath('/services', lang))}">${escapeHtml(t.nav.services)}</a> / <span>${escapeHtml(c.h1)}</span>
        </nav>
        <h1>${escapeHtml(c.h1)}</h1>
        <p>${escapeHtml(c.sub)}</p>
        ${textSection(labels.problem, c.problem)}
        ${textSection(labels.experience, c.experience)}
        <h2>${escapeHtml(labels.steps)}</h2>
        <ol>${steps}</ol>
        ${textSection(labels.audience, c.audience)}
        ${cta}
        <h2>${escapeHtml(support.title)}</h2>
        <p>${escapeHtml(c.supportLead)}</p>
        <p>${escapeHtml(support.text)}</p>
        <p>${escapeHtml(support.badge)}</p>
        <h3>${escapeHtml(support.heading)}</h3>
        <p>${escapeHtml(support.body)}</p>
        ${faqs}
        ${guides}
        ${areas}
      </main>
    `;
}

function buildServicePageHtml(template, id, lang) {
  const page = servicePages[id];
  const content = page[lang];
  const urlPath = page.paths[lang];

  return applyMeta(template, {
    title: escapeAttr(content.title),
    description: escapeAttr(content.description),
    pageUrl: `${siteUrl}${urlPath}`,
    image: defaultImage,
    jsonLd: JSON.stringify(buildServicePageJsonLd(id, lang, translations[lang])),
    fallback: renderServiceFallback(id, translations[lang], lang),
    lang,
    selfPath: urlPath,
  });
}

// Esperienza (blocco 4, proposta §4.2): stesso ordine di src/pages/Projects.jsx.
// I 4 casi retail, «Cosa abbiamo coordinato», il blocco «Tecnologia e
// innovazione» con i 3 progetti tecnologici, poi il bottone unico.
const RETAIL_PROJECTS = ['project1', 'project2', 'project3', 'project4'];
const TECHNOLOGY_PROJECTS = ['project5', 'project6', 'project7'];

// Fase 4 (testi di Marketing del 14/12/2026, punto 7): ogni caso ha il mercato
// e tre campi uguali (contesto, cosa abbiamo fatto, risultato).
const PROJECT_FIELDS = ['context', 'did', 'outcome'];

function renderProjectsFallback(t, lang) {
  const p = t.projects;
  const market = (c) => `<p>${escapeHtml(p.labels.market)} ${escapeHtml(c.marketName)}</p>`;
  const fields = (c, tag) => PROJECT_FIELDS
    .map((field) => `<${tag}>${escapeHtml(p.labels[field])}</${tag}><p>${escapeHtml(c[field])}</p>`)
    .join('');
  const retail = RETAIL_PROJECTS
    .map((key) => p[key])
    // Il mercato sta prima del titolo, come nella card React (di solo testo
    // dalla fase 1 di design).
    .map((c) => `<article>${market(c)}<h2>${escapeHtml(c.title)}</h2>${fields(c, 'h3')}</article>`)
    .join('');
  const technology = TECHNOLOGY_PROJECTS
    .map((key) => p[key])
    .map((c) => `<article><p>${escapeHtml(p.technology.label)}</p><h3>${escapeHtml(c.title)}</h3>${market(c)}${fields(c, 'h4')}</article>`)
    .join('');

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(p.title)}</span></nav>
        <h1>${escapeHtml(p.title)}</h1>
        <p>${escapeHtml(p.subtitle)}</p>
        ${retail}
        <h2>${escapeHtml(p.coordinated.title)}</h2>
        <ul>${listItems(p.coordinated.items)}</ul>
        <h2>${escapeHtml(p.technology.title)}</h2>
        <p>${escapeHtml(p.technology.intro)}</p>
        ${technology}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
      </main>
    `;
}

// Contatti (blocco 4, proposta §4.3): H1 e riga sotto, la riga del modulo sul
// passo successivo, la riga email con «Miami, Florida» e il link alla FAQ.
// Niente telefono, indirizzo, calendario o social. Il modulo vive solo nella
// pagina React.
function renderContactFallback(t, lang) {
  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(t.nav.contact)}</span></nav>
        <h1>${escapeHtml(t.contact.title)}</h1>
        <p>${escapeHtml(t.contact.subtitle)}</p>
        <p>${escapeHtml(t.contact.form.nextStep)}</p>
        <p>${escapeHtml(t.cta.contactEmailLead)} <a href="mailto:${escapeAttr(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a> · ${escapeHtml(t.contact.location)}</p>
        <p><a href="${escapeAttr(langPath(FAQ_PATH, lang))}">${escapeHtml(t.faq.title)}</a></p>
      </main>
    `;
}

// FAQ (blocco 4, proposta §5.1): stesso ordine di src/pages/faq/FaqPage.jsx.
// Un gruppo per pagina servizio, con il titolo che porta alla pagina servizio.
function renderFaqFallback(t, lang) {
  const groups = faqGroups(lang, t)
    .map((group) => `<h2><a href="${escapeAttr(group.path)}">${escapeHtml(group.title)}</a></h2>
        ${group.faqs.map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join('')}`)
    .join('\n        ');

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <span>${escapeHtml(t.nav.faq)}</span></nav>
        <h1>${escapeHtml(t.faq.title)}</h1>
        <p>${escapeHtml(t.faq.subtitle)}</p>
        ${groups}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
      </main>
    `;
}

// L'informativa e' l'unica pagina legale del sito ed e' in sitemap: senza
// fallback un crawler ne vedeva il contenuto vuoto.
function renderPrivacyFallback(t, lang) {
  const p = t.privacy;
  const section = (s) => s
    ? `<h2>${escapeHtml(s.title)}</h2>${s.text ? `<p>${escapeHtml(s.text)}</p>` : ''}${
        (s.list || s.types) ? `<ul>${listItems(s.list || s.types)}</ul>` : ''}`
    : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">Home</a> / <span>${escapeHtml(p.title)}</span></nav>
        <h1>${escapeHtml(p.title)}</h1>
        <p>${escapeHtml(p.intro)}</p>
        <h2>${escapeHtml(p.controller.title)}</h2>
        <p>${escapeHtml(p.controller.text)} ${escapeHtml(p.controller.name)}, ${escapeHtml(p.controller.address)}. Email: <a href="mailto:${escapeAttr(p.controller.email)}">${escapeHtml(p.controller.email)}</a></p>
        ${section(p.collection)}
        ${section(p.cookies)}
        ${section(p.sharing)}
        ${section(p.retention)}
        <p><strong>${escapeHtml(p.whatsapp.lead)}</strong> ${escapeHtml(p.whatsapp.text)}</p>
        <h2>${escapeHtml(p.rights.title)}</h2>
        <p>${escapeHtml(p.rights.text)}</p>
      </main>
    `;
}

const CORE_FALLBACKS = {
  '/about': renderAboutFallback,
  '/services': renderServicesFallback,
  '/projects': renderProjectsFallback,
  '/contact': renderContactFallback,
  [FAQ_PATH]: renderFaqFallback,
  '/privacy': renderPrivacyFallback,
};

// Pagine core con JSON-LD proprio, uguale a quello della pagina React
// (stesso builder): la FAQ (FAQPage + BreadcrumbList). Le altre: WebPage +
// BreadcrumbList da src/lib/corePageJsonLd.js, lo stesso builder di Seo.jsx
// (blocco 6, punto 9).
const CORE_JSON_LD = {
  [FAQ_PATH]: (lang) => buildFaqPageJsonLd(lang, translations[lang]),
};

function buildCorePageHtml(template, pagePath, lang) {
  const meta = coreMetaByLang[lang][pagePath];
  const pageUrl = `${siteUrl}${langPath(pagePath, lang)}`;

  return applyMeta(template, {
    title: escapeAttr(meta.title),
    description: escapeAttr(meta.description),
    pageUrl,
    image: defaultImage,
    jsonLd: JSON.stringify(CORE_JSON_LD[pagePath]
      ? CORE_JSON_LD[pagePath](lang)
      : buildCorePageJsonLd(pagePath, lang, translations[lang])),
    fallback: CORE_FALLBACKS[pagePath](translations[lang], lang),
    lang,
    basePath: pagePath,
  });
}

// Il JSON-LD di sito (Organization/Person/WebSite) lo scrive applyMeta in ogni
// pagina, nella lingua della pagina (withSiteJsonLd); qui la home aggiunge
// solo il proprio WebPage (senza breadcrumb, blocco 6) e il fallback.
function buildHomeHtml(template, lang) {
  const meta = coreMetaByLang[lang]['/'];
  const pageUrl = `${siteUrl}${langPath('/', lang)}`;

  return applyMeta(template, {
    title: escapeAttr(meta.title),
    description: escapeAttr(meta.description),
    pageUrl,
    image: defaultImage,
    jsonLd: JSON.stringify(buildCorePageJsonLd('/', lang, translations[lang])),
    fallback: renderHomeFallback(translations[lang], lang),
    lang,
    basePath: '/',
  });
}

// Sitemap is generated here (dist/sitemap.xml) so market area and SEO landing
// routes can never drift from siteLinks.js (MARKET_AREAS) / seoPageData.js.
// Bump the lastmod constants when the related content changes.
// Blocco 3: le 12 pagine città (24 URL) escono dalla sitemap; restano le 6
// aree (12 URL). Le URL città hanno un 301 in vercel.json (§4bis.4).
// Blocco 4: About, Esperienza, Contatti e privacy riviste; FAQ nuova (2 URL),
// quindi 46 URL in tutto (§4bis.5).
// Blocco 9 (14/12/2026): pagina servizio nuova «Project Management Contract e
// Furniture» (2 URL), quindi 48 URL. Data nuova per le pagine cambiate: home,
// Servizi e About (card nuova), Contatti (modulo), le 5 pagine servizio
// (blocco di supporto), le 5 aree USA (card nuova) e la privacy.
// Fase 4 (testi di Marketing del 14/12/2026): cambiano anche Esperienza, FAQ,
// l'area Caraibi e le sei guide, quindi una sola data per tutte le pagine.
const CORE_SITEMAP_URLS = [
  { path: '/', lastmod: '2026-12-14', changefreq: 'monthly', priority: '1.0' },
  { path: '/services', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.8' },
  { path: FAQ_PATH, lastmod: '2026-12-14', changefreq: 'monthly', priority: '0.7' },
];
// Pagine servizio (blocco 2): slug diversi per lingua, quindi `paths` al
// posto di `path`.
const SERVICE_LASTMOD = '2026-12-14';
// Pagine area (blocco 3): anche qui slug diversi per lingua. Dalla fase 4
// anche l'area Caraibi ha la data comune (pagina arricchita).
const MARKET_AREA_LASTMOD = '2026-12-14';
const MARKET_AREA_LASTMOD_BY_ID = {};
// Guide e pagine settore (blocco 5): title e meta description nuovi (§6) per
// tutte e sei, quindi una sola data. Fase 4: riga e frase nuove su tutte.
const SEO_LASTMOD = '2026-12-14';

function renderSitemap() {
  const urls = [
    ...CORE_SITEMAP_URLS,
    ...SERVICE_IDS.map((id) => ({
      paths: servicePages[id].paths,
      lastmod: SERVICE_LASTMOD,
      changefreq: 'monthly',
      priority: '0.9',
    })),
    ...MARKET_AREA_IDS.map((id) => ({
      paths: marketAreaPages[id].paths,
      lastmod: MARKET_AREA_LASTMOD_BY_ID[id] || MARKET_AREA_LASTMOD,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...Object.values(seoPages).map((page) => ({
      path: page.path,
      lastmod: SEO_LASTMOD,
      changefreq: 'monthly',
      priority: '0.9',
    })),
    { path: '/privacy', lastmod: '2026-12-14', changefreq: 'yearly', priority: '0.2' },
  ];

  // Ogni pagina compare due volte, una per lingua, e ciascuna dichiara
  // l'altra con xhtml:link. Prima la sitemap conteneva solo l'italiano e
  // l'inglese era invisibile ai motori.
  const urlFor = (url, lang) => (url.paths ? url.paths[lang] : langPath(url.path, lang) || '/');
  const entries = urls
    .flatMap((url) => LANGS.map((lang) => {
      const loc = `${siteUrl}${urlFor(url, lang)}`;
      const alternates = LANGS.map((other) =>
        `    <xhtml:link rel="alternate" hreflang="${other}" href="${siteUrl}${urlFor(url, other)}" />`);
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        ...alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${urlFor(url, 'it')}" />`,
        `    <lastmod>${url.lastmod}</lastmod>`,
        `    <changefreq>${url.changefreq}</changefreq>`,
        `    <priority>${lang === 'it' ? url.priority : (Number(url.priority) * 0.9).toFixed(1)}</priority>`,
        '  </url>',
      ].join('\n');
    }))
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

const missingAreas = MARKET_AREAS.filter((area) => !marketAreaPages[area.id]);
if (missingAreas.length > 0) {
  throw new Error(`MARKET_AREAS ids without marketAreaPages entry: ${missingAreas.map((area) => area.id).join(', ')}`);
}

// Ogni pagina viene scritta due volte: alla radice in italiano e sotto /en in
// inglese. Il percorso su disco rispecchia l'URL, cosi' il rewrite della SPA
// serve il file giusto senza configurazione aggiuntiva.
const llmsEntries = [];

// urlPath: URL completo della pagina nella sua lingua (con /en per l'inglese).
const writeUrlPage = async (urlPath, lang, html) => {
  const outputDir = urlPath === '/' ? distDir : path.join(distDir, urlPath.slice(1));
  llmsEntries.push({
    url: `${siteUrl}${urlPath === '/' ? '/' : urlPath}`,
    lang,
    title: decodeEntities((html.match(/<title>([^<]*)<\/title>/) || [])[1]) || urlPath,
    description: decodeEntities((html.match(/<meta name="description" content="([^"]*)"/) || [])[1]),
    text: fallbackToText(html),
  });
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'index.html'), html);
};
// Pagine con lo stesso slug nelle due lingue: l'inglese è /en + percorso.
const writePage = (pagePath, lang, html) => writeUrlPage(langPath(pagePath, lang), lang, html);

// llms-full.txt: il testo di tutte le pagine in un unico file, per gli agenti
// che vogliono leggere il sito senza scansionarlo pagina per pagina.
// Il contenuto e' ricavato dagli stessi fallback statici che serviamo ai
// crawler, quindi non puo' divergere da cio' che e' davvero in pagina.
function decodeEntities(value) {
  return (value || '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
}

function fallbackToText(html) {
  const root = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/) || html.match(/<div id="root">([\s\S]*)<\/div>/);
  let body = root ? root[1] : '';
  body = body
    .replace(/<\/(h1|h2|h3|p|li|nav|main)>/gi, '\n')
    .replace(/<li>/gi, '- ')
    // Link seguito da punteggiatura (nome di una fonte): niente spazio prima.
    .replace(/<\/a>(?=[,.;:])/gi, '')
    .replace(/<[^>]+>/g, ' ')
  body = decodeEntities(body);
  return body
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

function renderLlmsFull(entries) {
  const header = [
    '# gianlucapiazza.com — full text',
    '',
    // Frase di posizionamento della proposta, §1 (blocco 5).
    `> ${POSITIONING.en}`,
    '',
    '> This file contains the static summary text of every page, in both languages, so',
    '> an agent can read the whole site in one request. It is generated at build time',
    '> from the same server-rendered fallbacks served to crawlers, so it always matches',
    '> what a non-JavaScript client sees. Interactive pages render additional copy in',
    '> the browser that is not reproduced here.',
    '',
    `> Pages: ${entries.length}. Site: ${siteUrl}`,
    '',
    // Riga vuota anche qui: senza, il primo --- verrebbe letto come titolo
    // setext della riga precedente invece che come separatore.
    '',
  ].join('\n');

  const body = entries
    .sort((a, b) => (a.lang === b.lang ? a.url.localeCompare(b.url) : a.lang.localeCompare(b.lang)))
    .map((e) => [
      '---',
      '',
      `## ${e.title}`,
      '',
      `URL: ${e.url}`,
      `Language: ${e.lang}`,
      e.description ? `Summary: ${e.description}` : null,
      '',
      e.text,
      '',
    ].filter((l) => l !== null).join('\n'))
    .join('\n');

  return `${header}${body}\n`;
}

// Pagina 404 vera. Vercel la serve con stato 404 per i percorsi che non
// corrispondono ad alcun file, ora che il rewrite catch-all e' stato rimosso.
// Prima ogni indirizzo sbagliato restituiva 200 con la homepage: per Google
// erano soft 404, contenuto duplicato e budget di scansione sprecato.
// Blocco 4 (proposta §5.1, /blog): pagina d'errore utile, con i link a
// Servizi, FAQ e Contatti nelle due lingue, come src/pages/NotFound.jsx.
const NOT_FOUND_LINKS = [['/services', 'services'], [FAQ_PATH, 'faq'], ['/contact', 'contact']];

function build404Html(template) {
  const t = translations.it;
  const en = translations.en;
  const usefulLinks = (dict, lang) => `<ul>${NOT_FOUND_LINKS
    .map(([pagePath, navKey]) => `<li><a href="${escapeAttr(langPath(pagePath, lang))}">${escapeHtml(dict.nav[navKey])}</a></li>`)
    .join('')}</ul>`;
  // Blocco 6, punto 7: niente canonical, niente hreflang (il modello non ne
  // ha: li aggiunge solo applyMeta), niente og:url; noindex, follow; title
  // della 404 anche in og/twitter. Un solo file per le due lingue: il title è
  // in italiano (x-default); nel browser Seo.jsx lo mette nella lingua dell'URL.
  const title = `${escapeAttr(t.notFound.title)} | GP &amp; Partners`;
  let html = withSiteJsonLd(template, 'it');
  html = html.replace(/<html lang="[^"]*">/, '<html lang="it">');
  html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, '');
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, '');
  html = html.replace('<div id="root"></div>', `<div id="root">
      <main class="seo-static-fallback">
        <h1>${escapeHtml(t.notFound.title)}</h1>
        <p>${escapeHtml(t.notFound.subtitle)}</p>
        ${usefulLinks(t, 'it')}
        <p><a href="/">${escapeHtml(t.notFound.cta)}</a></p>
        <hr />
        <h2>${escapeHtml(en.notFound.title)}</h2>
        <p>${escapeHtml(en.notFound.subtitle)}</p>
        ${usefulLinks(en, 'en')}
        <p><a href="/en">${escapeHtml(en.notFound.cta)}</a></p>
      </main>
    </div>`);
  return html;
}

await Promise.all(LANGS.flatMap((lang) => [
  ...Object.values(seoPages).map((page) =>
    writePage(page.path, lang, buildPageHtml(template, page, lang))),
  ...MARKET_AREA_IDS.map((id) =>
    writeUrlPage(marketAreaPages[id].paths[lang], lang, buildMarketAreaPageHtml(template, id, lang))),
  ...Object.keys(CORE_FALLBACKS).map((pagePath) =>
    writePage(pagePath, lang, buildCorePageHtml(template, pagePath, lang))),
  ...SERVICE_IDS.map((id) =>
    writeUrlPage(servicePages[id].paths[lang], lang, buildServicePageHtml(template, id, lang))),
  writePage('/', lang, buildHomeHtml(template, lang)),
]).concat([
  writeFile(path.join(distDir, 'sitemap.xml'), renderSitemap()),
  writeFile(path.join(distDir, '404.html'), build404Html(template)),
]));

await writeFile(path.join(distDir, 'llms-full.txt'), renderLlmsFull(llmsEntries));

const perLang = Object.keys(seoPages).length + MARKET_AREA_IDS.length + Object.keys(CORE_FALLBACKS).length + SERVICE_IDS.length + 1;
const pageCount = perLang * LANGS.length;
console.log(`Generated static SEO HTML for ${pageCount} pages (${perLang} x ${LANGS.length} lingue) + sitemap.xml.`);
