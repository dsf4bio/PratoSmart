/* ==================================================================
   ✏️ PRATOSMART — CATALOGO E CONFIGURAZIONE
   Questo è l'UNICO file da modificare per prodotti, link e dati del sito.
   Tutte le pagine (home e guide) leggono i prodotti da qui:
   tabella "Le migliori scelte", quiz, carosello e schede si aggiornano da sole.
   ================================================================== */
'use strict';

/* ================================================================
   1. PRODOTTI
   ----------------------------------------------------------------
   Per ogni prodotto:

   - id           → codice unico, senza spazi (es. "navimow-i105e")
   - title        → nome mostrato. USA MARCA E MODELLO VERI
                    (es. "Segway Navimow i105E"): è ciò che la gente cerca su Google.
   - category     → una delle categorie in CATEGORIES (più in basso).
                    Decide in quali guide compare il prodotto:
                      "Giardini piccoli"       → guida piccoli giardini
                      "Giardini medi"          → guida giardini medi
                      "Giardini grandi"        → guida giardini grandi
                      "Senza filo perimetrale" → guida robot senza filo
                      "Accessori"              → guide installazione e manutenzione
   - badge        → etichetta in evidenza (es. "Miglior scelta"). Se la compili,
                    il prodotto entra nella tabella "Le migliori scelte".
                    Lascia "" per non metterlo in tabella.
   - budget       → fascia di spesa: "base", "medio" oppure "alto".
                    Serve al quiz e alla guida "Quanto costa".
                    NON scrivere prezzi: Amazon non lo consente senza le sue API.
   - specs        → dati dichiarati dal produttore (copiali dalla scheda Amazon):
        area         superficie massima in m², solo il numero (es. 600)
        slope        pendenza massima in %, solo il numero (es. 45)
        navigation   tipo di installazione (es. "Filo perimetrale", "GPS RTK senza filo")
        connectivity app e connessione (es. "Wi-Fi + Bluetooth")
        noise        rumore in dB, solo il numero (es. 58)
        cutHeight    altezza di taglio (es. "20–60 mm")
      Lascia null o "" i dati che non conosci: non vengono mostrati.
      Superficie e pendenza rendono il quiz molto più preciso.
   - accessoryType → per accessori: "garage", "lame" o "filo".
   - tags         → parole chiave facoltative per comparire in guide specifiche:
                      "pendenza" → compare nella guida ai terreni in pendenza
   - description  → descrizione (toni prudenti). Nella scheda se ne vedono le prime
                    righe: il resto si apre con "Scopri di più".
   - benefits     → 2 o 3 caratteristiche
   title, description e benefits vanno inseriti e verificati manualmente:
   il solo affiliateUrl non importa i contenuti dalla pagina Amazon.
   - idealFor     → "Ideale se…": 1–3 situazioni in cui è una buona scelta
   - notFor       → "Lascia perdere se…": 1–2 limiti onesti (aumentano la fiducia)
   - affiliateUrl → link affiliato completo oppure URL HTTPS https://link.amazon/...
   - imageUrl     → UNA sola foto reale, preferibilmente fornita da Amazon/SiteStripe.
                    Lascia il placeholder se non ce l'hai: non verrà mostrata una foto falsa.

   I dati qui sotto sono ESEMPI: sostituiscili con i robot reali e verifica
   che testi e dati corrispondano al modello scelto.
   L'ordine dell'elenco è l'ordine in cui i prodotti compaiono nelle pagine.
   ================================================================ */
