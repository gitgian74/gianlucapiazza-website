export const translations = {
  it: {
    nav: {
      home: 'Home',
      about: 'Chi Siamo',
      services: 'Servizi',
      // Proposta §2.1 (H0): la voce resta su /projects, l'etichetta diventa «Esperienza».
      projects: 'Esperienza',
      insights: 'Insights',
      contact: 'Contatti'
    },
    // CTA unica del sito: decisione finale di Gian (12/12/2026, 12:48 e 12:51),
    // file cta-home.md. Tutti i testi CTA stanno qui e solo qui: bottone (menu,
    // hero, fascia readiness), titolo della sezione finale #contatto, bottone
    // del modulo, riga email sotto il modulo.
    cta: {
      button: 'Parliamo del tuo progetto',
      sectionTitle: 'Parliamo del tuo progetto',
      formSubmit: 'Invia',
      // Seguito dall'indirizzo email (link): «Oppure scrivi a mail@gianlucapiazza.com».
      emailLead: 'Oppure scrivi a'
    },
    // Home: testi approvati della proposta di riposizionamento, §2.3 (variante A),
    // copiati alla lettera. Ordine dei blocchi in Home.jsx: hero, fascia di
    // fiducia, chi siamo, quattro aree, come lavoriamo, esperienza, readiness,
    // sezione finale #contatto. Le CTA sono in `cta` (sopra).
    home: {
      hero: {
        title: 'Entrare negli USA è un progetto, non una missione commerciale.',
        subtitle: 'Aiutiamo le aziende italiane ed europee ad aprire un canale di vendita USA, offline e online, e gestiamo la transizione verso una sede produttiva, un ufficio commerciale o un evento di alto livello.',
        microLine: 'Miami, la nostra base · Florida, Texas, California, Tri-State, Nevada e area Caraibi'
      },
      trust: [
        'Oltre 18 anni nei mercati internazionali',
        'Sei aree di mercato: Florida, Texas, California, Tri-State, Nevada, Caraibi',
        'Un percorso tra Italia, Londra e Stati Uniti'
      ],
      intro: 'Dopo oltre 18 anni nei mercati internazionali, lavoriamo con aziende italiane ed europee che vogliono entrare nel mercato USA: vendere attraverso il canale giusto, produrre sul suolo americano, aprire un ufficio commerciale, oppure raggiungere le persone giuste in un evento di alto livello. Coordiniamo il progetto per intero (logistica, personale, forniture, finanza e controllo costi) e lavoriamo con professionisti specializzati per ogni area. Da un singolo project manager a un team completo, secondo ciò che serve al progetto.',
      areas: {
        // Ancora della sezione: la CTA secondaria dell'hero porta qui.
        anchor: 'aree',
        title: 'Come possiamo aiutarti',
        intro: 'Quattro modi per aprire una presenza negli USA. Parti da uno, o combinali.',
        learnMore: 'Scopri di più',
        items: [
          {
            id: 'salesChannel',
            title: 'Canale di vendita USA, offline e online',
            text: 'Scegli il canale giusto, prepara la submission del prodotto, tratta il prezzo e segui la logistica di distribuzione verso le grandi catene della GDO americana. Online: direzione commerciale, strategia di posizionamento e formazione dei venditori, anche per vendere prodotti digitali partendo dalle cold call.'
          },
          {
            id: 'productionSite',
            title: 'Sede produttiva negli USA',
            text: 'Sviluppiamo progetti per l\'apertura di unità produttive e li coordiniamo per intero, lavorando con professionisti specializzati per ogni area: logistica, personale, forniture, finanza e controllo costi.'
          },
          {
            id: 'commercialOffice',
            title: 'Ufficio commerciale USA',
            text: 'Dal trovare la location al trasferimento dei manager dall\'Italia agli USA e al loro adattamento al modo di lavorare americano, con specialisti legali, fiscali e organizzativi della nostra rete quando servono.'
          },
          {
            id: 'events',
            title: 'Eventi di alto livello, aziendali e pubblici',
            text: 'Eventi di alto livello organizzati per consorzi del vino e del food, con coordinamento di logistica, personale, forniture ed entertainment.'
          }
        ]
      },
      method: {
        title: 'Come lavoriamo',
        items: [
          'Posizionamento chiaro prima di avvicinare buyer, partner o investitori.',
          'Rete usata con disciplina: la relazione giusta vale più di cento contatti generici.',
          'Decisioni operative: prossimo passo, responsabile, rischio, metrica.',
          'Niente folklore sul Made in Italy: negli USA contano valore, margine, affidabilità e velocità.',
          'Un solo coordinatore per l\'intero progetto, che lavora con professionisti specializzati per ogni area: legale, fiscale, finanziario, gestionale e organizzativo.',
          'Trend individuati con analisi di mercato approfondite e con l\'esperienza maturata sul campo.'
        ]
      },
      experience: {
        title: 'Esperienza scelta',
        items: [
          'Una partnership strategica tra una catena premium di caffetterie USA e un birrificio italiano.',
          'Un accordo di distribuzione che porta un\'acqua minerale italiana nelle catene di supermercati nazionali USA e nei retailer naturali e biologici.',
          'Un lancio nazionale di vino bag-in-box, seguendo il manuale logistico di una grande catena di supermercati.',
          'Progetti di fornitura per grandi catene della GDO americana: submission del prodotto, trattativa sul prezzo e controllo della logistica di distribuzione.',
          'Eventi di alto livello organizzati per consorzi del vino e del food.',
          'Esperienza con progetti cofinanziati da programmi europei e da SIMEST.'
        ],
        cta: 'Vedi tutti i lavori'
      },
      readiness: {
        title: 'Prima di cercare buyer USA, rendi la tua azienda buyer-ready.',
        text: 'Partiamo da readiness, canale e materiali; poi costruiamo target list, conversazioni e follow-up commerciale.',
        // Link testuale (12:40/12:48: niente coppie di bottoni); il bottone è cta.button.
        checklistLink: 'Scarica la Buyer Readiness Checklist'
      },
      // Usate fuori dalla home: link di prenotazione della pagina Contatti e
      // fallback statici di Servizi e Progetti (scripts/generate_seo_html.mjs).
      ctaButton: 'Prenota una Market Readiness Call',
      contactMe: 'Contattaci'
    },
    about: {
      title: 'Chi Siamo',
      heroKicker: 'Profilo operativo',
      heroHeadline: 'Apriamo il mercato USA alle imprese italiane che devono vendere, negoziare e costruire presenza reale.',
      heroCard: 'Non consulenza da slide: relazioni commerciali, negoziazione e operatività sul campo.',
      intro: 'GP & Partners nasce da un percorso vissuto da Gianluca Piazza tra Italia, Londra e Stati Uniti: esperienza diretta in distribuzione, retail, partnership strategiche, apertura mercato e trattative complesse, oggi messa al servizio di un team operativo.',
      primaryCta: 'Parliamo del tuo ingresso USA',
      secondaryCta: 'Vedi i casi',
      proofPoints: [
        { value: '18+', label: 'anni su mercati internazionali' },
        { value: '6', label: 'aree USA presidiate' },
        { value: 'GDO', label: 'retail e partnership strategiche' }
      ],
      experienceTitle: 'Cosa portiamo al tavolo',
      experience1: 'Un team operativo che unisce business development, negoziazione e presenza sul campo, con l\'esperienza imprenditoriale di Gianluca Piazza come leva e punto di sintesi. Entriamo quando un\'azienda italiana ha un prodotto valido, ma deve trasformarlo in canali, accordi, presidio locale e crescita misurabile negli Stati Uniti.',
      experience2: 'Il nostro lavoro collega strategia e realtà operativa: analisi del mercato, scelta dei partner, trattativa commerciale, modello distributivo, team locale e gestione delle frizioni che normalmente bloccano l\'espansione. L\'esperienza personale del founder resta al servizio del metodo, non davanti al team.',
      projectsTitle: 'Dove il team ha già giocato la partita',
      projects: 'Nel percorso operativo tra Miami e Stati Uniti abbiamo lavorato sul campo nella distribuzione e nel retail con catene della grande distribuzione nazionale americana, una catena premium di caffetterie, rivenditori di prodotti naturali e biologici e un distributore nazionale di acque. In questi contesti prezzo, margini, logistica, posizionamento e fiducia decidono se un progetto entra davvero nel mercato.',
      backgroundTitle: 'Il tratto distintivo',
      background: 'Il valore non è “conoscere l\'America”. È sapere leggere il punto in cui prodotto, partner, compliance, distribuzione e cultura commerciale si incastrano. Da lì costruiamo percorsi concreti: pochi passaggi chiari, priorità operative, responsabilità definite.',
      philosophyTitle: 'Metodo',
      philosophyQuote: 'Prima la traiettoria, poi l\'execution.',
      philosophy: 'La visione serve solo se diventa una sequenza di mosse verificabili. Preferiamo una strategia asciutta, leggibile dal board e utile al team commerciale, a documenti lunghi che non cambiano il risultato.',
      principlesTitle: 'Come lavoriamo',
      principles: [
        'Posizionamento chiaro prima di presentarsi a buyer, partner o investitori.',
        'Network usato con criterio: la relazione giusta vale più di cento contatti generici.',
        'Decisioni operative: next step, owner, rischio, metrica.',
        'Niente folklore sul Made in Italy: negli USA contano valore, margine, affidabilità e velocità.'
      ],
      skillsTitle: 'Competenze Chiave',
      skills: ['USA Market Entry', 'Strategic Planning', 'Project Management', 'Brand Consulting', 'Marketing Consulting', 'PR & Positioning', 'Retail Negotiation', 'SEM']
    },
    services: {
      title: 'Servizi di Consulenza',
      subtitle: 'Competenze modulari per progetti internazionali: dall\'intervento specialistico al team operativo dedicato.',
      intro: 'GP & Partners è uno studio operativo che affianca aziende e imprenditori nei percorsi di crescita internazionale, con particolare focus sul mercato USA, sulle partnership commerciali e sull\'integrazione di competenze specialistiche nei processi aziendali.',
      modular: {
        eyebrow: 'Modulare e scalabile',
        title: 'Dal singolo professionista al team dedicato',
        text: 'Ogni progetto può partire in modo mirato, con un professionista specializzato su una fase specifica, oppure crescere fino a un team di lavoro dedicato. È prevista anche disponibilità come temporary manager per export, sviluppo commerciale e avviamento fisico della presenza aziendale nel mercato USA.',
        steps: ['Intervento mirato', 'Temporary manager', 'Unità specialistica', 'Team dedicato']
      },
      service1: {
        title: 'USA Market Entry operativo',
        description: 'Percorso operativo per entrare nel mercato USA: readiness, canali, materiali, distributori, buyer, partnership retail e follow-up commerciale.',
        includes: 'Cosa Include:',
        items: [
          'Analisi di mercato e opportunità',
          'Strategia di ingresso personalizzata',
          'Identificazione partner locali',
          'Supporto operativo e logistico',
          'Gestione aspetti legali e fiscali'
        ],
        markets: 'Mercati di Specializzazione:',
        marketsList: 'Stati Uniti (Miami, New York, San Francisco), Europa, Mercati emergenti'
      },
      service2: {
        title: 'Business Development & Temporary Export Manager',
        description: 'Sviluppo di nuove opportunità di business, identificazione di canali distributivi e creazione di partnership strategiche per accelerare la crescita aziendale. Disponibilità anche come temporary export/commercial manager per guidare una fase operativa di ingresso o sviluppo nel mercato USA.',
        items: [
          'Identificazione opportunità di crescita',
          'Sviluppo rete commerciale',
          'Temporary export manager per avvio o sviluppo USA',
          'Analisi competitor e posizionamento',
          'Strategie di go-to-market',
          'KPI e monitoraggio performance'
        ]
      },
      service3: {
        title: 'Partnership e Negoziazione',
        description: 'Negoziazione e gestione di partnership strategiche con grandi catene retail, distributori e player di mercato. Esperienza diretta con la grande distribuzione nazionale americana e con una catena premium di caffetterie.',
        items: [
          'Identificazione partner strategici',
          'Negoziazione contratti',
          'Gestione relazioni commerciali',
          'Ottimizzazione termini di partnership',
          'Monitoraggio performance partnership'
        ]
      },
      service4: {
        title: 'Litigation e Risoluzione Dispute',
        description: 'Gestione contenziosi commerciali internazionali e risoluzione dispute tra aziende, fornitori e partner. Supporto strategico per controversie contrattuali, recupero crediti e mediazione commerciale nei mercati esteri.',
        items: [
          'Gestione contenziosi commerciali internazionali',
          'Risoluzione dispute contrattuali',
          'Mediazione tra parti commerciali',
          'Recupero crediti cross-border',
          'Supporto arbitrato internazionale',
          'Prevenzione controversie commerciali'
        ]
      },
      service5: {
        title: 'Apertura Sedi USA & Team Locale',
        description: 'Supporto completo per l\'apertura di uffici, filiali e dipartimenti aziendali in territorio americano. Dalla costituzione legale alla costruzione del team locale, con affiancamento temporary management per l\'avviamento fisico e operativo dell\'impresa negli Stati Uniti.',
        items: [
          'Costituzione LLC / Corporation negli Stati Uniti',
          'Ricerca e selezione spazi ufficio e sedi operative',
          'Avviamento fisico dell\'impresa e presidio operativo iniziale',
          'Reclutamento team locale: sales, operations, legal, HR',
          'Onboarding e gestione iniziale del personale americano',
          'Supporto fiscale e compliance USA (federal & state)',
          'Affiancamento management italiano nel trasferimento operativo',
          'Rete di professionisti locali: avvocati, accountant, broker',
          'Go-to-market con presidio fisico sul territorio'
        ]
      },
      ctaTitle: 'Vuoi strutturare il tuo progetto internazionale?',
      ctaText: 'Partiamo dal punto in cui si trova la tua azienda: un intervento mirato, una funzione specialistica o un team dedicato al mercato USA.',
      ctaButton: 'Richiedi una Consulenza'
    },
    projects: {
      title: 'Progetti e Case Studies',
      subtitle: 'Alcuni dei progetti e partnership strategiche sul mercato USA che ho guidato con successo.',
      project1: {
        title: 'Un birrificio storico lombardo in una catena premium di caffetterie USA',
        client: 'Cliente:',
        clientName: 'Un distributore USA e un birrificio storico lombardo',
        market: 'Mercato:',
        marketName: 'USA - Miami',
        objective: 'Obiettivo:',
        objectiveText: 'Introduzione prodotti premium italiani in un circuito premium di caffetterie',
        results: 'Risultati:',
        resultsList: [
          'Partnership strategica con una catena premium di caffetterie',
          'Prodotti del birrificio portati nella catena',
          'Espansione presenza brand italiano nel mercato premium USA',
          'Creazione modello replicabile per altri brand'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Negoziazione partnership', 'Posizionamento premium', 'Gestione relazioni strategiche']
      },
      project2: {
        title: 'Un produttore italiano di acque minerali nella distribuzione nazionale USA',
        client: 'Cliente:',
        clientName: 'Un produttore italiano di acque minerali',
        partner: 'Partner:',
        partnerName: 'Distributore nazionale di acque',
        market: 'Mercato:',
        marketName: 'USA - Network nazionale',
        objective: 'Obiettivo:',
        objectiveText: 'Distribuzione eccellenza italiana nelle principali catene retail USA',
        results: 'Risultati:',
        resultsList: [
          'Accordo distributivo con un distributore nazionale di acque',
          'Prodotti presenti in catene della grande distribuzione nazionale americana e presso rivenditori di prodotti naturali e biologici',
          'Espansione nazionale del brand',
          'Consolidamento presenza mercato USA'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Partnership strategiche', 'Negoziazione con grandi catene', 'Supply chain internazionale']
      },
      project3: {
        title: 'Distribuzione nazionale di vini bag-in-box in GDO USA',
        client: 'Cliente:',
        clientName: 'Produttori vinicoli italiani',
        partner: 'Partner:',
        partnerName: 'Catena GDO nazionale USA',
        market: 'Mercato:',
        marketName: 'USA - Network nazionale',
        objective: 'Obiettivo:',
        objectiveText: 'Inserimento nazionale vini bag-in-box seguendo il manuale logistico di una grande catena GDO',
        results: 'Risultati:',
        resultsList: [
          'Creazione flow di delivery ai centri distribuzione di una grande catena GDO',
          'Sistema logistico ottimizzato conforme agli standard della catena',
          'Distribuzione nazionale vini bag-in-box',
          'Sviluppo listino e trattativa prezzi completata'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Supply chain management', 'Negoziazione retail', 'Logistica internazionale']
      },
      project4: {
        title: 'Un pastificio italiano e le sue linee gourmet',
        client: 'Cliente:',
        clientName: 'Un pastificio italiano',
        market: 'Mercato:',
        marketName: 'USA - rivenditori di prodotti naturali e biologici e negozi alimentari specializzati',
        objective: 'Obiettivo:',
        objectiveText: 'Sviluppo linee gourmet e inserimento in GDO premium USA',
        results: 'Risultati:',
        resultsList: [
          'Prodotti inseriti presso rivenditori di prodotti naturali e biologici',
          'Presenza consolidata in catene grocery specialty',
          'Posizionamento premium raggiunto',
          'Espansione brand gourmet nel mercato USA'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Product development', 'Premium positioning', 'Retail negotiation']
      },
      project5: {
        title: 'Indoor Positioning Startup - Miami',
        client: 'Ruolo:',
        clientName: 'Co-Founder & Technology Lead',
        market: 'Mercato:',
        marketName: 'USA - Miami',
        objective: 'Obiettivo:',
        objectiveText: 'Sviluppo sistema posizionamento indoor ad alta precisione con tecnologia multi-source',
        technology: 'Tecnologia:',
        technologyName: 'WiFi + Bluetooth + NFC combinati',
        results: 'Risultati:',
        resultsList: [
          'Sistema di posizionamento innovativo sviluppato',
          'Accuratezza superiore ai sistemi tradizionali',
          'Applicazioni retail e logistics implementate',
          'Tecnologia brevettabile creata'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Entrepreneurship', 'IoT Technology', 'Innovation management']
      },
      project6: {
        title: 'Formazione in realtà virtuale con un\'azienda tech globale',
        client: 'Partner:',
        clientName: 'Un\'azienda tech globale e un produttore di tute aptiche',
        market: 'Mercato:',
        marketName: 'Internazionale',
        objective: 'Obiettivo:',
        objectiveText: 'Progetti di formazione per le forze armate in realtà virtuale',
        results: 'Risultati:',
        resultsList: [
          'Partnership con un\'azienda tech globale',
          'Tute aptiche integrate nella formazione immersiva',
          'Progetti di formazione militare sviluppati',
          'Contributo avanzamento ecosistema VR/AR (rallentato da COVID-19)'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['Innovation management', 'VR/AR technology', 'Strategic partnerships']
      },
      project7: {
        title: 'Videosorveglianza con intelligenza artificiale per la rete ferroviaria italiana',
        client: 'Cliente:',
        clientName: 'Il gestore della rete ferroviaria italiana e le imprese consorziate',
        market: 'Mercato:',
        marketName: 'Italia - Progetto Alta Velocità PNRR',
        objective: 'Obiettivo:',
        objectiveText: 'Implementazione sistema avanzato di video sorveglianza con intelligenza artificiale per infrastrutture ferroviarie ad alta velocità',
        technology: 'Tecnologia:',
        technologyName: 'AI-powered video surveillance, Computer Vision, Real-time analytics',
        results: 'Risultati:',
        resultsList: [
          'Sistema di sorveglianza intelligente implementato',
          'Monitoraggio real-time infrastrutture critiche',
          'Integrazione con progetto PNRR Alta Velocità',
          'Sicurezza e efficienza operativa migliorate'
        ],
        skills: 'Competenze Applicate:',
        skillsList: ['AI & Computer Vision', 'Infrastructure security', 'PNRR project management']
      },
      ctaText: 'Vuoi discutere un progetto simile per la tua azienda?',
      ctaButton: 'Contattaci'
    },
    contact: {
      title: 'Contatti',
      subtitle: 'Vuoi entrare nel mercato USA? Parliamone insieme.',
      form: {
        name: 'Nome',
        email: 'Email',
        company: 'Azienda',
        message: 'Messaggio',
        website: 'Sito web',
        send: 'Richiedi una Market Readiness Call',
        privacyNoticePre: "Inviando il modulo accetti il trattamento dei tuoi dati come descritto nell'",
        privacyNoticeLink: 'Informativa privacy',
        sending: 'Invio in corso...',
        // Conferma approvata (proposta §4.3); il modulo è condiviso con la home.
        success: 'Grazie. Abbiamo ricevuto il messaggio e ti rispondiamo via email.',
        error: 'Non è stato possibile inviare il messaggio. Riprova o scrivi direttamente via email.',
        fallbackLink: 'Invialo con un clic dalla tua email',
        fallbackSubject: 'Richiesta dal sito gianlucapiazza.com',
        nextStep: 'Descrivi prodotto, canale desiderato e stato attuale: la risposta qualifica priorità, rischi e prossimi passi.'
      },
      info: {
        title: 'Informazioni di Contatto',
        emailLabel: 'Email',
        locationLabel: 'Dove',
        location: 'Miami, Florida',
        linkedin: 'LinkedIn',
        founderLinkedin: 'Profilo LinkedIn di Gianluca Piazza',
        followSocial: 'Seguici sui social'
      }
    },
    marketResearch: {
      title: "AI Market Research",
      subtitle: "Chiedimi qualsiasi cosa sui mercati globali, strategie di espansione o trend di settore.",
      placeholder: "Chiedi informazioni su un mercato (es. 'Quali sono i trend del caffè in Italia?')",
      initialMessage: "Ciao. Posso aiutarti a ragionare su trend di mercato, opportunità e strategie di espansione internazionale. Non inserire dati personali, riservati o accordi non pubblici.",
      loading: "Analisi in corso...",
      localFallback: "Sono in modalità sviluppo locale e l'API non è collegata. In produzione userò Gemini per rispondere alle domande di market research.",
      error: "Non riesco a collegarmi in questo momento. Riprova più tardi.",
      timeout: "La risposta sta impiegando troppo tempo. Riprova con una domanda più specifica.",
      rateLimit: "Troppe richieste ravvicinate. Attendi qualche minuto e riprova.",
      poweredBy: "Powered by Gemini",
      send: "Invia domanda",
      disclaimer: "L'IA può commettere errori. Verifica le informazioni importanti e non inviare dati personali o confidenziali."
    },
    footer: {
      // Proposta §2.3 (H9): tagline nuova, colonne Servizi / Guide / Aree di mercato.
      tagline: 'Gianluca Piazza · Canali di vendita, sedi produttive, uffici commerciali ed eventi negli USA',
      location: 'Miami, Florida',
      contactTitle: 'Contatti',
      quickLinks: 'Link Rapidi',
      services: 'Servizi',
      // La proposta indica solo l'etichetta inglese «Guides»: vedi AMBIGUITA.md.
      guides: 'Guide',
      marketAreas: 'Aree di mercato',
      // Etichette delle 6 aree (proposta §2.3 H9 e §4bis.1).
      areaLabels: {
        florida: 'Florida',
        texas: 'Texas',
        california: 'California',
        'tri-state': 'Tri-State (NY/NJ/CT)',
        nevada: 'Nevada',
        caribbean: 'Area Caraibi'
      },
      // Etichette italiane delle guide: titoli attuali delle pagine (la
      // proposta le dà solo in inglese), vedi AMBIGUITA.md.
      guideLabels: {
        '/ricerca-distributori-usa': 'Ricerca distributori USA',
        '/us-retail-partnerships': 'Retail Partnerships USA',
        '/buyer-readiness-usa': 'Buyer Readiness USA',
        '/agente-vs-distributore-usa': 'Agente vs Distributore USA',
        '/food-beverage-usa': 'Food, Beverage & Wine USA per Prodotti Italiani',
        '/moda-design-usa': 'Moda e Design USA per Brand Italiani'
      },
      followSocial: 'Seguici sui social',
      rights: 'Tutti i diritti riservati.',
      privacy: 'Privacy Policy',
      cookie: 'Cookie Policy',
      cookiePrefs: 'Preferenze cookie'
    },
    cookieConsent: {
      title: 'Preferenze privacy',
      text: 'Questo sito usa preferenze tecniche locali. Vercel Web Analytics e GA4 vengono attivati solo se accetti la misurazione analytics nella',
      marketingText: 'Il pixel pubblicitario di una piattaforma social di terze parti viene caricato solo con consenso marketing separato e solo se configurato nel sito.',
      acceptAll: 'Accetta tutto',
      acceptAnalytics: 'Solo analytics',
      decline: 'Rifiuta',
      learnMore: 'Cookie Policy',
      // Pulsante che apre e chiude il testo del banner su mobile (§2.3, nota H1).
      details: 'Dettagli'
    },
      privacy: {
        title: 'Privacy & Cookie Policy',
        lastUpdated: 'Ultimo aggiornamento:',
        intro: 'Questa Informativa descrive come il sito gianlucapiazza.com tratta i dati personali degli utenti che lo consultano o usano i moduli e gli strumenti presenti. È redatta in ottica GDPR/UK GDPR, ePrivacy/cookie, principi FTC statunitensi e principali diritti privacy applicabili nei mercati internazionali, incluse le leggi privacy statali USA quando applicabili.',
        controller: {
          title: 'Titolare del Trattamento',
          text: 'Il Titolare del trattamento dei dati raccolti tramite questo sito, operativo con il brand GP & Partners, è:',
          name: '8Hz LLC',
          address: '4660 Arboretum Cir Unit 201, Naples FL 34112, Stati Uniti',
          vat: '',
          email: 'privacy@gianlucapiazza.com'
        },
      collection: {
        title: 'Tipologia di Dati Raccolti',
        text: 'Durante la navigazione e l\'utilizzo del sito, possono essere raccolti i seguenti dati:',
        list: [
          "Dati tecnici di navigazione trattati dall’infrastruttura di hosting Vercel e dal proxy Cloudflare (es. indirizzo IP, log di richiesta, orari, user agent, stato della risposta).",
          "Dati forniti volontariamente dall’utente: nome, email, azienda e messaggio nel modulo di contatto.",
          "Dati di provenienza del contatto, allegati alla richiesta inviata dal modulo: parametri UTM, referrer, pagine di ingresso e un identificativo di sessione. Raccolti solo previo consenso analytics.",
          "Prompt e messaggi inseriti volontariamente nello strumento AI Market Research, trattati tramite API Google Gemini per generare la risposta.",
          "Dati aggregati di utilizzo tramite Vercel Web Analytics, previo consenso analytics e senza cookie di terza parte.",
          "Preferenze tecniche salvate nel browser, come scelta della lingua ed esito del banner cookie.",
          "Dati di navigazione per misurazione marketing tramite il pixel pubblicitario di una piattaforma social di terze parti, solo previo consenso marketing: pagine visitate, referrer, browser, dispositivo e interazioni tecniche essenziali alla misurazione."
        ]
      },
      purpose: {
        title: 'Finalità del Trattamento',
        text: 'I dati raccolti sono utilizzati per:',
        list: [
          'Rispondere alle richieste di contatto e informazioni',
          'Fornire i servizi di consulenza richiesti',
          'Generare risposte alle richieste inviate allo strumento AI Market Research',
          'Migliorare l\'esperienza utente sul sito',
          'Analisi statistiche aggregate sull\'utilizzo del sito, sui referrer e sulle pagine visitate',
          'Misurare l’efficacia di campagne e contenuti social/advertising tramite il pixel pubblicitario di una piattaforma social di terze parti, solo previo consenso marketing',
          'Sicurezza, prevenzione abusi e corretto funzionamento tecnico del sito'
        ]
      },
      legalBasis: {
        title: 'Basi giuridiche',
        text: 'Le basi giuridiche utilizzate variano in base al trattamento:',
        list: [
          'Esecuzione di misure precontrattuali o contrattuali per rispondere a richieste di contatto, proposta o collaborazione.',
          'Consenso per analytics non essenziali, marketing measurement e tecnologie assimilabili a cookie non strettamente necessari.',
          'Legittimo interesse per sicurezza del sito, prevenzione abusi, diagnostica tecnica e tutela dei diritti del Titolare.',
          'Obbligo legale quando la conservazione o comunicazione di informazioni è richiesta da norme applicabili.'
        ]
      },
      cookies: {
        title: 'Cookie Policy',
        text: 'Il sito separa preferenze tecniche, analytics e marketing. Nello specifico:',
        types: [
          "Preferenze tecniche salvate nel browser, non cookie: siteLanguage (lingua scelta) e cookieConsent (esito del banner). Restano finché non vengono cancellate dal browser e non richiedono consenso.",
          "Cloudflare Turnstile: caricato sulla sola pagina di contatto per distinguere le persone dai bot. È una misura tecnica di sicurezza necessaria al funzionamento del modulo e non richiede consenso preventivo.",
          "Vercel Web Analytics: attivato solo dopo consenso analytics. Misura pagine visitate, referrer, browser, sistema operativo, paese e tipo di dispositivo, senza cookie di terza parte.",
          "Google Analytics 4: attivato solo dopo consenso analytics. Imposta i cookie _ga e _ga_7DW4MMZWP3, entrambi con durata di 2 anni, usati per distinguere gli utenti e mantenere lo stato della sessione. L’indirizzo IP è anonimizzato.",
          "Pixel pubblicitario di una piattaforma social di terze parti: caricato solo dopo consenso marketing separato e solo se configurato con un Pixel ID valido. Imposta il cookie _fbp, durata 3 mesi, usato per l’attribuzione delle campagne.",
          "Dati di provenienza del contatto: siteAttribution nel local storage e siteSession nella sessione del browser, contenenti parametri UTM, referrer e un identificativo di sessione. Salvati solo con consenso analytics e rimossi automaticamente se il consenso manca o viene revocato.",
          "Google Ads e pixel pubblicitari di altre piattaforme social: non attivi. Eventuali tag futuri saranno attivati solo dopo aggiornamento dell’informativa e consenso preventivo."
        ],
        management: 'Le scelte possono essere modificate in qualsiasi momento dal link «Preferenze cookie» presente nel footer di ogni pagina, che riapre il banner: revocare il consenso è tanto semplice quanto prestarlo. In alternativa i cookie e lo storage possono essere gestiti dalle impostazioni del browser. Se il browser invia un segnale Global Privacy Control, il sito lo tratta come opposizione al marketing.'
      },
      sharing: {
        title: 'Fornitori, destinatari e trasferimenti',
        text: 'I dati possono essere trattati da fornitori tecnici necessari al funzionamento del sito e dei servizi collegati:',
        list: [
          "Vercel Inc. (Stati Uniti) per hosting, deploy, sicurezza, log tecnici e Web Analytics.",
          "Cloudflare, Inc. (Stati Uniti) come CDN e proxy dell’intero dominio: tratta indirizzo IP e dati tecnici di ogni visita, e fornisce il servizio antibot Turnstile sul modulo di contatto.",
          "Google LLC (Stati Uniti) per Google Analytics 4 e per le API Gemini utilizzate dallo strumento AI Market Research.",
          "Il fornitore del pixel pubblicitario (Stati Uniti), solo previo consenso marketing e solo se il Pixel ID è configurato.",
          "Resend (Stati Uniti) per il recapito delle email generate dal modulo di contatto, incluse la notifica al Titolare e la conferma inviata all’utente."
        ],
        transfer: 'Alcuni fornitori possono trattare dati fuori da UE/SEE o dal paese dell’utente. Quando richiesto, il trasferimento avviene sulla base di garanzie appropriate, come clausole contrattuali standard, decisioni di adeguatezza, Data Privacy Framework o misure equivalenti disponibili.'
      },
      retention: {
        title: 'Conservazione',
        text: 'I dati sono conservati solo per il tempo necessario alle finalità indicate:',
        list: [
          "Richieste di contatto e corrispondenza: fino a 24 mesi dall’ultimo scambio, salvo obblighi legali o necessità di accertare o difendere un diritto.",
          "Log tecnici e di sicurezza: per periodi limitati definiti dai fornitori infrastrutturali. I log applicativi di Vercel sono conservati circa 24 ore.",
          "Preferenze di consenso: fino a modifica, cancellazione dei dati del browser o aggiornamento della versione del consenso.",
          "Dati analytics e marketing: secondo le impostazioni di conservazione dei relativi strumenti, nel rispetto del consenso prestato."
        ]
      },
      ai: {
        title: 'Strumento AI Market Research',
        text: 'Le domande inserite nello strumento AI Market Research vengono inviate a Google Gemini tramite API per generare una risposta. Lo strumento è pensato per richieste generali di ricerca di mercato: non inserire dati personali, informazioni riservate, segreti commerciali, accordi non pubblici o dati di terzi.'
      },
      rights: {
        title: 'Diritti degli Interessati',
        text: 'Gli utenti nell’UE/SEE, Regno Unito e giurisdizioni analoghe possono chiedere accesso, rettifica, cancellazione, limitazione, portabilità, opposizione al trattamento e revoca del consenso. Hanno inoltre diritto di proporre reclamo all’autorità di controllo competente: per l’Italia è il Garante per la protezione dei dati personali (www.garanteprivacy.it).'
      },
      usPrivacy: {
        title: 'Utenti USA e mercati internazionali',
        text: 'Per utenti negli Stati Uniti e in altri paesi, questa informativa è pensata per fornire una disclosure chiara su categorie di dati, finalità, fornitori, tecnologie di tracking e diritti disponibili. Se una legge statale USA applicabile, inclusa CCPA/CPRA per residenti in California, attribuisce diritti specifici, l’utente può richiedere accesso, cancellazione, correzione, portabilità e opt-out da vendita o condivisione per pubblicità comportamentale. Il sito non vende dati personali in cambio di denaro; l’uso del pixel pubblicitario o di tecnologie simili può essere considerato “sharing”/targeted advertising in alcune giurisdizioni e viene quindi attivato solo previo consenso marketing, salvo opt-out browser come Global Privacy Control.'
      },
      contact: {
        title: 'Contatti Privacy',
        text: 'Per esercitare i propri diritti o per informazioni privacy, usare il contatto dedicato:'
      }
    },
    notFound: {
      title: 'Pagina non trovata',
      subtitle: 'Il link richiesto non esiste o è stato spostato.',
      cta: 'Torna alla home'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      // Proposal §2.1 (H0): the entry stays on /projects, the label becomes "Experience".
      projects: 'Experience',
      insights: 'Insights',
      contact: 'Contact'
    },
    // Single site CTA: Gian's final decision (12/12/2026, 12:48 and 12:51),
    // file cta-home.md. Every CTA text lives here and only here.
    cta: {
      button: "Let's talk about your project",
      sectionTitle: "Let's talk about your project",
      formSubmit: 'Send',
      // Followed by the email address (link): "Or write to mail@gianlucapiazza.com".
      emailLead: 'Or write to'
    },
    // Home: approved texts from the repositioning proposal, §2.3 (variant A),
    // copied verbatim. Same structure as the Italian block; CTAs are in `cta`.
    home: {
      hero: {
        title: 'Entering the US is a project, not a trade mission.',
        subtitle: 'We help Italian and European companies open a US sales channel, offline and online, and manage the move to a US production site, a commercial office or a high-level event.',
        microLine: 'Miami, our base · Florida, Texas, California, Tri-State, Nevada and the Caribbean area'
      },
      trust: [
        '18+ years in international markets',
        'Six market areas: Florida, Texas, California, Tri-State, Nevada, Caribbean',
        'A career across Italy, London and the United States'
      ],
      intro: 'After 18+ years in international markets, we work with Italian and European companies that want to enter the US market: selling through the right channel, producing on US soil, opening a commercial office, or reaching the right people at a high-level event. We coordinate the project end to end (logistics, staff, supply, finance and cost control) and work with specialist professionals for each area. From a single project manager to a full team, depending on what the project needs.',
      areas: {
        anchor: 'areas',
        title: 'How we can help',
        intro: 'Four ways to open a presence in the US. Start with one, or combine them.',
        learnMore: 'Learn more',
        items: [
          {
            id: 'salesChannel',
            title: 'US sales channel, offline and online',
            text: 'Choose the right channel, prepare the product submission, negotiate the price and follow distribution logistics to large US retail chains. Online: sales direction, positioning strategy and training of salespeople, including selling digital products starting from cold calls.'
          },
          {
            id: 'productionSite',
            title: 'Production site in the US',
            text: 'We develop projects for opening production units and coordinate them end to end, working with specialist professionals for each area: logistics, staff, supply, finance and cost control.'
          },
          {
            id: 'commercialOffice',
            title: 'US commercial office',
            text: 'From finding the location to moving managers from Italy to the US and helping them adapt to the US way of working, with legal, tax and organisational specialists from our network when needed.'
          },
          {
            id: 'events',
            title: 'High-level corporate and public events',
            text: 'High-level events organised for wine and food consortia, with coordination of logistics, staff, supply and entertainment.'
          }
        ]
      },
      method: {
        title: 'How we work',
        items: [
          'Clear positioning before we approach buyers, partners or investors.',
          'Network used with discipline: the right relationship is worth more than a hundred generic contacts.',
          'Operating decisions: next step, owner, risk, metric.',
          'No folklore about Made in Italy: in the US, value, margin, reliability and speed are what count.',
          'One coordinator for the whole project, working with specialist professionals for each area: legal, tax, finance, management and organisation.',
          'Trends spotted through in-depth market analysis and experience gained on the job.'
        ]
      },
      experience: {
        title: 'Selected experience',
        items: [
          'A strategic partnership between a premium US coffeehouse chain and an Italian brewery.',
          'A distribution agreement taking an Italian mineral water to national US grocery chains and natural and organic retailers.',
          'A national roll-out of bag-in-box wines, following a major grocery chain\'s logistics manual.',
          'Supply projects for large US retail chains: product submission, price negotiation and control of distribution logistics to the retailer.',
          'High-level events organised for wine and food consortia.',
          'Experience with projects co-funded by EU programs and SIMEST.'
        ],
        cta: 'See all work'
      },
      readiness: {
        title: 'Before looking for US buyers, make the company buyer-ready.',
        text: 'We start from readiness, channel and materials; then we build target lists, conversations and commercial follow-up.',
        // Text link (12:40/12:48: no pairs of buttons); the button is cta.button.
        checklistLink: 'Download the Buyer Readiness Checklist'
      },
      // Used outside the home: booking link on the Contact page and static
      // fallbacks for Services and Projects (scripts/generate_seo_html.mjs).
      ctaButton: 'Book a Market Readiness Call',
      contactMe: 'Contact Us'
    },
    about: {
      title: 'About Us',
      heroKicker: 'Operating profile',
      heroHeadline: 'We open the US market for Italian companies that need to sell, negotiate, and build real local presence.',
      heroCard: 'Not slide-deck consulting: commercial relationships, negotiation, and field execution.',
      intro: 'GP & Partners comes from Gianluca Piazza\'s path across Italy, London, and the United States: direct experience in distribution, retail, strategic partnerships, market entry, and complex commercial negotiations, now placed at the service of an operating team.',
      primaryCta: 'Discuss your US entry',
      secondaryCta: 'View case studies',
      proofPoints: [
        { value: '18+', label: 'years in international markets' },
        { value: '6', label: 'core US market areas' },
        { value: 'Retail', label: 'chains and strategic partners' }
      ],
      experienceTitle: 'What we bring to the table',
      experience1: 'An operating team combining business development, negotiation, and field execution, with Gianluca Piazza\'s entrepreneurial experience as a lever and point of synthesis. We step in when an Italian company has a strong product, but needs to turn it into channels, agreements, local presence, and measurable growth in the United States.',
      experience2: 'Our work connects strategy with operating reality: market analysis, partner selection, commercial negotiation, distribution model, local team, and the frictions that usually block expansion. The founder\'s personal experience serves the method, not the other way around.',
      projectsTitle: 'Where the team has already played the game',
      projects: 'Across Miami and the United States, we have worked on the ground in distribution and retail with national US grocery chains, a premium coffeehouse chain, natural and organic retailers, and a national water distributor. In these settings, price, margins, logistics, positioning, and trust decide whether a project truly enters the market.',
      backgroundTitle: 'The differentiator',
      background: 'The value is not “knowing America”. It is knowing where product, partner, compliance, distribution, and commercial culture need to lock together. From there we build concrete paths: clear steps, operating priorities, defined responsibility.',
      philosophyTitle: 'Method',
      philosophyQuote: 'Trajectory first. Execution immediately after.',
      philosophy: 'Vision matters only when it becomes a sequence of verifiable moves. We prefer a sharp strategy that the board can understand and the sales team can use over long documents that do not change the outcome.',
      principlesTitle: 'How we work',
      principles: [
        'Clear positioning before approaching buyers, partners, or investors.',
        'Network used with discipline: the right relationship is worth more than a hundred generic contacts.',
        'Operating decisions: next step, owner, risk, metric.',
        'No folklore about Made in Italy: in the US, value, margin, reliability, and speed matter.'
      ],
      skillsTitle: 'Key Skills',
      skills: ['USA Market Entry', 'Strategic Planning', 'Project Management', 'Brand Consulting', 'Marketing Consulting', 'PR & Positioning', 'Retail Negotiation', 'SEM']
    },
    services: {
      title: 'Consulting Services',
      subtitle: 'Modular capabilities for international projects: from specialist engagement to a dedicated operating team.',
      intro: 'GP & Partners is an operating studio supporting companies and entrepreneurs in international growth projects, with a specific focus on the US market, commercial partnerships, and the integration of specialist capabilities into business processes.',
      modular: {
        eyebrow: 'Modular and scalable',
        title: 'From a single specialist to a dedicated team',
        text: 'Each project can start with a focused specialist working on one specific phase, or scale into a dedicated working team. Temporary management is also available for export, commercial development, and the physical setup of the company presence in the US market.',
        steps: ['Focused engagement', 'Temporary manager', 'Specialist unit', 'Dedicated team']
      },
      service1: {
        title: 'Operating USA Market Entry',
        description: 'An operating path into the US market: readiness, channels, materials, distributors, buyers, retail partnerships, and commercial follow-up.',
        includes: 'What\'s Included:',
        items: [
          'Market analysis and opportunities',
          'Personalized entry strategy',
          'Local partner identification',
          'Operational and logistical support',
          'Legal and fiscal aspects management'
        ],
        markets: 'Specialization Markets:',
        marketsList: 'United States (Miami, New York, San Francisco), Europe, Emerging markets'
      },
      service2: {
        title: 'Business Development & Temporary Export Manager',
        description: 'Development of new business opportunities, identification of distribution channels and creation of strategic partnerships to accelerate company growth. Available also as temporary export/commercial manager to lead an operating phase of US market entry or development.',
        items: [
          'Growth opportunity identification',
          'Commercial network development',
          'Temporary export manager for US launch or development',
          'Competitor analysis and positioning',
          'Go-to-market strategies',
          'KPIs and performance monitoring'
        ]
      },
      service3: {
        title: 'Partnership and Negotiation',
        description: 'Negotiation and management of strategic partnerships with major retail chains, distributors and market players. Direct experience with national US grocery chains and a premium coffeehouse chain.',
        items: [
          'Strategic partner identification',
          'Contract negotiation',
          'Commercial relationship management',
          'Partnership terms optimization',
          'Partnership performance monitoring'
        ]
      },
      service4: {
        title: 'Litigation and Dispute Resolution',
        description: 'Management of international commercial disputes and resolution of conflicts between companies, suppliers and partners. Strategic support for contractual disputes, debt recovery and commercial mediation in foreign markets.',
        items: [
          'International commercial litigation management',
          'Contractual dispute resolution',
          'Mediation between commercial parties',
          'Cross-border debt recovery',
          'International arbitration support',
          'Commercial dispute prevention'
        ]
      },
      service5: {
        title: 'US Office Setup & Local Team',
        description: 'Full support for opening offices, branches and corporate departments on US soil. From legal incorporation to building your local team, with temporary management support for the physical and operational setup of the company in the United States.',
        items: [
          'LLC / Corporation formation in the United States',
          'Office space and operational facility search',
          'Physical company setup and initial operating oversight',
          'Local team recruitment: sales, operations, legal, HR',
          'Onboarding and initial management of US staff',
          'US tax and compliance support (federal & state)',
          'Operational transition support for Italian management',
          'Local professional network: lawyers, accountants, brokers',
          'Go-to-market with physical presence on the ground'
        ]
      },
      ctaTitle: 'Ready to structure your international project?',
      ctaText: 'We start from where your company is today: a focused engagement, a specialist function, or a dedicated team for the US market.',
      ctaButton: 'Request a Consultation'
    },
    projects: {
      title: 'Projects and Case Studies',
      subtitle: 'Some of the internationalization and strategic partnership projects I have successfully led.',
      project1: {
        title: 'A historic Lombardy brewery in a premium US coffeehouse chain',
        client: 'Client:',
        clientName: 'A US distributor and a historic Lombardy brewery',
        market: 'Market:',
        marketName: 'USA - Miami',
        objective: 'Objective:',
        objectiveText: 'Introduction of premium Italian products in a premium coffeehouse circuit',
        results: 'Results:',
        resultsList: [
          'Strategic partnership with a premium coffeehouse chain',
          'The brewery\'s products brought into the chain',
          'Expansion of Italian brand presence in premium US market',
          'Creation of replicable model for other brands'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Partnership negotiation', 'Premium positioning', 'Strategic relationship management']
      },
      project2: {
        title: 'An Italian mineral water producer in national US distribution',
        client: 'Client:',
        clientName: 'An Italian mineral water producer',
        partner: 'Partner:',
        partnerName: 'National water distributor',
        market: 'Market:',
        marketName: 'USA - National network',
        objective: 'Objective:',
        objectiveText: 'Distribution of Italian excellence in major US retail chains',
        results: 'Results:',
        resultsList: [
          'Distribution agreement with a national water distributor',
          'Products on the shelves of national US grocery chains and natural and organic retailers',
          'National brand expansion',
          'Consolidation of US market presence'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Strategic partnerships', 'Negotiation with major chains', 'International supply chain']
      },
      project3: {
        title: 'National bag-in-box wine distribution in US grocery retail',
        client: 'Client:',
        clientName: 'Italian wine producers',
        partner: 'Partner:',
        partnerName: 'National US grocery chain',
        market: 'Market:',
        marketName: 'USA - National network',
        objective: 'Objective:',
        objectiveText: 'National rollout of bag-in-box wines following a major grocery chain logistics manual',
        results: 'Results:',
        resultsList: [
          'Created delivery flow to a major grocery chain\'s distribution centers',
          'Optimized logistics system compliant with the chain\'s standards',
          'National distribution of bag-in-box wines',
          'Completed pricing list development and negotiation'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Supply chain management', 'Retail negotiation', 'International logistics']
      },
      project4: {
        title: 'An Italian pasta maker and its gourmet lines',
        client: 'Client:',
        clientName: 'An Italian pasta maker',
        market: 'Market:',
        marketName: 'USA - natural and organic retailers, specialty grocery stores',
        objective: 'Objective:',
        objectiveText: 'Development of gourmet lines and placement in premium US retail',
        results: 'Results:',
        resultsList: [
          'Products placed with natural and organic retailers',
          'Consolidated presence in specialty grocery chains',
          'Premium positioning achieved',
          'Gourmet brand expansion in US market'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Product development', 'Premium positioning', 'Retail negotiation']
      },
      project5: {
        title: 'Indoor Positioning Startup - Miami',
        client: 'Role:',
        clientName: 'Co-Founder & Technology Lead',
        market: 'Market:',
        marketName: 'USA - Miami',
        objective: 'Objective:',
        objectiveText: 'Development of high-precision indoor positioning system with multi-source technology',
        technology: 'Technology:',
        technologyName: 'Combined WiFi + Bluetooth + NFC',
        results: 'Results:',
        resultsList: [
          'Innovative positioning system developed',
          'Superior accuracy vs traditional systems',
          'Retail and logistics applications implemented',
          'Patentable technology created'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Entrepreneurship', 'IoT Technology', 'Innovation management']
      },
      project6: {
        title: 'Virtual reality training with a global tech company',
        client: 'Partner:',
        clientName: 'A global tech company and a haptic suit maker',
        market: 'Market:',
        marketName: 'International',
        objective: 'Objective:',
        objectiveText: 'Virtual reality training projects for the armed forces',
        results: 'Results:',
        resultsList: [
          'Partnership with a global tech company',
          'Haptic suits integrated into immersive training',
          'Military training projects developed',
          'Contribution to VR/AR ecosystem advancement (slowed by COVID-19)'
        ],
        skills: 'Applied Skills:',
        skillsList: ['Innovation management', 'VR/AR technology', 'Strategic partnerships']
      },
      project7: {
        title: 'AI video surveillance for the Italian railway network',
        client: 'Client:',
        clientName: 'The Italian railway network operator and its consortium partners',
        market: 'Market:',
        marketName: 'Italy - High-Speed Rail PNRR Project',
        objective: 'Objective:',
        objectiveText: 'Implementation of advanced AI-powered video surveillance system for high-speed railway infrastructure',
        technology: 'Technology:',
        technologyName: 'AI-powered video surveillance, Computer Vision, Real-time analytics',
        results: 'Results:',
        resultsList: [
          'Intelligent surveillance system implemented',
          'Real-time monitoring of critical infrastructure',
          'Integration with PNRR High-Speed Rail project',
          'Enhanced security and operational efficiency'
        ],
        skills: 'Applied Skills:',
        skillsList: ['AI & Computer Vision', 'Infrastructure security', 'PNRR project management']
      },
      ctaText: 'Want to discuss a similar project for your company?',
      ctaButton: 'Contact Us'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Have an internationalization project? Let\'s talk about it.',
      form: {
        name: 'Name',
        email: 'Email',
        company: 'Company',
        message: 'Message',
        website: 'Website',
        send: 'Request a Market Readiness Call',
        privacyNoticePre: "By submitting this form you accept the processing of your data as described in the ",
        privacyNoticeLink: 'Privacy Policy',
        sending: 'Sending...',
        // Approved confirmation (proposal §4.3); the form is shared with the home.
        success: 'Thank you. We have your message and will reply by email.',
        error: 'The message could not be sent. Please try again or email me directly.',
        fallbackLink: 'Send it in one click from your email',
        fallbackSubject: 'Enquiry from gianlucapiazza.com',
        nextStep: 'Share product, target channel, and current stage: the reply qualifies priorities, risks, and next steps.'
      },
      info: {
        title: 'Contact Information',
        emailLabel: 'Email',
        locationLabel: 'Where',
        location: 'Miami, Florida',
        linkedin: 'LinkedIn',
        founderLinkedin: 'Gianluca Piazza on LinkedIn',
        followSocial: 'Follow us on social'
      }
    },
    marketResearch: {
      title: "AI Market Research",
      subtitle: "Ask about global markets, expansion strategies, or industry trends.",
      placeholder: "Ask about a market (for example, 'What are the trends in the Italian coffee market?')",
      initialMessage: "Hello. I can help you reason about market trends, opportunities, and international expansion strategies. Do not submit personal, confidential, or non-public business information.",
      loading: "Analyzing market context...",
      localFallback: "I am currently in local development mode and the API is not connected. In production I will use Gemini to answer market research questions.",
      error: "I am having trouble connecting right now. Please try again later.",
      timeout: "The response is taking too long. Try again with a more specific question.",
      rateLimit: "Too many requests in a short time. Please wait a few minutes and try again.",
      poweredBy: "Powered by Gemini",
      send: "Send question",
      disclaimer: "AI can make mistakes. Verify important information and do not submit personal or confidential data."
    },
    footer: {
      // Proposal §2.3 (H9): new tagline, columns Services / Guides / Market areas.
      tagline: 'Gianluca Piazza · US sales channels, production sites, commercial offices and events',
      location: 'Miami, Florida',
      contactTitle: 'Contact',
      quickLinks: 'Quick Links',
      services: 'Services',
      guides: 'Guides',
      marketAreas: 'Market areas',
      // Labels of the 6 areas (proposal §2.3 H9 and §4bis.1).
      areaLabels: {
        florida: 'Florida',
        texas: 'Texas',
        california: 'California',
        'tri-state': 'Tri-State (NY/NJ/CT)',
        nevada: 'Nevada',
        caribbean: 'Caribbean area'
      },
      // Guide labels from proposal §2.3 (H9).
      guideLabels: {
        '/ricerca-distributori-usa': 'Distributor search',
        '/us-retail-partnerships': 'Retail partnerships',
        '/buyer-readiness-usa': 'Buyer readiness',
        '/agente-vs-distributore-usa': 'Agent vs distributor',
        '/food-beverage-usa': 'Food, Beverage & Wine',
        '/moda-design-usa': 'Fashion & Design'
      },
      followSocial: 'Follow us on social',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      cookie: 'Cookie Policy',
      cookiePrefs: 'Cookie preferences'
    },
    cookieConsent: {
      title: 'Privacy preferences',
      text: 'This website uses local technical preferences. Vercel Web Analytics and GA4 are activated only if you accept analytics measurement in the',
      marketingText: 'The advertising pixel of a third-party social platform is loaded only with separate marketing consent and only if it is configured on the website.',
      acceptAll: 'Accept all',
      acceptAnalytics: 'Analytics only',
      decline: 'Reject',
      learnMore: 'Cookie Policy',
      // Toggle that shows/hides the banner text on mobile (§2.3, note to H1).
      details: 'Details'
    },
      privacy: {
        title: 'Privacy & Cookie Policy',
        lastUpdated: 'Last Updated:',
        intro: 'This notice explains how gianlucapiazza.com processes personal data when users browse the site or use its forms and tools. It is drafted with GDPR/UK GDPR, ePrivacy/cookie rules, US FTC privacy principles and major international privacy rights in mind, including US state privacy laws where applicable.',
        controller: {
          title: 'Data Controller',
          text: 'The Controller of the data collected through this website, which operates under the GP & Partners brand, is:',
          name: '8Hz LLC',
          address: '4660 Arboretum Cir Unit 201, Naples FL 34112, United States',
          vat: '',
          email: 'privacy@gianlucapiazza.com'
        },
      collection: {
        title: 'Types of Data Collected',
        text: 'During navigation and use of the site, the following data may be collected:',
        list: [
          "Technical navigation data processed by the Vercel hosting infrastructure and the Cloudflare proxy (for example IP address, request logs, timestamps, user agent, response status).",
          "Data voluntarily provided by the user: name, email, company and message in the contact form.",
          "Contact attribution data attached to the request sent through the form: UTM parameters, referrer, landing pages and a session identifier. Collected only after analytics consent.",
          "Prompts and messages voluntarily entered in the AI Market Research tool, processed through the Google Gemini APIs to generate the answer.",
          "Aggregated usage data through Vercel Web Analytics, after analytics consent and without third-party cookies.",
          "Technical preferences stored in the browser, such as the chosen language and the cookie banner outcome.",
          "Navigation data for marketing measurement through the advertising pixel of a third-party social platform, only after marketing consent: visited pages, referrer, browser, device and technical interactions essential to measurement."
        ]
      },
      purpose: {
        title: 'Purpose of Processing',
        text: 'The collected data is used to:',
        list: [
          'Respond to contact and information requests',
          'Provide requested consulting services',
          'Generate answers to requests submitted through the AI Market Research tool',
          'Improve user experience on the site',
          'Aggregate statistical analysis of site usage, referrers and visited pages',
          'Measure the effectiveness of social and advertising campaigns through the advertising pixel of a third-party social platform, only after marketing consent',
          'Security, abuse prevention and correct technical operation of the website'
        ]
      },
      legalBasis: {
        title: 'Legal Bases',
        text: 'The legal bases vary depending on the processing activity:',
        list: [
          'Pre-contractual or contractual necessity to respond to contact, proposal or collaboration requests.',
          'Consent for non-essential analytics, marketing measurement and cookie-like technologies that are not strictly necessary.',
          'Legitimate interest for site security, abuse prevention, technical diagnostics and protection of the Controller’s rights.',
          'Legal obligation when retention or disclosure of information is required by applicable law.'
        ]
      },
      cookies: {
        title: 'Cookie Policy',
        text: 'The website separates technical preferences, analytics and marketing. Specifically:',
        types: [
          "Technical preferences stored in the browser, not cookies: siteLanguage (chosen language) and cookieConsent (banner outcome). They persist until cleared from the browser and require no consent.",
          "Cloudflare Turnstile: loaded on the contact page only, to tell people from bots. It is a technical security measure necessary for the form to work and requires no prior consent.",
          "Vercel Web Analytics: enabled only after analytics consent. It measures visited pages, referrer, browser, operating system, country and device type, without third-party cookies.",
          "Google Analytics 4: enabled only after analytics consent. It sets the cookies _ga and _ga_7DW4MMZWP3, both lasting 2 years, used to distinguish users and keep session state. The IP address is anonymised.",
          "Advertising pixel of a third-party social platform: loaded only after separate marketing consent and only if configured with a valid Pixel ID. It sets the _fbp cookie, lasting 3 months, used for campaign attribution.",
          "Contact attribution data: siteAttribution in local storage and siteSession in session storage, holding UTM parameters, referrer and a session identifier. Stored only with analytics consent and removed automatically if consent is absent or withdrawn.",
          "Google Ads and advertising pixels of other social platforms: not active. Any future tags will be enabled only after updating this policy and obtaining prior consent."
        ],
        management: 'Choices can be changed at any time through the «Cookie preferences» link in the footer of every page, which reopens the banner: withdrawing consent is as easy as giving it. Cookies and storage can also be managed from the browser settings. If the browser sends a Global Privacy Control signal, the site treats it as an objection to marketing.'
      },
      sharing: {
        title: 'Providers, Recipients and Transfers',
        text: 'Data may be processed by technical providers needed to operate the website and connected services:',
        list: [
          "Vercel Inc. (United States) for hosting, deployment, security, technical logs and Web Analytics.",
          "Cloudflare, Inc. (United States) as CDN and proxy for the whole domain: it processes the IP address and technical data of every visit, and provides the Turnstile anti-bot service on the contact form.",
          "Google LLC (United States) for Google Analytics 4 and for the Gemini APIs used by the AI Market Research tool.",
          "The advertising pixel provider (United States), only after marketing consent and only if the Pixel ID is configured.",
          "Resend (United States) for delivering the emails generated by the contact form, including the notification to the Controller and the confirmation sent to the user."
        ],
        transfer: 'Some providers may process data outside the EU/EEA or the user’s country. Where required, transfers rely on appropriate safeguards such as standard contractual clauses, adequacy decisions, the Data Privacy Framework or equivalent available measures.'
      },
      retention: {
        title: 'Retention',
        text: 'Data is kept only for as long as necessary for the purposes described:',
        list: [
          "Contact requests and correspondence: up to 24 months from the last exchange, unless legal obligations apply or a right must be established or defended.",
          "Technical and security logs: for limited periods defined by the infrastructure providers. Vercel application logs are retained for about 24 hours.",
          "Consent preferences: until changed, cleared from the browser or superseded by a new consent version.",
          "Analytics and marketing data: according to the retention settings of the respective tools, in line with the consent given."
        ]
      },
      ai: {
        title: 'AI Market Research Tool',
        text: 'Questions entered in the AI Market Research tool are sent to Google Gemini through an API to generate an answer. The tool is intended for general market research requests: do not submit personal data, confidential information, trade secrets, non-public agreements, or third-party data.'
      },
      rights: {
        title: 'Rights of Data Subjects',
        text: 'Users in the EU/EEA, United Kingdom and similar jurisdictions may request access, correction, deletion, restriction, portability, objection to processing and withdrawal of consent. They may also lodge a complaint with the competent supervisory authority: in Italy this is the Garante per la protezione dei dati personali (www.garanteprivacy.it).'
      },
      usPrivacy: {
        title: 'US Users and International Markets',
        text: 'For users in the United States and other countries, this notice is designed to clearly disclose data categories, purposes, providers, tracking technologies and available rights. If an applicable US state law, including CCPA/CPRA for California residents, grants specific rights, users may request access, deletion, correction, portability and opt-out from sale or sharing for behavioral advertising. The website does not sell personal data for money; the advertising pixel or similar technologies may be considered “sharing”/targeted advertising in some jurisdictions and are therefore enabled only after marketing consent, unless the browser sends an opt-out signal such as Global Privacy Control.'
      },
      contact: {
        title: 'Privacy Contact',
        text: 'To exercise your rights or ask privacy questions, use the dedicated contact:'
      }
    },
    notFound: {
      title: 'Page not found',
      subtitle: 'The requested link does not exist or has moved.',
      cta: 'Back to home'
    }
  }
}
