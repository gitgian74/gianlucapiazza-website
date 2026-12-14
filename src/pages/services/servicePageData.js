// Pagine servizio (riposizionamento, blocco 2).
//
// Testi: proposta di riposizionamento, §3.1–3.4, copiati alla lettera in
// italiano e in inglese (generati da proposta.md con uno script, non ricopiati
// a mano). Title e meta description: tabella §6. Se un testo deve cambiare,
// va cambiato prima nella proposta.
//
// Le CTA di ogni pagina scritte nella proposta («Tell us about your US
// channel», «Raccontaci il tuo canale USA», …) sono superate dalla decisione
// di Gian del 12/12/2026 (cta-home.md, 12:48): tutte le pagine usano lo stesso
// bottone t.cta.button verso /contact, senza righe introduttive. Per questo
// qui non ci sono testi CTA.
import { SERVICE_AREA_PATHS } from '../../lib/siteLinks.js';
import { langPath, splitLangPath } from '../../lib/locale.js';

const SITE_URL = 'https://gianlucapiazza.com';

//
// Blocco 9 (14/12/2026): quinta pagina «Project Management Contract e
// Furniture» e, in ogni pagina, la riga di aggancio del blocco di supporto
// (`supportLead`). Testi di Marketing, testi-marketing-2026-12-14.md, sezioni 1
// e 2, alla lettera. Per la pagina nuova Marketing ha consegnato solo titolo,
// sottotitolo e i 6 blocchi (che stanno nella sezione dei passi): problema,
// esperienza, «a chi serve» e FAQ non ci sono, e la pagina non li mostra.

/** Ordine delle pagine: lo stesso delle card della home e dell'indice Servizi. */
export const SERVICE_IDS = ['salesChannel', 'productionSite', 'commercialOffice', 'events', 'pmContractFurniture'];

