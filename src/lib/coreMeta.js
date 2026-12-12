// Meta for the core (non-landing) routes. Shared between the runtime Seo
// component and scripts/generate_seo_html.mjs, which prerenders static
// fallbacks so non-JS crawlers (GPTBot, ClaudeBot, PerplexityBot) see content.
//
// Bilingue: le pagine sotto /en devono avere titolo e descrizione in inglese,
// altrimenti verrebbero servite a un pubblico anglofono con meta italiani e
// non competerebbero su nessuna query nella lingua del mercato di sbocco.
export const coreMetaByLang = {
  it: {
    // Home: title e description dalla proposta di riposizionamento, §6.
    '/': {
      title: 'Canali di vendita, sedi ed eventi USA | GP & Partners',
      description: 'Aiutiamo le aziende italiane ed europee a entrare nel mercato USA: canale di vendita, sede produttiva, ufficio commerciale o evento. Scrivici.',
      keywords: 'USA market entry partner operativo, ricerca distributori USA, buyer readiness USA, temporary export manager USA, GP & Partners',
    },
    // Indice Servizi: title e description dalla proposta, §6 (blocco 2).
    '/services': {
      title: 'Servizi USA: canale, sede, ufficio, eventi | GP & Partners',
      description: 'Quattro modi per aiutare le aziende italiane ed europee a entrare nel mercato USA: canale di vendita, sede produttiva, ufficio, eventi.',
    },
    '/projects': {
      title: 'Progetti e Case Study Internazionali | GP & Partners',
      description: 'Case study GP & Partners di internazionalizzazione, partnership retail, distribuzione, business intelligence e trasformazione digitale.',
    },
    '/about': {
      title: 'Chi Siamo | GP & Partners',
      description: 'Profilo operativo di GP & Partners: team per internazionalizzazione, business development, partnership strategiche e mercato USA.',
    },
    '/contact': {
      title: 'Contatti | GP & Partners',
      description: 'Contatta GP & Partners per progetti di internazionalizzazione, sviluppo commerciale, partnership strategiche e ingresso in nuovi mercati.',
    },
    '/privacy': {
      title: 'Informativa Privacy e Cookie | GP & Partners',
      description: 'Informativa privacy e cookie policy del sito gianlucapiazza.com.',
    },
  },
  en: {
    // Home: title and description from the repositioning proposal, §6.
    '/': {
      title: 'US Sales Channels, Sites, Offices & Events | GP & Partners',
      description: 'We help Italian and European companies enter the US market: sales channel, production site, commercial office or high-level event. Write to us.',
      keywords: 'USA market entry partner, US distributor search, buyer readiness USA, temporary export manager USA, GP & Partners',
    },
    // Services index: title and description from the proposal, §6 (block 2).
    '/services': {
      title: 'Services: US Channel, Site, Office, Events | GP & Partners',
      description: 'Four ways we help Italian and European companies enter the US market: sales channel, production site, commercial office, high-level events.',
    },
    '/projects': {
      title: 'International Projects and Case Studies | GP & Partners',
      description: 'GP & Partners case studies in internationalisation, retail partnerships, distribution, business intelligence and digital transformation.',
    },
    '/about': {
      title: 'About Us | GP & Partners',
      description: 'Operating profile of GP & Partners: a team for internationalisation, business development, strategic partnerships and the US market.',
    },
    '/contact': {
      title: 'Contact | GP & Partners',
      description: 'Contact GP & Partners for internationalisation projects, commercial development, strategic partnerships and entry into new markets.',
    },
    '/privacy': {
      title: 'Privacy & Cookie Policy | GP & Partners',
      description: 'Privacy notice and cookie policy for gianlucapiazza.com.',
    },
  },
};

// Retrocompatibilita': alcuni moduli importano ancora il default italiano.
export const coreMeta = coreMetaByLang.it;
