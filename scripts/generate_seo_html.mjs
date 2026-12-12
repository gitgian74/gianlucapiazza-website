import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoPages } from '../src/pages/seo/seoPageData.js';
import { marketLandingData } from '../src/pages/markets/marketLandingData.js';
import { marketPath, marketRoutes } from '../src/pages/markets/marketRoutes.js';
import { translations } from '../src/translations.js';
import { coreMetaByLang } from '../src/lib/coreMeta.js';
import { alternatePath, langPath, LANGS } from '../src/lib/locale.js';
import { CONTACT_ANCHOR, CONTACT_EMAIL, GUIDE_PATHS, MARKET_AREAS, serviceAreaPath } from '../src/lib/siteLinks.js';
import { SERVICE_IDS, buildServicePageJsonLd, servicePages } from '../src/pages/services/servicePageData.js';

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

function buildJsonLd(page, content, lang) {
  // Deve concordare con il canonical della stessa pagina: dichiarare l'URL
  // italiano su una pagina /en la farebbe consolidare sulla controparte
  // italiana, annullando l'indicizzazione separata.
  const pageUrl = `${siteUrl}${langPath(page.path, lang)}`;
  const homeUrl = `${siteUrl}${langPath('/', lang)}`;
  const servicesUrl = `${siteUrl}${langPath('/services', lang)}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: content.hero,
        description: content.description,
        serviceType: content.hero,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${siteUrl}/#organization`,
          name: 'GP & Partners',
          url: siteUrl,
          founder: {
            '@type': 'Person',
            '@id': `${siteUrl}/about#person`,
            name: 'Gianluca Piazza',
          },
        },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Place', name: 'Europe' },
        ],
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Italian and European companies entering or growing in the US market',
        },
        keywords: page.keywords,
        url: pageUrl,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: content.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: servicesUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: content.hero,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

function renderFallback(page, content, lang) {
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
          <a href="${escapeAttr(langPath('/', lang))}">Home</a> / <a href="${escapeAttr(langPath('/services', lang))}">Services</a> / <span>${escapeHtml(content.hero)}</span>
        </nav>
        <h1>${escapeHtml(content.hero)}</h1>
        <p>${escapeHtml(content.subtitle)}</p>
        <p>${escapeHtml(content.answer)}</p>
        <h2>${escapeHtml(content.processTitle)}</h2>
        <ul>${bullets}</ul>
        <h2>FAQ</h2>
        ${faqs}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(translations[lang].cta.button)}</a></p>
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

// selfPath: URL completo della pagina nella sua lingua; serve per le pagine
// con slug tradotto (servizi), dove l'inglese non è «/en + slug italiano».
function applyMeta(template, { title, description, pageUrl, image, jsonLd, fallback, lang, basePath, selfPath }) {
  let html = template;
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
    jsonLd: JSON.stringify(buildJsonLd(page, content, lang)),
    fallback: renderFallback(page, content, lang),
    lang,
    basePath: page.path,
  });
}

function buildMarketJsonLd(page, content, pagePath, lang) {
  const pageUrl = `${siteUrl}${langPath(pagePath, lang)}`;
  const homeUrl = `${siteUrl}${langPath('/', lang)}`;
  const faqNode = content.faqs?.length
    ? [{
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: content.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      }]
    : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...faqNode,
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: content.hero,
        description: content.seoDesc,
        serviceType: content.hero,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${siteUrl}/#organization`,
          name: 'GP & Partners',
          url: siteUrl,
          founder: {
            '@type': 'Person',
            '@id': `${siteUrl}/about#person`,
            name: 'Gianluca Piazza',
          },
        },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Place', name: 'Europe' },
        ],
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Italian and European companies entering or growing in the US market',
        },
        keywords: page.keywords,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: content.hero,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

