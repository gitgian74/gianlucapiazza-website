// Pagine area (riposizionamento, blocco 3, proposta §4bis).
//
// Testi assemblati da uno script una tantum del blocco 3, senza frasi nuove
// (brief del blocco 3); ogni voce indica la sua fonte. Chi li modifica tiene
// le stesse regole: niente frasi nuove senza approvazione, nessun nome di
// azienda (proposta §4ter). Fonti:
//  - Title e meta description: proposta §4bis.1 (uguali a §6), in
//    marketAreaMeta.js; H1: §4bis.1.
//  - Caraibi: H1 e testo di §4bis.3 (testo definitivo).
//  - Florida, Texas, California, Tri-State, Nevada: §4bis.2 è solo una traccia.
//    La riga sotto l'H1 è la meta description approvata senza «Scrivici.» /
//    «Write to us.»; i punti «Perché quest'area», le zone e le FAQ sono frasi
//    già pubblicate nelle pagine città che confluiscono (sito live), indicate
//    nel commento accanto a ogni voce, con le sostituzioni di §4ter.1.
//    Texas: nessuna cifra (avviso di §4bis.2). Elenco completo in AMBIGUITA.md.
//  - Il bottone CTA è quello unico del sito (t.cta.button → /contact), senza
//    righe introduttive (cta-home.md): qui non ci sono testi CTA.
//  - Blocco 9 (14/12/2026): nelle 5 aree USA la sezione servizi mostra anche
//    «Project Management Contract e Furniture» (il testo della pagina dice
//    «negli USA»); l'area Caraibi resta con le sue tre attività.
import { MARKET_AREAS } from '../../lib/siteLinks.js';
import { langPath } from '../../lib/locale.js';
import { marketAreaMeta } from './marketAreaMeta.js';

export { MARKET_AREA_IDS, marketAreaMeta, marketAreaMetaKey } from './marketAreaMeta.js';

const SITE_URL = 'https://gianlucapiazza.com';

const pathsOf = (id) => {
    const area = MARKET_AREAS.find((item) => item.id === id);
    return { it: area.it, en: area.en };
};

