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
   - asin         → ASIN Amazon reale, facoltativo quando è verificabile
   - title        → nome mostrato. USA MARCA E MODELLO VERI
                    (es. "Segway Navimow i105E"): è ciò che la gente cerca su Google.
   - pickTitle    → nome breve facoltativo per la selezione in homepage.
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
    pickTitle: "YARDCARE L3",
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
    title: "Robot tosaerba telecomandato 4x4, Smart Mower ibrido olio-elettrico, fino a 600 m²",
    category: "Giardini piccoli",
    badge: "Fino a 600 m²",
    budget: "alto",
    specs: { area: 600, slope: null, navigation: "Telecomando 4x4", connectivity: "Telecomando", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    asin: "B0HF8Y3Q28",
    description: "Robot tosaerba telecomandato 4x4 per diserbo e bonifica di giardini fino a 600 m². Ibrido olio-elettrico: la marcia è alimentata dalla batteria, mentre la lama è azionata dal motore a benzina.",
    benefits: ["Trazione integrale 4x4", "Sistema ibrido olio-elettrico", "Telecomando e ostacoli"],
    idealFor: ["Hai un prato o un terreno fino a 600 m²", "Ti serve una macchina per diserbo e bonifica"],
    notFor: ["Cerchi un robot autonomo senza telecomando"],
    affiliateUrl: "https://link.amazon/B0abfkdim",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51JYppD6iNL._AC_SL1001_.jpg"
  },
  {
    id: "robot-silenzioso-piccoli",
    title: "Tosaerba robotizzato automatico senza filo RTK+TOF+Vision, fino a 3.000 m²",
    category: "Giardini grandi",
    badge: "Fino a 3.000 m²",
    budget: "",
    specs: { area: 3000, slope: 45, navigation: "RTK + TOF + Visione, senza filo", connectivity: "App", noise: 67, cutHeight: "20–89 mm" },
    tags: ["pendenza"],
    asin: "B0GY57G3DV",
    description: "Robot tagliaerba automatico per superfici dichiarate fino a 3.000 m², con mappatura assistita da AI e confini virtuali. Naviga con RTK, TOF e visione, gestisce più zone dall'app e ritorna alla base quando la batteria è scarica.",
    benefits: ["Superficie dichiarata 3.000 m²", "Pendenze fino al 45%", "Mappatura AI e controllo app"],
    idealFor: ["Hai un giardino fino a 3.000 m²", "Vuoi senza filo e gestione multizona"],
    notFor: ["Hai bisogno di confermare il modello nella scheda ufficiale"],
    affiliateUrl: "https://link.amazon/B01nJicHW",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61UGVltpKRL._AC_SL1500_.jpg"
  },
  {
    id: "robot-wifi-medi",
    title: "eufy E15 – Robot Tagliaerba Senza Filo Perimetrale, TrueVision, Navigazione Intelligente AI e Mappatura Automatica per Giardini fino a 800 m².",
    pickTitle: "eufy E15",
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
    title: "Robot tagliaerba GPS automatico N2000, fino a 6.000 m²",
    category: "Giardini grandi",
    badge: "N2000 · fino a 6.000 m²",
    budget: "",
    specs: { area: 6000, slope: 45, navigation: "GPS, senza filo", connectivity: "Wi-Fi + Bluetooth", noise: 67, cutHeight: "20–90 mm" },
    tags: ["pendenza"],
    asin: "B0HB4VG1QQ",
    description: "Robot tagliaerba GPS automatico N2000, con capacità dichiarata fino a 6.000 m². Mappa il prato, gestisce il taglio parallelo, rileva la pioggia e torna alla base per ricaricarsi.",
    benefits: ["Fino a 6.000 m²", "Pendenza fino al 45%", "GPS e ricarica automatica"],
    idealFor: ["Hai un giardino ampio fino a 6.000 m²", "Vuoi gestione GPS e da app"],
    notFor: ["Il prato supera la superficie massima dichiarata"],
    affiliateUrl: "https://link.amazon/B0bHsY9yV",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51d9jYgorHL._AC_SL1500_.jpg"
  },
  {
    id: "robot-sensore-pioggia-medi",
    title: "VARDEN VDR LM080 – Trinciaerba cingolata radiocomandata, 13 CV, taglio 80 cm",
    category: "Giardini grandi",
    badge: "Trinciaerba professionale",
    budget: "",
    specs: { area: null, slope: null, navigation: "Cingolata, radiocomando", connectivity: "Radiocomando", noise: null, cutHeight: "50–100 mm" },
    tags: ["pendenza"],
    asin: "B0HBXK2JYX",
    description: "Trinciaerba cingolata radiocomandata con motore Loncin 4 tempi da 452 cc e 13 CV, pensata per erba alta, sterpaglie e terreni impegnativi. Ha larghezza di taglio di 80 cm e altezza regolabile da 5 a 10 cm.",
    benefits: ["Motore Loncin 13 CV", "Cingoli e radiocomando", "Larghezza di taglio 80 cm"],
    idealFor: ["Devi gestire erba alta o terreni sconnessi", "Cerchi una macchina professionale radiocomandata"],
    notFor: ["Cerchi un robot autonomo per il prato di casa"],
    affiliateUrl: "https://link.amazon/B0f4r5wx9",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61flRt4UgxL._AC_SL1402_.jpg"
  },
  {
    id: "robot-grandi-superfici",
    title: "Segway Navimow X420 – Robot Tagliaerba AWD con Garage X, fino a 2.000 m²",
    pickTitle: "Segway Navimow X420",
    category: "Giardini grandi",
    badge: "Fino a 2.000 m²",
    budget: "",
    specs: { area: 2000, slope: 84, navigation: "Network RTK + Visione 360° + VIO", connectivity: "App", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    asin: "B0GQ9CF7KV",
    description: "Robot autonomo per giardini fino a 2.000 m², con trazione AWD Zero-Turn e sistema EFLS Network RTK, visione panoramica e VIO. Gestisce ostacoli e superfici irregolari; il bundle include il Garage X.",
    benefits: ["Trazione AWD Zero-Turn", "Pendenze fino all'84%", "Doppio disco con 12 lame"],
    idealFor: ["Hai un prato fino a 2.000 m²", "Cerchi trazione AWD e gestione ostacoli"],
    notFor: ["Il tuo prato è molto più piccolo"],
    affiliateUrl: "https://link.amazon/B05IuittC",
    imageUrl: "https://cdn.webshopapp.com/shops/210536/files/494007307/1652x1652x2/segway-navimow-x420-garage-2000m2.jpg"
  },
  {
    id: "robot-4wd-grandi",
    title: "AIWEIYA Robot Tosaerba Telecomandato 4x4 su Cingoli",
    category: "Giardini grandi",
    badge: "Terreni accidentati",
    budget: "",
    specs: { area: null, slope: 45, navigation: "Telecomando, trazione 4x4 cingoli", connectivity: "Telecomando", noise: null, cutHeight: "" },
    tags: ["pendenza"],
    asin: "B0G3ZMW75D",
    description: "Macchina telecomandata per terreni accidentati, scarpate, pascoli e vegetazione folta. Usata con trazione 4x4 su cingoli e sistema ibrido benzina-elettrico, non è un robot domestico autonomo.",
    benefits: ["Trazione 4x4 su cingoli", "Pendenze dichiarate fino a 45°", "Larghezza di taglio 55 cm"],
    idealFor: ["Hai terreni accidentati o incolti", "Serve una macchina telecomandata"],
    notFor: ["Cerchi un robot autonomo per prato domestico"],
    affiliateUrl: "https://link.amazon/B00UI0Glo",
    imageUrl: "https://m.media-amazon.com/images/I/81UDWmHLtyL._AC_SL1500_.jpg"
  },
  {
    id: "robot-multizona-grandi",
    title: "MAMMOTION LUBA mini 2 AWD 1500 – Robot Senza Filo con LiDAR e Garage Mini",
    pickTitle: "MAMMOTION LUBA mini 2 AWD",
    category: "Giardini medi",
    badge: "Fino a 1.500 m²",
    budget: "",
    specs: { area: 1500, slope: 80, navigation: "LiDAR 360° + NetRTK", connectivity: "App", noise: null, cutHeight: "" },
    tags: [],
    asin: "B0GZ4Y8545",
    description: "Robot senza filo perimetrale per superfici fino a 1.500 m², con LiDAR a 360°, NetRTK e doppia telecamera AI. Offre trazione AWD per terreni complessi e include Garage Mini e supporto di pulizia.",
    benefits: ["LiDAR 360° + NetRTK", "Pendenze fino all'80%", "Garage Mini incluso"],
    idealFor: ["Hai un prato fino a 1.500 m²", "Vuoi AWD e LiDAR senza filo"],
    notFor: ["Il tuo prato supera i 1.500 m²"],
    affiliateUrl: "https://link.amazon/B0i96KEId",
    imageUrl: "https://dk.mammotion.com/cdn/shop/files/DK_2.png?v=1777871356&width=400"
  },
  {
    id: "robot-rtk-senza-filo",
    title: "Segway Navimow i105E – Robot Tagliaerba Senza Filo Perimetrale, 500 m², RTK + Vision, Mappatura Automatica e Intelligenza Artificiale.",
    pickTitle: "Segway Navimow i105E",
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
    pickTitle: "MOVA LiDAX Ultra 1200",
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
    title: "KESSER – Tettoia universale per robot tagliaerba, con tetto in policarbonato",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Tettoia KESSER da 82 × 103 × 47 cm per robot e stazione di ricarica. Il tetto in policarbonato con protezione UV ripara da pioggia e piccola grandine; sono inclusi picchetti per il fissaggio sul prato.",
    benefits: ["Policarbonato con protezione UV", "Picchetti inclusi", "Set pulizia incluso"],
    affiliateUrl: "https://link.amazon/B01bhz3c2",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81MyTs13BfL._AC_SL1500_.jpg"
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
    id: "garage-ecovacs-goat",
    title: "Garage ECOVACS GOAT per O600, O800, O1200, A1600 e A3000",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Garage ECOVACS GOAT dichiarato compatibile con O600 RTK, O800 RTK, O1200 RTK/LiDAR Pro, A1600 RTK/LiDAR Pro e A3000 LiDAR/LiDAR Pro. Progettato per l'uso esterno, con struttura resistente agli agenti atmosferici e facile da installare e pulire.",
    benefits: ["Compatibile con modelli ECOVACS GOAT", "Struttura per esterni", "Installazione semplice"],
    affiliateUrl: "https://link.amazon/B00Eoo9dp",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71In2m9-reL._AC_SL1500_.jpg"
  },
  {
    id: "garage-protezioni-laterali",
    title: "Garage ECOVACS GOAT per O600 RTK, O800 RTK, O1200, A1600 e A3000",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Garage dichiarato compatibile con ECOVACS GOAT O600 RTK, O800 RTK, O1200 RTK/LiDAR Pro, A1600 RTK/LiDAR Pro e A3000 LiDAR/LiDAR Pro. La struttura è progettata per resistere agli agenti atmosferici ed è descritta come semplice da installare e pulire.",
    benefits: ["Compatibile con ECOVACS GOAT", "Struttura per esterni", "Facile da pulire"],
    affiliateUrl: "https://link.amazon/B00THHSCA",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61EzxqeIg9L._AC_SL1500_.jpg"
  },
  {
    id: "garage-legno",
    title: "Garage per robot tagliaerba in acciaio zincato, tetto a doppia falda",
    category: "Accessori",
    accessoryType: "garage",
    badge: "",
    tags: [],
    description: "Copertura in acciaio zincato per robot e base di ricarica, con tetto a doppia falda e dimensioni dichiarate di 84 × 72 × 45 cm. Il fissaggio al suolo è incluso; verifica gli ingombri rispetto al tuo robot e alla stazione.",
    benefits: ["Acciaio zincato", "Tetto a doppia falda", "Fissaggio al suolo incluso"],
    affiliateUrl: "https://link.amazon/B0a30uNwK",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/6169tmcuSaL._AC_SL1000_.jpg"
  },
  {
    id: "lame-rinforzate",
    title: "RASENWERK – 9 lame di ricambio con viti per Bosch Indego",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Set RASENWERK da 9 lame in acciaio inox con lega al carburo di titanio e 9 viti zincate con vernice di sicurezza. Dichiarato compatibile con tutti i modelli Bosch Indego; verifica comunque la compatibilità del tuo modello prima dell'acquisto.",
    benefits: ["Compatibile con Bosch Indego", "9 lame e 9 viti", "Acciaio inox al carburo di titanio"],
    affiliateUrl: "https://link.amazon/B0dlqEiPK",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81EERlfkjvL._AC_SL1500_.jpg"
  },
  {
    id: "lame-con-viti",
    title: "36 lame in titanio con viti per robot tagliaerba MOVA",
    category: "Accessori",
    accessoryType: "lame",
    badge: "",
    tags: [],
    description: "Set da 36 lame in acciaio inox SUS 420J2 da 0,9 mm con rivestimento in titanio, 36 viti e scatola porta-accessori. Dichiarato compatibile con MOVA 600, 600 Kit, 1000, LiDAX Ultra e Navax AWD; accessorio non originale.",
    benefits: ["36 lame e 36 viti", "Acciaio SUS 420J2 al titanio", "Scatola di conservazione inclusa"],
    affiliateUrl: "https://link.amazon/B08uEKrpn",
    imageUrl: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/715UwBKGkfL._AC_SL1500_.jpg"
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
