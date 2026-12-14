// Fonti citate nei testi delle aree di mercato (correzioni di Marketing alla
// preview della PR #52, punto A4): dopo «Fonte: » / «Source: » il nome della
// fonte diventa un link esterno. Le parole restano quelle dei testi di
// Marketing: qui c'è solo la corrispondenza nome → URL (tabella A4).
// Funzione pura: la usano la pagina React (MarketAreaPage.jsx) e l'HTML
// statico (scripts/generate_seo_html.mjs). Il JSON-LD resta testo semplice.
const PORTMIAMI_STATS_URL = 'https://www.miamidade.gov/resources-port/documents/portmiami-main-overall-statistics.pdf';
const MIA_RANKINGS_URL = 'https://www.miami-airport.com/library/pdfdoc/Cargo%20Documents/2025%20Rankings%20-%20US%20and%20Worldwide.pdf';
// Rifiniture del 14/12/2026: fonte FDA nelle FAQ Florida (stesso nome in IT e EN).
const FDA_IMPORTING_HUMAN_FOODS_URL = 'https://www.fda.gov/industry/importing-fda-regulated-products/importing-human-foods';

export const SOURCE_LINKS = [
  { label: 'PortMiami, Overall Statistics 2025', href: PORTMIAMI_STATS_URL },
  { label: 'Miami International Airport, classifica 2025 su dati ACI', href: MIA_RANKINGS_URL },
  { label: 'Miami International Airport, 2025 ranking based on ACI data', href: MIA_RANKINGS_URL },
  { label: 'FDA, Importing Human Foods', href: FDA_IMPORTING_HUMAN_FOODS_URL },
];

const SOURCE_PREFIXES = ['Fonte: ', 'Source: '];

/**
 * Divide un testo in pezzi: `{ text }`, oppure `{ text, href }` per il nome di
 * una fonte nota. Uniti in ordine, i pezzi ridanno il testo di partenza.
 */
export function splitSourceLinks(text) {
  const parts = [];
  let rest = String(text);
  while (rest) {
    let best = null;
    for (const source of SOURCE_LINKS) {
      for (const prefix of SOURCE_PREFIXES) {
        const at = rest.indexOf(prefix + source.label);
        if (at !== -1 && (!best || at < best.at)) {
          best = { at: at + prefix.length, source };
        }
      }
    }
    if (!best) break;
    parts.push({ text: rest.slice(0, best.at) });
    parts.push({ text: best.source.label, href: best.source.href });
    rest = rest.slice(best.at + best.source.label.length);
  }
  if (rest) parts.push({ text: rest });
  return parts;
}
