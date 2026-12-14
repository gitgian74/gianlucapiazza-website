#!/usr/bin/env node
// Controllo SEO dell'HTML statico (riposizionamento, blocco 5). Va eseguito
// dopo la build (pnpm build), perché legge dist/.
//
// 1. Tabella di title e meta description di ogni pagina: title ≤ 60 caratteri
//    e description ≤ 155 (proposta, §6 e §4bis.1); title unici; og:title,
//    og:description, twitter:title e twitter:description uguali; lang della
//    pagina; un solo <h1> nell'HTML statico. 404.html: title ≤ 60,
//    «noindex, follow», nessun canonical, hreflang o og:url (blocco 6).
// 2. Sitemap: 48 URL (46 di §4bis.5 più le 2 del blocco 9), nessun doppione, nessuna sorgente di redirect
//    di vercel.json, ognuna con il suo file in dist e nessuna pagina in dist
//    fuori sitemap (404.html a parte); canonical = <loc>; hreflang it, en e
//    x-default reciproci e uguali agli alternate della sitemap.
// 3. JSON-LD: ogni blocco è JSON valido, c'è il blocco di sito, nessun
//    indirizzo né telefono.
// 4. Contatti: nelle pagine, nella sitemap e nei file llms l'unica email del
//    dominio è CONTACT_EMAIL (src/lib/siteLinks.js); nessun indirizzo stradale.
// 5. Grep dei termini vietati (scripts/forbidden-terms.json) senza distinzione
//    tra maiuscole e minuscole su src/, public/, scripts/, dist/ e index.html.
//    Le eccezioni, solo stringhe esatte, stanno nello stesso file («exceptions»),
//    che è l'unico escluso dalla ricerca. I termini di «manualReview» vengono
//    solo elencati, per il controllo a mano. I file binari (immagini, video,
//    PDF, font) non vengono letti e sono contati a parte.
//
// Uso: node scripts/check_seo_dist.mjs [--dist <cartella>]
// Esce con 0 se tutti i controlli passano, con 1 altrimenti.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTACT_EMAIL } from '../src/lib/siteLinks.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://gianlucapiazza.com';
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;
// Proposta §4bis.5: 46 URL finali (23 pagine x 2 lingue). Blocco 9: 48 (24 x 2)
// con la pagina servizio «Project Management Contract e Furniture». Se si
// aggiunge o si toglie una pagina, il numero va aggiornato qui insieme alla
// sitemap.
const EXPECTED_SITEMAP_URLS = 48;

const distFlag = process.argv.indexOf('--dist');
const DIST = distFlag >= 0 ? path.resolve(process.argv[distFlag + 1]) : path.join(ROOT, 'dist');

const TERMS_FILE = 'scripts/forbidden-terms.json';
const forbidden = JSON.parse(readFileSync(path.join(ROOT, TERMS_FILE), 'utf8'));

// Eccezioni del grep: il file dell'elenco, poi le stringhe esatte dichiarate lì,
// tolte dal testo prima della ricerca. Ogni altra occorrenza nello stesso file
// viene comunque trovata.
const EXCEPTIONS = [
  { match: (file) => file === TERMS_FILE, all: true, why: 'elenco dei termini usato dai controlli' },
  ...forbidden.exceptions.map((item) => ({
    match: (file) => (item.files || []).includes(file) || Boolean(item.prefix && file.startsWith(item.prefix)),
    tokens: item.tokens,
    why: item.why,
  })),
];

const BINARY_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.avif', '.pdf', '.mp4', '.webm', '.woff', '.woff2', '.ttf', '.otf', '.zip', '.pyc']);

const failures = [];
const fail = (section, message) => failures.push(`${section}: ${message}`);

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return entry.name === 'node_modules' || entry.name === '__pycache__' ? [] : walk(full);
    }
    return [full];
  });
}

// Percorso mostrato e usato per le eccezioni: «dist/…» anche con --dist.
function displayPath(file) {
  const inDist = path.relative(DIST, file);
  if (!inDist.startsWith('..') && !path.isAbsolute(inDist)) {
    return `dist/${inDist.split(path.sep).join('/')}`;
  }
  return path.relative(ROOT, file).split(path.sep).join('/');
}