export const marketAreaPages = {
    "florida": {
        id: "florida",
        paths: pathsOf("florida"),
        heroImage: "/images/heroes/miami.jpg",
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","productionSite","commercialOffice","events","pmContractFurniture"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "zones",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["florida"].it,
            // §4bis.1
            h1: "Aprire in Florida",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Apri un canale di vendita, una sede produttiva, un ufficio, un evento o una commessa contract in Florida. Miami, South Florida e lo Stato.",
            why: [
                // /mercati/miami, elenco «Perché Miami» n. 1
                "Gateway delle Americhe: una quota rilevante del commercio USA-America Latina passa da qui, ideale per chi vuole un'unica base per servire più mercati.",
                // /mercati/miami, elenco «Perché Miami» n. 2
                "PortMiami, capitale mondiale delle crociere e porta cargo delle Americhe, con linee dirette verso Europa e Sud America per chi spedisce container.",
                // /mercati/miami, elenco «Perché Miami» n. 3. Fase 4 (testi di
                // Marketing del 14/12/2026, punto 6): «primo aeroporto USA per
                // merci internazionali nel 2025» al posto della dicitura di prima.
                "Miami International Airport, primo aeroporto USA per merci internazionali nel 2025: snodo chiave per food & beverage, deperibili e prodotti ad alto valore. Fonte: Miami International Airport, classifica 2025 su dati ACI, pubblicata a luglio 2026, letta il 14/12/2026.",
                // /mercati/miami, elenco «Perché Miami» n. 6. Fase 4, punto 6:
                // tolta la frase dopo i due punti («un ecosistema istituzionale…»).
                "Camera di Commercio Italo-Americana del Sud-Est (IACCSE) e Consolato d'Italia a Miami.",
            ],
            zones: [
                // /mercati/miami, elenco «Aree di Intervento» n. 1
                { name: "Brickell & Downtown", note: "Distretto finanziario e direzionale: sede ideale per ufficio di rappresentanza e relazioni con banche e investitori." },
                // /mercati/miami, elenco «Aree di Intervento» n. 2
                { name: "Miami Beach & South Beach", note: "Hospitality di alta gamma, retail luxury e ristorazione: vetrina per fashion, design e food premium." },
                // /mercati/miami, elenco «Aree di Intervento» n. 3
                { name: "Design District & Wynwood", note: "Showroom di arredo, moda e arte: contesto naturale per brand di design e lifestyle italiano." },
                // /mercati/miami, elenco «Aree di Intervento» n. 4
                { name: "Coral Gables & Doral", note: "Hub corporate e logistico, vicino a MIA: ideale per distributori, import e operazioni B2B." },
                // /mercati/miami, elenco «Aree di Intervento» n. 5
                { name: "Fort Lauderdale & Broward", note: "Yachting, marine industry e fiere nautiche: filiera ad alta spesa a meno di un'ora da Miami." },
                // /mercati/miami, elenco «Aree di Intervento» n. 6
                { name: "Orlando & Tampa", note: "Mercati statali complementari per retail, turismo e distribuzione su tutta la Florida." },
            ],
            faqs: [
                // /mercati/miami, FAQ n. 2
                ["Come trovo un distributore a Miami per il mio prodotto?", "Il percorso più efficace è una selezione mirata di distributori e buyer già attivi nel tuo settore nella Florida del Sud, seguita da incontri qualificati. A Miami la rete della Camera di Commercio Italo-Americana del Sud-Est (IACCSE) e fiere come Art Basel / Design Miami accelerano i contatti giusti."],
                // /mercati/miami, FAQ n. 3
                ["Quali settori italiani funzionano meglio a Miami?", "A Miami funzionano soprattutto design e arredo (Design District e Wynwood), moda e food premium (Miami Beach e l'hospitality di alta gamma) e la filiera nautica, con lo yachting di Fort Lauderdale a meno di un'ora. Per chi spedisce in aereo conta anche l'aeroporto: nel 2025 Miami International Airport è stato il primo aeroporto USA per merci internazionali. Fonte: Miami International Airport, classifica 2025 su dati ACI, pubblicata a luglio 2026, letta il 14/12/2026."],
                // Fase 4 (testi di Marketing del 14/12/2026, punto 6): 5 FAQ
                // nuove dopo le 2 esistenti, alla lettera. Fonti nel file di
                // Marketing (Sunbiz, Florida Dept. of Revenue, FDA, PortMiami, MIA).
                ["Come si costituisce una società in Florida?", "Per una LLC si depositano gli Articles of Organization presso la Division of Corporations della Florida (Sunbiz), online o per posta. La società deve avere un registered agent e un registered office in Florida. Ogni anno si deposita anche l'annual report: per il 2026 il termine era il 1° maggio, con una penale di 400 dollari dopo la scadenza. La forma giuridica giusta la sceglie un avvocato o un commercialista abilitato in Florida, non noi."],
                ["Devo registrarmi per l'imposta sulle vendite?", "Se vendi beni o servizi tassabili in Florida, devi registrarti come sales and use tax dealer presso il Florida Department of Revenue prima di iniziare l'attività. L'aliquota statale generale è il 6%, e molte contee aggiungono una discretionary sales surtax. Che cosa sia tassabile o esente lo conferma un commercialista."],
                ["Che cosa chiede la FDA a chi importa alimenti?", "La FDA deve ricevere una prior notice prima che il cibo sia presentato all'importazione. Gli importatori hanno anche obblighi FSMA, come il Foreign Supplier Verification Program, e le etichette devono essere in inglese e veritiere. Ogni prodotto ha requisiti suoi: li verifichiamo con un consulente regolatorio prima della prima spedizione. Fonte: FDA, Importing Human Foods, letto il 14/12/2026."],
                ["Quanta merce italiana arriva a PortMiami?", "Nell'anno fiscale 2025 l'Italia è stata il terzo paese per container importati a PortMiami (37.242 TEU) e il quarto per valore delle merci (1,24 miliardi di dollari). Il dato dice che il canale esiste. Non dice se funziona per il tuo prodotto: quello si verifica con prezzi e margini. Fonte: PortMiami, Overall Statistics 2025 (miamidade.gov), letto il 14/12/2026."],
                ["Per le spedizioni aeree conviene Miami?", "Per le merci internazionali è difficile ignorarla: nel 2025 Miami International Airport è stato il primo aeroporto USA per merci internazionali. Fonte: Miami International Airport, classifica 2025 su dati ACI, pubblicata a luglio 2026, letta il 14/12/2026. Per i deperibili contano anche le regole FDA: prior notice ed etichette. Fonte: FDA, Importing Human Foods, letto il 14/12/2026."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["florida"].en,
            // §4bis.1
            h1: "Opening in Florida",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Open a US sales channel, production site, commercial office, event or contract job in Florida. Miami, South Florida and the state.",
            why: [
                // /mercati/miami, elenco «Perché Miami» n. 1
                "Gateway of the Americas: a significant share of US-Latin America trade flows through here, ideal for a single base to serve multiple markets.",
                // /mercati/miami, elenco «Perché Miami» n. 2
                "PortMiami, the Cruise Capital of the World and cargo gateway of the Americas, with direct lines to Europe and South America for container shippers.",
                // /mercati/miami, elenco «Perché Miami» n. 3
                "Miami International Airport, the number one US airport for international freight in 2025: a key node for food & beverage, perishables and high-value goods. Source: Miami International Airport, 2025 ranking based on ACI data, published July 2026, read on 14/12/2026.",
                // /mercati/miami, elenco «Perché Miami» n. 6 (fase 4: tolta la frase dopo i due punti)
                "Italy-America Chamber of Commerce Southeast (IACCSE) and the Italian Consulate in Miami.",
            ],
            zones: [
                // /mercati/miami, elenco «Aree di Intervento» n. 1
                { name: "Brickell & Downtown", note: "Financial and corporate district: ideal base for a representative office and relations with banks and investors." },
                // /mercati/miami, elenco «Aree di Intervento» n. 2
                { name: "Miami Beach & South Beach", note: "High-end hospitality, luxury retail and dining: a showcase for premium fashion, design and food." },
                // /mercati/miami, elenco «Aree di Intervento» n. 3
                { name: "Design District & Wynwood", note: "Furniture, fashion and art showrooms: a natural home for Italian design and lifestyle brands." },
                // /mercati/miami, elenco «Aree di Intervento» n. 4
                { name: "Coral Gables & Doral", note: "Corporate and logistics hub near MIA: ideal for distributors, import and B2B operations." },
                // /mercati/miami, elenco «Aree di Intervento» n. 5
                { name: "Fort Lauderdale & Broward", note: "Yachting, marine industry and boat shows: a high-spend supply chain less than an hour from Miami." },
                // /mercati/miami, elenco «Aree di Intervento» n. 6
                { name: "Orlando & Tampa", note: "Complementary statewide markets for retail, tourism and distribution across Florida." },
            ],
            faqs: [
                // /mercati/miami, FAQ n. 2
                ["How do I find a distributor in Miami for my Italian product?", "The most effective route is a targeted shortlist of distributors and buyers already active in your sector across South Florida, followed by qualified meetings. In Miami, the Italy-America Chamber of Commerce Southeast (IACCSE) network and events such as Art Basel / Design Miami speed up the right introductions."],
                // /mercati/miami, FAQ n. 3
                ["Which Italian sectors perform best in Miami?", "Design and furniture (Design District and Wynwood), premium fashion and food (Miami Beach and high-end hospitality), and the marine industry, with Fort Lauderdale's yachting cluster less than an hour away, perform best in Miami. For air freight the airport matters too: in 2025 Miami International Airport was the number one US airport for international freight. Source: Miami International Airport, 2025 ranking based on ACI data, published July 2026, read on 14/12/2026."],
                // Fase 4 (testi di Marketing del 14/12/2026, punto 6): 5 FAQ nuove.
                ["How do you set up a company in Florida?", "To form an LLC, you file Articles of Organization with the Florida Division of Corporations (Sunbiz), online or by mail. The company must keep a registered agent and a registered office in Florida. It also files an annual report every year: for 2026 the deadline was May 1, with a USD 400 late fee after that. Choosing the right legal form is a job for a Florida-licensed attorney or accountant, not for us."],
                ["Do I need to register for sales tax?", "If you sell taxable goods or services in Florida, you must register as a sales and use tax dealer with the Florida Department of Revenue before you start doing business. The general state rate is 6%, and many counties add a discretionary sales surtax. An accountant confirms what is taxable or exempt."],
                ["What does the FDA require from food importers?", "The FDA must receive prior notice before food is offered for import. Importers also have FSMA duties, such as the Foreign Supplier Verification Program, and labels must be in English and truthful. Every product has its own requirements: we check them with a regulatory consultant before the first shipment. Source: FDA, Importing Human Foods, accessed 12/14/2026."],
                ["How much Italian cargo reaches PortMiami?", "In fiscal year 2025, Italy was the third country by imported containers at PortMiami (37,242 TEU) and the fourth by value of goods (USD 1.24 billion). The number tells you the channel exists. It does not tell you whether it works for your product: that depends on prices and margins. Source: PortMiami, Overall Statistics 2025 (miamidade.gov), read on 14/12/2026."],
                ["Is Miami the right choice for air freight?", "For international cargo it is hard to ignore: in 2025 Miami International Airport was the number one US airport for international freight. Source: Miami International Airport, 2025 ranking based on ACI data, published July 2026, read on 14/12/2026. For perishables, FDA rules also matter: prior notice and labels. Source: FDA, Importing Human Foods, accessed 12/14/2026."],
            ],
        },
    },
    "texas": {
        id: "texas",
        paths: pathsOf("texas"),
        heroImage: "/images/heroes/san-antonio.jpg",
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","productionSite","commercialOffice","events","pmContractFurniture"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "zones",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["texas"].it,
            // §4bis.1
            h1: "Aprire in Texas",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Apri un canale di vendita, una sede produttiva, un ufficio, un evento o una commessa contract in Texas: Dallas-Fort Worth, Houston, San Antonio.",
            why: [
                // /mercati/san-antonio, elenco «Perché San Antonio» n. 1
                "Snodo del corridoio I-35 USMCA: gran parte del traffico merci tra USA e Messico transita da qui, ideale per logistica e distribuzione nazionale",
                // /mercati/dallas, elenco «Perché Dallas–Fort Worth» n. 6
                "Texas senza imposta sul reddito d'impresa statale e clima business-friendly: costi operativi inferiori rispetto alle coste e tempi di avvio rapidi.",
                // /mercati/san-antonio, elenco «Perché San Antonio» n. 6
                "Costi operativi e immobiliari più contenuti di Dallas, Austin o delle metropoli costiere, con manodopera in forte crescita",
            ],
            zones: [
                // /mercati/dallas, elenco «Aree di Intervento» n. 2
                { name: "Fort Worth", note: "Polo di logistica, aviazione, difesa ed energia; complementare a Dallas e più accessibile per i nuovi entranti." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 3
                { name: "Plano & Frisco", note: "Corridoio corporate di Legacy West: alta densità di sedi aziendali e di consumatori ad alto reddito." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 4
                { name: "Arlington & Grapevine", note: "Cuore turistico e fieristico dell'area, a ridosso dell'aeroporto internazionale DFW." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 6
                { name: "Houston", note: "Sede del Consolato italiano e della Italy-America Chamber of Commerce of Texas: porta diplomatica e commerciale dello Stato." },
                // /mercati/houston, elenco «Aree di Intervento» n. 3
                { name: "Texas Medical Center", note: "Polo sanitario di scala mondiale: accesso a ospedali, ricerca e procurement per medicale e biotech." },
                // /mercati/san-antonio, elenco «Aree di Intervento» n. 2
                { name: "Port San Antonio", note: "Zona di libero scambio con aerospazio, cybersecurity e logistica: base per import e distribuzione" },
            ],
            faqs: [
                // /mercati/dallas, FAQ n. 2, frase 1
                ["Come trovo un distributore in Texas?", "Il percorso più solido parte da una mappatura dei distributori e buyer retail attivi nell'area di Dallas–Fort Worth, seguita da selezione e qualifica."],
                // /mercati/san-antonio, FAQ n. 1, frase 1
                ["Serve aprire una società negli USA per vendere a San Antonio e in Texas?", "Non necessariamente nella fase iniziale: a San Antonio si può partire vendendo tramite distributori o partner commerciali locali, rimandando la costituzione societaria a quando i volumi la giustificano."],
                // /mercati/san-antonio, FAQ n. 3, con la sostituzione di §4ter.1 riga 8
                ["Quali settori italiani funzionano meglio a San Antonio?", "A San Antonio i settori più promettenti per le aziende italiane sono la componentistica automotive e aerospaziale, trainata da un grande stabilimento automobilistico e dal suo indotto di fornitori; difesa e cybersecurity attorno a Joint Base San Antonio; sanità e bioscienze; e food & beverage e arredo retail premium nel circuito turistico di Downtown e River Walk."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["texas"].en,
            // §4bis.1
            h1: "Opening in Texas",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Open a US sales channel, production site, commercial office, event or contract job in Texas: Dallas-Fort Worth, Houston, San Antonio.",
            why: [
                // /mercati/san-antonio, elenco «Perché San Antonio» n. 1
                "Hub of the I-35 USMCA corridor: a large share of US-Mexico freight passes through here, ideal for logistics and nationwide distribution",
                // /mercati/dallas, elenco «Perché Dallas–Fort Worth» n. 6
                "No state corporate income tax and a business-friendly climate: lower operating costs than the coasts and fast time-to-market.",
                // /mercati/san-antonio, elenco «Perché San Antonio» n. 6
                "Lower operating and real-estate costs than Dallas, Austin or the coastal metros, with a fast-growing workforce",
            ],
            zones: [
                // /mercati/dallas, elenco «Aree di Intervento» n. 2
                { name: "Fort Worth", note: "Hub for logistics, aviation, defense and energy; complementary to Dallas and more accessible for newcomers." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 3
                { name: "Plano & Frisco", note: "The Legacy West corporate corridor: a dense cluster of headquarters and high-income consumers." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 4
                { name: "Arlington & Grapevine", note: "The region's tourism and trade-show heart, right beside DFW International Airport." },
                // /mercati/dallas, elenco «Aree di Intervento» n. 6
                { name: "Houston", note: "Seat of the Italian Consulate and the Italy-America Chamber of Commerce of Texas: the state's diplomatic and commercial gateway." },
                // /mercati/houston, elenco «Aree di Intervento» n. 3
                { name: "Texas Medical Center", note: "World-scale healthcare hub: access to hospitals, research and procurement for medical and biotech." },
                // /mercati/san-antonio, elenco «Aree di Intervento» n. 2
                { name: "Port San Antonio", note: "Free Trade Zone home to aerospace, cybersecurity and logistics: a base for import and distribution" },
            ],
            faqs: [
                // /mercati/dallas, FAQ n. 2, frase 1
                ["How do I find a distributor in Texas?", "The most reliable route starts with mapping the distributors and retail buyers active in the Dallas–Fort Worth area, followed by selection and vetting."],
                // /mercati/san-antonio, FAQ n. 1, frase 1
                ["Do I need to open a US company to sell in San Antonio and Texas?", "Not necessarily at the start: in San Antonio you can begin by selling through local distributors or commercial partners, deferring incorporation until volumes justify it."],
                // /mercati/san-antonio, FAQ n. 3, con la sostituzione di §4ter.1 riga 8
                ["Which Italian sectors perform best in San Antonio?", "In San Antonio, the strongest opportunities for Italian companies are automotive and aerospace components, driven by a major vehicle assembly plant and its cluster of on-site suppliers; defense and cybersecurity around Joint Base San Antonio; healthcare and bioscience; and food & beverage and premium retail furnishing in the Downtown and River Walk tourism circuit."],
            ],
        },
    },
    "california": {
        id: "california",
        paths: pathsOf("california"),
        heroImage: "/images/heroes/san-diego.jpg",
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","productionSite","commercialOffice","events","pmContractFurniture"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "zones",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["california"].it,
            // §4bis.1
            h1: "Aprire in California",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Apri un canale di vendita, una sede produttiva, un ufficio, un evento o una commessa contract in California: Los Angeles, San Diego, Silicon Valley.",
            why: [
                // /mercati/los-angeles, elenco «Perché Los Angeles» n. 1
                "Primo complesso portuale per container degli USA: i porti di Los Angeles e Long Beach (San Pedro Bay) movimentano insieme circa un terzo del traffico containerizzato nazionale",
                // /mercati/los-angeles, elenco «Perché Los Angeles» n. 4
                "Hub del design d'interni: Pacific Design Center e West Hollywood Design District con oltre 100 showroom trade",
                // /mercati/san-diego, elenco «Perché San Diego» n. 1
                "Terzo cluster biotech e life sciences degli USA, concentrato tra Torrey Pines, Sorrento Valley e UTC attorno a Scripps, Salk e UC San Diego",
                // /mercati/silicon-valley, elenco «Perché Silicon Valley» n. 2, con la sostituzione di §4ter.1 riga 11
                "Capitale mondiale della tecnologia: quartier generali di grandi aziende tecnologiche globali a Cupertino, Mountain View e nelle città vicine, e un flusso di venture capital tra i più importanti al mondo.",
            ],
            zones: [
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 2
                { name: "LA Fashion District", note: "Cuore wholesale di moda e tessile, con showroom e buyer per il Made in Italy" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 3
                { name: "West Hollywood & Beverly Hills", note: "Pacific Design Center e retail di lusso: design, arredo e fashion premium" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 4
                { name: "Port of Los Angeles & Long Beach", note: "San Pedro Bay: import, logistica e distribuzione verso tutto il West Coast" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 6
                { name: "San Diego", note: "Mercato in crescita con cluster biotech e difesa, confinante con Tijuana" },
                // /mercati/silicon-valley, elenco «Aree di Intervento» n. 1
                { name: "San Jose", note: "Capoluogo della Silicon Valley e città più popolosa della Bay Area; downtown e quartiere fieristico-congressuale." },
                // /mercati/silicon-valley, elenco «Aree di Intervento» n. 5
                { name: "San Francisco", note: "Vetrina urbana e finanziaria della Bay Area, complementare per retail, hospitality e visibilità di marca." },
            ],
            faqs: [
                // /mercati/los-angeles, FAQ n. 3
                ["Come trovo un distributore o un buyer a Los Angeles?", "Con una mappatura mirata del canale: a Los Angeles i buyer moda passano dal Fashion District, il design dagli showroom di West Hollywood e il food da importatori e retail della California meridionale. La Italy-America Chamber of Commerce West e l'ufficio ICE aprono contatti qualificati."],
                // /mercati/los-angeles, FAQ n. 4
                ["Serve aprire una società negli USA per vendere a Los Angeles?", "No, non subito: a Los Angeles si può partire con distributori, accordi di agenzia o partnership locali e strutturare una presenza diretta solo quando il canale è validato. La scelta dipende da settore, volumi e strategia: meglio testare il mercato californiano prima di investire in struttura."],
                // /mercati/san-diego, FAQ n. 3
                ["Perché il confine con Tijuana è un vantaggio per le aziende italiane a San Diego?", "Perché la regione Cali-Baja tra San Diego e Tijuana muove decine di miliardi di scambi all'anno e ospita centinaia di stabilimenti manifatturieri. Per un'azienda italiana significa accesso a filiere produttive cross-border tramite Otay Mesa, il principale valico commerciale della California, oltre a rotte logistiche verso il Pacifico e l'America Latina."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["california"].en,
            // §4bis.1
            h1: "Opening in California",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Open a US sales channel, production site, commercial office, event or contract job in California: Los Angeles, San Diego, Silicon Valley.",
            why: [
                // /mercati/los-angeles, elenco «Perché Los Angeles» n. 1
                "Largest container port complex in the US: the ports of Los Angeles and Long Beach (San Pedro Bay) together handle roughly a third of national containerized trade",
                // /mercati/los-angeles, elenco «Perché Los Angeles» n. 4
                "Interior design hub: the Pacific Design Center and West Hollywood Design District, with over 100 trade showrooms",
                // /mercati/san-diego, elenco «Perché San Diego» n. 1
                "Third-largest biotech and life sciences cluster in the US, concentrated across Torrey Pines, Sorrento Valley and UTC around Scripps, Salk and UC San Diego",
                // /mercati/silicon-valley, elenco «Perché Silicon Valley» n. 2, con la sostituzione di §4ter.1 riga 11
                "World capital of technology: headquarters of leading global technology companies in Cupertino, Mountain View and nearby cities, with one of the largest venture-capital flows on the planet.",
            ],
            zones: [
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 2
                { name: "LA Fashion District", note: "Wholesale heart of fashion and textiles, with showrooms and buyers for Made in Italy" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 3
                { name: "West Hollywood & Beverly Hills", note: "Pacific Design Center and luxury retail: design, furniture and premium fashion" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 4
                { name: "Port of Los Angeles & Long Beach", note: "San Pedro Bay: import, logistics and distribution across the West Coast" },
                // /mercati/los-angeles, elenco «Aree di Intervento» n. 6
                { name: "San Diego", note: "Growing market with a biotech and defense cluster, bordering Tijuana" },
                // /mercati/silicon-valley, elenco «Aree di Intervento» n. 1
                { name: "San Jose", note: "Silicon Valley's principal city and the Bay Area's most populous; downtown plus the convention and trade-show district." },
                // /mercati/silicon-valley, elenco «Aree di Intervento» n. 5
                { name: "San Francisco", note: "The Bay Area's urban and financial showcase, complementary for retail, hospitality and brand visibility." },
            ],
            faqs: [
                // /mercati/los-angeles, FAQ n. 3
                ["How do I find a distributor or buyer in Los Angeles?", "Through targeted channel mapping: in Los Angeles, fashion buyers work through the Fashion District, design through West Hollywood showrooms, and food through Southern California importers and retailers. The Italy-America Chamber of Commerce West and the Italian Trade Agency office open doors to qualified contacts."],
                // /mercati/los-angeles, FAQ n. 4
                ["Do I need a US company to sell in Los Angeles?", "Not at the outset: in Los Angeles you can start with distributors, agency agreements or local partnerships and build a direct presence only once the channel is validated. The right setup depends on sector, volumes and strategy. Test the Southern California market before investing in structure."],
                // /mercati/san-diego, FAQ n. 3
                ["Why is the Tijuana border an advantage for Italian companies in San Diego?", "Because the Cali-Baja region between San Diego and Tijuana moves tens of billions in trade each year and hosts hundreds of manufacturing plants. For an Italian company that means access to cross-border supply chains through Otay Mesa, California's main commercial crossing, plus logistics routes toward the Pacific and Latin America."],
            ],
        },
    },
    "tri-state": {
        id: "tri-state",
        paths: pathsOf("tri-state"),
        heroImage: "/images/heroes/new-york.jpg",
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","productionSite","commercialOffice","events","pmContractFurniture"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "zones",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["tri-state"].it,
            // §4bis.1
            h1: "Aprire nella Tri-State area",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Apri un canale di vendita, una sede produttiva, un ufficio, un evento o una commessa contract nella Tri-State area: New York, New Jersey e Connecticut.",
            why: [
                // /mercati/new-york, elenco «Perché New York» n. 2
                "Capitale americana di moda, design e media: dagli showroom del Garment District alle vetrine di lusso di Fifth e Madison Avenue, è il banco di prova decisivo per brand di moda, arredo e lifestyle.",
                // /mercati/new-york, elenco «Perché New York» n. 3
                "Mercato di punta per il Made in Italy alimentare: l'area Tri-State è tra i maggiori bacini USA per vino e specialità italiane, e gli Stati Uniti sono la prima destinazione dell'olio d'oliva italiano.",
                // /mercati/new-york, elenco «Perché New York» n. 4
                "Hub logistico di prima classe: il Porto di New York e New Jersey è il più grande della costa atlantica, mentre JFK, Newark e LaGuardia formano il principale gateway aereo internazionale del Paese.",
                // /mercati/new-york, elenco «Perché New York» n. 5
                "Comunità italo-americana radicata e Camera Italo-Americana (IACC, fondata nel 1887) con sede a Midtown Manhattan: una rete consolidata di relazioni, buyer e partner.",
            ],
            zones: [
                // /mercati/new-york, elenco «Aree di Intervento» n. 1
                { name: "Manhattan", note: "Cuore di finanza, moda, retail di lusso e ospitalità: l'indirizzo di riferimento per posizionamento premium e showroom." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 2
                { name: "Brooklyn & Queens", note: "Quartieri creativi e produttivi, distretti food e design emergenti, forte domanda di prodotti autentici e artigianali." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 3
                { name: "Northern New Jersey", note: "Bergen e Hudson County (Jersey City, Newark): polo logistico e distributivo, vicino al porto e agli importatori food & beverage." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 4
                { name: "Long Island", note: "Nassau e Suffolk County: mercato suburbano benestante, retail specializzato e canale HoReCa di fascia alta." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 5
                { name: "Westchester", note: "Contea residenziale di alto reddito a nord della città, ideale per beni di lusso, arredo e gastronomia premium." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 6
                { name: "Fairfield County (CT)", note: "Estensione del bacino metropolitano nel Connecticut: clientela facoltosa e sede di numerose aziende e family office." },
            ],
            faqs: [
                // /mercati/new-york, FAQ n. 1
                ["Come trovo un distributore o un importatore a New York?", "Partendo da una selezione mirata: a New York gli importatori food & beverage si concentrano nel Northern New Jersey, vicino al Porto di New York e New Jersey, mentre moda e design passano da showroom e buyer di Manhattan. La Camera Italo-Americana (IACC) accelera i contatti qualificati."],
                // /mercati/new-york, FAQ n. 2
                ["Quali fiere servono per il Made in Italy a New York?", "Le fiere chiave si tengono al Javits Center: Summer Fancy Food Show per il food, ICFF per design e arredo, NY NOW per il lifestyle, più la New York Fashion Week per la moda. A New York gli incontri B2B preparati attorno alla fiera valgono più della sola presenza in stand."],
                // /mercati/new-york, FAQ n. 4
                ["Serve aprire una società negli USA per vendere a New York?", "Non necessariamente all'inizio: a New York si può partire vendendo tramite importatori e distributori locali. Una presenza diretta (società, showroom o agenti) diventa utile quando il canale è validato e i volumi la giustificano. La struttura giusta dipende dal settore e dalla strategia di canale."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["tri-state"].en,
            // §4bis.1
            h1: "Opening in the Tri-State area",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Open a US sales channel, production site, commercial office, event or contract job in the Tri-State area: New York, New Jersey and Connecticut.",
            why: [
                // /mercati/new-york, elenco «Perché New York» n. 2
                "America's capital of fashion, design and media: from the Garment District showrooms to the luxury windows of Fifth and Madison Avenue, it is the decisive proving ground for fashion, furniture and lifestyle brands.",
                // /mercati/new-york, elenco «Perché New York» n. 3
                "A leading market for Italian food and wine: the Tri-State area is among the largest US markets for Italian wine and specialty foods, and the United States is the top destination for Italian olive oil.",
                // /mercati/new-york, elenco «Perché New York» n. 4
                "First-class logistics hub: the Port of New York and New Jersey is the largest on the East Coast, while JFK, Newark and LaGuardia form the nation's leading international air gateway.",
                // /mercati/new-york, elenco «Perché New York» n. 5
                "A deep-rooted Italian-American community and the Italy-America Chamber of Commerce (IACC, founded in 1887), headquartered in Midtown Manhattan: an established network of relationships, buyers and partners.",
            ],
            zones: [
                // /mercati/new-york, elenco «Aree di Intervento» n. 1
                { name: "Manhattan", note: "The heart of finance, fashion, luxury retail and hospitality: the address of choice for premium positioning and showrooms." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 2
                { name: "Brooklyn & Queens", note: "Creative and productive boroughs, emerging food and design districts, strong demand for authentic, artisanal products." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 3
                { name: "Northern New Jersey", note: "Bergen and Hudson County (Jersey City, Newark): a logistics and distribution hub close to the port and food & beverage importers." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 4
                { name: "Long Island", note: "Nassau and Suffolk County: an affluent suburban market with specialty retail and a high-end HoReCa channel." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 5
                { name: "Westchester", note: "A high-income residential county north of the city, ideal for luxury goods, furniture and premium gourmet." },
                // /mercati/new-york, elenco «Aree di Intervento» n. 6
                { name: "Fairfield County (CT)", note: "The Connecticut extension of the metro area: affluent clientele and home to numerous companies and family offices." },
            ],
            faqs: [
                // /mercati/new-york, FAQ n. 1
                ["How do I find a distributor or importer in New York?", "Start with a targeted shortlist: in the New York metro, food & beverage importers cluster in Northern New Jersey near the Port of New York and New Jersey, while fashion and design run through Manhattan showrooms and buyers. The Italy-America Chamber of Commerce (IACC) accelerates qualified introductions."],
                // /mercati/new-york, FAQ n. 2
                ["Which trade shows matter for Italian brands in New York?", "The key shows run at the Javits Center: the Summer Fancy Food Show for food, ICFF for design and furniture, NY NOW for lifestyle, plus New York Fashion Week for fashion. In New York, prepared B2B meetings around the show matter more than the booth itself."],
                // /mercati/new-york, FAQ n. 4
                ["Do I need a US company to sell in New York?", "Not necessarily at the start: in New York you can begin by selling through local importers and distributors. A direct presence (an entity, showroom or agents) becomes worthwhile once your channel is validated and volumes justify it. The right structure depends on your sector and channel strategy."],
            ],
        },
    },
    "nevada": {
        id: "nevada",
        paths: pathsOf("nevada"),
        heroImage: null,
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","productionSite","commercialOffice","events","pmContractFurniture"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "sectors",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["nevada"].it,
            // §4bis.1
            h1: "Aprire in Nevada",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Apri un canale di vendita, una sede produttiva, un ufficio, un evento o una commessa contract in Nevada: Las Vegas, hospitality, food & beverage, fiere.",
            why: [
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 2, con la sostituzione di §4ter.1 riga 2
                "Oltre 200 hotel di lusso, tra cui grandi gruppi di resort e casinò che acquistano food & beverage, amenities, design e arredi",
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 4
                "Hub per fiere di settore: CES, NAB Show, MAGIC, ConExpo. Da qui si raggiunge tutto il mercato USA.",
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 3
                "Il Nevada non ha imposta statale sul reddito: un vantaggio fiscale per le strutture societarie.",
            ],
            zones: [
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 1
                { name: "Hospitality & Hotel", note: "Fornitura F&B, amenities, design e arredi per i grandi resort del Strip" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 2
                { name: "Food & Beverage", note: "Import vini, olio, pasta, salumi: forte domanda dai ristoranti di lusso" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 3, con la sostituzione di §4ter.1 riga 4
                { name: "Luxury Retail", note: "The Strip: negozi principali di grandi case di moda di lusso internazionali. Aperture punti vendita e distributori" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 4
                { name: "Fiere & Convention", note: "CES, NAB, MAGIC: accesso diretto a buyer da tutto il mercato USA" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 5
                { name: "Real Estate & Design", note: "Crescita residenziale intorno a Las Vegas: mercato arredamento premium" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 6
                { name: "Entertainment Tech", note: "Tecnologie per spettacolo, media, realtà virtuale: settore in espansione" },
            ],
            faqs: [
                // /mercati/las-vegas, FAQ n. 2, frase 1
                ["Le fiere di Las Vegas convengono a un'azienda italiana?", "Sì: Las Vegas ospita CES, NAB Show, MAGIC e ConExpo, fiere che danno accesso diretto a buyer da tutto il mercato USA, non solo dal Nevada."],
                // /mercati/las-vegas, FAQ n. 3
                ["Quali settori italiani funzionano meglio a Las Vegas?", "A Las Vegas funzionano soprattutto food & beverage premium (vini, olio, pasta e salumi richiesti da oltre 15.000 ristoranti), hospitality, luxury retail sul Strip, arredo e design legati alla crescita residenziale, ed entertainment tech. La domanda di Made in Italy arriva sia dai resort sia dal retail."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["nevada"].en,
            // §4bis.1
            h1: "Opening in Nevada",
            // Meta description §4bis.1 senza la frase finale (riga di §4bis.2, punto 1)
            sub: "Open a US sales channel, production site, commercial office, event or contract job in Nevada: Las Vegas, hospitality, food and beverage, trade shows.",
            why: [
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 2, con la sostituzione di §4ter.1 riga 2
                "Over 200 luxury hotels, including major resort and casino groups that buy food and beverage, amenities, design and furnishings",
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 4
                "Trade show hub: CES, NAB Show, MAGIC, ConExpo. A gateway to the whole US market.",
                // /mercati/las-vegas, elenco «Perché Las Vegas & Nevada» n. 3
                "Nevada has no state income tax, a tax advantage for corporate structures.",
            ],
            zones: [
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 1
                { name: "Hospitality & Hotel", note: "F&B supply, amenities, design and furnishings for major Strip resorts" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 2
                { name: "Food & Beverage", note: "Wine, olive oil, pasta, cold cuts import: strong demand from luxury restaurants" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 3, con la sostituzione di §4ter.1 riga 4
                { name: "Luxury Retail", note: "The Strip: flagship stores of major international luxury fashion houses. Retail openings and distributors" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 4
                { name: "Trade Shows & Conventions", note: "CES, NAB, MAGIC: direct access to buyers from across the US" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 5
                { name: "Real Estate & Design", note: "Residential growth around Las Vegas: premium furnishing market" },
                // /mercati/las-vegas, elenco «Opportunità per Settore» n. 6
                { name: "Entertainment Tech", note: "Technologies for entertainment, media, virtual reality: expanding sector" },
            ],
            faqs: [
                // /mercati/las-vegas, FAQ n. 2, frase 1
                ["Are Las Vegas trade shows worth it for an Italian company?", "Yes: Las Vegas hosts CES, NAB Show, MAGIC and ConExpo, trade shows that offer direct access to buyers from across the entire US market, not just Nevada."],
                // /mercati/las-vegas, FAQ n. 3
                ["Which Italian sectors work best in Las Vegas?", "Premium food & beverage leads in Las Vegas (wine, olive oil, pasta and cured meats for 15,000+ restaurants), followed by hospitality supply, luxury retail on the Strip, furnishings and design tied to residential growth, and entertainment tech. Demand for Made in Italy comes from both resorts and retail."],
            ],
        },
    },
    "caribbean": {
        id: "caribbean",
        paths: pathsOf("caribbean"),
        // Design fase 1 (P0.1): veduta scura al tramonto al posto di caraibi.jpg
        // (mare e cielo chiari: titolo a 1,8:1 a 390). Crediti in SKILLS_USED.md.
        heroImage: "/images/heroes/caraibi-tramonto.jpg",
        // Pagine servizio mostrate (id di servicePageData.js).
        services: ["salesChannel","commercialOffice","events"],
        // Titolo della sezione zone: chiave di t.markets.page.
        zonesLabel: "zones",
        it: {
            // title e description (§4bis.1)
            ...marketAreaMeta["caribbean"].it,
            // Fase 4 (testi di Marketing del 14/12/2026, punto 5): H1 corto,
            // sottotitolo, «Perché quest'area», una nota per paese e 3 FAQ,
            // alla lettera. Fonti nel file di Marketing (PortMiami, USTR, 19 CFR
            // 101.1). Nelle note per paese la prima lettera è maiuscola perché
            // il nome del paese fa da titolo (nel file: «Paese: nota»).
            h1: "Area Caraibi",
            sub: "Repubblica Dominicana, Costa Rica, Porto Rico e Messico (Yucatán, Cancún). Per aziende italiane ed europee che vogliono aprire un canale di vendita, un ufficio commerciale o un evento. Abbiamo già lavorato lì per clienti specifici.",
            why: [
                "Si parte da Miami. Nell'anno fiscale 2025 la Repubblica Dominicana è stata il primo partner di PortMiami per valore delle merci importate (4,29 miliardi di dollari) e per container esportati (35.620 TEU). Fonte: PortMiami, Overall Statistics 2025 (miamidade.gov), letto il 14/12/2026.",
                "Quattro paesi, non un mercato. Dazi, origine dei prodotti e fisco cambiano da paese a paese, e non li trattiamo come se fossero uguali.",
                "Qui lavoriamo su tre cose: un canale di vendita, un ufficio commerciale, un evento. Il resto si decide dopo.",
            ],
            zones: [
                { name: "Repubblica Dominicana", note: "Parte del CAFTA-DR, l'accordo di libero scambio con gli Stati Uniti. Le regole su origine e dazi dipendono dal prodotto e si verificano prima di fissare i prezzi." },
                { name: "Costa Rica", note: "Fa parte del CAFTA-DR come la Repubblica Dominicana. Stesso metodo: prima le regole del prodotto, poi i prezzi." },
                { name: "Porto Rico", note: "Per le dogane è parte del territorio degli Stati Uniti. Fisco, licenze e requisiti locali vanno verificati con un professionista del posto." },
                { name: "Messico (Yucatán, Cancún)", note: "Ha con gli Stati Uniti l'accordo USMCA, con regole diverse dal CAFTA-DR. Lo stato attuale dell'accordo si verifica prima di impostare prezzi e origine." },
            ],
            faqs: [
                ["Perché Caraibi e Messico nello stesso gruppo?", "Si servono da Miami e spesso si valutano insieme. Ma non sono un mercato unico: regole commerciali, fisco e canali cambiano da paese a paese, e le trattiamo una per una."],
                ["Porto Rico conta come mercato USA?", "Per le dogane sì: fa parte del territorio doganale degli Stati Uniti. Per fisco, licenze e requisiti locali serve un professionista del posto. Noi coordiniamo e ve lo indichiamo."],
                ["Che cosa possiamo fare in quest'area?", "Impostare un canale di vendita, aprire un ufficio commerciale, organizzare un evento. Abbiamo già lavorato nell'area per clienti specifici."],
            ],
        },
        en: {
            // title e description (§4bis.1)
            ...marketAreaMeta["caribbean"].en,
            // Fase 4 (testi di Marketing del 14/12/2026, punto 5), alla lettera.
            h1: "Caribbean area",
            sub: "Dominican Republic, Costa Rica, Puerto Rico and Mexico (Yucatán, Cancún). For Italian and European companies that want to open a sales channel, a commercial office or an event. We have already worked there for specific clients.",
            why: [
                "It starts from Miami. In fiscal year 2025 the Dominican Republic was PortMiami's top trade partner by value of imported goods (USD 4.29 billion) and by exported containers (35,620 TEU). Source: PortMiami, Overall Statistics 2025 (miamidade.gov), read on 14/12/2026.",
                "Four countries, not one market. Duties, product origin and tax change from country to country, and we do not treat them as if they were the same.",
                "Here we work on three things: a sales channel, a commercial office, an event. The rest comes later.",
            ],
            zones: [
                { name: "Dominican Republic", note: "Part of CAFTA-DR, the free trade agreement with the United States. Origin and duty rules depend on the product, so we check them before setting prices." },
                { name: "Costa Rica", note: "Also part of CAFTA-DR. Same method: product rules first, prices second." },
                { name: "Puerto Rico", note: "For customs purposes it is part of US territory. Tax, licences and local requirements need a local professional." },
                { name: "Mexico (Yucatán, Cancún)", note: "Has the USMCA agreement with the United States, with rules different from CAFTA-DR. We check the agreement's current status before setting prices and origin." },
            ],
            faqs: [
                ["Why group the Caribbean and Mexico together?", "They are served from Miami and often assessed together. But they are not one market: trade rules, tax and channels change from country to country, and we handle them one by one."],
                ["Does Puerto Rico count as a US market?", "For customs, yes: it is part of the US customs territory. For tax, licences and local requirements you need a local professional. We coordinate and point you to one."],
                ["What can we do in this area?", "Set up a sales channel, open a commercial office, organize an event. We have already worked in the area for specific clients."],
            ],
        },
    },
};

/**
 * JSON-LD della pagina area: Service + FAQPage (se ci sono FAQ) +
 * BreadcrumbList (Home → pagina). Usato sia dalla pagina React sia dall'HTML
 * statico (scripts/generate_seo_html.mjs), così i due non divergono.
 * `t` è il dizionario della lingua (translations[lang]).
 */
export function buildMarketAreaJsonLd(id, lang, t) {
    const page = marketAreaPages[id];
    const content = page[lang];
    const pageUrl = `${SITE_URL}${page.paths[lang]}`;
    const faqNode = content.faqs.length
        ? [{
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
        }]
        : [];

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                '@id': `${pageUrl}#service`,
                name: content.h1,
                description: content.description,
                serviceType: content.h1,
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
            ...faqNode,
            {
                '@type': 'BreadcrumbList',
                '@id': `${pageUrl}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE_URL}${langPath('/', lang)}` },
                    { '@type': 'ListItem', position: 2, name: content.h1, item: pageUrl },
                ],
            },
        ],
    };
}