function renderMarketFallback(content, lang) {
  const why = content.whyItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const areas = content.marketsList
    .map((area) => `<article><h3>${escapeHtml(area.name)}</h3><p>${escapeHtml(area.note)}</p></article>`)
    .join('');
  const services = content.servicesList.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const faqs = (content.faqs || [])
    .map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`)
    .join('');
  const faqSection = faqs ? `<h2>FAQ</h2>\n        ${faqs}` : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb">
          <a href="${escapeAttr(langPath('/', lang))}">Home</a> / <span>${escapeHtml(content.hero)}</span>
        </nav>
        <h1>${escapeHtml(content.hero)}</h1>
        <p>${escapeHtml(content.heroSub)}</p>
        <p>${escapeHtml(content.intro)}</p>
        <h2>${escapeHtml(content.why)}</h2>
        <ul>${why}</ul>
        <h2>${escapeHtml(content.markets)}</h2>
        ${areas}
        <h2>${escapeHtml(content.services)}</h2>
        <ul>${services}</ul>
        ${faqSection}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(content.ctaBtn)}</a></p>
      </main>
    `;
}

function buildMarketPageHtml(template, page, pagePath, lang) {
  const content = page[lang];
  const pageUrl = `${siteUrl}${langPath(pagePath, lang)}`;

  return applyMeta(template, {
    title: escapeAttr(content.seoTitle),
    description: escapeAttr(content.seoDesc),
    pageUrl,
    image: `${siteUrl}${page.image}`,
    jsonLd: JSON.stringify(buildMarketJsonLd(page, content, pagePath, lang)),
    fallback: renderMarketFallback(content, lang),
    lang,
    basePath: pagePath,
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

function renderAboutFallback(t, lang) {
  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">Home</a> / <span>${escapeHtml(t.about.title)}</span></nav>
        <h1>${escapeHtml(t.about.heroHeadline)}</h1>
        <p>${escapeHtml(t.about.intro)}</p>
        <h2>${escapeHtml(t.about.experienceTitle)}</h2>
        <p>${escapeHtml(t.about.experience1)}</p>
        <p>${escapeHtml(t.about.experience2)}</p>
        <h2>${escapeHtml(t.about.projectsTitle)}</h2>
        <p>${escapeHtml(t.about.projects)}</p>
        <h2>${escapeHtml(t.about.backgroundTitle)}</h2>
        <p>${escapeHtml(t.about.background)}</p>
        <h2>${escapeHtml(t.about.principlesTitle)}</h2>
        <ul>${listItems(t.about.principles)}</ul>
        <h2>${escapeHtml(t.about.skillsTitle)}</h2>
        <ul>${listItems(t.about.skills)}</ul>
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.about.primaryCta)}</a></p>
      </main>
    `;
}

// Indice Servizi (blocco 2, proposta §3.5): stessi testi e stesso ordine di
// src/pages/Services.jsx. Le quattro aree hanno titolo e testo della home e,
// come «Cosa include», i passi approvati della pagina servizio.
function renderServicesFallback(t, lang) {
  const s = t.services;
  const contactLink = `<p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>`;
  const areas = t.home.areas.items
    .map((item) => {
      const includes = listItems(servicePages[item.id][lang].steps.map((step) => step.title));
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
          ${contactLink}
        </article>
        <h2>${escapeHtml(s.pathsTitle)}</h2>
        <ul>${guideLinks}</ul>
        ${contactLink}
      </main>
    `;
}

// Pagina servizio (blocco 2, proposta §3): stesso ordine di
// src/pages/services/ServicePage.jsx. Il link CTA è il bottone unico.
function renderServiceFallback(id, t, lang) {
  const page = servicePages[id];
  const c = page[lang];
  const labels = t.services.page;
  const steps = c.steps
    .map((step) => `<li><strong>${escapeHtml(step.title)}.</strong> ${escapeHtml(step.text)}</li>`)
    .join('');
  const faqs = c.faqs
    .map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`)
    .join('');
  const guides = page.relatedGuides.length
    ? `<h2>${escapeHtml(t.footer.guides)}</h2>
        <ul>${page.relatedGuides.map((guidePath) => `<li><a href="${escapeAttr(langPath(guidePath, lang))}">${escapeHtml(t.footer.guideLabels[guidePath])}</a></li>`).join('')}</ul>`
    : '';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb">
          <a href="${escapeAttr(langPath('/', lang))}">${escapeHtml(t.nav.home)}</a> / <a href="${escapeAttr(langPath('/services', lang))}">${escapeHtml(t.nav.services)}</a> / <span>${escapeHtml(c.h1)}</span>
        </nav>
        <h1>${escapeHtml(c.h1)}</h1>
        <p>${escapeHtml(c.sub)}</p>
        <h2>${escapeHtml(labels.problem)}</h2>
        <p>${escapeHtml(c.problem)}</p>
        <h2>${escapeHtml(labels.experience)}</h2>
        <p>${escapeHtml(c.experience)}</p>
        <h2>${escapeHtml(labels.steps)}</h2>
        <ol>${steps}</ol>
        <h2>${escapeHtml(labels.audience)}</h2>
        <p>${escapeHtml(c.audience)}</p>
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.cta.button)}</a></p>
        <h2>${escapeHtml(labels.faqs)}</h2>
        ${faqs}
        ${guides}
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

function renderProjectsFallback(t, lang) {
  const projects = Object.keys(t.projects)
    .filter((key) => /^project\d+$/.test(key))
    .map((key) => t.projects[key])
    .map((p) => `<article><h2>${escapeHtml(p.title)}</h2><p>${escapeHtml(p.objectiveText)} (${escapeHtml(p.marketName)})</p><ul>${listItems(p.resultsList)}</ul></article>`)
    .join('');

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">Home</a> / <span>${escapeHtml(t.projects.title)}</span></nav>
        <h1>${escapeHtml(t.projects.title)}</h1>
        <p>${escapeHtml(t.projects.subtitle)}</p>
        ${projects}
        <p><a href="${escapeAttr(langPath('/contact', lang))}">${escapeHtml(t.home.contactMe)}</a></p>
      </main>
    `;
}

function renderContactFallback(t, lang) {
  const info = t.contact.info;
  const contactEmail = 'mail@gianlucapiazza.com';

  return `
      <main class="seo-static-fallback">
        <nav aria-label="Breadcrumb"><a href="${escapeAttr(langPath('/', lang))}">Home</a> / <span>${escapeHtml(t.contact.title)}</span></nav>
        <h1>${escapeHtml(t.contact.title)}</h1>
        <p>${escapeHtml(t.contact.subtitle)}</p>
        <h2>${escapeHtml(info.title)}</h2>
        <ul>
          <li>${escapeHtml(info.emailLabel)}: <a href="mailto:${escapeAttr(contactEmail)}">${escapeHtml(contactEmail)}</a></li>
          <li>${escapeHtml(info.locationLabel)}: ${escapeHtml(info.location)}</li>
          <li><a href="https://www.linkedin.com/company/gp-and-partners/">LinkedIn — GP &amp; Partners</a></li>
          <li><a href="https://www.instagram.com/gpandpartners/">Instagram — gpandpartners</a></li>
          <li><a href="https://www.facebook.com/1187612164429372">Facebook — GP &amp; Partners</a></li>
          <li><a href="https://www.linkedin.com/in/gianlucapiazza/">${escapeHtml(info.founderLinkedin)}</a></li>
        </ul>
        <p>${escapeHtml(t.contact.form.nextStep)}</p>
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
        <p>${escapeHtml(p.controller.text)} ${escapeHtml(p.controller.name)}, ${escapeHtml(p.controller.address)} — ${escapeHtml(p.controller.email)}</p>
        ${section(p.collection)}
        ${section(p.cookies)}
        ${section(p.sharing)}
        ${section(p.retention)}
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
  '/privacy': renderPrivacyFallback,
};

function buildCorePageHtml(template, pagePath, lang) {
  const meta = coreMetaByLang[lang][pagePath];
  const pageUrl = `${siteUrl}${langPath(pagePath, lang)}`;

  return applyMeta(template, {
    title: escapeAttr(meta.title),
    description: escapeAttr(meta.description),
    pageUrl,
    image: defaultImage,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': pageUrl,
      name: meta.title,
      description: meta.description,
      url: pageUrl,
      isPartOf: { '@id': `${siteUrl}/#organization` },
    }),
    fallback: CORE_FALLBACKS[pagePath](translations[lang], lang),
    lang,
    basePath: pagePath,
  });
}

