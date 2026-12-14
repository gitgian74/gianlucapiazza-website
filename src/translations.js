export const translations = {
  it: {
    nav: {
      home: 'Home',
      about: 'Chi Siamo',
      services: 'Servizi',
      // Proposta §2.1 (H0): la voce resta su /projects, l'etichetta diventa «Esperienza».
      projects: 'Esperienza',
      insights: 'Insights',
      contact: 'Contatti',
      // Link della pagina 404 (blocco 4, proposta §5.1: link a Servizi, FAQ, Contatti).
      faq: 'FAQ',
      // Etichetta (aria-label) del pulsante del menu mobile (blocco 9b, P2.9).
      openMenu: 'Apri menu',
      closeMenu: 'Chiudi menu'
    },
    // CTA unica del sito: decisione finale di Gian (12/12/2026, 12:48 e 12:51),
    // file cta-home.md. Tutti i testi CTA stanno qui e solo qui: bottone (menu,
    // hero, fascia readiness, About, Esperienza, FAQ, pagine servizio e area),
    // titolo della sezione finale #contatto, bottone del modulo (home e
    // Contatti), righe email sotto il modulo.
    cta: {
      button: 'Parliamo del tuo progetto',
      sectionTitle: 'Parliamo del tuo progetto',
      formSubmit: 'Invia',
      // Seguito dall'indirizzo email (link): «Oppure scrivi a mail@gianlucapiazza.com».
      emailLead: 'Oppure scrivi a',
      // Pagina Contatti, sotto il modulo (proposta §4.3, riga «Email»), seguito
      // dall'indirizzo (link) e da « · Miami, Florida» (contact.location).
      contactEmailLead: 'Oppure scrivici a'
    },
    // Home: testi approvati della proposta di riposizionamento, §2.3 (variante A),
    // copiati alla lettera. Ordine dei blocchi in Home.jsx: hero, fascia di
    // fiducia, chi siamo, quattro aree, come lavoriamo, esperienza, readiness,
    // sezione finale #contatto. Le CTA sono in `cta` (sopra).
    home: {
      hero: {
        title: 'Entrare negli USA è un progetto, non una missione commerciale.',
        subtitle: 'Aiutiamo le aziende italiane ed europee ad aprire un canale di vendita USA, offline e online. Gestiamo la transizione verso una sede produttiva o un ufficio commerciale, organizziamo eventi di alto livello e seguiamo le commesse contract e furniture.',
        // Blocco 6, punto 5: etichetta del bottone a icona pausa/riproduci del
        // video (aria-label fissa, lo stato lo dà aria-pressed). Stringa nuova,
        // annotata in AMBIGUITA.md.
        videoPause: 'Metti in pausa il video'
      },
      trust: [
        'Oltre 18 anni nei mercati internazionali',
        'Sei aree di mercato: Florida, Texas, California, Tri-State, Nevada, Caraibi',
        'Un percorso tra Italia, Londra e Stati Uniti'
      ],
      intro: 'Dopo oltre 18 anni nei mercati internazionali, lavoriamo con aziende italiane ed europee che vogliono entrare nel mercato USA: vendere attraverso il canale giusto, produrre sul suolo americano, aprire un ufficio commerciale, raggiungere le persone giuste in un evento di alto livello, oppure portare a termine una commessa contract o furniture. Coordiniamo il progetto per intero (logistica, personale, forniture, finanza e controllo costi) e lavoriamo con professionisti specializzati per ogni area. Da un singolo project manager a un team completo, secondo ciò che serve al progetto.',
      areas: {
        // Ancora della sezione: la CTA secondaria dell'hero porta qui.
        anchor: 'aree',
        // Fase 4 (testi di Marketing del 14/12/2026, punto 1): titolo e
        // sottotitolo della sezione della home.
        title: 'Cinque attività, un solo coordinatore',
        intro: 'Vendere, produrre, aprire un ufficio, fare un evento, seguire una commessa contract. Parti da quello che ti serve adesso. Il resto arriva dopo, se serve.',
        // Titolo di prima, per l'elenco delle attività in /about e nelle
        // pagine area (nell'area Caraibi le attività sono tre): Marketing ha
        // riscritto solo il titolo della home.
        listTitle: 'Come possiamo aiutarti',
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
          },
          // Blocco 9: card di Marketing del 14/12/2026 (testi-marketing-2026-12-14.md, sezione 1).
          {
            id: 'pmContractFurniture',
            title: 'Project Management Contract e Furniture',
            text: 'Ogni commessa contract è diversa. Noi la seguiamo tutta: preventivo, trattativa, importazione, bonded warehouse, installazione. E lato showroom, designer e grandi residenze.'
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
          'Finanziamenti SIMEST e fondi UE: li gestiamo dentro il progetto, rendicontazione compresa. È la parte su cui molte aziende si fermano. La seguiamo noi, fino alla fine.'
        ],
        cta: 'Vedi tutti i lavori'
      },
      readiness: {
        title: 'Prima di cercare buyer USA, rendi la tua azienda buyer-ready.',
        text: 'Partiamo da readiness, canale e materiali; poi costruiamo target list, conversazioni e follow-up commerciale.',
        // Link testuale (12:40/12:48: niente coppie di bottoni); il bottone è cta.button.
        checklistLink: 'Scarica la Buyer Readiness Checklist'
      }
    },
    // About (blocco 4, proposta §4.1 e §4.4). Testi nuovi copiati alla lettera
    // dalla proposta; restano i testi che la proposta tiene («Tengo»): kicker,
    // titoli dei blocchi 01-03, testo del blocco 02, blocco 03, metodo e i 4
    // principi di prima. Il bottone dell'hero è la CTA unica (cta.button).
    about: {
      title: 'Chi Siamo',
      // Fase 4 (testi di Marketing del 14/12/2026, punto 3): H1 corto,
      // sottotitolo della testata e paragrafo sotto la testata (`intro`).
      heroHeadline: 'Negli USA con chi ci è già passato',
      heroSubtitle: 'Oltre 18 anni tra Italia, Londra e Stati Uniti. Oggi li usiamo per aiutare le aziende italiane ed europee a entrare nel mercato USA.',
      intro: 'Il nostro percorso passa da distribuzione, retail, partnership strategiche, market entry e trattative commerciali complesse. Oggi lo mettiamo al servizio di cinque attività: canale di vendita, sede produttiva, ufficio commerciale, eventi e project management contract.',
      // §4.1, «CTA: Scrivici · Vedi i lavori scelti». «Scrivici» è diventato il
      // bottone unico (cta-home.md, 12:48); questo è il secondo, un link
      // testuale verso /projects (niente coppie di bottoni).
      selectedWorkLink: 'Vedi i lavori scelti',
      // §4.4: riquadro tipografico al posto di una foto profilo. In testa la
      // frase del riquadro (fase 4, punto 3), poi i tre fatti.
      heroCard: 'Niente slide: relazioni commerciali, trattative e lavoro sul campo.',
      facts: [
        'Oltre 18 anni nei mercati internazionali',
        'Italia · Londra · Stati Uniti',
        'Miami, Florida'
      ],
      experienceTitle: 'Cosa portiamo al tavolo',
      // §4.1, «Cosa portiamo» (riscrive il blocco 01).
      experience: 'Coordiniamo i progetti per intero (logistica, personale, forniture ed entertainment, finanza e controllo costi) e lavoriamo con professionisti specializzati per ogni area. Possiamo lavorare come singolo project manager o con un team completo che copre legale, fiscale, finanziario, gestionale e organizzativo. I nostri punti di forza sono gestione, formazione e motivazione.',
      projectsTitle: 'Dove il team ha già giocato la partita',
      projects: 'Nel percorso operativo tra Miami e Stati Uniti abbiamo lavorato sul campo nella distribuzione e nel retail con catene della grande distribuzione nazionale americana, una catena premium di caffetterie, rivenditori di prodotti naturali e biologici e un distributore nazionale di acque. In questi contesti prezzo, margini, logistica, posizionamento e fiducia decidono se un progetto entra davvero nel mercato.',
      // §4.1, «Esperienza»: aggiunta al blocco 02 (esperienze dichiarate da Gian).
      projectsMore: 'Progetti di fornitura per grandi catene della GDO americana, dalla submission del prodotto e dalla trattativa sul prezzo al controllo della logistica di distribuzione. Direzione commerciale e formazione, anche per vendere prodotti digitali partendo dalle cold call, e strategia di posizionamento. Uffici commerciali, dal trovare la location alla transizione dei manager dall\'Italia agli USA. Progetti per l\'apertura di unità produttive. Eventi di alto livello organizzati per consorzi del vino e del food. Finanziamenti SIMEST e fondi UE: li gestiamo dentro il progetto, rendicontazione compresa. È la parte su cui molte aziende si fermano. La seguiamo noi, fino alla fine.',
      backgroundTitle: 'Il tratto distintivo',
      background: 'Il valore non è “conoscere l\'America”. È sapere leggere il punto in cui prodotto, partner, compliance, distribuzione e cultura commerciale si incastrano. Da lì costruiamo percorsi concreti: pochi passaggi chiari, priorità operative, responsabilità definite.',
      // §4.1, «Trend»: titolo = etichetta della proposta.
      trendsTitle: 'Trend',
      trends: 'Individuiamo i trend con analisi di mercato approfondite e con l\'esperienza maturata sul campo.',
      philosophyTitle: 'Metodo',
      philosophyQuote: 'Prima decidiamo dove andare, poi ci mettiamo al lavoro.',
      philosophy: 'Un piano vale solo se dice chi fa cosa, entro quando e come si misura. Preferiamo un piano di due pagine che il team commerciale usa, a un documento di quaranta che finisce in un cassetto.',
      principlesTitle: 'Come lavoriamo',
      // I 4 principi di prima, poi i 2 punti nuovi «come in home, H5» (§4.1):
      // stesse stringhe di home.method.items[4] e [5].
      principles: [
        'Posizionamento chiaro prima di presentarsi a buyer, partner o investitori.',
        'Rete usata con criterio: la relazione giusta vale più di cento contatti generici.',
        'Decisioni operative: prossimo passo, responsabile, rischio, metrica.',
        'Niente folklore sul Made in Italy: negli USA contano valore, margine, affidabilità e velocità.',
        'Un solo coordinatore per l\'intero progetto, che lavora con professionisti specializzati per ogni area: legale, fiscale, finanziario, gestionale e organizzativo.',
        'Trend individuati con analisi di mercato approfondite e con l\'esperienza maturata sul campo.'
      ],
      skillsTitle: 'Competenze',
      // Fase 4 (testi di Marketing del 14/12/2026, punto 3): le 14 voci
      // riscritte; le ultime quattro restano i titoli di quattro attività.
      skills: [
        'Ingresso nel mercato USA',
        'Pianificazione strategica',
        'Project management',
        'Costruzione del brand',
        'Marketing',
        'Posizionamento e relazioni pubbliche',
        'Trattativa con il retail',
        'Gestione di progetti e persone',
        'Formazione dei venditori',
        'Motivazione dei team',
        'Canale di vendita USA, offline e online',
        'Sede produttiva negli USA',
        'Ufficio commerciale USA',
        'Eventi di alto livello, aziendali e pubblici'
      ]
    },
    // Indice Servizi (proposta §3.5). H1 e sottotitolo: righe «IT H1» e «Sub»
    // di §3.5. Intro, eyebrow e titolo del blocco modulare: testi di prima (la
    // proposta non li riscrive, vedi AMBIGUITA.md). Le CTA stanno in `cta`.
    services: {
      title: 'Servizi',
      subtitle: 'Cinque attività per le aziende italiane ed europee che entrano nel mercato USA. Ne scegli una oppure le metti in sequenza.',
      intro: 'GP & Partners è uno studio operativo che affianca aziende e imprenditori nei percorsi di crescita internazionale, con particolare focus sul mercato USA, sulle partnership commerciali e sull\'integrazione di competenze specialistiche nei processi aziendali.',
      modular: {
        eyebrow: 'Modulare e scalabile',
        title: 'Dal singolo professionista al team dedicato',
        // §3.5: blocco «riscritto come dalla figura singola (project manager)
        // all'organigramma completo». Frase approvata di §4.1 («Cosa portiamo»).
        text: 'Possiamo lavorare come singolo project manager o con un team completo che copre legale, fiscale, finanziario, gestionale e organizzativo.',
        steps: ['Intervento mirato', 'Unità specialistica', 'Team dedicato']
      },
      // Etichetta degli elenchi delle card (§3.5, card «Problem solving»).
      includes: 'Cosa include',
      // Card secondaria dopo le attività (§3.5). Fase 4 (testi di Marketing
      // del 14/12/2026, punto 8): titolo con sottotitolo in italiano, testo ed
      // elenco nuovi; la card non ha più un bottone (resta quello in fondo).
      problemSolving: {
        title: 'Problem solving: quando il progetto si ferma',
        text: 'Un progetto USA si ferma spesso per una ragione semplice: nessuno decide. Entriamo come coordinatori. Capiamo a che punto siamo, troviamo cosa blocca e riportiamo tutti sullo stesso piano, con un prossimo passo, un responsabile e una data per ogni azione. Se servono legali, fiscalisti o doganalisti, li coinvolgiamo noi.',
        items: [
          'Dove siamo davvero',
          'Che cosa blocca il progetto',
          'Un coordinatore per tutte le parti',
          'Prossimi passi con responsabile e data'
        ]
      },
      // Sezione «US paths» dell'indice (§3.5, «Tengo»): link alle guide.
      pathsTitle: 'Percorsi USA',
      // Titoli delle sezioni delle pagine servizio: etichette della proposta (§3.1–3.4).
      page: {
        problem: 'Il problema',
        experience: 'Esperienza',
        steps: 'Come lavoriamo',
        audience: 'A chi serve',
        faqs: 'FAQ'
      },
      // Blocco di supporto delle 5 pagine attività (blocco 9; testi di Marketing
      // del 14/12/2026, sezione 2, versione standard). La riga di aggancio di
      // ogni attività sta in servicePageData.js (`supportLead`).
      support: {
        title: 'Supporto su pratiche legali, doganali, di visto e commerciali',
        text: 'Lavoriamo con team legali e avvocati specializzati. Supportiamo anche le pratiche legali, doganali, di visto e commerciali del progetto.',
        badge: 'In evidenza',
        heading: 'Problem solving',
        body: 'Quando un progetto si ferma perché nessuno decide, o perché le parti non vanno più nella stessa direzione, entriamo come coordinatori: vediamo a che punto siamo, troviamo il blocco e riportiamo tutti su un unico piano.'
      }
    },
    // Pagine area (blocco 3, proposta §4bis.2). «Perché quest'area» è il
    // titolo della traccia §4bis.2; «Aree di Intervento» e «Opportunità per
    // Settore» sono i titoli già pubblicati negli elenchi delle pagine città
    // (il secondo nella pagina Las Vegas, elenco per settori). La sezione
    // servizi usa home.areas.title e le FAQ services.page.faqs.
    markets: {
      page: {
        why: 'Perché quest\'area',
        zones: 'Aree di intervento',
        sectors: 'Opportunità per Settore'
      }
    },
    // Esperienza (blocco 4, proposta §4.2): /projects diventa «Esperienza»
    // (URL invariato). Ordine della pagina: i 4 casi retail (project1-4), il
    // blocco «Cosa abbiamo coordinato», il blocco «Tecnologia e innovazione»
    // con i 3 progetti tecnologici (project5-7), poi il bottone unico
    // (cta.button). I testi dei 7 casi sono quelli già pubblicati.
    projects: {
      // §4.2: nome della pagina (= voce di menu nav.projects).
      title: 'Esperienza',
      // Fase 4 (testi di Marketing del 14/12/2026, punto 7).
      subtitle: 'Sette progetti scelti, raccontati senza nomi: che problema c\'era, che cosa abbiamo fatto, come è finita.',
      // §4.2: la proposta dà solo la traccia del blocco. Ogni voce è una frase
      // già approvata: le sei frasi di «Esperienza» di §4.1 (la voce eventi con
      // la frase di §3.4 sul gruppo di resort e casinò di Las Vegas) e il testo
      // dell'area Caraibi di §4bis.3.
      coordinated: {
        title: 'Cosa abbiamo coordinato',
        items: [
          'Progetti di fornitura per grandi catene della GDO americana, dalla submission del prodotto e dalla trattativa sul prezzo al controllo della logistica di distribuzione.',
          'Direzione commerciale e formazione, anche per vendere prodotti digitali partendo dalle cold call, e strategia di posizionamento.',
          'Uffici commerciali, dal trovare la location alla transizione dei manager dall\'Italia agli USA.',
          'Progetti per l\'apertura di unità produttive.',
          'Eventi di alto livello organizzati per consorzi del vino e del food. Un grande gruppo di resort e casinò di Las Vegas acquistava prodotti ed era anche sede degli eventi che organizzavamo.',
          'Finanziamenti SIMEST e fondi UE: li gestiamo dentro il progetto, rendicontazione compresa. È la parte su cui molte aziende si fermano. La seguiamo noi, fino alla fine.',
          'Lavoriamo nell\'area Caraibi (Repubblica Dominicana, Costa Rica, Porto Rico e Messico) per aziende italiane ed europee. Dettagli nella pagina dell\'area.'
        ]
      },
      // §4.2, punti 1 e 4: titolo, riga di introduzione ed etichetta delle card.
      technology: {
        title: 'Tecnologia e innovazione',
        intro: 'Tre progetti in cui abbiamo lavorato su tecnologie per posizionamento, formazione e sicurezza.',
        label: 'Tecnologia'
      },
      // Fase 4 (testi di Marketing del 14/12/2026, punto 7): ogni caso ha il
      // mercato e tre campi uguali (contesto, cosa abbiamo fatto, risultato).
      // Niente più cliente, partner, obiettivo, elenco dei risultati né
      // competenze applicate.
      labels: {
        market: 'Mercato:',
        context: 'Contesto',
        did: 'Cosa abbiamo fatto',
        outcome: 'Risultato'
      },
      project1: {
        title: 'Un birrificio storico lombardo in una catena premium di caffetterie USA',
        marketName: 'USA, Miami',
        context: 'Un distributore USA e un birrificio storico lombardo volevano entrare in una catena premium di caffetterie a Miami.',
        did: 'Abbiamo negoziato la partnership con la catena e costruito il posizionamento premium dei prodotti.',
        outcome: 'Una partnership strategica con la catena: i prodotti del birrificio ci sono entrati.'
      },
      project2: {
        title: 'Un produttore italiano di acque minerali nella distribuzione nazionale USA',
        marketName: 'USA, rete nazionale',
        context: 'Un produttore italiano di acque minerali voleva la distribuzione nazionale negli USA, con un distributore nazionale di acque come partner.',
        did: 'Abbiamo seguito la trattativa con il distributore e il lavoro con le grandi catene, compresa la supply chain internazionale.',
        outcome: 'Accordo con il distributore nazionale. I prodotti sono presenti in catene della grande distribuzione americana e presso rivenditori di prodotti naturali e biologici.'
      },
      project3: {
        title: 'Vino bag-in-box nella grande distribuzione USA',
        marketName: 'USA, rete nazionale',
        context: 'Produttori vinicoli italiani volevano portare il vino bag-in-box nella grande distribuzione americana, rispettando il manuale logistico di una grande catena.',
        did: 'Abbiamo costruito il flusso di consegna ai centri di distribuzione della catena, adattato la logistica ai suoi standard, sviluppato il listino e chiuso la trattativa sui prezzi.',
        outcome: 'Distribuzione nazionale del vino bag-in-box, con una logistica conforme agli standard della catena.'
      },
      project4: {
        title: 'Un pastificio italiano e le sue linee gourmet',
        marketName: 'USA, rivenditori di prodotti naturali e biologici e negozi alimentari specializzati',
        context: 'Un pastificio italiano voleva sviluppare linee gourmet e portarle nella grande distribuzione premium americana.',
        did: 'Abbiamo sviluppato le linee e trattato con i rivenditori di prodotti naturali e biologici e con i negozi alimentari specializzati.',
        outcome: 'Prodotti inseriti presso rivenditori di prodotti naturali e biologici e in catene grocery specialty.'
      },
      project5: {
        title: 'Un sistema di posizionamento indoor a Miami',
        marketName: 'USA, Miami',
        context: 'A Miami, una startup lavorava a un sistema di posizionamento indoor ad alta precisione.',
        did: 'Abbiamo co-fondato la startup e guidato la tecnologia: Wi-Fi, Bluetooth e NFC combinati in un unico sistema.',
        outcome: 'Un sistema di posizionamento sviluppato, con applicazioni per retail e logistica.'
      },
      project6: {
        title: 'Formazione in realtà virtuale con un\'azienda tech globale',
        marketName: 'internazionale',
        context: 'Formazione immersiva per le forze armate, con un\'azienda tech globale e un produttore di tute aptiche.',
        did: 'Abbiamo messo insieme realtà virtuale e tute aptiche in progetti di formazione militare.',
        outcome: 'Progetti di formazione sviluppati e una partnership con l\'azienda tech. Il COVID-19 ha rallentato il lavoro.'
      },
      project7: {
        title: 'Videosorveglianza con intelligenza artificiale per la rete ferroviaria italiana',
        marketName: 'Italia, Alta Velocità, PNRR',
        context: 'Il gestore della rete ferroviaria italiana e le imprese consorziate cercavano videosorveglianza con intelligenza artificiale per l\'Alta Velocità, nell\'ambito del PNRR.',
        did: 'Abbiamo seguito il progetto di un sistema con computer vision e analisi in tempo reale per monitorare le infrastrutture critiche.',
        outcome: 'Sistema di sorveglianza implementato e integrato nel progetto PNRR Alta Velocità.'
      }
    },
    // Contatti (blocco 4, proposta §4.3): H1, riga sotto, conferma e riga
    // email copiati alla lettera. Nella pagina solo modulo, email e «Miami,
    // Florida» (niente telefono, indirizzo, calendario o social). Il bottone del
    // modulo è cta.formSubmit («Invia»), la riga email cta.contactEmailLead.
    contact: {
      title: 'Raccontaci che cosa vuoi aprire negli USA.',
      subtitle: 'Scrivi due righe. Indica l\'area (canale di vendita, sede produttiva, ufficio commerciale, evento o project management contract) e a che punto sei.',
      // §4.3, «Base»: solo città e Stato.
      location: 'Miami, Florida',
      // Blocco 9: etichette, segnaposto, consenso WhatsApp ed errori sono i
      // testi di Marketing del 14/12/2026 (testi-marketing-2026-12-14.md,
      // sezione 3), alla lettera. Azienda è sempre facoltativa; il cellulare è
      // facoltativo, tranne quando è spuntato il consenso WhatsApp.
      form: {
        firstName: 'Nome',
        lastName: 'Cognome',
        email: 'Email',
        company: 'Azienda (facoltativo)',
        phoneOptional: 'Cellulare (facoltativo)',
        phoneRequired: 'Cellulare (con prefisso internazionale)',
        message: 'Messaggio',
        placeholders: {
          firstName: 'Laura',
          lastName: 'Bianchi',
          email: 'nome@example.com',
          company: 'Nome dell\'azienda',
          phone: '+39 3XX XXX XXXX',
          message: 'Che cosa vendi o vuoi aprire negli USA, e a che punto sei?'
        },
        whatsappConsent: 'Acconsento a essere contattato dal vostro team via WhatsApp per organizzare un meeting.',
        errors: {
          required: 'Questo campo è obbligatorio.',
          email: 'Inserisci un indirizzo email valido.',
          phone: 'Inserisci il numero con il prefisso internazionale, per esempio +39 o +1.',
          phoneRequired: 'Per essere contattato via WhatsApp, inserisci il tuo cellulare.'
        },
        website: 'Sito web',
        privacyNoticePre: "Inviando il modulo accetti il trattamento dei tuoi dati come descritto nell'",
        privacyNoticeLink: 'Informativa privacy',
        sending: 'Invio in corso...',
        // Stato della verifica antispam sotto il bottone (blocco 6, punto 1):
        // stringhe brevi e neutre, annotate in AMBIGUITA.md.
        verifying: 'Verifica in corso…',
        verifyError: 'Verifica non riuscita.',
        verifyExpired: 'Verifica scaduta.',
        verifyRetry: 'Riprova',
        // Conferma approvata (proposta §4.3); il modulo è condiviso con la home.
        success: 'Grazie. Abbiamo ricevuto il messaggio e ti rispondiamo via email.',
        error: 'Non è stato possibile inviare il messaggio. Riprova o scrivici a mail@gianlucapiazza.com.',
        fallbackLink: 'Invialo con un clic dalla tua email',
        fallbackSubject: 'Richiesta dal sito gianlucapiazza.com',
        nextStep: 'Descrivi prodotto, canale desiderato e stato attuale: la risposta qualifica priorità, rischi e prossimi passi.'
      }
    },
    // FAQ (blocco 4, proposta §5.1 e §6): raccoglie le FAQ delle 4 pagine
    // servizio (testi in src/pages/services/servicePageData.js). H1 = title di
    // §6 senza « | GP & Partners»; riga sotto = meta description di §6.
    faq: {
      title: 'FAQ: aprire una presenza negli USA',
      subtitle: 'Risposte sulle cinque attività: canale di vendita, sede produttiva, ufficio commerciale, eventi e project management contract. Come funziona, a chi serve, cosa preparare.'
    },
    // Guide e pagine settore (fase 4, testi di Marketing del 14/12/2026,
    // punto 2): riga sopra il titolo della sezione dei passi e frase sotto,
    // uguali su tutte le guide (al posto di «Process» e della frase di servizio).
    guides: {
      processEyebrow: 'Come lavoriamo',
      processNote: 'Lavoriamo in questo ordine perché saltare un passaggio costa più che farlo. Se uno non regge, lo diciamo prima di muovere campioni, buyer o budget.'
    },
    footer: {
      // Proposta §2.3 (H9): tagline nuova, colonne Servizi / Guide / Aree di mercato.
      tagline: 'Gianluca Piazza · Canali di vendita, sedi produttive, uffici commerciali, eventi e project management contract negli USA',
      location: 'Miami, Florida',
      contactTitle: 'Contatti',
      quickLinks: 'Link rapidi',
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
      marketingText: 'Il Meta Pixel viene caricato solo con consenso marketing separato e solo se configurato nel sito.',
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
        // Titolare: testo della proposta §4ter.4 (blocco 4). Nome «8Hz LLC»
        // (00-comune.md, regola 4); niente indirizzo stradale, solo città,
        // Stato e paese; l'email è l'unico indirizzo del sito, mail@.
        controller: {
          title: 'Titolare del Trattamento',
          text: 'Il Titolare del trattamento dei dati raccolti tramite questo sito, operativo con il brand GP & Partners, è:',
          name: '8Hz LLC',
          address: 'Miami, Florida, Stati Uniti',
          vat: '',
          email: 'mail@gianlucapiazza.com'
        },
      collection: {
        title: 'Tipologia di Dati Raccolti',
        text: 'Durante la navigazione e l\'utilizzo del sito, possono essere raccolti i seguenti dati:',
        list: [
          "Dati tecnici di navigazione trattati dall’infrastruttura di hosting Vercel e dal proxy Cloudflare (es. indirizzo IP, log di richiesta, orari, user agent, stato della risposta).",
          "Dati forniti volontariamente dall’utente: nome, cognome, email, azienda, numero di cellulare e messaggio nel modulo di contatto.",
          "Dati di provenienza del contatto, allegati alla richiesta inviata dal modulo: parametri UTM, referrer, pagine di ingresso e un identificativo di sessione. Raccolti solo previo consenso analytics.",
          "Dati aggregati di utilizzo tramite Vercel Web Analytics, previo consenso analytics e senza cookie di terza parte.",
          "Preferenze tecniche salvate nel browser, come scelta della lingua ed esito del banner cookie.",
          "Dati di navigazione per misurazione marketing tramite Meta Pixel, solo previo consenso marketing: pagine visitate, referrer, browser, dispositivo e interazioni tecniche essenziali alla misurazione."
        ]
      },
      purpose: {
        title: 'Finalità del Trattamento',
        text: 'I dati raccolti sono utilizzati per:',
        list: [
          'Rispondere alle richieste di contatto e informazioni',
          'Fornire i servizi di consulenza richiesti',
          'Migliorare l\'esperienza utente sul sito',
          'Analisi statistiche aggregate sull\'utilizzo del sito, sui referrer e sulle pagine visitate',
          'Misurare l’efficacia di campagne e contenuti social/advertising tramite Meta Pixel, solo previo consenso marketing',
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
          "Cloudflare Turnstile: caricato sul modulo di contatto, sia nella pagina Contatti sia nella sezione finale della home, per distinguere le persone dai bot. È una misura tecnica di sicurezza necessaria al funzionamento del modulo e non richiede consenso preventivo.",
          "Vercel Web Analytics: attivato solo dopo consenso analytics. Misura pagine visitate, referrer, browser, sistema operativo, paese e tipo di dispositivo, senza cookie di terza parte.",
          "Google Analytics 4: attivato solo dopo consenso analytics. Imposta i cookie _ga e _ga_7DW4MMZWP3, entrambi con durata di 2 anni, usati per distinguere gli utenti e mantenere lo stato della sessione. L’indirizzo IP è anonimizzato.",
          "Meta Pixel: caricato solo dopo consenso marketing separato e solo se configurato con un Pixel ID valido. Imposta il cookie _fbp, durata 3 mesi, usato per l’attribuzione delle campagne.",
          "Dati di provenienza del contatto: siteAttribution nel local storage e siteSession nella sessione del browser, contenenti parametri UTM, referrer e un identificativo di sessione. Salvati solo con consenso analytics e rimossi automaticamente se il consenso manca o viene revocato.",
          "Google Ads e TikTok Pixel: non attivi. Eventuali tag futuri saranno attivati solo dopo aggiornamento dell’informativa e consenso preventivo."
        ],
        management: 'Le scelte possono essere modificate in qualsiasi momento dal link «Preferenze cookie» presente nel footer di ogni pagina, che riapre il banner: revocare il consenso è tanto semplice quanto prestarlo. In alternativa i cookie e lo storage possono essere gestiti dalle impostazioni del browser. Se il browser invia un segnale Global Privacy Control, il sito lo tratta come opposizione al marketing.'
      },
      sharing: {
        title: 'Fornitori, destinatari e trasferimenti',
        text: 'I dati possono essere trattati da fornitori tecnici necessari al funzionamento del sito e dei servizi collegati:',
        list: [
          "Vercel Inc. (Stati Uniti) per hosting, deploy, sicurezza, log tecnici e Web Analytics.",
          "Cloudflare, Inc. (Stati Uniti) come CDN e proxy dell’intero dominio: tratta indirizzo IP e dati tecnici di ogni visita, e fornisce il servizio antibot Turnstile sul modulo di contatto.",
          "Google LLC (Stati Uniti) per Google Analytics 4.",
          "Meta Platforms, Inc. (Stati Uniti) per il Pixel, solo previo consenso marketing e solo se il Pixel ID è configurato.",
          "Resend (Stati Uniti) per il recapito delle email generate dal modulo di contatto, incluse la notifica al Titolare e la conferma inviata all’utente.",
          // Blocco 9: nota interna di Marketing del 14/12/2026 (sezione 4).
          "WhatsApp LLC / WhatsApp Ireland Limited, solo se il contatto avviene via WhatsApp."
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
      // Blocco 9: paragrafo di Marketing del 14/12/2026 (testi-marketing-2026-12-14.md,
      // sezione 4), tale e quale: titoletto in grassetto e testo, in un solo paragrafo.
      whatsapp: {
        lead: "Numero di cellulare e contatto via WhatsApp.",
        text: "Nel modulo di contatto puoi indicarci il tuo numero di cellulare. Lo usiamo per ricontattarti in merito alla richiesta che ci hai inviato. Ti contattiamo via WhatsApp solo se spunti l'apposita casella, che è facoltativa e non preselezionata, e solo per organizzare il meeting che ci hai chiesto. Non usiamo il numero per inviare comunicazioni promozionali. La base giuridica del contatto via WhatsApp è il tuo consenso (art. 6, par. 1, lett. a, GDPR). Puoi revocarlo in qualsiasi momento scrivendo a mail@gianlucapiazza.com; la revoca non pregiudica la liceità dei contatti avvenuti prima. WhatsApp è un servizio di terzi: per gli utenti della Regione europea il fornitore è WhatsApp Ireland Limited, per gli utenti fuori dalla Regione europea, Stati Uniti compresi, è WhatsApp LLC. Se ci scrivi o ti rispondiamo su WhatsApp, il servizio tratta i dati secondo la propria informativa. Il numero di cellulare e l'eventuale consenso WhatsApp sono conservati insieme alla richiesta di contatto, fino a 24 mesi dall'ultimo scambio, salvo obblighi legali o necessità di accertare o difendere un diritto."
      },
      // Blocco 6, punto 8: tolta la sezione sullo strumento AI Market Research
      // (pagina rimossa nel blocco 2); testo originale in AMBIGUITA.md.
      rights: {
        title: 'Diritti degli Interessati',
        text: 'Gli utenti nell’UE/SEE, Regno Unito e giurisdizioni analoghe possono chiedere accesso, rettifica, cancellazione, limitazione, portabilità, opposizione al trattamento e revoca del consenso. Hanno inoltre diritto di proporre reclamo all’autorità di controllo competente: per l’Italia è il Garante per la protezione dei dati personali (www.garanteprivacy.it).'
      },
      usPrivacy: {
        title: 'Utenti USA e mercati internazionali',
        text: 'Per utenti negli Stati Uniti e in altri paesi, questa informativa è pensata per fornire una disclosure chiara su categorie di dati, finalità, fornitori, tecnologie di tracking e diritti disponibili. Se una legge statale USA applicabile, inclusa CCPA/CPRA per residenti in California, attribuisce diritti specifici, l’utente può richiedere accesso, cancellazione, correzione, portabilità e opt-out da vendita o condivisione per pubblicità comportamentale. Il sito non vende dati personali in cambio di denaro; l’uso di Meta Pixel o tecnologie simili può essere considerato “sharing”/targeted advertising in alcune giurisdizioni e viene quindi attivato solo previo consenso marketing, salvo opt-out browser come Global Privacy Control.'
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
      contact: 'Contact',
      // Link on the 404 page (block 4, proposal §5.1: links to Services, FAQ, Contact).
      faq: 'FAQ',
      // Label (aria-label) of the mobile menu button (block 9b, P2.9).
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    },
    // Single site CTA: Gian's final decision (12/12/2026, 12:48 and 12:51),
    // file cta-home.md. Every CTA text lives here and only here.
    cta: {
      button: "Let's talk about your project",
      sectionTitle: "Let's talk about your project",
      formSubmit: 'Send',
      // Followed by the email address (link): "Or write to mail@gianlucapiazza.com".
      emailLead: 'Or write to',
      // Contact page, below the form (proposal §4.3, «Email» line), followed by
      // the address (link) and " · Miami, Florida" (contact.location).
      contactEmailLead: 'Or write to us at'
    },
    // Home: approved texts from the repositioning proposal, §2.3 (variant A),
    // copied verbatim. Same structure as the Italian block; CTAs are in `cta`.
    home: {
      hero: {
        title: 'Entering the US is a project, not a trade mission.',
        subtitle: 'We help Italian and European companies open a US sales channel, offline and online. We manage the move to a US production site or a commercial office, organize high-level events and run contract and furniture jobs.',
        // Block 6, point 5: label of the pause/play icon button of the video
        // (fixed aria-label, the state comes from aria-pressed).
        videoPause: 'Pause video'
      },
      trust: [
        '18+ years in international markets',
        'Six market areas: Florida, Texas, California, Tri-State, Nevada, Caribbean',
        'A career across Italy, London and the United States'
      ],
      intro: 'After 18+ years in international markets, we work with Italian and European companies that want to enter the US market: selling through the right channel, producing on US soil, opening a commercial office, reaching the right people at a high-level event, or completing a contract or furniture job. We coordinate the project end to end (logistics, staff, supply, finance and cost control) and work with specialist professionals for each area. From a single project manager to a full team, depending on what the project needs.',
      areas: {
        anchor: 'areas',
        // Phase 4 (Marketing texts of 14/12/2026, point 1): home section
        // title and subtitle.
        title: 'Five activities, one coordinator',
        intro: 'Sell, produce, open an office, run an event, manage a contract job. Start with what you need now. The rest comes later, if you need it.',
        // Previous title, for the list of activities on /about and on the
        // market area pages (the Caribbean area has three).
        listTitle: 'How we can help',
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
          },
          // Block 9: Marketing card of 14/12/2026 (testi-marketing-2026-12-14.md, section 1).
          {
            id: 'pmContractFurniture',
            title: 'Project Management Contract & Furniture',
            text: 'No two contract jobs are alike. We run the whole thing: quote, negotiation, import, bonded warehousing, installation. And on the showroom side, designers and large residences.'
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
          'SIMEST financing and EU funds: we manage them inside the project, reporting to the funder included. It is the part where many companies stall. We see it through.'
        ],
        cta: 'See all work'
      },
      readiness: {
        title: 'Before looking for US buyers, make the company buyer-ready.',
        text: 'We start from readiness, channel and materials; then we build target lists, conversations and commercial follow-up.',
        // Text link (12:40/12:48: no pairs of buttons); the button is cta.button.
        checklistLink: 'Download the Buyer Readiness Checklist'
      }
    },
    // About (block 4, proposal §4.1 and §4.4). New texts copied verbatim from
    // the proposal; the texts the proposal keeps («Tengo») stay: kicker,
    // titles of blocks 01-03, text of block 02, block 03, method and the 4
    // previous principles. The hero button is the single CTA (cta.button).
    about: {
      title: 'About Us',
      // Phase 4 (Marketing texts of 14/12/2026, point 3): short H1, header
      // subtitle and the paragraph below the header (`intro`).
      heroHeadline: 'Into the US with people who have done it before',
      heroSubtitle: '18+ years across Italy, London and the United States. Today we use them to help Italian and European companies enter the US market.',
      intro: 'Our background runs through distribution, retail, strategic partnerships, market entry and complex commercial negotiations. Today we put it to work in five activities: sales channel, production site, commercial office, events and contract project management.',
      // §4.1, «CTA: Write to us · See selected work». «Write to us» became the
      // single button (cta-home.md, 12:48); this is the second one, a text
      // link to /projects (no pairs of buttons).
      selectedWorkLink: 'See selected work',
      // §4.4: typographic box instead of a profile photo. First the box
      // sentence (phase 4, point 3), then the three facts.
      heroCard: 'No slide decks: commercial relationships, negotiation and work on the ground.',
      facts: [
        '18+ years in international markets',
        'Italy · London · United States',
        'Miami, Florida'
      ],
      experienceTitle: 'What we bring to the table',
      // §4.1, «What we bring» (rewrites block 01).
      experience: 'We coordinate projects end to end (logistics, staff, supply and entertainment, finance and cost control) and work with specialist professionals for each area. We can work as a single project manager or with a full team covering legal, tax, finance, management and organisation. Our own strengths are management, training and motivation.',
      projectsTitle: 'Where the team has already played the game',
      projects: 'Across Miami and the United States, we have worked on the ground in distribution and retail with national US grocery chains, a premium coffeehouse chain, natural and organic retailers, and a national water distributor. In these settings, price, margins, logistics, positioning, and trust decide whether a project truly enters the market.',
      // §4.1, «Experience»: added to block 02 (experience stated by Gian).
      projectsMore: 'Supply projects for large US retail chains, from product submission and price negotiation to control of distribution logistics. Sales direction and training, including selling digital products starting from cold calls, and positioning strategy. Commercial offices, from finding the location to the transition of managers from Italy to the US. Projects for opening production units. High-level events organised for wine and food consortia. SIMEST financing and EU funds: we manage them inside the project, reporting to the funder included. It is the part where many companies stall. We see it through.',
      backgroundTitle: 'The differentiator',
      background: 'The value is not “knowing America”. It is knowing where product, partner, compliance, distribution, and commercial culture need to lock together. From there we build concrete paths: clear steps, operating priorities, defined responsibility.',
      // §4.1, «Trends»: title = the proposal's label.
      trendsTitle: 'Trends',
      trends: 'We spot trends through in-depth market analysis and experience gained on the job.',
      philosophyTitle: 'Method',
      philosophyQuote: 'First we decide where to go, then we get to work.',
      philosophy: 'A plan is worth something only if it says who does what, by when and how it is measured. We prefer a two-page plan your sales team uses to a forty-page document that ends up in a drawer.',
      principlesTitle: 'How we work',
      // The 4 previous principles, then the 2 new points «as in the home, H5»
      // (§4.1): same strings as home.method.items[4] and [5].
      principles: [
        'Clear positioning before approaching buyers, partners, or investors.',
        'Network used with discipline: the right relationship is worth more than a hundred generic contacts.',
        'Operating decisions: next step, owner, risk, metric.',
        'No folklore about Made in Italy: in the US, value, margin, reliability, and speed matter.',
        'One coordinator for the whole project, working with specialist professionals for each area: legal, tax, finance, management and organisation.',
        'Trends spotted through in-depth market analysis and experience gained on the job.'
      ],
      skillsTitle: 'Skills',
      // Phase 4 (Marketing texts of 14/12/2026, point 3): the 14 entries
      // rewritten; the last four stay the titles of four activities.
      skills: [
        'US market entry',
        'Strategic planning',
        'Project management',
        'Brand building',
        'Marketing',
        'Positioning and PR',
        'Retail negotiation',
        'Managing projects and people',
        'Sales training',
        'Team motivation',
        'US sales channel, offline and online',
        'Production site in the US',
        'US commercial office',
        'High-level corporate and public events'
      ]
    },
    // Services index (proposal §3.5). H1 and subtitle: lines «EN H1» and «Sub»
    // of §3.5. Intro, eyebrow and title of the modular block: previous texts
    // (the proposal does not rewrite them, see AMBIGUITA.md). CTAs live in `cta`.
    services: {
      title: 'Services',
      subtitle: 'Five activities for Italian and European companies entering the US market. Pick one, or line them up in sequence.',
      intro: 'GP & Partners is an operating studio supporting companies and entrepreneurs in international growth projects, with a specific focus on the US market, commercial partnerships, and the integration of specialist capabilities into business processes.',
      modular: {
        eyebrow: 'Modular and scalable',
        title: 'From a single specialist to a dedicated team',
        // §3.5: block "rewritten as from the single figure (project manager)
        // to the full organisation chart". Approved sentence from §4.1 ("What we bring").
        text: 'We can work as a single project manager or with a full team covering legal, tax, finance, management and organisation.',
        steps: ['Focused engagement', 'Specialist unit', 'Dedicated team']
      },
      // Label of the card lists (§3.5, «Problem solving» card).
      includes: 'What\'s included',
      // Secondary card after the activities (§3.5). Phase 4 (Marketing texts
      // of 14/12/2026, point 8): new title, text and list; the card has no
      // button any more (the one at the bottom of the page stays).
      problemSolving: {
        title: 'Problem solving: when a project stalls',
        text: 'A US project often stalls for a simple reason: nobody decides. We step in as coordinators. We find out where the project really stands, identify what is blocking it and put everyone back on the same plan, with a next step, an owner and a date for every action. If you need lawyers, tax advisors or customs brokers, we bring them in.',
        items: [
          'Where the project really stands',
          'What is blocking it',
          'One coordinator for all parties',
          'Next steps with an owner and a date'
        ]
      },
      // «US paths» section of the index (§3.5, «Tengo»): links to the guides.
      pathsTitle: 'US Paths',
      // Section titles of the service pages: labels from the proposal (§3.1–3.4).
      page: {
        problem: 'The problem',
        experience: 'Experience',
        steps: 'How we work',
        audience: 'Who it is for',
        faqs: 'FAQ'
      },
      // Support block of the 5 activity pages (block 9; Marketing texts of
      // 14/12/2026, section 2, standard version). The hook line of each
      // activity lives in servicePageData.js (`supportLead`).
      support: {
        title: 'Support with legal, customs, visa and commercial procedures',
        text: 'We work with legal teams and specialist attorneys. We also support the legal, customs, visa and commercial procedures of the project.',
        badge: 'Featured',
        heading: 'Problem solving',
        body: 'When a project stalls because nobody decides, or because the parties no longer move in the same direction, we step in as coordinators: we see where we stand, find the blocker and put everyone back on one plan.'
      }
    },
    // Market area pages (block 3, proposal §4bis.2). «Why this area»
    // translates the §4bis.2 outline title; «Areas of Operation» and
    // «Opportunities by Sector» are the titles already published on the city
    // pages (the second on the Las Vegas page, a list by sector). The services
    // section uses home.areas.title and the FAQ services.page.faqs.
    markets: {
      page: {
        why: 'Why this area',
        zones: 'Areas of Operation',
        sectors: 'Opportunities by Sector'
      }
    },
    // Experience (block 4, proposal §4.2): /projects becomes «Experience»
    // (same URL). Page order: the 4 retail cases (project1-4), the «What we
    // have coordinated» block, the «Technology and innovation» block with the
    // 3 technology projects (project5-7), then the single button (cta.button).
    // The texts of the 7 cases are the ones already published.
    projects: {
      // §4.2: page name (= menu label nav.projects).
      title: 'Experience',
      // Phase 4 (Marketing texts of 14/12/2026, point 7).
      subtitle: 'Seven selected projects, told without names: what the problem was, what we did, how it ended.',
      // §4.2 gives only the outline of this block. Every item is an approved
      // sentence: the six «Experience» sentences of §4.1 (the events item with
      // the §3.4 sentence on the Las Vegas resort and casino group) and the
      // Caribbean area text of §4bis.3.
      coordinated: {
        title: 'What we have coordinated',
        items: [
          'Supply projects for large US retail chains, from product submission and price negotiation to control of distribution logistics.',
          'Sales direction and training, including selling digital products starting from cold calls, and positioning strategy.',
          'Commercial offices, from finding the location to the transition of managers from Italy to the US.',
          'Projects for opening production units.',
          'High-level events organised for wine and food consortia. A major Las Vegas resort and casino group bought products and also hosted events we organised.',
          'SIMEST financing and EU funds: we manage them inside the project, reporting to the funder included. It is the part where many companies stall. We see it through.',
          'We work in the Caribbean area (Dominican Republic, Costa Rica, Puerto Rico and Mexico) for Italian and European companies. Details on the area page.'
        ]
      },
      // §4.2, points 1 and 4: title, intro line and card label.
      technology: {
        title: 'Technology and innovation',
        intro: 'Three projects where we worked on technology for positioning, training and security.',
        label: 'Technology'
      },
      // Phase 4 (Marketing texts of 14/12/2026, point 7): every case has the
      // market and the same three fields (context, what we did, outcome).
      labels: {
        market: 'Market:',
        context: 'Context',
        did: 'What we did',
        outcome: 'Outcome'
      },
      project1: {
        title: 'A historic Lombardy brewery in a premium US coffeehouse chain',
        marketName: 'USA, Miami',
        context: 'A US distributor and a historic Lombardy brewery wanted to get into a premium coffeehouse chain in Miami.',
        did: 'We negotiated the partnership with the chain and built the premium positioning of the products.',
        outcome: 'A strategic partnership with the chain: the brewery\'s products got in.'
      },
      project2: {
        title: 'An Italian mineral water producer in national US distribution',
        marketName: 'USA, national network',
        context: 'An Italian mineral water producer wanted national distribution in the US, with a national water distributor as its partner.',
        did: 'We followed the negotiation with the distributor and the work with the large chains, including the international supply chain.',
        outcome: 'An agreement with the national distributor. The products are in large US grocery chains and at natural and organic retailers.'
      },
      project3: {
        title: 'Bag-in-box wine in US large-scale retail',
        marketName: 'USA, national network',
        context: 'Italian wine producers wanted to bring bag-in-box wine to large US retail, following a major chain\'s logistics manual.',
        did: 'We built the delivery flow to the chain\'s distribution centers, adapted logistics to its standards, developed the price list and closed the price negotiation.',
        outcome: 'National distribution of bag-in-box wine, with logistics that meet the chain\'s standards.'
      },
      project4: {
        title: 'An Italian pasta maker and its gourmet lines',
        marketName: 'USA, natural and organic retailers and specialty food stores',
        context: 'An Italian pasta maker wanted to develop gourmet lines and bring them to premium US retail.',
        did: 'We developed the lines and negotiated with natural and organic retailers and specialty food stores.',
        outcome: 'Products placed with natural and organic retailers and in specialty grocery chains.'
      },
      project5: {
        title: 'An indoor positioning system in Miami',
        marketName: 'USA, Miami',
        context: 'In Miami, a startup was working on a high-precision indoor positioning system.',
        did: 'We co-founded the startup and led the technology: Wi-Fi, Bluetooth and NFC combined in a single system.',
        outcome: 'A positioning system developed, with applications for retail and logistics.'
      },
      project6: {
        title: 'Virtual reality training with a global tech company',
        marketName: 'international',
        context: 'Immersive training for the armed forces, with a global tech company and a haptic suit maker.',
        did: 'We combined virtual reality and haptic suits in military training projects.',
        outcome: 'Training projects developed and a partnership with the tech company. COVID-19 slowed the work down.'
      },
      project7: {
        title: 'AI video surveillance for the Italian rail network',
        marketName: 'Italy, High Speed, PNRR',
        context: 'The operator of the Italian rail network and its consortium companies wanted AI video surveillance for the High Speed line, under the PNRR.',
        did: 'We followed the project of a system with computer vision and real-time analytics to monitor critical infrastructure.',
        outcome: 'Surveillance system implemented and integrated into the PNRR High Speed project.'
      }
    },
    // Contact (block 4, proposal §4.3): H1, line below, confirmation and email
    // line copied verbatim. The page holds only the form, the email and
    // "Miami, Florida" (no phone, address, calendar or social links). The form
    // button is cta.formSubmit ("Send"), the email line cta.contactEmailLead.
    contact: {
      title: 'Tell us what you want to open in the US.',
      subtitle: 'Send a few lines. Say which area it is (sales channel, production site, commercial office, event or contract project management) and where you are today.',
      // §4.3, «Base»: city and State only.
      location: 'Miami, Florida',
      // Block 9: labels, placeholders, WhatsApp consent and errors are the
      // Marketing texts of 14/12/2026 (testi-marketing-2026-12-14.md, section
      // 3), verbatim. Company is always optional; the mobile phone is
      // optional unless the WhatsApp consent box is ticked.
      form: {
        firstName: 'First name',
        lastName: 'Last name',
        email: 'Email',
        company: 'Company (optional)',
        phoneOptional: 'Mobile phone (optional)',
        phoneRequired: 'Mobile phone (with country code)',
        message: 'Message',
        placeholders: {
          firstName: 'Jordan',
          lastName: 'Miller',
          email: 'name@example.com',
          company: 'Company name',
          phone: '+1 305 555 0142',
          message: 'What do you sell or want to open in the US, and where are you now?'
        },
        whatsappConsent: 'I agree to be contacted by your team on WhatsApp to arrange a meeting.',
        errors: {
          required: 'This field is required.',
          email: 'Enter a valid email address.',
          phone: 'Enter the number with the country code, for example +1 or +39.',
          phoneRequired: 'To be contacted on WhatsApp, enter your mobile number.'
        },
        website: 'Website',
        privacyNoticePre: "By submitting this form you accept the processing of your data as described in the ",
        privacyNoticeLink: 'Privacy Policy',
        sending: 'Sending...',
        // Anti-spam check status below the button (block 6, point 1): short,
        // neutral strings, noted in AMBIGUITA.md.
        verifying: 'Verifying…',
        verifyError: 'Verification failed.',
        verifyExpired: 'Verification expired.',
        verifyRetry: 'Try again',
        // Approved confirmation (proposal §4.3); the form is shared with the home.
        success: 'Thank you. We have your message and will reply by email.',
        error: 'The message could not be sent. Please try again or write to us at mail@gianlucapiazza.com.',
        fallbackLink: 'Send it in one click from your email',
        fallbackSubject: 'Enquiry from gianlucapiazza.com',
        nextStep: 'Share product, target channel, and current stage: the reply qualifies priorities, risks, and next steps.'
      }
    },
    // FAQ (block 4, proposal §5.1 and §6): collects the FAQ of the 4 service
    // pages (texts in src/pages/services/servicePageData.js). H1 = §6 title
    // without " | GP & Partners"; line below = §6 meta description.
    faq: {
      title: 'FAQ: Opening a Presence in the US',
      subtitle: 'Answers on the five activities: sales channel, production site, commercial office, events and contract project management. How it works, who it is for, what to prepare.'
    },
    // Guides and sector pages (phase 4, Marketing texts of 14/12/2026, point
    // 2): line above the title of the steps section and sentence below it.
    guides: {
      processEyebrow: 'How we work',
      processNote: 'We work in this order because skipping a step costs more than doing it. If one does not hold up, we say so before samples, buyers or budget move.'
    },
    footer: {
      // Proposal §2.3 (H9): new tagline, columns Services / Guides / Market areas.
      tagline: 'Gianluca Piazza · US sales channels, production sites, commercial offices, events and contract project management',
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
      marketingText: 'Meta Pixel is loaded only with separate marketing consent and only if it is configured on the website.',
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
        // Controller: text of proposal §4ter.4 (block 4). Name «8Hz LLC»
        // (00-comune.md, rule 4); no street address, only city, State and
        // country; the email is the site's only address, mail@.
        controller: {
          title: 'Data Controller',
          text: 'The Controller of the data collected through this website, which operates under the GP & Partners brand, is:',
          name: '8Hz LLC',
          address: 'Miami, Florida, United States',
          vat: '',
          email: 'mail@gianlucapiazza.com'
        },
      collection: {
        title: 'Types of Data Collected',
        text: 'During navigation and use of the site, the following data may be collected:',
        list: [
          "Technical navigation data processed by the Vercel hosting infrastructure and the Cloudflare proxy (for example IP address, request logs, timestamps, user agent, response status).",
          "Data voluntarily provided by the user: first name, last name, email, company, mobile phone number and message in the contact form.",
          "Contact attribution data attached to the request sent through the form: UTM parameters, referrer, landing pages and a session identifier. Collected only after analytics consent.",
          "Aggregated usage data through Vercel Web Analytics, after analytics consent and without third-party cookies.",
          "Technical preferences stored in the browser, such as the chosen language and the cookie banner outcome.",
          "Navigation data for marketing measurement through the Meta Pixel, only after marketing consent: visited pages, referrer, browser, device and technical interactions essential to measurement."
        ]
      },
      purpose: {
        title: 'Purpose of Processing',
        text: 'The collected data is used to:',
        list: [
          'Respond to contact and information requests',
          'Provide requested consulting services',
          'Improve user experience on the site',
          'Aggregate statistical analysis of site usage, referrers and visited pages',
          'Measure the effectiveness of social and advertising campaigns through Meta Pixel, only after marketing consent',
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
          "Cloudflare Turnstile: loaded on the contact form, both on the Contact page and in the final section of the home page, to tell people from bots. It is a technical security measure necessary for the form to work and requires no prior consent.",
          "Vercel Web Analytics: enabled only after analytics consent. It measures visited pages, referrer, browser, operating system, country and device type, without third-party cookies.",
          "Google Analytics 4: enabled only after analytics consent. It sets the cookies _ga and _ga_7DW4MMZWP3, both lasting 2 years, used to distinguish users and keep session state. The IP address is anonymised.",
          "Meta Pixel: loaded only after separate marketing consent and only if configured with a valid Pixel ID. It sets the _fbp cookie, lasting 3 months, used for campaign attribution.",
          "Contact attribution data: siteAttribution in local storage and siteSession in session storage, holding UTM parameters, referrer and a session identifier. Stored only with analytics consent and removed automatically if consent is absent or withdrawn.",
          "Google Ads and TikTok Pixel: not active. Any future tags will be enabled only after updating this policy and obtaining prior consent."
        ],
        management: 'Choices can be changed at any time through the «Cookie preferences» link in the footer of every page, which reopens the banner: withdrawing consent is as easy as giving it. Cookies and storage can also be managed from the browser settings. If the browser sends a Global Privacy Control signal, the site treats it as an objection to marketing.'
      },
      sharing: {
        title: 'Providers, Recipients and Transfers',
        text: 'Data may be processed by technical providers needed to operate the website and connected services:',
        list: [
          "Vercel Inc. (United States) for hosting, deployment, security, technical logs and Web Analytics.",
          "Cloudflare, Inc. (United States) as CDN and proxy for the whole domain: it processes the IP address and technical data of every visit, and provides the Turnstile anti-bot service on the contact form.",
          "Google LLC (United States) for Google Analytics 4.",
          "Meta Platforms, Inc. (United States) for the Pixel, only after marketing consent and only if the Pixel ID is configured.",
          "Resend (United States) for delivering the emails generated by the contact form, including the notification to the Controller and the confirmation sent to the user.",
          // Block 9: Marketing internal note of 14/12/2026 (section 4).
          "WhatsApp LLC / WhatsApp Ireland Limited, only if contact takes place via WhatsApp."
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
      // Block 9: Marketing paragraph of 14/12/2026 (testi-marketing-2026-12-14.md,
      // section 4), verbatim: bold lead and text, in one paragraph.
      whatsapp: {
        lead: "Mobile phone number and contact via WhatsApp.",
        text: "In the contact form you can give us your mobile phone number. We use it to get back to you about the request you sent us. We contact you on WhatsApp only if you tick the dedicated box, which is optional and not pre-selected, and only to arrange the meeting you asked for. We do not use the number to send promotional messages. The legal basis for contacting you on WhatsApp is your consent (Article 6(1)(a) GDPR). You can withdraw it at any time by writing to mail@gianlucapiazza.com; withdrawal does not affect the lawfulness of contact made before it. WhatsApp is a third-party service: for users in the European Region the provider is WhatsApp Ireland Limited, and for users outside the European Region, including the United States, it is WhatsApp LLC. If you write to us or we reply on WhatsApp, the service processes data under its own privacy policy. The mobile phone number and any WhatsApp consent are kept together with the contact request, for up to 24 months from the last exchange, unless legal obligations apply or a right must be established or defended."
      },
      // Block 6, point 8: section on the AI Market Research tool removed (page
      // removed in block 2); original text in AMBIGUITA.md.
      rights: {
        title: 'Rights of Data Subjects',
        text: 'Users in the EU/EEA, United Kingdom and similar jurisdictions may request access, correction, deletion, restriction, portability, objection to processing and withdrawal of consent. They may also lodge a complaint with the competent supervisory authority: in Italy this is the Garante per la protezione dei dati personali (www.garanteprivacy.it).'
      },
      usPrivacy: {
        title: 'US Users and International Markets',
        text: 'For users in the United States and other countries, this notice is designed to clearly disclose data categories, purposes, providers, tracking technologies and available rights. If an applicable US state law, including CCPA/CPRA for California residents, grants specific rights, users may request access, deletion, correction, portability and opt-out from sale or sharing for behavioral advertising. The website does not sell personal data for money; Meta Pixel or similar technologies may be considered “sharing”/targeted advertising in some jurisdictions and are therefore enabled only after marketing consent, unless the browser sends an opt-out signal such as Global Privacy Control.'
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
