// Guide e pagine settore. Title e meta description: proposta di
// riposizionamento, tabella §6, alla lettera (blocco 5). I testi delle pagine
// restano quelli di prima: la loro riscrittura e gli slug inglesi sono in
// Fase 2 (proposta §5.2).
import { langPath } from '../../lib/locale.js';

const SITE_URL = 'https://gianlucapiazza.com';

export const seoPages = {
  ricercaDistributoriUsa: {
    path: '/ricerca-distributori-usa',
    // Design fase 3: ogni veduta di città su due pagine al massimo.
    heroImage: '/images/heroes/san-francisco.jpg',
    keywords: 'ricerca distributori USA, distributori Stati Uniti prodotti italiani, importatori USA, canali distribuzione America',
    it: {
      title: 'Ricerca distributori USA | GP & Partners',
      description: 'Come trovare, qualificare e contattare distributori e importatori USA, e cosa verificare prima di concedere territorio o esclusiva.',
      hero: 'Ricerca distributori USA',
      subtitle: 'Trova distributori USA che possono davvero portare il tuo prodotto sul mercato.',
      answer: 'Non cerchiamo nomi in database massivi. Costruiamo una short list qualificata, prepariamo il messaggio commerciale, apriamo conversazioni e filtriamo chi ha margine, canale e interesse reale.',
      processTitle: 'Metodo di qualifica',
      process: [
        'Definizione del profilo distributore ideale e dei canali da evitare.',
        'Mappatura di importatori, distributori, agenti, broker o partner ibridi.',
        'Valutazione di fit su categoria, copertura, portfolio e modello operativo.',
        'Preparazione di materiali sintetici per apertura conversazione.',
        'Outreach, raccolta feedback e shortlist di opzioni perseguibili.',
      ],
      proofTitle: 'Controlli utili prima di scegliere',
      proof: [
        'Allineamento tra prezzo italiano, margine richiesto e prezzo finale USA.',
        'Verifica della coerenza tra territorio coperto e obiettivi dell\'azienda.',
        'Attenzione a esclusiva, minimo d\'ordine, promozione e responsabilità commerciali.',
        'Valutazione del distributore come partner, non solo come contatto in lista.',
      ],
      faqs: [
        ['La ricerca include importatori?', 'Sì, se l\'importatore è il canale corretto per categoria e modello operativo. In alcuni casi servono agenti, broker o partner retail.'],
        ['Posso chiedere distributori per uno Stato specifico?', 'Sì. La segmentazione può essere nazionale, per singolo Stato o focalizzata sui mercati che presidiamo negli Stati Uniti e nei Caraibi, a seconda di cosa richiede il progetto.'],
        ['Vengono garantiti contratti?', 'No. Il lavoro qualifica opportunità e conversazioni; i contratti dipendono da fit, condizioni, prodotto, readiness e negoziazione.'],
      ],
    },
    en: {
      title: 'US Distributor Search | GP & Partners',
      description: 'How to find, qualify and approach US distributors and importers, and what to check before granting territory or exclusivity.',
      hero: 'US Distributor Search',
      subtitle: 'Find US distributors who can actually take your product to market.',
      answer: 'We do not pull names from bulk databases. We build a qualified short list, prepare the commercial message, open conversations, and filter for counterparts with real margin, channel, and interest.',
      processTitle: 'Qualification method',
      process: [
        'Definition of the ideal distributor profile and channels to avoid.',
        'Mapping of importers, distributors, agents, brokers, or hybrid partners.',
        'Fit assessment on category, coverage, portfolio, and operating model.',
        'Preparation of concise materials for the first conversation.',
        'Outreach, feedback collection, and shortlist of actionable options.',
      ],
      proofTitle: 'Useful checks before choosing',
      proof: [
        'Alignment between Italian price, required margin, and final US price.',
        'Verification of territory coverage against company goals.',
        'Attention to exclusivity, minimum orders, promotion, and commercial responsibilities.',
        'Evaluation of the distributor as a partner, not just a name on a list.',
      ],
      faqs: [
        ['Does the search include importers?', 'Yes, when an importer is the right channel for the category and operating model. In some cases agents, brokers, or retail partners are better.'],
        ['Can I request distributors for a specific state?', 'Yes. Segmentation can be nationwide, state by state, or focused on the markets we cover across the United States and the Caribbean, depending on what the project requires.'],
        ['Are contracts guaranteed?', 'No. The work qualifies opportunities and conversations; contracts depend on fit, terms, product, readiness, and negotiation.'],
      ],
    },
  },
  usRetailPartnerships: {
    path: '/us-retail-partnerships',
    heroImage: '/images/heroes/los-angeles.jpg',
    keywords: 'US retail partnerships, retail USA prodotti italiani, buyer retail Stati Uniti, partnership retail America',
    it: {
      title: 'Retail partnership USA | GP & Partners',
      description: 'Come avvicinare catene retail e negozi specializzati USA: margini, requisiti logistici, prezzi e negoziazione, prima del primo incontro.',
      hero: 'Retail Partnerships USA',
      subtitle: 'Prima di parlare con un buyer USA, rendi il brand comprabile.',
      answer: 'Aiutiamo brand italiani a trasformare prodotto, storia e materiali in una proposta chiara per retail buyer, showroom, hospitality, foodservice e partner commerciali USA.',
      processTitle: 'Dalla readiness alla conversazione',
      process: [
        'Valutazione di prodotto, packaging, prezzo, MOQ, margini e supporto marketing.',
        'Definizione dei canali retail più coerenti: specialty, department, hospitality, e-commerce o partner locali.',
        'Preparazione di pitch, line sheet, argomenti buyer e FAQ commerciali.',
        'Identificazione e contatto di buyer, showroom, rappresentanti o partner retail.',
        'Supporto su feedback, richieste, next step e negoziazione iniziale.',
      ],
      proofTitle: 'Aree da rendere solide',
      proof: [
        'Chiarezza su differenziazione e ragione di acquisto per il cliente USA.',
        'Coerenza tra storytelling italiano e aspettative pratiche del buyer americano.',
        'Capacità di rispondere a richieste su consegne, resi, margini e promozione.',
        'Scelta del canale prima della pressione su grandi retailer non ancora adatti.',
      ],
      faqs: [
        ['Serve essere già distribuiti negli USA?', 'Non sempre. Ma il brand deve poter spiegare come consegna, assiste e supporta il canale scelto.'],
        ['Il servizio copre anche showroom o agenti?', 'Sì, quando sono il percorso più adatto rispetto a buyer diretti, distributori o piattaforme retail.'],
        ['È pensato solo per food?', 'No. Si applica a categorie come food, design, moda, lifestyle, beauty, hospitality e prodotti premium.'],
      ],
    },
    en: {
      title: 'US Retail Partnerships | GP & Partners',
      description: 'How to approach US retail chains and specialty stores: margins, logistics requirements, pricing and negotiation, before the first meeting.',
      hero: 'US Retail Partnerships',
      subtitle: 'Before talking to a US buyer, make the brand buyable.',
      answer: 'We help Italian brands turn product, story, and materials into a clear proposition for US retail buyers, showrooms, hospitality, foodservice, and commercial partners.',
      processTitle: 'From readiness to conversation',
      process: [
        'Assessment of product, packaging, price, MOQ, margins, and marketing support.',
        'Definition of suitable retail channels: specialty, department, hospitality, e-commerce, or local partners.',
        'Preparation of pitch, line sheet, buyer arguments, and commercial FAQs.',
        'Identification and contact of buyers, showrooms, representatives, or retail partners.',
        'Support on feedback, requests, next steps, and early negotiation.',
      ],
      proofTitle: 'Areas to strengthen',
      proof: [
        'Clarity on differentiation and reason to buy for the US customer.',
        'Alignment between Italian storytelling and practical expectations of American buyers.',
        'Ability to answer requests on delivery, returns, margins, and promotion.',
        'Channel choice before pressure toward large retailers that may not fit yet.',
      ],
      faqs: [
        ['Do we need to be already distributed in the US?', 'Not always. But the brand must explain how it will deliver, support, and service the chosen channel.'],
        ['Does this cover showrooms or agents?', 'Yes, when they are the better path compared with direct buyers, distributors, or retail platforms.'],
        ['Is it only for food brands?', 'No. It applies to food, design, fashion, lifestyle, beauty, hospitality, and premium products.'],
      ],
    },
  },

  buyerReadinessUsa: {
    path: '/buyer-readiness-usa',
    heroImage: '/images/heroes/san-francisco.jpg',
    keywords: 'buyer readiness USA, distributor readiness USA, checklist buyer USA, preparare buyer deck USA, readiness mercato americano',
    downloadPath: '/lead-magnets/buyer-distributor-readiness-checklist.pdf',
    it: {
      title: 'Buyer readiness USA: checklist | GP & Partners',
      description: 'La tua azienda è pronta a parlare con i buyer USA? Verifica prodotto, prezzi, margini, logistica e materiali prima del contatto. Scarica la checklist.',
      hero: 'Buyer Readiness USA',
      subtitle: 'Il problema non è trovare un buyer. È arrivare pronto quando risponde.',
      answer: 'GP & Partners verifica prodotto, posizionamento, materiali, prezzo, margini, logistica e pitch prima di aprire conversazioni con buyer e distributori USA. La readiness evita outreach deboli e rende ogni contatto più misurabile.',
      processTitle: 'Come funziona la readiness',
      process: [
        'Intake aziendale su prodotto, categoria, margini, canale target e obiettivo USA.',
        'Audit materiali: sito, deck, catalogo, line sheet, pricing story, proof e FAQ buyer.',
        'Readiness scoring su 10 aree operative: canale, prezzo, logistica, compliance, materiali, proof, team, follow-up, CRM e next step.',
        'Gap list prioritaria con correzioni minime prima di outreach o fiera.',
        'Go/no-go operativo per ricerca distributori, retail partnership o temporary export management.',
      ],
      proofTitle: 'Cosa viene reso solido',
      proof: [
        'Una ragione commerciale chiara: perché voi, perché ora, perché quel canale USA.',
        'Risposte pronte su MOQ, lead time, incoterms, samples, insurance, compliance e margini.',
        'Materiali buyer-ready: deck, line sheet, email intro, FAQ e follow-up sequence.',
        'Decisione sul canale prima di contattare interlocutori che potrebbero bruciare il mercato.',
      ],
      faqs: [
        ['È adatto prima di una fiera?', 'Sì. È uno dei momenti migliori: evita di arrivare con materiali generici e nessuna sequenza di follow-up.'],
        ['È utile se ho già un distributore?', 'Sì, soprattutto se la partnership non cresce o non produce pipeline leggibile.'],
        ['È un’alternativa alla ricerca distributori?', 'No. È il passo prima: prepara azienda e materiali per rendere la ricerca distributori più efficace.'],
      ],
      secondaryCta: 'Scarica la Buyer/Distributor Readiness Checklist',
    },
    en: {
      title: 'Buyer Readiness USA: Checklist | GP & Partners',
      description: 'Is your company ready to talk to US buyers? Check product, pricing, margins, logistics and materials before outreach. Download the checklist.',
      hero: 'Buyer Readiness USA',
      subtitle: 'The problem is not finding a buyer. It is being ready when the buyer replies.',
      answer: 'GP & Partners checks product, positioning, materials, pricing, margins, logistics, and pitch before opening conversations with US buyers and distributors. Readiness prevents weak outreach and makes every contact more measurable.',
      processTitle: 'How readiness works',
      process: [
        'Company intake on product, category, margins, target channel, and US objective.',
        'Materials audit: website, deck, catalog, line sheet, pricing story, proof, and buyer FAQs.',
        'Readiness scoring across 10 operating areas: channel, pricing, logistics, compliance, materials, proof, team, follow-up, CRM, and next step.',
        'Priority gap list with minimum corrections before outreach or trade shows.',
        'Operating go/no-go for distributor search, retail partnerships, or temporary export management.',
      ],
      proofTitle: 'What becomes solid',
      proof: [
        'A clear commercial reason: why you, why now, why that US channel.',
        'Ready answers on MOQ, lead time, incoterms, samples, insurance, compliance, and margins.',
        'Buyer-ready materials: deck, line sheet, intro email, FAQ, and follow-up sequence.',
        'Channel decision before contacting counterparts that could burn the market.',
      ],
      faqs: [
        ['Is it useful before a trade show?', 'Yes. It is one of the best moments: it prevents generic materials and missing follow-up.'],
        ['Is it useful if we already have a distributor?', 'Yes, especially if the partnership is not growing or not producing a readable pipeline.'],
        ['Is it an alternative to distributor search?', 'No. It is the step before: it prepares company and materials to make distributor search more effective.'],
      ],
      secondaryCta: 'Download the Buyer/Distributor Readiness Checklist',
    },
  },
  foodBeverageUsa: {
    path: '/food-beverage-usa',
    heroImage: '/images/heroes/guida-food.jpg',
    keywords: 'food beverage wine USA prodotti italiani, esportare food negli USA, distributori food USA, vino italiano America, caffè italiano USA',
    it: {
      title: 'Food, beverage e vino negli USA | GP & Partners',
      description: 'Canali USA per food, beverage e vino: importatori, distributori, retail, foodservice. Prezzi, margini e materiali prima di vendere.',
      hero: 'Food, Beverage & Wine USA per Prodotti Italiani',
      subtitle: 'Portare food, beverage e wine italiani nel mercato americano con canali, materiali e partner coerenti — senza confondere categorie diverse come il caffè.',
      answer: 'Il food, beverage e wine italiano negli USA richiede più di qualità e origine: servono canale corretto, pricing sostenibile, materiali buyer-ready, chiarezza su importazione, logistica, margini e posizionamento. GP & Partners aiuta a leggere il mercato, qualificare distributori/importatori e preparare conversazioni commerciali credibili. Il caffè non viene infilato genericamente nel F&B: quando è rilevante, ha una traiettoria commerciale dedicata.',
      processTitle: 'Percorso consigliato',
      process: [
        'Analisi di categoria, shelf fit, prezzo, margini, certificazioni e vincoli logistici.',
        'Scelta tra importatori, distributori, specialty retail, foodservice, hospitality o DTC.',
        'Preparazione di pitch, line sheet, schede prodotto, argomenti buyer e FAQ commerciali.',
        'Mappatura e qualifica di partner coerenti con area, categoria e capacità operativa.',
        'Raccolta feedback su prezzo, packaging, formati, MOQ e readiness del canale.',
      ],
      proofTitle: 'Punti critici da chiarire',
      proof: [
        'Il valore Made in Italy deve diventare ragione commerciale, non solo storytelling.',
        'Margini e prezzo finale USA vanno verificati prima dell\'outreach.',
        'Retail, foodservice e hospitality richiedono materiali e condizioni diverse.',
        'Un distributore non risolve posizionamento, packaging o readiness non definiti.',
      ],
      faqs: [
        ['Serve già un importatore USA?', 'Non sempre. Prima va capito se l\'importatore è davvero il primo canale giusto oppure se conviene partire da buyer, foodservice, hospitality o partner specializzati.'],
        ['Il lavoro copre anche vino, olio, caffè e prodotti premium?', 'Sì. Il metodo si applica a categorie food, beverage e wine premium, ingredienti, prodotti confezionati, hospitality supply e specialità italiane. Il caffè viene trattato come categoria autonoma quando canale, buyer e posizionamento lo richiedono.'],
        ['Vengono gestite certificazioni FDA o legali?', 'No direttamente. Il lavoro commerciale può coordinarsi con consulenti tecnici, doganali e legali quando servono verifiche specialistiche.'],
      ],
    },
    en: {
      title: 'Food, Beverage & Wine in the USA | GP & Partners',
      description: 'US channels for food, beverage and wine: importers, distributors, retail, foodservice. Pricing, margins and materials before you sell.',
      hero: 'Food, Beverage & Wine USA for Italian Products',
      subtitle: 'Bring Italian food, beverage, and wine products into the American market with the right channels, materials, and partners — without mixing different categories such as coffee.',
      answer: 'Italian food, beverage, and wine in the USA require more than quality and origin: companies need the right channel, sustainable pricing, buyer-ready materials, clarity on import, logistics, margins, and positioning. GP & Partners helps read the market, qualify distributors/importers, and prepare credible commercial conversations. Coffee is not casually bundled into F&B: when relevant, it gets its own commercial path.',
      processTitle: 'Recommended path',
      process: [
        'Analysis of category, shelf fit, price, margins, certifications, and logistics constraints.',
        'Choice among importers, distributors, specialty retail, foodservice, hospitality, or DTC.',
        'Preparation of pitch, line sheet, product sheets, buyer arguments, and commercial FAQs.',
        'Mapping and qualification of partners aligned with area, category, and operating capability.',
        'Feedback collection on price, packaging, formats, MOQ, and channel readiness.',
      ],
      proofTitle: 'Critical points to clarify',
      proof: [
        'Made in Italy value must become a commercial reason to buy, not only storytelling.',
        'Margins and final US pricing should be checked before outreach.',
        'Retail, foodservice, and hospitality require different materials and terms.',
        'A distributor does not fix undefined positioning, packaging, or readiness.',
      ],
      faqs: [
        ['Do we already need a US importer?', 'Not always. First, it must be clear whether an importer is the right first channel or whether buyers, foodservice, hospitality, or specialized partners make more sense.'],
        ['Does this cover wine, olive oil, coffee, and premium products?', 'Yes. The method applies to premium food, beverage, and wine categories, ingredients, packaged products, hospitality supply, and Italian specialties. Coffee is treated as its own category when channel, buyer, and positioning require it.'],
        ['Are FDA or legal certifications handled?', 'Not directly. The commercial work can coordinate with technical, customs, and legal advisors when specialist checks are needed.'],
      ],
    },
  },
  modaDesignUsa: {
    path: '/moda-design-usa',
    heroImage: '/images/heroes/los-angeles.jpg',
    keywords: 'moda design USA brand italiani, fashion design market entry USA, vendere moda italiana USA, arredamento design Stati Uniti',
    it: {
      title: 'Moda e design negli USA | GP & Partners',
      description: 'Canali USA per brand di moda e design: showroom, wholesale, retail e hospitality. Posizionamento e prezzi prima del contatto.',
      hero: 'Moda e Design USA per Brand Italiani',
      subtitle: 'Trasformare estetica italiana e prodotto premium in una proposta comprensibile per buyer e partner USA.',
      answer: 'Moda, design e lifestyle italiani hanno potenziale negli Stati Uniti, ma il mercato premia chiarezza, canale, pricing, disponibilità, prove commerciali e materiali buyer-ready. GP & Partners aiuta brand italiani a decidere dove presentarsi, con quale narrativa e verso quali buyer, showroom, retailer o partner.',
      processTitle: 'Dalla collezione al canale',
      process: [
        'Valutazione di categoria, fascia prezzo, margini, lead time, MOQ e capacità di consegna.',
        'Scelta dei canali: showroom, agenti, specialty retail, hospitality, interior design, DTC o partnership.',
        'Preparazione di pitch, line sheet, lookbook commerciale e argomenti buyer.',
        'Mappatura di buyer, showroom, representative, retail partner e operatori hospitality/design.',
        'Gestione feedback su collezione, pricing, materiali, termini e prossimi passi.',
      ],
      proofTitle: 'Cosa evitare',
      proof: [
        'Presentarsi solo con estetica e heritage senza proposta commerciale chiara.',
        'Cercare grandi retailer prima di validare canale, termini e capacità operativa.',
        'Usare materiali pensati per il mercato italiano senza adattarli al buyer USA.',
        'Confondere interesse editoriale o social con intenzione commerciale reale.',
      ],
      faqs: [
        ['È adatto sia a moda che arredamento?', 'Sì. Il metodo copre fashion, accessori, interior design, arredo, lighting, lifestyle e prodotti premium quando esiste una proposta commerciale definibile.'],
        ['Serve uno showroom negli USA?', 'Dipende da categoria, prezzo e target. In alcuni casi lo showroom è utile; in altri sono più adatti agenti, buyer diretti, hospitality o partnership.'],
        ['Il lavoro include materiali commerciali?', 'Sì, può includere struttura di pitch, line sheet, argomenti buyer e messaggi di primo contatto.'],
      ],
    },
    en: {
      title: 'Fashion and Design in the USA | GP & Partners',
      description: 'US channels for fashion and design brands: showrooms, wholesale, retail and hospitality. Positioning and pricing before outreach.',
      hero: 'Fashion and Design USA for Italian Brands',
      subtitle: 'Turn Italian aesthetics and premium products into a proposition US buyers and partners can understand.',
      answer: 'Italian fashion, design, and lifestyle brands can resonate in the United States, but the market rewards clarity, channel choice, pricing, availability, commercial proof, and buyer-ready materials. GP & Partners helps Italian brands decide where to show up, with which narrative, and toward which buyers, showrooms, retailers, or partners.',
      processTitle: 'From collection to channel',
      process: [
        'Assessment of category, price band, margins, lead time, MOQ, and delivery capability.',
        'Choice of channels: showrooms, agents, specialty retail, hospitality, interior design, DTC, or partnerships.',
        'Preparation of pitch, line sheet, commercial lookbook, and buyer arguments.',
        'Mapping of buyers, showrooms, representatives, retail partners, and hospitality/design operators.',
        'Feedback management on collection, pricing, materials, terms, and next steps.',
      ],
      proofTitle: 'What to avoid',
      proof: [
        'Showing only aesthetics and heritage without a clear commercial proposition.',
        'Approaching large retailers before validating channel, terms, and operating capability.',
        'Using materials built for Italy without adapting them to US buyers.',
        'Confusing editorial or social interest with real commercial intent.',
      ],
      faqs: [
        ['Is this suitable for both fashion and furniture?', 'Yes. The method covers fashion, accessories, interior design, furniture, lighting, lifestyle, and premium products when a commercial proposition can be defined.'],
        ['Do we need a US showroom?', 'It depends on category, price, and target. In some cases a showroom helps; in others agents, direct buyers, hospitality, or partnerships fit better.'],
        ['Does the work include commercial materials?', 'Yes, it can include pitch structure, line sheet, buyer arguments, and first-contact messaging.'],
      ],
    },
  },
  agenteVsDistributoreUsa: {
    path: '/agente-vs-distributore-usa',
    heroImage: '/images/heroes/washington-dc.jpg',
    keywords: 'agente vs distributore USA, agenti commerciali USA, distributori Stati Uniti, scegliere distributore o agente America',
    it: {
      title: 'Agente o distributore negli USA | GP & Partners',
      description: "Agente, distributore, importatore o broker negli USA: cosa fa ciascuno, quando l'esclusiva è un errore e come qualificare un partner.",
      hero: 'Agente vs Distributore USA',
      subtitle: 'Capire quale struttura commerciale usare negli Stati Uniti prima di firmare accordi o concedere esclusiva.',
      answer: 'Negli Stati Uniti agente, distributore, importatore, broker e partner retail non sono intercambiabili. La scelta dipende da categoria, margini, controllo del brand, logistica, rischio, territorio e capacità interna. GP & Partners aiuta aziende italiane a scegliere il canale corretto e a qualificare interlocutori prima di impegnarsi.',
      processTitle: 'Come scegliere',
      process: [
        'Chiarire obiettivo: test mercato, vendita ricorrente, copertura territoriale o accesso buyer.',
        'Valutare margini, pricing, stock, importazione, responsabilità promozionali e supporto cliente.',
        'Confrontare agente, distributore, importatore, broker, showroom e partner retail.',
        'Definire criteri di qualifica, red flag, condizioni minime e ruolo dell\'azienda italiana.',
        'Preparare conversazioni e domande per evitare accordi sbilanciati o esclusiva prematura.',
      ],
      proofTitle: 'Differenze pratiche',
      proof: [
        'Un distributore compra e rivende, ma richiede margine, territorio e supporto.',
        'Un agente genera opportunità, ma spesso non gestisce stock, importazione o incasso.',
        'Un importatore può risolvere compliance e logistica, ma non sempre sviluppa il mercato.',
        'Un partner retail o hospitality può validare domanda senza creare subito una rete nazionale.',
      ],
      faqs: [
        ['Meglio agente o distributore per iniziare?', 'Non esiste una risposta unica. Per alcuni prodotti serve subito un importatore/distributore; per altri conviene testare buyer, agenti, showroom o canali verticali.'],
        ['Quando evitare l\'esclusiva?', 'Quando non sono ancora chiari volumi, territorio, impegni promozionali, KPI, durata, uscita e capacità reale del partner.'],
        ['Il servizio include revisione legale dei contratti?', 'No. La parte commerciale prepara criteri e negoziazione iniziale; i contratti vanno poi verificati da legali qualificati.'],
      ],
    },
    en: {
      title: 'Agent vs Distributor in the USA | GP & Partners',
      description: 'Agent, distributor, importer or broker in the US: what each does, when exclusivity is a mistake, and how to qualify a partner.',
      hero: 'Agent vs Distributor USA',
      subtitle: 'Understand which commercial structure to use in the United States before signing agreements or granting exclusivity.',
      answer: 'In the United States, agents, distributors, importers, brokers, and retail partners are not interchangeable. The right choice depends on category, margins, brand control, logistics, risk, territory, and internal capability. GP & Partners helps Italian companies choose the right channel and qualify counterparts before committing.',
      processTitle: 'How to choose',
      process: [
        'Clarify the goal: market test, recurring sales, territory coverage, or buyer access.',
        'Assess margins, pricing, stock, import, promotional responsibilities, and customer support.',
        'Compare agent, distributor, importer, broker, showroom, and retail partner models.',
        'Define qualification criteria, red flags, minimum terms, and the role of the Italian company.',
        'Prepare conversations and questions to avoid unbalanced agreements or premature exclusivity.',
      ],
      proofTitle: 'Practical differences',
      proof: [
        'A distributor buys and resells, but needs margin, territory, and support.',
        'An agent creates opportunities, but often does not manage stock, import, or payment collection.',
        'An importer can solve compliance and logistics, but does not always develop the market.',
        'A retail or hospitality partner can validate demand without immediately building a national network.',
      ],
      faqs: [
        ['Is an agent or distributor better to start?', 'There is no universal answer. Some products need an importer/distributor immediately; others should test buyers, agents, showrooms, or vertical channels first.'],
        ['When should exclusivity be avoided?', 'When volume, territory, promotional commitments, KPIs, duration, exit clauses, and the partner\'s real capability are not yet clear.'],
        ['Does this include legal contract review?', 'No. The commercial work prepares criteria and early negotiation; contracts should then be reviewed by qualified legal advisors.'],
      ],
    },
  },
};