const products = [
  {
    id: "robot-compatto-piccoli",
    title: "YARDCARE L3 – Robot Tagliaerba Automatico con Applicazione Smartphone, Stazione di Ricarica e Programmazione del Taglio per Giardini fino a 300 m².",
    category: "Giardini piccoli",
    badge: "Fino a 300 m²",
    budget: "",
    specs: { area: 300, slope: null, navigation: "Filo perimetrale", connectivity: "App", noise: null, cutHeight: "" },
    tags: [],
    description: "Robot automatico per prati fino a 300 m², con filo perimetrale e base di ricarica. Programma gli orari e controlla il taglio tramite app.",
    benefits: ["Fino a 300 m²", "Programmazione da app", "Rientro automatico"],
    idealFor: ["Hai un prato fino a 300 m²", "Vuoi programmare il taglio da app"],
    notFor: ["Non vuoi installare il filo perimetrale"],
    affiliateUrl: "https://link.amazon/B06OFkq4U",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61lvKbNm3LL._AC_SL1500_.jpg"
  },
  {
    id: "robot-app-piccoli",
    title: "Robot tagliaerba con app per giardini piccoli",
    category: "Giardini piccoli",
    badge: "",
    budget: "base",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: [],
    description: "Si controlla dallo smartphone: avvio, pausa e orari di taglio a portata di app. Una soluzione semplice per chi vuole gestire il prato anche quando non è a casa.",
    benefits: ["Controllo da app", "Altezza di taglio regolabile", "Avvisi sullo stato del robot"],
    idealFor: ["Vuoi gestire tutto dallo smartphone", "Il prato è piccolo"],
    notFor: ["Il Wi-Fi non arriva in giardino"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-silenzioso-piccoli",
    title: "Robot tagliaerba per giardini cittadini",
    category: "Giardini piccoli",
    badge: "",
    budget: "base",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: [],
    description: "Pensato per i giardini vicini alle abitazioni: controlla nella scheda il livello sonoro dichiarato dal produttore per scegliere un modello discreto.",
    benefits: ["Adatto a spazi contenuti", "Funzionamento programmabile", "Lame facili da sostituire"],
    idealFor: ["Hai vicini di casa a pochi metri", "Vuoi un robot discreto"],
    notFor: ["Il terreno ha forti pendenze"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-wifi-medi",
    title: "eufy E15 – Robot Tagliaerba Senza Filo Perimetrale, TrueVision, Navigazione Intelligente AI e Mappatura Automatica per Giardini fino a 800 m².",
    category: "Giardini medi",
    badge: "Fino a 800 m² · senza filo",
    budget: "",
    specs: { area: 800, slope: null, navigation: "Visione AI, senza filo", connectivity: "App", noise: null, cutHeight: "" },
    tags: [],
    description: "Robot senza filo perimetrale per giardini fino a 800 m², con mappatura automatica e navigazione basata su telecamere. Rileva gli ostacoli e si gestisce tramite app.",
    benefits: ["Mappatura automatica", "Navigazione con telecamere", "Monitoraggio GPS"],
    idealFor: ["Hai un prato fino a 800 m²", "Vuoi evitare filo e stazione RTK"],
    notFor: [],
    affiliateUrl: "https://link.amazon/B0ikXJR1o",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61Cveq93u+L._AC_SL1500_.jpg"
  },
  {
    id: "robot-pendenze-medi",
    title: "Robot tagliaerba per terreni in pendenza",
    category: "Giardini medi",
    badge: "",
    budget: "medio",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    description: "Per giardini con salite e dislivelli: verifica nella scheda la pendenza massima supportata e confrontala con quella del tuo prato.",
    benefits: ["Ruote con buona aderenza", "Pensato per terreni non piani", "Programmazione da app o da pannello"],
    idealFor: ["Il giardino ha salite e dislivelli"],
    notFor: ["Il prato è in piano: puoi spendere meno"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-sensore-pioggia-medi",
    title: "Robot tagliaerba con sensore pioggia",
    category: "Giardini medi",
    badge: "",
    budget: "medio",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: [],
    description: "Quando inizia a piovere torna alla base e riprende il lavoro più tardi: utile per proteggere il prato e il robot nei giorni di maltempo.",
    benefits: ["Sensore pioggia", "Rientro automatico alla base", "Taglio regolare durante la stagione"],
    idealFor: ["Vivi in una zona piovosa", "Vuoi un robot che si gestisca da solo"],
    notFor: ["Ti serve gestire più zone separate"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-grandi-superfici",
    title: "Robot tagliaerba per grandi superfici",
    category: "Giardini grandi",
    badge: "",
    budget: "alto",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: [],
    description: "Pensato per prati ampi: confronta nella scheda la superficie massima dichiarata, l'autonomia della batteria e i tempi di ricarica.",
    benefits: ["Adatto a superfici estese", "Batteria pensata per sessioni lunghe", "Gestione di più zone"],
    idealFor: ["Hai un prato molto ampio"],
    notFor: ["Il giardino è piccolo: paghi capacità che non usi"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-4wd-grandi",
    title: "Robot tagliaerba a trazione integrale (4WD)",
    category: "Giardini grandi",
    badge: "Per pendenze impegnative",
    budget: "alto",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    description: "La trazione su quattro ruote aiuta su terreni irregolari e pendenze impegnative. Una scelta da valutare per giardini grandi e articolati.",
    benefits: ["Trazione integrale", "Pensato per terreni irregolari", "Struttura robusta"],
    idealFor: ["Il terreno è irregolare o molto in pendenza", "Il giardino è grande e articolato"],
    notFor: ["Il prato è piccolo e in piano"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "robot-multizona-grandi",
    title: "MOVA LiDAX Ultra 1600 Robot Tagliaerba",
    category: "Giardini grandi",
    badge: "",
    budget: "",
    specs: { area: null, slope: null, navigation: "", connectivity: "", noise: null, cutHeight: "" },
    tags: [],
    description: "Per giardini divisi in più aree, ad esempio davanti e dietro casa: dall'app puoi definire le zone e decidere quando tagliare ciascuna.",
    benefits: ["Gestione di più zone di taglio", "Programmazione per singola area", "Controllo da app"],
    idealFor: ["Il giardino è diviso in più aree"],
    notFor: ["Hai un unico prato piccolo"],
    affiliateUrl: "https://link.amazon/B00nYl84I",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71sWxe7oszL._AC_SL1500_.jpg"
  },
  {
    id: "robot-rtk-senza-filo",
    title: "Segway Navimow i105E – Robot Tagliaerba Senza Filo Perimetrale, 500 m², RTK + Vision, Mappatura Automatica e Intelligenza Artificiale.",
    category: "Giardini piccoli",
    badge: "Fino a 500 m² · RTK + Vision",
    budget: "",
    specs: { area: 500, slope: 30, navigation: "RTK + Vision, senza filo", connectivity: "App", noise: 58, cutHeight: "" },
    tags: ["pendenza"],
    description: "Robot senza filo perimetrale per prati fino a 500 m², con navigazione RTK e telecamera VisionFence. Mappa il giardino e riconosce gli ostacoli tramite app.",
    benefits: ["Mappatura automatica", "RTK + VisionFence", "Fino a 30% di pendenza"],
    idealFor: ["Hai un prato fino a 500 m²", "Vuoi fare a meno del filo perimetrale"],
    notFor: ["Il prato supera i 500 m²"],
    affiliateUrl: "https://link.amazon/B09MhSAL8",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61qDG0DCUWL._AC_SL1500_.jpg"
  },
  {
    id: "robot-visione-senza-filo",
    title: "MOVA LiDAX Ultra 1200 – Robot Tagliaerba Senza Filo Perimetrale, LiDAR 3D a 360°, Visione AI e Mappatura Automatica.",
    category: "Giardini medi",
    badge: "Fino a 1.200 m² · LiDAR",
    budget: "",
    specs: { area: 1200, slope: 45, navigation: "LiDAR 3D + Visione AI, senza filo", connectivity: "App", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    description: "Robot senza filo perimetrale per giardini fino a 1.200 m², con LiDAR 3D a 360° e visione AI. Mappa automaticamente il prato e riconosce gli ostacoli.",
    benefits: ["LiDAR 3D a 360°", "Mappatura automatica", "Pendenze fino al 45%"],
    idealFor: ["Hai un prato fino a 1.200 m²", "Vuoi evitare filo e stazione RTK"],
    notFor: ["Il prato supera i 1.200 m²"],
    affiliateUrl: "https://link.amazon/B03o3vhgk",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71sWxe7oszL._AC_SL1500_.jpg"
  },
  {
    id: "robot-mappatura-senza-filo",
    title: "DREAME A2 1200 – Robot Tagliaerba Intelligente Senza Filo Perimetrale, LiDAR 3D a 360°, Telecamera AI e Mappatura Automatica.",
    category: "Giardini medi",
    badge: "Fino a 1.200 m² · LiDAR + AI",
    budget: "",
    specs: { area: 1200, slope: 50, navigation: "LiDAR 3D + Telecamera AI, senza filo", connectivity: "App", noise: null, cutHeight: "30–70 mm" },
    tags: ["pendenza"],
    description: "Robot per giardini fino a 1.200 m², con LiDAR 3D e telecamera AI per mappare il prato senza filo perimetrale. Gestisce zone e altezza di taglio tramite app.",
    benefits: ["LiDAR 3D a 360°", "Gestione multi-zona", "Taglio regolabile da app"],
    idealFor: ["Hai un prato fino a 1.200 m²", "Vuoi mappatura e gestione da app"],
    notFor: ["Il prato supera i 1.200 m²"],
    affiliateUrl: "https://link.amazon/B02XmFz4C",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71X2osZMNgL._AC_SL1500_.jpg"
  },
  {
    id: "garage-robot",
    title: "Garage con tetto per robot tagliaerba",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Copertura da installare sopra la base di ricarica. Prima dell'acquisto verifica misure, montaggio e compatibilità con robot e base.",
    benefits: ["Copertura per la base", "Montaggio da verificare", "Controlla la compatibilità"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "lame-ricambio",
    title: "Set di lame standard per robot tagliaerba",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Lame di ricambio per la manutenzione periodica del robot. Controlla forma, fori e compatibilità indicata nella scheda prima di ordinarle.",
    benefits: ["Ricambio standard", "Verifica fori e misura", "Compatibilità da controllare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "kit-filo-perimetrale",
    title: "Filo perimetrale standard per robot tagliaerba",
    category: "Accessori",
    accessoryType: "filo",
    badge: "",
    tags: [],
    description: "Cavo per delimitare o ampliare l'area di lavoro dei robot con filo perimetrale. Verifica diametro, lunghezza e compatibilità con la centralina.",
    benefits: ["Perimetro o ampliamento", "Verifica il diametro", "Compatibilità da controllare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "garage-tetto-apribile",
    title: "Garage per robot tagliaerba con tetto apribile",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Copertura con tetto apribile per facilitare l'accesso al robot e alla base. Verifica ingombri, apertura e compatibilità con il tuo modello.",
    benefits: ["Tetto apribile", "Accesso alla base", "Misure da verificare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "garage-protezioni-laterali",
    title: "Garage per robot tagliaerba con protezioni laterali",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Struttura copri-base con protezioni laterali. Controlla dimensioni, ventilazione e istruzioni di installazione prima dell'acquisto.",
    benefits: ["Protezioni laterali", "Copertura della base", "Misure da verificare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "garage-legno",
    title: "Garage in legno per robot tagliaerba",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Copertura in legno da abbinare alla base di ricarica. Verifica trattamento per esterni, dimensioni e compatibilità con il robot.",
    benefits: ["Struttura in legno", "Stile da giardino", "Trattamento da verificare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "lame-rinforzate",
    title: "Set di lame rinforzate per robot tagliaerba",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Ricambi proposti come versione rinforzata. Verifica materiale, dimensioni, viti incluse e compatibilità con marca e modello del robot.",
    benefits: ["Versione rinforzata", "Controlla le viti", "Compatibilità da verificare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "lame-con-viti",
    title: "Set di lame con viti per robot tagliaerba",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Set di ricambio che può includere le viti di fissaggio: controlla il contenuto della confezione e la compatibilità prima dell'acquisto.",
    benefits: ["Lame e viti", "Contenuto da verificare", "Compatibilità da controllare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "disco-lame",
    title: "Disco portalame di ricambio per robot tagliaerba",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Disco portalame di ricambio per i modelli che utilizzano questo componente. Verifica forma, attacco e compatibilità specifica.",
    benefits: ["Disco portalame", "Controlla l'attacco", "Per modelli compatibili"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "filo-perimetrale-rinforzato",
    title: "Filo perimetrale rinforzato per robot tagliaerba",
    category: "Accessori",
    accessoryType: "filo",
    badge: "",
    tags: [],
    description: "Cavo perimetrale presentato come versione rinforzata. Controlla sezione, lunghezza e compatibilità con il tuo robot prima della posa.",
    benefits: ["Versione rinforzata", "Sezione da verificare", "Compatibilità da controllare"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  },
  {
    id: "filo-perimetrale-kit-riparazione",
    title: "Kit di riparazione e giunzione per filo perimetrale",
    category: "Accessori",
    accessoryType: "filo",
    badge: "",
    tags: [],
    description: "Kit per riparare o collegare tratti di filo perimetrale. Verifica il tipo di connettore richiesto dalla centralina e il contenuto della confezione.",
    benefits: ["Riparazione del cavo", "Giunzioni da verificare", "Compatibilità centralina"],
    affiliateUrl: "INSERISCI_LINK_AMAZON_CON_TAG_pratosmart-21",
    imageUrl: "INSERISCI_URL_IMMAGINE"
  }
];

/* ================================================================
   2. CONFIGURAZIONE DEL SITO
   ================================================================ */
const SITE_CONFIG = {
  // Dati del titolare per privacy e cookie policy (obbligatori per il GDPR)
  ownerName: "",                     // es. "Mario Rossi (PratoSmart)"
  ownerEmail: "",                    // es. "pratosmart.privacy@gmail.com"
  policyUpdated: "26 ottobre 2026",  // data dell'ultimo aggiornamento delle informative
  cookieNoticeVersion: "2026-10-26", // cambiala se modifichi l'avviso: il banner ricomparirà a tutti

  // Data mostrata sopra il catalogo: aggiornala quando cambi i prodotti
  catalogUpdated: "14 dicembre 2026",

  // Riquadro "Chi cura PratoSmart": compare solo se compili authorName
  authorName: "",                    // es. "Mario Rossi"
  authorBio: "",                     // es. "Ho un giardino di 800 m² in collina e uso un robot tagliaerba dal 2021."

  // Messaggio stagionale nella barra in alto, mostrato solo tra start e end (formato AAAA-MM-GG).
  // Usa date reali: niente finti conti alla rovescia, vietati dal Programma Affiliazione.
  seasonal: {
    start: "2026-11-01",
    end: "2026-12-01",
    text: "Black Friday 2026",
    linkText: "come riconoscere le offerte vere sui robot tagliaerba",
    href: "robot-tagliaerba-black-friday.html"
  }
};

/* ================================================================
   3. CATEGORIE
   "label" deve coincidere con il campo "category" dei prodotti.
   "tint" è il colore del segnaposto quando manca la foto.
   ================================================================ */
const CATEGORIES = [
  { label: "Giardini piccoli",       tint: "#DCEFD2" },
  { label: "Giardini medi",          tint: "#C9E6BB" },
  { label: "Giardini grandi",        tint: "#B5DCA3" },
  { label: "Senza filo perimetrale", tint: "#D6ECF5" },
  { label: "Accessori",              tint: "#FBEBC2" }
];

/* ================================================================
   4. DOMANDE DEL QUIZ (in home)
   Puoi cambiare i testi. Non cambiare "key" e "value":
   servono a calcolare i consigli.
   ================================================================ */
const QUIZ = [
  {
    key: "area",
    question: "Quanto è grande il tuo prato?",
    hint: "Non lo sai? Moltiplica lunghezza per larghezza in metri: basta una stima.",
    options: [
      { label: "Fino a 500 m²", value: 500 },
      { label: "Da 500 a 1.500 m²", value: 1500 },
      { label: "Da 1.500 a 3.000 m²", value: 3000 },
      { label: "Oltre 3.000 m²", value: 5000 }
    ]
  },
  {
    key: "slope",
    question: "Il terreno è in pendenza?",
    hint: "Una pendenza del 25% significa salire di 25 cm ogni metro.",
    options: [
      { label: "Quasi in piano", value: 10 },
      { label: "Qualche salita leggera", value: 25 },
      { label: "Salite impegnative", value: 45 }
    ]
  },
  {
    key: "wire",
    question: "Vuoi evitare il filo perimetrale?",
    hint: "Senza filo non devi posare un cavo lungo i bordi del prato.",
    options: [
      { label: "Sì, niente filo", value: "no-wire" },
      { label: "Il filo va bene", value: "wire" },
      { label: "Non so, consigliami tu", value: "any" }
    ]
  },
  {
    key: "budget",
    question: "Che fascia di spesa hai in mente?",
    hint: "I prezzi aggiornati sono solo su Amazon.it: qui ragioniamo per fasce.",
    options: [
      { label: "Contenuta", value: "base" },
      { label: "Media", value: "medio" },
      { label: "Alta, voglio il massimo", value: "alto" },
      { label: "Indifferente", value: "any" }
    ]
  }
];