export const servicePages = {
    // Proposta §3.1
    salesChannel: {
        id: 'salesChannel',
        paths: SERVICE_AREA_PATHS.salesChannel,
        trackingId: 'us_sales_channel',
        // Design fase 3: foto a tema (crediti in SKILLS_USED.md, «Crediti immagini»).
        heroImage: '/images/heroes/attivita-canale-vendita.jpg',
        // Proposta §5.1: guide «linkate dal servizio 1» e checklist (magnete del servizio 1).
        relatedGuides: [
            '/ricerca-distributori-usa',
            '/us-retail-partnerships',
            '/buyer-readiness-usa',
        ],
        relatedAreas: [],
        it: {
            // §6
            title: 'Canale di vendita USA, offline e online | GP & Partners',
            description: 'Apri il canale di vendita giusto negli USA, offline e online: submission retail, trattativa prezzo, logistica di distribuzione, vendite online.',
            // §3
            h1: 'Un canale di vendita USA, offline e online',
            sub: 'Scegli il canale prima di scegliere i buyer.',
            problem: 'La maggior parte delle aziende entra negli USA parlando con il primo che risponde. Poi scopre che il canale non regge margini, logistica o il controllo che vuole sul marchio, e a volte l\'esclusiva è già firmata. Il difficile non è trovare una controparte. È scegliere il canale ed essere pronti quando la controparte risponde.',
            experience: 'Abbiamo coordinato progetti di fornitura per grandi catene della GDO americana, seguendo tutto l\'iter di submission del prodotto, la trattativa sul prezzo e il controllo della logistica di distribuzione alla GDO. Online abbiamo lavorato come direttore commerciale e formatore: abbiamo insegnato ai venditori a vendere prodotti digitali partendo dalle cold call e abbiamo lavorato sulla strategia di posizionamento.',
            steps: [
                { title: 'Primo colloquio', text: 'Prodotto o servizio, categoria, margini, obiettivo USA, punto di partenza.' },
                { title: 'Verifica di readiness', text: 'Prezzi, margini, logistica, compliance, materiali, prove e follow-up: cosa va sistemato prima che qualcuno veda la tua offerta.' },
                { title: 'Scelta del canale', text: 'Offline (distributore, importatore, agente, broker, retail, hospitality, showroom) e online, con margine e rischi di ciascuno.' },
                { title: 'Submission e trattativa', text: 'Per le grandi catene della GDO: l\'iter di submission del prodotto, poi la trattativa sul prezzo.' },
                { title: 'Logistica di distribuzione', text: 'Controllo della logistica di distribuzione alla GDO.' },
                { title: 'Online e team di vendita', text: 'Strategia di posizionamento, direzione commerciale e formazione dei venditori, anche per vendere partendo dalle cold call.' },
            ],
            audience: 'Aziende italiane, in primo luogo, e poi europee, che vogliono entrare nel mercato USA con un prodotto o servizio pronto da vendere e scegliere il canale con un metodo. Non serve a chi vuole solo una lista di contatti.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Aprire un canale di vendita negli USA porta con sé anche pratiche doganali e commerciali.',
            faqs: [
                [
                    'Prima offline o online?',
                    'Non c\'è una risposta universale. Alcuni prodotti hanno bisogno subito di un importatore o distributore; altri conviene testarli prima con buyer, agenti, showroom o online. Si decide dopo la verifica di readiness, su margini e logistica.',
                ],
                [
                    'Quando evitare l\'esclusiva?',
                    'Quando volumi, territorio, impegni promozionali, KPI, durata, clausole di uscita e capacità reale del partner non sono ancora chiari.',
                ],
                [
                    'Lavorate con le grandi catene della GDO americana?',
                    'Sì. Abbiamo coordinato progetti di fornitura per grandi catene della GDO americana, dalla submission del prodotto e dalla trattativa sul prezzo al controllo della logistica di distribuzione.',
                ],
                [
                    'Cosa fate online?',
                    'Lavoriamo sulla strategia di posizionamento e sulla direzione commerciale, e formiamo i venditori, anche per vendere prodotti digitali partendo dalle cold call.',
                ],
                [
                    'Include la revisione legale dei contratti?',
                    'No. Prepariamo i criteri e la negoziazione iniziale; i contratti li rivedono consulenti legali qualificati.',
                ],
            ],
        },
        en: {
            // §6
            title: 'US Sales Channel, Offline & Online | GP & Partners',
            description: 'Open the right US sales channel, offline and online: retail submission, price negotiation, distribution logistics, online sales and training.',
            // §3
            h1: 'A US sales channel, offline and online',
            sub: 'Pick the channel before you pick the buyers.',
            problem: 'Most companies enter the US by talking to whoever answers first. Then they find out the channel does not fit their margin, their logistics or the control they want over the brand, and sometimes exclusivity is already signed. The hard part is not finding a counterpart. It is choosing the channel, and being ready when the counterpart replies.',
            experience: 'We have coordinated supply projects for large US retail chains, following the whole product submission process, the price negotiation and the control of distribution logistics to the retailer. Online, we have worked as commercial director and trainer: we trained salespeople to sell digital products starting from cold calls, and worked on positioning strategy.',
            steps: [
                { title: 'Intake', text: 'Product or service, category, margins, US goal, where you are today.' },
                { title: 'Readiness check', text: 'Pricing, margins, logistics, compliance, materials, proof and follow-up: what must be fixed before anyone sees your offer.' },
                { title: 'Channel decision', text: 'Offline (distributor, importer, agent, broker, retail, hospitality, showroom) and online, with the margin and the risks of each.' },
                { title: 'Submission and negotiation', text: 'For large retail chains: the product submission process, then the price negotiation.' },
                { title: 'Distribution logistics', text: 'Control of distribution logistics to the retailer.' },
                { title: 'Online and sales team', text: 'Positioning strategy, commercial direction, and training of salespeople, including selling starting from cold calls.' },
            ],
            audience: 'Italian companies first, and European companies next, that want to enter the US market with a product or service ready to sell and want to choose the channel with a method. Not for those who only want a contact list.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Opening a sales channel in the US also brings customs and commercial procedures.',
            faqs: [
                [
                    'Offline or online first?',
                    'There is no universal answer. Some products need an importer or distributor from day one; others should test buyers, agents, showrooms or online first. We decide after the readiness check, based on margin and logistics.',
                ],
                [
                    'When should we avoid exclusivity?',
                    'When volume, territory, promotional commitments, KPIs, duration, exit clauses and the partner\'s real capability are not yet clear.',
                ],
                [
                    'Do you work with large US retail chains?',
                    'Yes. We have coordinated supply projects for large US retail chains, from product submission and price negotiation to control of distribution logistics to the retailer.',
                ],
                [
                    'What do you do online?',
                    'We work on positioning strategy and commercial direction, and we train salespeople, including selling digital products starting from cold calls.',
                ],
                [
                    'Does this include legal review of contracts?',
                    'No. We prepare criteria and the early negotiation; qualified legal advisors review the contracts.',
                ],
            ],
        },
    },
    // Proposta §3.2
    productionSite: {
        id: 'productionSite',
        paths: SERVICE_AREA_PATHS.productionSite,
        trackingId: 'us_production_site',
        heroImage: '/images/heroes/attivita-sede-produttiva.jpg',
        relatedGuides: [],
        // Proposta §4bis.6 (blocco 3): le pagine città che parlavano di
        // manifattura non esistono più, «link alle pagine area California e
        // Texas» (id di MARKET_AREAS, etichette del footer).
        relatedAreas: ['california', 'texas'],
        it: {
            // §6
            title: 'Aprire una sede produttiva negli USA | GP & Partners',
            description: 'Progetti per aprire unità produttive negli USA, coordinati per intero con professionisti specializzati per logistica, personale, forniture e finanza.',
            // §3
            h1: 'Aprire una sede produttiva negli USA',
            sub: 'Un progetto di transizione, coordinato per intero.',
            problem: 'Spostare negli USA la produzione, o una parte, non è una ricerca immobiliare. È una sequenza di decisioni: cosa produrre in loco, dove, con chi e quando iniziare a vendere dalla produzione americana. La maggior parte dei ritardi nasce da decisioni prese nell\'ordine sbagliato e da aree (logistica, personale, forniture, finanza) che nessuno coordina.',
            experience: 'Abbiamo sviluppato progetti per l\'apertura di unità produttive, coordinandoli per intero e lavorando con professionisti specializzati per ogni area: logistica, personale, forniture, finanza e controllo costi.',
            steps: [
                { title: 'Ambito', text: 'Cosa si sposta, perché, e i vincoli che non si muovono (clienti, scadenze, budget che stabilisci tu).' },
                { title: 'Un solo coordinatore', text: 'Un unico punto di coordinamento per l\'intero progetto, da un singolo project manager a un team completo, secondo ciò che serve al progetto.' },
                { title: 'Aree specialistiche', text: 'Logistica, personale, forniture, finanza e controllo costi, ciascuna seguita con i professionisti specializzati della nostra rete (legale, fiscale, finanziario, gestionale e organizzativo).' },
                // Fase 4 (testi di Marketing del 14/12/2026, punto 10): riga SIMEST.
                { title: 'Piano e controllo costi', text: 'Un piano con responsabili e date, e controllo dei costi per tutta la durata. Se il progetto ha un finanziamento SIMEST o fondi UE, ce ne occupiamo noi, rendicontazione compresa.' },
                { title: 'Avviamento e passaggio di consegne', text: 'Avvio dell\'unità, poi passaggio al team locale.' },
            ],
            audience: 'Aziende italiane, in primo luogo, e poi europee, che vogliono produrre sul suolo americano o lo stanno valutando.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Aprire una sede produttiva negli USA richiede anche pratiche legali, di visto e commerciali.',
            faqs: [
                [
                    'Sostituite i nostri ingegneri, avvocati e commercialisti?',
                    'No. Coordiniamo il progetto e lavoriamo con professionisti specializzati per ogni area, della nostra rete o della vostra. Il lavoro tecnico o con abilitazione resta a specialisti qualificati.',
                ],
                [
                    'Chi coordina il progetto?',
                    'Un solo coordinatore, che si interfaccia con i professionisti specializzati di ogni area: logistica, personale, forniture, finanza e controllo costi.',
                ],
                [
                    'Possiamo partire con un solo project manager?',
                    'Sì. Possiamo lavorare come singolo project manager o con un team completo che copre legale, fiscale, finanziario, gestionale e organizzativo, secondo il progetto.',
                ],
                [
                    'Quanto tempo ci vuole?',
                    'Dipende da ambito, settore e permessi. Fissiamo un piano realistico dopo la fase di ambito, non prima.',
                ],
            ],
        },
        en: {
            // §6
            title: 'Open a Production Site in the US | GP & Partners',
            description: 'Projects for opening production units in the US, coordinated end to end with specialist professionals for logistics, staff, supply and finance.',
            // §3
            h1: 'Opening a production site in the US',
            sub: 'A transition project, coordinated end to end.',
            problem: 'Moving production, or part of it, to the US is not a property search. It is a sequence of decisions: what to produce locally, where, with whom, and when to start selling from US output. Most delays come from decisions taken in the wrong order, and from areas (logistics, staff, supply, finance) that nobody coordinates.',
            experience: 'We have developed projects for opening production units, coordinating them end to end and working with specialist professionals for each area: logistics, staff, supply, finance and cost control.',
            steps: [
                { title: 'Scope', text: 'What moves, why, and the constraints that cannot move (customers, deadlines, budget you set).' },
                { title: 'One coordinator', text: 'A single point of coordination for the whole project, from a single project manager to a full team, depending on what the project needs.' },
                { title: 'Specialist areas', text: 'Logistics, staff, supply, finance and cost control, each handled with the specialist professionals of our network (legal, tax, finance, management and organisation).' },
                { title: 'Plan and cost control', text: 'A plan with owners and dates, and cost control throughout. If the project has SIMEST financing or EU funds, we take care of them, reporting included.' },
                { title: 'Start-up and handover', text: 'Start-up of the unit, then handover to the local team.' },
            ],
            audience: 'Italian companies first, and European companies next, that want to produce on US soil or are evaluating it.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Opening a production site in the US also requires legal, visa and commercial procedures.',
            faqs: [
                [
                    'Do you replace our engineers, lawyers and tax advisors?',
                    'No. We coordinate the project and work with specialist professionals for each area, from our network or yours. Licensed or technical work stays with qualified specialists.',
                ],
                [
                    'Who coordinates the project?',
                    'One coordinator, who interfaces with the specialist professionals for each area: logistics, staff, supply, finance and cost control.',
                ],
                [
                    'Can we start with a single project manager?',
                    'Yes. We can work as a single project manager or with a full team covering legal, tax, finance, management and organisation, depending on the project.',
                ],
                [
                    'How long does it take?',
                    'It depends on scope, sector and permits. We set a realistic plan after the scoping step, not before.',
                ],
            ],
        },
    },
    // Proposta §3.3
    commercialOffice: {
        id: 'commercialOffice',
        paths: SERVICE_AREA_PATHS.commercialOffice,
        trackingId: 'us_commercial_office',
        heroImage: '/images/heroes/attivita-ufficio-commerciale.jpg',
        relatedGuides: [],
        relatedAreas: [],
        it: {
            // §6
            title: 'Aprire un ufficio commerciale negli USA | GP & Partners',
            description: 'Apri un ufficio commerciale USA: dal trovare la location alla transizione dei manager dall\'Italia agli USA e al loro adattamento al lavoro americano.',
            // §3
            h1: 'Aprire un ufficio commerciale negli USA',
            sub: 'Dalla location a un team che lavora all\'americana.',
            problem: 'Un ufficio aperto prima del piano di vendita costa affitto e stipendi senza ricavi. E un manager che arriva dall\'Italia con il modo di lavorare italiano può fare fatica con quello americano. La domanda non è solo «dove», ma «chi guida l\'ufficio e come si adatta».',
            experience: 'Abbiamo lavorato sugli uffici commerciali dal trovare la location alla transizione dei manager dall\'Italia agli USA, aiutandoli ad adattarsi al modo di lavorare americano.',
            steps: [
                { title: 'Ruolo dell\'ufficio', text: 'Vendere, assistere, rappresentare, o tutte e tre; i clienti che serve.' },
                { title: 'Sede dell\'ufficio', text: 'Trovare la location per l\'ufficio.' },
                { title: 'Assetto legale, fiscale e organizzativo', text: 'Con i professionisti specializzati della nostra rete, quando serve.' },
                { title: 'Manager in transizione', text: 'Trasferimento dei manager dall\'Italia agli USA e supporto per adattarsi al modo di lavorare americano: formazione e affiancamento.' },
                // Fase 4 (testi di Marketing del 14/12/2026, punto 10): riga SIMEST.
                { title: 'Prima fase operativa', text: 'Coordinamento dell\'avvio, con controllo dei costi e, dove c\'è un finanziamento SIMEST o un fondo UE, la rendicontazione.' },
            ],
            audience: 'Aziende italiane, in primo luogo, e poi europee, che vogliono una presenza commerciale negli USA.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Aprire un ufficio commerciale negli USA comporta anche pratiche legali, di visto e commerciali.',
            faqs: [
                [
                    'Aiutate a trovare la location?',
                    'Sì. Il nostro lavoro sugli uffici commerciali parte dal trovare la location.',
                ],
                [
                    'Aiutate i manager che arrivano dall\'Italia ad adattarsi agli USA?',
                    'Sì. Lavoriamo sulla transizione dei manager dall\'Italia agli USA e sul loro adattamento al modo di lavorare americano.',
                ],
                [
                    'LLC o corporation?',
                    'Dipende da proprietà, tasse, investitori e responsabilità. È una decisione per i consulenti legali e fiscali; prepariamo con loro le opzioni e le domande.',
                ],
                [
                    'Vi occupate di visti e immigrazione per il personale trasferito?',
                    'No. Serve un legale specializzato in immigrazione; lo inseriamo nel piano perché non diventi una sorpresa in ritardo.',
                ],
            ],
        },
        en: {
            // §6
            title: 'Open a US Commercial Office | GP & Partners',
            description: 'Open a US commercial office: from finding the location to the transition of managers from Italy to the US and their adaptation to US work.',
            // §3
            h1: 'Opening a US commercial office',
            sub: 'From the location to a team that works the US way.',
            problem: 'An office opened before the sales plan costs rent and salaries with no revenue. And a manager who arrives from Italy with the Italian way of working can struggle with the US one. The question is not only "where", but "who runs the office, and how do they adapt".',
            experience: 'We have worked on commercial offices from finding the location to the transition of managers from Italy to the US, helping them adapt to the US way of working.',
            steps: [
                { title: 'Role of the office', text: 'Sell, support, show, or all three; the customers it serves.' },
                { title: 'Location', text: 'Finding the location for the office.' },
                { title: 'Legal, tax and organisational set-up', text: 'With the specialist professionals of our network, when needed.' },
                { title: 'Managers in transition', text: 'Moving managers from Italy to the US and helping them adapt to the US way of working: training and support.' },
                { title: 'First operating phase', text: 'Coordination of the start-up, with cost control and, where there is SIMEST financing or an EU fund, the reporting.' },
            ],
            audience: 'Italian companies first, and European companies next, that want a commercial presence in the US.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Opening a commercial office in the US also involves legal, visa and commercial procedures.',
            faqs: [
                [
                    'Do you help find the location?',
                    'Yes. Our work on commercial offices starts from finding the location.',
                ],
                [
                    'Do you help managers moving from Italy adapt to the US?',
                    'Yes. We work on the transition of managers from Italy to the US and on adapting them to the US way of working.',
                ],
                [
                    'LLC or corporation?',
                    'It depends on ownership, taxes, investors and liability. It is a decision for legal and tax advisors; we prepare the options and the questions with them.',
                ],
                [
                    'Do you handle visas and immigration for transferred staff?',
                    'No. That needs qualified immigration counsel; we include it in the plan so it does not become a late surprise.',
                ],
            ],
        },
    },
    // Proposta §3.4
    events: {
        id: 'events',
        paths: SERVICE_AREA_PATHS.events,
        trackingId: 'us_events',
        heroImage: '/images/heroes/attivita-eventi.jpg',
        relatedGuides: [],
        relatedAreas: [],
        it: {
            // §6
            title: 'Eventi aziendali e pubblici negli USA | GP & Partners',
            description: 'Eventi di alto livello, aziendali e pubblici, negli USA, anche per consorzi del vino e del food: logistica, personale, forniture ed entertainment.',
            // §3
            h1: 'Eventi di alto livello, aziendali e pubblici, negli USA',
            sub: 'Un evento è una decisione di business con una data.',
            problem: 'Gli eventi falliscono commercialmente quando sono gestiti come uno spettacolo e non come uno strumento di business: pubblico poco chiaro, tanti partner senza un responsabile, logistica e costi fuori controllo. Un evento senza obiettivo di business né piano di follow-up è un costo, non un investimento.',
            experience: 'Abbiamo organizzato eventi di alto livello per consorzi del vino e del food. Un grande gruppo di resort e casinò di Las Vegas acquistava prodotti ed era anche sede degli eventi che organizzavamo. Finanziamenti SIMEST e fondi UE: li gestiamo dentro il progetto dell\'evento, rendicontazione compresa.',
            steps: [
                { title: 'Obiettivo e pubblico', text: 'Aziendale o pubblico; l\'obiettivo che l\'evento deve servire.' },
                { title: 'Un solo coordinatore', text: 'Un unico coordinatore per l\'intero evento, che lavora con professionisti specializzati per ogni area.' },
                { title: 'Logistica, personale, forniture ed entertainment', text: 'Coordinamento delle aree operative dell\'evento.' },
                { title: 'Finanza e controllo costi', text: 'Budget e controllo dei costi per tutta la durata. Se c\'è un finanziamento SIMEST o un fondo UE, la rendicontazione fa parte del lavoro.' },
                { title: 'Il giorno e il follow-up', text: 'Coordinamento sul posto, poi consegna di contatti e prossimi passi.' },
            ],
            audience: 'Aziende italiane, in primo luogo, e poi europee, consorzi compresi, che vogliono presentarsi negli USA con un evento di alto livello, aziendale o pubblico.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'Un evento di alto livello negli USA può richiedere anche pratiche doganali per i prodotti e pratiche commerciali.',
            faqs: [
                [
                    'Che tipo di eventi avete organizzato?',
                    'Eventi di alto livello per consorzi del vino e del food. Un grande gruppo di resort e casinò di Las Vegas acquistava prodotti ed era anche sede degli eventi che organizzavamo.',
                ],
                [
                    'Organizzate sia eventi aziendali sia pubblici?',
                    'Sì. L\'ambito cambia il piano, non il metodo.',
                ],
                [
                    'Gestite i finanziamenti SIMEST e i fondi UE?',
                    'Sì, dentro il progetto, rendicontazione compresa. Se un progetto specifico può accedervi dipende dalle regole del bando, e lo verifichiamo caso per caso prima di contarci.',
                ],
                [
                    'Chi coordina logistica, personale, forniture ed entertainment?',
                    'Un solo coordinatore, che si interfaccia con i professionisti specializzati di ogni area.',
                ],
            ],
        },
        en: {
            // §6
            title: 'US Corporate & Public Events | GP & Partners',
            description: 'High-level corporate and public events in the US, including events for wine and food consortia: logistics, staff, supply and entertainment.',
            // §3
            h1: 'High-level corporate and public events in the US',
            sub: 'An event is a business decision with a date.',
            problem: 'Events fail commercially when they are run as a show instead of a business tool: unclear audience, many partners and no owner, logistics and costs out of control. An event with no business goal and no follow-up plan is a cost, not an investment.',
            experience: 'We have organised high-level events for wine and food consortia. A major Las Vegas resort and casino group bought products and also hosted events we organised. SIMEST financing and EU funds: we manage them inside the event project, reporting to the funder included.',
            steps: [
                { title: 'Goal and audience', text: 'Corporate or public; the goal the event must serve.' },
                { title: 'One coordinator', text: 'A single coordinator for the whole event, working with specialist professionals for each area.' },
                { title: 'Logistics, staff, supply and entertainment', text: 'Coordination of the operational areas of the event.' },
                { title: 'Finance and cost control', text: 'Budget and cost control throughout. If there is a SIMEST loan or an EU fund, the reporting is part of the job.' },
                { title: 'The day and follow-up', text: 'On-site coordination, then contacts and next steps handed over.' },
            ],
            audience: 'Italian companies first, and European companies next, including consortia, that want to present themselves in the US with a high-level event, corporate or public.',
            // Blocco di supporto (blocco 9): riga di aggancio di questa attività.
            supportLead: 'A high-level event in the US may also require customs procedures for the products and commercial procedures.',
            faqs: [
                [
                    'What kind of events have you organised?',
                    'High-level events for wine and food consortia. A major Las Vegas resort and casino group bought products and also hosted events we organised.',
                ],
                [
                    'Do you organise both corporate and public events?',
                    'Yes. The scope changes the plan, not the method.',
                ],
                [
                    'Do you manage SIMEST financing and EU funds?',
                    'Yes, inside the project, reporting to the funder included. Whether a specific project qualifies depends on the rules of the call, and we check case by case before counting on it.',
                ],
                [
                    'Who coordinates logistics, staff, supply and entertainment?',
                    'One coordinator, who interfaces with the specialist professionals for each area.',
                ],
            ],
        },
    },
    // Blocco 9: testi di Marketing del 14/12/2026 (sezione 1). I 6 blocchi
    // sono i `steps`; i campi vuoti non hanno un testo approvato.
    // Design fase 1: testi v2 di Marketing (testi-marketing-pm-contract-v2.md,
    // 14/12/2026 13:05), alla lettera: H1, sottotitolo, 6 blocchi, title e
    // description.
    // Fase 4 (testi-marketing-fasi-design.md, 14/12/2026 14:12, sezione «PM
    // Contract & Furniture v2»): blocco 4 «Bonded warehouse», description,
    // riga di aggancio (supportLead) e le 6 FAQ del punto 4, alla lettera.
    pmContractFurniture: {
        id: 'pmContractFurniture',
        paths: SERVICE_AREA_PATHS.pmContractFurniture,
        trackingId: 'us_pm_contract_furniture',
        // Blocco 9b: cucina scura (crediti in SKILLS_USED.md, «Crediti immagini»).
        // Ancorata in alto: la striscia luminosa resta fra la barra e il titolo.
        heroImage: '/images/heroes/contract-furniture.jpg',
        heroImagePosition: 'object-top',
        relatedGuides: [],
        relatedAreas: [],
        // Card dell'indice Servizi: i primi 4 blocchi (non gli ultimi 4).
        indexItemsFromStart: true,
        it: {
            title: 'Project Management Contract e Furniture | GP & Partners',
            description: 'Commesse contract negli USA: preventivi, trattativa, importazione e sdoganamento, bonded warehouse e supervisione dell\'installazione.',
            h1: 'Project Management Contract e Furniture',
            sub: 'Ogni commessa contract è diversa: cambiano il progetto, i fornitori, i tempi e le regole d\'ingresso negli USA. Il nostro lavoro è tenere insieme tutto, dal primo preventivo all\'ultimo pezzo installato.',
            problem: '',
            experience: '',
            steps: [
                { title: 'Commesse e preventivi', text: 'Prendiamo in mano la commessa dall\'inizio: leggiamo il capitolato, costruiamo il preventivo con i fornitori e lo allineiamo a quello che il cliente americano si aspetta di pagare.' },
                { title: 'Trattativa commerciale', text: 'Ci sediamo al tavolo con general contractor, developer e studi di progettazione. Difendiamo il margine senza perdere il cliente e mettiamo per iscritto quello che conta.' },
                { title: 'Logistica, importazione e sdoganamento', text: 'Dalla fabbrica al cantiere: trasporto, documenti di importazione e sdoganamento, con broker doganali e team legali al nostro fianco.' },
                // Blocco 4: termine deciso da Gian il 14/12/2026 alle 13:58.
                { title: 'Bonded warehouse: dazi sospesi', text: 'La merce entra in un bonded warehouse e ci resta finché il cantiere è pronto. I dazi restano sospesi e si pagano quando la merce esce per il mercato USA, non allo sbarco. Su una commessa con consegne scaglionate, questo pesa sul flusso di cassa. Quale regime conviene dipende dalla merce e dal progetto: lo verifichiamo con il broker doganale.' },
                { title: 'Supervisione dell\'installazione', text: 'Il lavoro finisce in cantiere, non al porto. Coordiniamo squadre e tempi di posa e controlliamo che quello che è stato venduto sia quello che viene montato.' },
                { title: 'Showroom, designer e grandi residenze', text: 'Lato showroom gestiamo e organizziamo lo spazio, fissiamo i meeting con i designer, seguiamo lo sviluppo di ville e grandi residenze con arredo standard e su misura e curiamo la promozione offline.' },
            ],
            audience: '',
            supportLead: 'Una commessa contract negli USA passa da dogana, magazzino e cantiere: le pratiche doganali e commerciali le seguiamo anche noi.',
            faqs: [
                [
                    'Che cosa seguite in una commessa contract?',
                    'Tutto quello che sta tra il preventivo e l\'ultimo pezzo installato: preventivi, trattativa con general contractor e studi di progettazione, logistica, importazione e sdoganamento, magazzino, supervisione dell\'installazione. Ogni commessa è diversa, quindi partiamo dal capitolato.',
                ],
                [
                    'Chi gestisce importazione e sdoganamento?',
                    'Li coordiniamo noi, con un broker doganale abilitato, della nostra rete o della vostra. Noi teniamo insieme date, documenti e costi.',
                ],
                [
                    'Che cos\'è un bonded warehouse e quando serve?',
                    'È un magazzino sotto controllo doganale. La merce resta lì con i dazi sospesi e si pagano quando esce per il mercato USA. Serve quando la consegna e il cantiere non coincidono. Se conviene dipende dalla merce e dal progetto: lo verifichiamo con il broker.',
                ],
                [
                    'Lavorate con designer e studi di progettazione?',
                    'Sì. Organizziamo i meeting con i designer e seguiamo lo sviluppo di ville e grandi residenze, con arredo standard e su misura.',
                ],
                [
                    'Vi occupate anche dello showroom?',
                    'Sì. Lo gestiamo e lo organizziamo, e curiamo la promozione offline: incontri e presenza dove i designer decidono.',
                ],
                [
                    'Date consulenza legale o doganale?',
                    'No. Coordiniamo e, con il supporto di team legali e avvocati specializzati, supportiamo le pratiche legali, doganali, di visto e commerciali. La consulenza vincolante resta ai professionisti abilitati.',
                ],
            ],
        },
        en: {
            title: 'Project Management Contract & Furniture | GP & Partners',
            description: 'Contract jobs in the US: quotes, negotiation, import and customs clearance, bonded warehousing and installation supervision.',
            h1: 'Project Management Contract & Furniture',
            sub: 'No two contract jobs are alike: the project, the suppliers, the timeline and the US import rules change every time. Our job is to hold it all together, from the first quote to the last piece installed.',
            problem: '',
            experience: '',
            steps: [
                { title: 'Jobs and quotes', text: 'We take the job from day one: we read the specs, build the quote with the suppliers and keep it in line with what the US client expects to pay.' },
                { title: 'Commercial negotiation', text: 'We sit at the table with general contractors, developers and design firms. We protect the margin without losing the client, and we put what matters in writing.' },
                { title: 'Logistics, import and customs clearance', text: 'From the factory to the job site: freight, import documents and customs clearance, with customs brokers and legal teams beside us.' },
                // Block 4: term decided by Gian on 14/12/2026 at 13:58.
                { title: 'Bonded warehousing', text: 'Goods go into a bonded warehouse and stay there until the job site is ready. Duties stay suspended and are paid when the goods leave for the US market, not when they land. On a job with staggered deliveries, that affects your cash flow. Which regime pays off depends on the goods and the project: we check it with the customs broker.' },
                { title: 'Installation supervision', text: 'The job ends on site, not at the port. We coordinate crews and installation schedules, and we check that what was sold is what gets installed.' },
                { title: 'Showroom, designers and large residences', text: 'On the showroom side, we run and organize the space, set up meetings with designers, follow the development of villas and large residences with standard and custom furniture, and handle offline promotion.' },
            ],
            audience: '',
            supportLead: 'A US contract job runs through customs, warehousing and the job site: we also support the customs and commercial procedures.',
            faqs: [
                [
                    'What do you handle on a contract job?',
                    'Everything between the quote and the last piece installed: quotes, negotiation with general contractors and design firms, logistics, import and customs clearance, warehousing and installation supervision. Every job is different, so we start from the specs.',
                ],
                [
                    'Who handles import and customs clearance?',
                    'We coordinate it, together with a licensed customs broker from our network or yours. We keep dates, documents and costs in one place.',
                ],
                [
                    'What is a bonded warehouse and when do you need one?',
                    'It is a warehouse under customs control. Goods wait there with duties suspended, and duties are due when the goods leave for the US market. It helps when delivery and the job site do not line up. Whether it pays off depends on the goods and the project: we check with the broker.',
                ],
                [
                    'Do you work with designers and design firms?',
                    'Yes. We organize the meetings with designers and follow the development of villas and large residences, with standard and custom furniture.',
                ],
                [
                    'Do you also take care of the showroom?',
                    'Yes. We run and organize it, and we handle offline promotion: meetings and presence where designers make their decisions.',
                ],
                [
                    'Do you give legal or customs advice?',
                    'No. We coordinate and, with the support of legal teams and specialist attorneys, we also support legal, customs, visa and commercial procedures. Binding advice stays with licensed professionals.',
                ],
            ],
        },
    },
};