function decodeEntities(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

const chars = (value) => [...value].length;
const cell = (value) => String(value ?? '').replaceAll('|', '\\|');
const pathOf = (url) => url.replace(SITE, '') || '/';
const langOf = (urlPath) => (urlPath === '/en' || urlPath.startsWith('/en/') ? 'en' : 'it');

function attr(html, pattern) {
  const match = html.match(pattern);
  return match ? decodeEntities(match[1]) : null;
}

function readPage(file, urlPath) {
  const html = readFileSync(file, 'utf8');
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  const root = html.match(/<div id="root">([\s\S]*)<\/div>/);
  return {
    file,
    urlPath,
    html,
    lang: attr(html, /<html lang="([^"]*)"/),
    title: attr(html, /<title>([^<]*)<\/title>/),
    description: attr(html, /<meta name="description" content="([^"]*)"/),
    ogTitle: attr(html, /<meta property="og:title" content="([^"]*)"/),
    ogDescription: attr(html, /<meta property="og:description" content="([^"]*)"/),
    twitterTitle: attr(html, /<meta name="twitter:title" content="([^"]*)"/),
    twitterDescription: attr(html, /<meta name="twitter:description" content="([^"]*)"/),
    canonical: attr(html, /<link rel="canonical" href="([^"]*)"/),
    ogUrl: attr(html, /<meta property="og:url" content="([^"]*)"/),
    robots: attr(html, /<meta name="robots" content="([^"]*)"/),
    hreflang: Object.fromEntries(alternates.map((match) => [match[1], match[2]])),
    hreflangCount: alternates.length,
    h1Count: root ? (root[1].match(/<h1[\s>]/g) || []).length : 0,
  };
}

if (!existsSync(path.join(DIST, 'index.html'))) {
  console.error(`dist non trovato o vuoto: ${DIST}. Eseguire prima la build.`);
  process.exit(1);
}

// 1. Title e meta description ------------------------------------------------
const pages = walk(DIST)
  .filter((file) => path.basename(file) === 'index.html')
  .map((file) => {
    const dir = path.relative(DIST, path.dirname(file)).split(path.sep).join('/');
    return readPage(file, dir ? `/${dir}` : '/');
  })
  .sort((a, b) => a.urlPath.localeCompare(b.urlPath));

console.log(`\n1. Title (max ${TITLE_MAX} caratteri) e meta description (max ${DESCRIPTION_MAX}): ${pages.length} pagine in ${displayPath(DIST)}\n`);
console.log('| # | URL | Title | Car. title | Car. description | Esito |');
console.log('|---|---|---|---|---|---|');
const seenTitles = new Map();
pages.forEach((page, index) => {
  const problems = [];
  const titleLength = page.title ? chars(page.title) : 0;
  const descriptionLength = page.description ? chars(page.description) : 0;
  if (!page.title) problems.push('title mancante');
  if (!page.description) problems.push('description mancante');
  if (titleLength > TITLE_MAX) problems.push(`title oltre ${TITLE_MAX}`);
  if (descriptionLength > DESCRIPTION_MAX) problems.push(`description oltre ${DESCRIPTION_MAX}`);
  if (page.ogTitle !== page.title || page.twitterTitle !== page.title) problems.push('og/twitter title diverso dal title');
  if (page.ogDescription !== page.description || page.twitterDescription !== page.description) problems.push('og/twitter description diversa');
  if (page.title && seenTitles.has(page.title)) problems.push(`title uguale a ${seenTitles.get(page.title)}`);
  if (page.lang !== langOf(page.urlPath)) problems.push(`lang ${page.lang}`);
  if (page.h1Count !== 1) problems.push(`${page.h1Count} h1 nell'HTML statico`);
  if (page.title) seenTitles.set(page.title, page.urlPath);
  problems.forEach((problem) => fail('meta', `${page.urlPath}: ${problem}`));
  console.log(`| ${index + 1} | ${page.urlPath} | ${cell(page.title)} | ${titleLength} | ${descriptionLength} | ${problems.length ? `NO: ${cell(problems.join('; '))}` : 'ok'} |`);
});

