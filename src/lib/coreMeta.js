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
    // Esperienza, About, Contatti e FAQ: title e description dalla proposta,
    // §6 (blocco 4). Privacy: title invariato (§6).
    '/projects': {
      title: 'Esperienza e case study | GP & Partners',
      description: 'Progetti scelti di distribuzione retail USA, partnership strategiche e tecnologia, descritti senza nomi di clienti. Guarda come si lavora.',
    },
    '/about': {
      title: 'About GP & Partners | US Market Entry',
      description: 'GP & Partners: oltre 18 anni nei mercati internazionali tra Italia, Londra e Stati Uniti. Come lavoriamo e come coordiniamo i progetti USA.',
    },
    '/contact': {
      title: 'Contatti via email o modulo | GP & Partners',
      description: 'Raccontaci cosa vuoi aprire negli USA: un canale di vendita, una sede produttiva, un ufficio o un evento. Usa il modulo o scrivici via email.',
    },
    // Pagina nuova (§5.1): JSON-LD proprio (FAQPage + BreadcrumbList), come
    // le pagine servizio, quindi niente breadcrumb generico in Seo.jsx.
    '/faq': {
      title: 'FAQ: aprire una presenza negli USA | GP & Partners',
      description: 'Risposte su canali di vendita, sedi produttive, uffici commerciali ed eventi negli USA: come funziona, a chi serve, cosa preparare.',
      hasPageJsonLd: true,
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
    // Experience, About, Contact and FAQ: title and description from the
    // proposal, §6 (block 4). Privacy: title unchanged (§6).
    '/projects': {
      title: 'Selected Work & Case Studies | GP & Partners',
      description: 'Selected projects in US retail distribution, strategic partnerships and technology, described without client names. See how the work is done.',
    },
    '/about': {
      title: 'About Gianluca Piazza | GP & Partners',
      description: 'GP & Partners: 18+ years in international markets across Italy, London and the United States. How we work and how we coordinate US projects.',
    },
    '/contact': {
      title: 'Contact Us by Email or Form | GP & Partners',
      description: 'Tell us what you want to open in the US: a sales channel, a production site, an office or an event. Use the form or write to our email.',
    },
    // New page (§5.1): own JSON-LD (FAQPage + BreadcrumbList).
    '/faq': {
      title: 'FAQ: Opening a Presence in the US | GP & Partners',
      description: 'Answers on US sales channels, production sites, commercial offices and events: how it works, who it is for, what to prepare.',
      hasPageJsonLd: true,
    },
    '/privacy': {
      title: 'Privacy & Cookie Policy | GP & Partners',
      description: 'Privacy notice and cookie policy for gianlucapiazza.com.',
    },
  },
};

// Retrocompatibilita': alcuni moduli importano ancora il default italiano.
export const coreMeta = coreMetaByLang.it;