/** Percorso senza prefisso di lingua, come le chiavi dei meta in Seo.jsx. */
export function serviceMetaKey(id, lang) {
    return splitLangPath(servicePages[id].paths[lang]).path;
}

/**
 * Voci «Cosa include / What's included» della card del servizio nell'indice
 * Servizi: 4 per area (proposta §3.5; blocco 6, punto 10). Sono i titoli degli
 * ultimi quattro passi di «Come lavoriamo» (§3.1–3.4), alla lettera: resta
 * fuori il passo iniziale di inquadramento (Intake, Ambito, Ruolo
 * dell'ufficio, Obiettivo e pubblico) e, nel servizio 1, che ha sei passi,
 * anche «Verifica di readiness». Usato da src/pages/Services.jsx e dall'HTML
 * statico (scripts/generate_seo_html.mjs).
 * Blocco 9: la pagina «Project Management Contract e Furniture» non ha un
 * passo iniziale di inquadramento, quindi elenca i primi quattro blocchi
 * (`indexItemsFromStart`).
 */
export const SERVICES_INDEX_ITEM_COUNT = 4;

export function servicesIndexItems(id, lang) {
    const page = servicePages[id];
    const steps = page.indexItemsFromStart
        ? page[lang].steps.slice(0, SERVICES_INDEX_ITEM_COUNT)
        : page[lang].steps.slice(-SERVICES_INDEX_ITEM_COUNT);
    return steps.map((step) => step.title);
}