/**
 * JSON-LD di guide e pagine settore: Service + FAQPage + BreadcrumbList. Un
 * solo builder per la pagina React (SeoLandingPage.jsx) e per l'HTML statico
 * (scripts/generate_seo_html.mjs), così i due non divergono (blocco 5). Gli
 * URL sono quelli della lingua della pagina, come il canonical: un URL italiano
 * su una pagina /en la farebbe consolidare sulla controparte italiana.
 * `t` è il dizionario della lingua (translations[lang]).
 */
export function buildSeoPageJsonLd(page, lang, t) {
  const content = page[lang];
  const pageUrl = `${SITE_URL}${langPath(page.path, lang)}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: content.hero,
        description: content.description,
        serviceType: content.hero,
        inLanguage: lang,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${SITE_URL}/#organization`,
          name: 'GP & Partners',
          url: SITE_URL,
          founder: {
            '@type': 'Person',
            '@id': `${SITE_URL}/about#person`,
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
        url: pageUrl,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: lang,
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
          { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE_URL}${langPath('/', lang)}` },
          { '@type': 'ListItem', position: 2, name: t.nav.services, item: `${SITE_URL}${langPath('/services', lang)}` },
          { '@type': 'ListItem', position: 3, name: content.hero, item: pageUrl },
        ],
      },
    ],
  };
}
