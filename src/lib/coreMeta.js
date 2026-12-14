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
    // Blocco 5: tolte le keywords del vecchio posizionamento («temporary
    // export manager», «partner operativo»), che la proposta non usa più.
    '/': {
      title: 'Vendite, sedi, uffici, eventi e contract USA | GP & Partners',
      // Fase 4 (testi di Marketing del 14/12/2026, punti 1, 4 e 7):
      // description nuove di home, /services, /projects e /faq; i title restano.
      description: 'Aiutiamo le aziende italiane ed europee a entrare nel mercato USA: vendite, sede produttiva, ufficio, eventi e project management contract. Scrivici.',
    },
    // Indice Servizi: title dalla proposta, §6 (blocco 2).
    '/services': {
      title: 'Servizi per entrare nel mercato USA | GP & Partners',
      description: 'Cinque attività per entrare nel mercato USA: canale di vendita, sede produttiva, ufficio commerciale, eventi e project management contract.',
    },
    // Esperienza, About, Contatti e FAQ: title e description dalla proposta,
    // §6 (blocco 4). Privacy: title invariato (§6).
    '/projects': {
      title: 'Esperienza e case study | GP & Partners',
      description: 'Sette progetti di distribuzione retail, partnership e tecnologia, senza nomi di clienti: contesto, cosa abbiamo fatto, risultato.',
    },
    '/about': {
      title: 'Chi siamo: GP & Partners, mercato USA | GP & Partners',
      description: 'GP & Partners: oltre 18 anni nei mercati internazionali tra Italia, Londra e Stati Uniti. Come lavoriamo e come coordiniamo i progetti USA.',
    },
    '/contact': {
      title: 'Contatti via email o modulo | GP & Partners',
      description: 'Raccontaci cosa vuoi fare negli USA: canale di vendita, sede produttiva, ufficio, evento o commessa contract. Usa il modulo o scrivici via email.',
    },
    // Pagina nuova (§5.1): JSON-LD proprio (FAQPage + BreadcrumbList), come
    // le pagine servizio, quindi niente breadcrumb generico in Seo.jsx.
    '/faq': {
      title: 'FAQ: aprire una presenza negli USA | GP & Partners',
      description: 'Risposte su canali di vendita, sedi produttive, uffici, eventi e project management contract negli USA: come funziona e cosa preparare.',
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
      title: 'US Sales, Sites, Offices, Events & Contract | GP & Partners',
      description: 'We help Italian and European companies enter the US market: sales, production site, office, events and contract project management. Write to us.',
    },
    // Services index: title from the proposal, §6 (block 2).
    '/services': {
      title: 'US Services for Market Entry | GP & Partners',
      description: 'Five ways Italian and European companies enter the US market: sales channel, production site, commercial office, events, contract project management.',
    },
    // Experience, About, Contact and FAQ: title and description from the
    // proposal, §6 (block 4). Privacy: title unchanged (§6).
    '/projects': {
      title: 'Selected Work & Case Studies | GP & Partners',
      description: 'Seven projects in retail distribution, partnerships and technology, told without client names: context, what we did, outcome.',
    },
    '/about': {
      title: 'About Gianluca Piazza | GP & Partners',
      description: 'GP & Partners: 18+ years in international markets across Italy, London and the United States. How we work and how we coordinate US projects.',
    },
    '/contact': {
      title: 'Contact Us by Email or Form | GP & Partners',
      description: 'Tell us what you want to do in the US: a sales channel, a production site, an office, an event or a contract job. Use the form or write to us.',
    },
    // New page (§5.1): own JSON-LD (FAQPage + BreadcrumbList).
    '/faq': {
      title: 'FAQ: Opening a Presence in the US | GP & Partners',
      description: 'Answers on US sales channels, production sites, offices, events and contract project management: how it works and what to prepare.',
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