/**
 * JSON-LD della pagina servizio: Service + FAQPage + BreadcrumbList (brief del
 * blocco 2). Usato sia dalla pagina React sia dall'HTML statico
 * (scripts/generate_seo_html.mjs), così i due non divergono.
 * Blocco 9: senza FAQ nella pagina il nodo FAQPage non c'è (un FAQPage vuoto
 * non è valido).
 * `t` è il dizionario della lingua (translations[lang]).
 */
export function buildServicePageJsonLd(id, lang, t) {
    const page = servicePages[id];
    const content = page[lang];
    const pageUrl = `${SITE_URL}${page.paths[lang]}`;
    const area = t.home.areas.items.find((item) => item.id === id);

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                '@id': `${pageUrl}#service`,
                name: content.h1,
                description: content.description,
                serviceType: area ? area.title : content.h1,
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
            ...(content.faqs.length > 0 ? [{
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
            }] : []),
            {
                '@type': 'BreadcrumbList',
                '@id': `${pageUrl}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${langPath('/', lang)}` },
                    { '@type': 'ListItem', position: 2, name: t.nav.services, item: `${SITE_URL}${langPath('/services', lang)}` },
                    { '@type': 'ListItem', position: 3, name: content.h1, item: pageUrl },
                ],
            },
        ],
    };
}