// Site-level JSON-LD (Organization/Person/WebSite) lives statically in
// index.html and is inherited by every prerendered page; here the home only
// needs its fallback content.
function buildHomeHtml(template, lang) {
  const meta = coreMetaByLang[lang]['/'];
  const pageUrl = `${siteUrl}${langPath('/', lang)}`;

  return applyMeta(template, {
    title: escapeAttr(meta.title),
    description: escapeAttr(meta.description),
    pageUrl,
    image: defaultImage,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': pageUrl,
      name: meta.title,
      description: meta.description,
      url: pageUrl,
      inLanguage: lang,
      isPartOf: { '@id': `${siteUrl}/#organization` },
    }),
    fallback: renderHomeFallback(translations[lang], lang),
    lang,
    basePath: '/',
  });
}

// Sitemap is generated here (dist/sitemap.xml) so market and SEO landing
// routes can never drift from marketRoutes.js / seoPageData.js. Bump the
// lastmod constants when the related content changes.
const CORE_SITEMAP_URLS = [
  { path: '/', lastmod: '2026-12-12', changefreq: 'monthly', priority: '1.0' },
  { path: '/services', lastmod: '2026-12-12', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', lastmod: '2026-06-03', changefreq: 'monthly', priority: '0.8' },
];
// Pagine servizio (blocco 2): slug diversi per lingua, quindi `paths` al
// posto di `path`.
const SERVICE_LASTMOD = '2026-12-12';
const MARKET_LASTMOD = '2026-07-03';
const MARKET_LASTMOD_OVERRIDES = {
  '/mercati/chicago': '2026-12-07',
};
const SEO_LASTMOD_DEFAULT = '2026-06-03';
const SEO_LASTMOD_OVERRIDES = {
  '/buyer-readiness-usa': '2026-07-02',
  '/food-beverage-usa': '2026-06-04',
  '/moda-design-usa': '2026-06-04',
  '/agente-vs-distributore-usa': '2026-06-04',
};

function renderSitemap() {
  const urls = [
    ...CORE_SITEMAP_URLS,
    ...SERVICE_IDS.map((id) => ({
      paths: servicePages[id].paths,
      lastmod: SERVICE_LASTMOD,
      changefreq: 'monthly',
      priority: '0.9',
    })),
    ...marketRoutes.map(({ slug }) => ({
      path: marketPath(slug),
      lastmod: MARKET_LASTMOD_OVERRIDES[marketPath(slug)] ?? MARKET_LASTMOD,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...Object.values(seoPages).map((page) => ({
      path: page.path,
      lastmod: SEO_LASTMOD_OVERRIDES[page.path] ?? SEO_LASTMOD_DEFAULT,
      changefreq: 'monthly',
      priority: '0.9',
    })),
    { path: '/privacy', lastmod: '2026-06-03', changefreq: 'yearly', priority: '0.2' },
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

const missingData = marketRoutes.filter(({ slug }) => !marketLandingData[slug]);
if (missingData.length > 0) {
  throw new Error(`marketRoutes slugs without marketLandingData entry: ${missingData.map((r) => r.slug).join(', ')}`);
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
    '> GP & Partners helps Italian and European companies enter and grow in the US market.',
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
function build404Html(template) {
  const t = translations.it;
  const en = translations.en;
  let html = template;
  html = html.replace(/<html lang="[^"]*">/, '<html lang="it">');
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(t.notFound.title)} | GP &amp; Partners</title>`);
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, '');
  html = html.replace('<div id="root"></div>', `<div id="root">
      <main class="seo-static-fallback">
        <h1>${escapeHtml(t.notFound.title)}</h1>
        <p>${escapeHtml(t.notFound.subtitle)}</p>
        <p><a href="/">${escapeHtml(t.notFound.cta)}</a></p>
        <hr />
        <h2>${escapeHtml(en.notFound.title)}</h2>
        <p>${escapeHtml(en.notFound.subtitle)}</p>
        <p><a href="/en">${escapeHtml(en.notFound.cta)}</a></p>
      </main>
    </div>`);
  return html;
}

await Promise.all(LANGS.flatMap((lang) => [
  ...Object.values(seoPages).map((page) =>
    writePage(page.path, lang, buildPageHtml(template, page, lang))),
  ...marketRoutes.map(({ slug }) =>
    writePage(marketPath(slug), lang, buildMarketPageHtml(template, marketLandingData[slug], marketPath(slug), lang))),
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

const perLang = Object.keys(seoPages).length + marketRoutes.length + Object.keys(CORE_FALLBACKS).length + SERVICE_IDS.length + 1;
const pageCount = perLang * LANGS.length;
console.log(`Generated static SEO HTML for ${pageCount} pages (${perLang} x ${LANGS.length} lingue) + sitemap.xml.`);