const notFoundFile = path.join(DIST, '404.html');
const notFound = existsSync(notFoundFile) ? readPage(notFoundFile, '/404.html') : null;
if (!notFound) {
  fail('404', 'dist/404.html mancante');
} else {
  // Blocco 6, punto 7: noindex, follow; niente canonical, hreflang o og:url.
  const robots = notFound.robots || '';
  const ok = notFound.title && chars(notFound.title) <= TITLE_MAX
    && robots.includes('noindex') && robots.includes('follow') && !robots.includes('nofollow')
    && !notFound.canonical && notFound.hreflangCount === 0 && !notFound.ogUrl;
  if (!ok) fail('404', 'title oltre il limite, robots diverso da «noindex, follow», oppure canonical, hreflang o og:url presenti');
  console.log(`\n404.html (fuori sitemap): title «${notFound.title}» (${chars(notFound.title || '')}), robots «${notFound.robots}», canonical ${notFound.canonical ? 'presente' : 'assente'}, hreflang ${notFound.hreflangCount}, og:url ${notFound.ogUrl ? 'presente' : 'assente'}: ${ok ? 'ok' : 'NO'}`);
}

// 2. Sitemap, canonical, hreflang --------------------------------------------
const sitemapFile = path.join(DIST, 'sitemap.xml');
const sitemap = existsSync(sitemapFile) ? readFileSync(sitemapFile, 'utf8') : '';
if (!sitemap) fail('sitemap', 'dist/sitemap.xml mancante');
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: (block.match(/<loc>([^<]+)<\/loc>/) || [])[1],
  alternates: Object.fromEntries([...block.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((match) => [match[1], match[2]])),
}));
const locs = entries.map((entry) => entry.loc);
const sitemapPaths = new Set(locs.map(pathOf));
const vercel = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
// Solo le sorgenti esatte: «/(.*)» con condizione sull'host (www) non è una pagina.
const redirectSources = new Set((vercel.redirects || []).map((rule) => rule.source).filter((source) => source && !/[(*:]/.test(source)));

if (locs.length !== EXPECTED_SITEMAP_URLS) fail('sitemap', `${locs.length} URL, attese ${EXPECTED_SITEMAP_URLS}`);
locs.filter((loc, index) => locs.indexOf(loc) !== index).forEach((loc) => fail('sitemap', `URL doppia: ${loc}`));
for (const entry of entries) {
  const urlPath = pathOf(entry.loc);
  const lang = langOf(urlPath);
  const other = lang === 'it' ? 'en' : 'it';
  if (redirectSources.has(urlPath)) fail('sitemap', `${urlPath} è una sorgente di redirect in vercel.json`);
  const page = pages.find((item) => item.urlPath === urlPath);
  if (!page) {
    fail('sitemap', `${urlPath}: nessun file in dist`);
    continue;
  }
  if (page.canonical !== entry.loc) fail('canonical', `${urlPath}: canonical ${page.canonical} invece di ${entry.loc}`);
  if ((page.robots || '').includes('noindex')) fail('robots', `${urlPath}: in sitemap ma noindex`);
  if (page.hreflangCount !== 3) fail('hreflang', `${urlPath}: ${page.hreflangCount} link alternate (attesi 3)`);
  for (const hreflang of ['it', 'en', 'x-default']) {
    const href = entry.alternates[hreflang];
    if (!href) fail('sitemap', `${urlPath}: manca l'alternate ${hreflang}`);
    else if (!sitemapPaths.has(pathOf(href))) fail('hreflang', `${urlPath}: l'alternate ${hreflang} (${href}) non è in sitemap`);
    if (page.hreflang[hreflang] !== href) fail('hreflang', `${urlPath}: hreflang ${hreflang} della pagina (${page.hreflang[hreflang]}) diverso dalla sitemap (${href})`);
  }
  if (entry.alternates[lang] !== entry.loc) fail('hreflang', `${urlPath}: l'alternate ${lang} non è la pagina stessa`);
  if (entry.alternates['x-default'] !== entry.alternates.it) fail('hreflang', `${urlPath}: x-default diverso dalla pagina italiana`);
  const pair = entries.find((item) => item.loc === entry.alternates[other]);
  if (!pair || pair.alternates[lang] !== entry.loc) fail('hreflang', `${urlPath}: l'alternate ${other} non punta a questa pagina`);
}
pages
  .filter((page) => !sitemapPaths.has(page.urlPath))
  .forEach((page) => fail('sitemap', `${page.urlPath}: pagina in dist ma non in sitemap`));
console.log(`\n2. Sitemap: ${locs.length} URL (attese ${EXPECTED_SITEMAP_URLS}), ${redirectSources.size} sorgenti di redirect esatte in vercel.json, ${pages.length} pagine in dist.`);

// 3. JSON-LD -------------------------------------------------------------------
function collect(node, keys, types) {
  if (Array.isArray(node)) node.forEach((item) => collect(item, keys, types));
  else if (node && typeof node === 'object') {
    Object.entries(node).forEach(([key, value]) => {
      keys.add(key);
      if (key === '@type') [].concat(value).forEach((type) => types.add(type));
      collect(value, keys, types);
    });
  }
}
let jsonLdBlocks = 0;
for (const page of [...pages, ...(notFound ? [notFound] : [])]) {
  const blocks = [...page.html.matchAll(/<script type="application\/ld\+json"(?: id="([^"]*)")?>([\s\S]*?)<\/script>/g)];
  if (!blocks.some(([, id]) => id === 'structured-data-site')) fail('json-ld', `${page.urlPath}: manca il blocco di sito`);
  for (const [, id, body] of blocks) {
    jsonLdBlocks += 1;
    let data;
    try {
      data = JSON.parse(body);
    } catch (error) {
      fail('json-ld', `${page.urlPath}: JSON non valido in ${id || 'blocco senza id'} (${error.message})`);
      continue;
    }
    const keys = new Set();
    const types = new Set();
    collect(data, keys, types);
    for (const key of ['address', 'telephone', 'streetAddress', 'postalCode']) {
      if (keys.has(key)) fail('json-ld', `${page.urlPath}: «${key}» in ${id || 'blocco senza id'}`);
    }
    if (types.has('PostalAddress')) fail('json-ld', `${page.urlPath}: PostalAddress in ${id || 'blocco senza id'}`);
  }
}
console.log(`\n3. JSON-LD: ${jsonLdBlocks} blocchi letti in ${pages.length + (notFound ? 1 : 0)} pagine.`);

// 4. Email e indirizzo -------------------------------------------------------
const streetAddress = /\b\d{2,5} [A-Z][a-z]+ (?:Cir|St|Ave|Blvd|Rd|Dr|Ln|Way|Ct)\b|\b[A-Z]{2} \d{5}\b/;
const publishedFiles = [...pages.map((page) => page.file), notFoundFile, sitemapFile, path.join(DIST, 'llms.txt'), path.join(DIST, 'llms-full.txt')]
  .filter((file) => existsSync(file));
const otherEmails = new Set();
for (const file of publishedFiles) {
  const text = readFileSync(file, 'utf8');
  for (const [email] of text.matchAll(/[\w.+-]+@gianlucapiazza\.com/g)) {
    if (email !== CONTACT_EMAIL) otherEmails.add(email);
  }
  const address = text.match(streetAddress);
  if (address) fail('indirizzo', `${displayPath(file)}: «${address[0]}»`);
}
otherEmails.forEach((email) => fail('email', `email del dominio diversa da CONTACT_EMAIL: ${email}`));
for (const name of ['llms.txt', 'llms-full.txt']) {
  const file = path.join(DIST, name);
  if (!existsSync(file)) fail('llms', `dist/${name} mancante`);
  else if (!readFileSync(file, 'utf8').includes(CONTACT_EMAIL)) fail('llms', `dist/${name} senza CONTACT_EMAIL`);
}
console.log(`\n4. Contatti: ${publishedFiles.length} file pubblicati letti; email del dominio diverse da CONTACT_EMAIL: ${otherEmails.size}.`);

// 5. Grep dei termini vietati ------------------------------------------------
const terms = [...forbidden.names, ...forbidden.references, ...forbidden.phrases];
const scanFiles = [
  ...['src', 'public', 'scripts'].flatMap((dir) => walk(path.join(ROOT, dir))),
  ...walk(DIST),
  path.join(ROOT, 'index.html'),
];
const hits = [];
const manual = [];
const exceptionCounts = new Map();
const binaries = new Map();
let textFiles = 0;
const lineAt = (text, index) => text.slice(0, index).split('\n').length;

for (const file of scanFiles) {
  const shown = displayPath(file);
  const buffer = readFileSync(file);
  const extension = path.extname(file).toLowerCase();
  if (BINARY_EXTENSIONS.has(extension) || buffer.subarray(0, 8000).includes(0)) {
    binaries.set(extension || '(senza estensione)', (binaries.get(extension || '(senza estensione)') || 0) + 1);
    continue;
  }
  textFiles += 1;
  const exception = EXCEPTIONS.find((item) => item.match(shown));
  if (exception?.all) {
    exceptionCounts.set(exception.why, (exceptionCounts.get(exception.why) || 0) + 1);
    continue;
  }
  let text = buffer.toString('utf8');
  for (const token of exception?.tokens ?? []) {
    const count = text.split(token).length - 1;
    if (count) {
      exceptionCounts.set(exception.why, (exceptionCounts.get(exception.why) || 0) + count);
      text = text.split(token).join(' '.repeat(token.length));
    }
  }
  const lower = text.toLowerCase();
  for (const term of terms) {
    const needle = term.toLowerCase();
    const lines = [];
    for (let index = lower.indexOf(needle); index !== -1; index = lower.indexOf(needle, index + needle.length)) {
      lines.push(lineAt(lower, index));
    }
    if (lines.length) hits.push({ file: shown, term, lines });
  }
  for (const term of forbidden.manualReview) {
    for (const match of text.matchAll(new RegExp(`\\b${term}\\b`, 'g'))) manual.push(`${shown}:${lineAt(text, match.index)}`);
  }
}

const hitCount = hits.reduce((sum, hit) => sum + hit.lines.length, 0);
console.log(`\n5. Grep dei termini vietati (${terms.length} termini, senza distinzione tra maiuscole e minuscole) su src/, public/, scripts/, ${displayPath(DIST)} e index.html`);
console.log(`   File di testo letti: ${textFiles}. File binari non letti: ${[...binaries].map(([ext, count]) => `${count} ${ext}`).join(', ') || 'nessuno'}.`);
console.log(`   Occorrenze: ${hitCount}`);
hits.forEach((hit) => console.log(`   - ${hit.file}: «${hit.term}» x${hit.lines.length} (righe ${hit.lines.slice(0, 10).join(', ')})`));
console.log('   Eccezioni dichiarate (non contate):');
EXCEPTIONS.forEach((item) => console.log(`   - ${item.why}: ${exceptionCounts.get(item.why) || 0}`));
console.log(`   Da controllare a mano (${forbidden.manualReview.length} termini di manualReview, con la maiuscola, parola intera): ${manual.length ? manual.join(', ') : 'nessuna occorrenza'}`);
hits.forEach((hit) => fail('vietati', `${hit.file}: «${hit.term}» x${hit.lines.length}`));

// Esito --------------------------------------------------------------------
// exitCode invece di process.exit(): con un output lungo verso una pipe
// process.exit() può troncare le ultime righe.
if (failures.length) {
  console.log(`\nNON PASSA: ${failures.length} problemi`);
  failures.forEach((failure) => console.log(` - ${failure}`));
  process.exitCode = 1;
} else {
  console.log('\nPASSA: title, description, sitemap, hreflang, JSON-LD, contatti e grep dei vietati sono in regola.');
}
