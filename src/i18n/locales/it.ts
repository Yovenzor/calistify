import type { Dict } from "../en";

export const it: Dict = {
  nav: {
    features: "Funzionalità",
    skillTree: "Albero delle abilità",
    progress: "Progressi",
    faq: "FAQ",
    getTheApp: "Scarica l'app",
    downloadTheApp: "Scarica l'app",
    lightMode: "Modalità chiara",
    darkMode: "Modalità scura",
    language: "Lingua",
    back: "Indietro",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
  },
  moves: {
    pullUp: "Trazioni",
    muscleUp: "Muscle-up",
    frontLever: "Front lever",
    pistolSquat: "Squat pistol",
    handstand: "Verticale",
    dragonFlag: "Dragon flag",
    plancheLean: "Inclinazione a planche",
    lSit: "L-sit",
    nordicCurl: "Curl nordico",
    archerPushUp: "Piegamenti ad arciere",
    humanFlag: "Bandiera umana",
    hollowBody: "Hollow body",
    pushUp: "Piegamenti",
    pikePushUp: "Piegamenti a picco",
    hollowBodyHold: "Posizione hollow",
    dip: "Push-up alle parallele",
  },
  hero: {
    badge: "Il registro di allenamento di calistenia",
    titleLine1: "Ogni ripetizione registrata.",
    titleLine2: "Ogni abilità sbloccata.",
    body: "Calistify trasforma l'allenamento a corpo libero in un registro che si legge in un attimo. Annota una sessione in meno di un minuto, guarda cadere i tuoi record personali da soli e progredisci in un albero delle abilità dalla prima trazione al front lever.",
    ctaPrimary: "Scarica l'app",
    ctaSecondary: "Guarda l'albero delle abilità",
    fact1: "+120 esercizi",
    fact2: "Record automatici",
    fact3: "Albero di 24 abilità",
    today: "Oggi",
    sessionName: "Spinte + Core",
    inProgress: "In corso",
    duration: "Durata",
    minutesShort: "min",
    records: "Record",
    prsCount: "3 record",
    streak: "Serie",
    daysCount: "giorni",
    pullUpPr: "Record trazioni",
    repsShort: "rep",
  },
  features: {
    eyebrow: "Funzionalità",
    title: "Pensato per come si allena davvero un atleta di calistenia",
    description:
      "Forza senza bilanciere significa numeri che si perdono facilmente. Calistify tiene ogni ripetizione, ogni posizione e ogni progressione in un unico posto.",
    items: [
      {
        title: "Annota una sessione in 60 secondi",
        body: "Scegli l'esercizio, tocca le serie, fatto. Ripetizioni, tenute e peso aggiuntivo vivono in una riga — niente fogli di calcolo, niente indovinelli.",
      },
      {
        title: "I record si aggiornano da soli",
        body: "Ogni serie viene valutata al momento del salvataggio. Quando un numero batte il tuo migliore, Calistify applica il record e conserva il vecchio valore per il delta.",
      },
      {
        title: "Un albero delle abilità, non una checklist",
        body: "Cinque percorsi, ventiquattro abilità, ognuna con uno standard reale. Segna cosa stai allenando e guarda l'albero riempirsi.",
      },
      {
        title: "Progressi che si possono davvero leggere",
        body: "Volume settimanale, serie e record per esercizio su una dashboard tranquilla — abbastanza segnale per aggiustare il prossimo blocco.",
      },
      {
        title: "Fatto per la sbarra, non per la scrivania",
        body: "Bersagli grandi per le dita, input a una mano e un layout che sopravvive a un telefono appoggiato a una bottiglia.",
      },
      {
        title: "Il tuo registro resta tuo",
        body: "Niente feed, niente follower, niente gara di confronti. Solo la tua storia di allenamento, salvata sul tuo account e facile da rileggere.",
      },
    ],
    steps: [
      {
        title: "Annota il lavoro",
        body: "Data, esercizi, serie. Calistify tiene l'interfaccia fuori dai piedi così la sessione è registrata prima che ti raffreddi.",
      },
      {
        title: "Guarda i numeri",
        body: "Volume, serie e record personali si ricalcolano al salvataggio. Sai sempre se il blocco sta funzionando.",
      },
      {
        title: "Sblocca l'abilità",
        body: "Quando uno standard è raggiunto, sposta il nodo in 'padroneggiata' e il gradino successivo della progressione si apre davanti a te.",
      },
    ],
  },
  skills: {
    eyebrow: "Albero delle abilità",
    title: "Cinque percorsi dalla prima ripetizione all'abilità completa",
    description:
      "Ogni percorso è una scala di standard che puoi davvero testare. Allena il nodo che hai davanti — Calistify tiene traccia dello stato dell'albero intero.",
    progression: (name: string) => `Progressione — ${name}`,
    tierLadder: (n: number) => `Scala di ${n} livelli`,
    mastered: "Padroneggiata",
    inTraining: "In allenamento",
    locked: "Bloccata",
    tracks: {
      push: {
        name: "Spinta",
        description: "Dal suolo alla planche completa.",
        skills: {
          pushup: { name: "Piegamenti", cue: "3 × 20 ripetizioni pulite" },
          "diamond-pushup": { name: "Piegamenti a diamante", cue: "3 × 15 spinta tricipiti" },
          "archer-pushup": { name: "Piegamenti ad arciere", cue: "3 × 8 per lato" },
          "pseudo-planche": { name: "Piegamenti a pseudo-planche", cue: "Inclinati in avanti, fianchi alti" },
          planche: { name: "Planche completa", cue: "Corpo dritto, in sospensione" },
        },
      },
      pull: {
        name: "Trazione",
        description: "Lavoro alla sbarra fino al front lever.",
        skills: {
          "dead-hang": { name: "Appeso morto", cue: "60 s passivo → attivo" },
          pullup: { name: "Trazione", cue: "3 × 10 ripetizioni strict" },
          "chest-to-bar": { name: "Trazione petto alla sbarra", cue: "Esplosivo fino allo sterno" },
          "muscle-up": { name: "Muscle-up", cue: "Transizione senza slancio" },
          "front-lever": { name: "Front lever", cue: "Corpo orizzontale, braccia bloccate" },
        },
      },
      handstand: {
        name: "Verticale",
        description: "L'equilibrio, poi la spinta.",
        skills: {
          "wall-plank": { name: "Plank al muro", cue: "Spalle impilate" },
          "wall-handstand": { name: "Verticale al muro", cue: "Petto al muro, 30 s" },
          "heel-pull": { name: "Stacchi da talloni", cue: "Trova il punto di equilibrio" },
          "free-handstand": { name: "Verticale libera", cue: "20 s senza supporto" },
          hspu: { name: "Piegamenti in verticale", cue: "R completa contro il muro" },
        },
      },
      core: {
        name: "Core",
        description: "Posizioni hollow che reggono ogni abilità.",
        skills: {
          "hollow-body": { name: "Hollow body", cue: "30 s, schiena piatta" },
          "l-sit": { name: "L-sit", cue: "20 s dalle sbarre" },
          "leg-raise": { name: "Sollevamento gambe appeso", cue: "Piedi alla sbarra, controllato" },
          "dragon-flag": { name: "Dragon flag", cue: "8 negative lente" },
          "v-sit": { name: "V-sit", cue: "Piedi sopra la testa" },
        },
      },
      legs: {
        name: "Gambe",
        description: "Forza su una gamba, controllo nell'atterraggio.",
        skills: {
          squat: { name: "Squat", cue: "3 × 30 ripetizioni a tempo" },
          "split-squat": { name: "Squat bulgaro", cue: "3 × 12 per gamba" },
          "shrimp-squat": { name: "Squat gambero", cue: "3 × 8 per gamba" },
          "pistol-squat": { name: "Squat pistol", cue: "3 × 5 per lato" },
          "nordic-curl": { name: "Curl nordico", cue: "5 ripetizioni strict, r completa" },
        },
      },
    },
  },
  progress: {
    eyebrow: "Progressi",
    title: "Forza che puoi vedere accumularsi",
    description:
      "Calistify valuta ogni serie al momento del salvataggio e poi riassume il lavoro in volume settimanale, serie e record per esercizio.",
    stats: [
      { label: "Volume settimanale", suffix: "rep" },
      { label: "Serie attuale", suffix: "giorni" },
      { label: "Sessioni registrate", suffix: "totale" },
    ],
    chartTitle: "Volume settimanale",
    chartSubtitle: "Totale rep valutate, ultime 12 settimane",
    units: { reps: "rep", sec: "sec", perLeg: "per gamba" },
    when: { thisWeek: "Questa settimana", lastWeek: "La settimana scorsa", twoWeeksAgo: "2 settimane fa" },
  },
  manifesto: {
    eyebrow: "Il metodo",
    title: "La gravità è l'unico attrezzo di cui hai bisogno.",
    subtitle:
      "Tutto il resto è contabilità — e quella dovrebbe richiedere meno di un minuto.",
    body: "La calistenia premia la pazienza su mesi, non su minuti. Calistify esiste perché la misurazione non si metta mai in mezzo all'allenamento: annota la serie, guarda muoversi il numero, ricomincia.",
    principles: [
      {
        title: "Progressivo, non casuale",
        body: "Lo stesso movimento, un po' più difficile ogni settimana. Calistify tiene il filo così non riparti mai a memoria.",
      },
      {
        title: "Standard, non sensazioni",
        body: "Un'abilità o la padroneggi o no. Ogni nodo dell'albero porta un numero che puoi testare qualsiasi giorno.",
      },
      {
        title: "La costanza compone",
        body: "Una sessione sono dati, venti sono una tendenza. La serie e la curva del volume servono a mantenerti onesto.",
      },
    ],
  },
  compare: {
    eyebrow: "Perché Calistify",
    title: "Un quaderno ricorda. Calistify calcola.",
    description:
      "La carta è un buon posto dove scrivere. Solo che non può dirti quando un numero è un record personale — né a quanto ammontano le tue ultime otto settimane.",
    notebookTitle: "Un quaderno qualunque",
    calistifyTitle: "Calistify",
    notebookItems: [
      "Un record conta solo se ricordi il numero di ieri",
      "Volume e trend non vivono da nessuna parte",
      "Gli standard restano nella tua testa",
      "Trovare la sessione del mese scorso significa sfogliare le pagine",
      "Niente si accorge se salti una settimana",
    ],
    calistifyItems: [
      "Ogni serie valutata sul tuo migliore — automaticamente",
      "Volume settimanale e serie calcolati mentre registri",
      "24 standard di abilità che puoi davvero testare",
      "Tutta la tua storia a un gesto di scorrimento",
      "Il registro resta onesto, anche quando tu non lo sei",
    ],
  },
  anywhere: {
    eyebrow: "Ovunque",
    title: "Fatto per la sbarra, gli anelli e il pavimento del soggiorno",
    description:
      "La calistenia non ha bisogno di una palestra. Calistify valuta qualsiasi superficie su cui ti alleni — l'unico attrezzo sei tu.",
    places: [
      {
        title: "Al parco",
        copy: "Sbarre, anelli e parallele. Annota trazioni, push-up e tentativi di muscle-up appena scendi dalla sbarra.",
      },
      {
        title: "A casa",
        copy: "Un tappeto e due metri di pavimento. Scale di piegamenti, hollow hold e squat pistol contano lo stesso.",
      },
      {
        title: "In viaggio",
        copy: "Camera d'hotel, spiaggia, rifugio di montagna — gli standard a corpo libero viaggiano con te e la serie continua a contare.",
      },
    ],
  },
  faq: {
    title: "Domande, risposte",
    items: [
      {
        q: "Ho bisogno di attrezzatura?",
        a: "No. Ogni esercizio di Calistify si valuta a corpo libero — ripetzioni, tempo di tenuta o peso aggiuntivo opzionale con giubbotto o cintura. Una sbarra per trazioni e un paio di anelli aprono tutto l'albero, ma il pavimento da solo basta per il primo mese.",
      },
      {
        q: "Come funziona il rilevamento automatico dei record?",
        a: "Ogni esercizio ha una metrica: ripetizioni, secondi di tenuta o carico aggiunto. Quando salvi una sessione, Calistify prende la serie migliore di ogni esercizio, la confronta con il tuo migliore salvato e la promuove quando la batte — tenendo il vecchio valore per vedere il delta.",
      },
      {
        q: "Cosa conta come sblocco di un'abilità?",
        a: "Tu. Ogni abilità dell'albero porta uno standard concreto — un numero di ripetizioni, un tempo di tenuta o un test tecnico pulito — e sposti il nodo da 'in allenamento' a 'padroneggiata' quando lo raggiungi. Niente viene assegnato al tuo posto, ed è quello il punto.",
      },
      {
        q: "Posso allenarmi con un coach o un programma?",
        a: "Sì. Le sessioni sono libere: dai un nome al giorno, aggiungi gli esercizi che ti sono stati dati e registra esattamente cosa hai fatto. Calistify riporta il risultato senza cercare di prescrivere l'input.",
      },
      {
        q: "C'è un feed o un livello social?",
        a: "Niente feed, niente follower, niente classifiche. Calistify è un registro — il confronto è sempre con la tua stessa storia.",
      },
    ],
  },
  footer: {
    badge: "Disponibile ora",
    title: "Inizia la tua prima sessione oggi",
    body: "Scaricala, imposta il tuo registro in meno di un minuto e lascia che i record si accumulino da soli.",
    downloadCta: "Scarica l'app",
    guideCta: "Consulta la guida utente",
    tagline:
      "Il registro di allenamento di calistenia che tiene il punteggio. Annota le sessioni, segui i record, sblocca abilità.",
    product: "Prodotto",
    resources: "Risorse",
    legal: "Note legali",
    userGuide: "Guida utente",
    getTheApp: "Scarica l'app",
    terms: "Termini di servizio",
    privacy: "Informativa sulla privacy",
    rights: "Tutti i diritti riservati.",
    copyright: (year: number) => `© ${year} Calistify.`,
  },
  seo: {
    home: {
      title: "Calistify — Diario di allenamento calistenico",
      description:
        "Calistify è il diario di allenamento calistenico: registra una sessione in meno di un minuto, lascia che i record si aggiornino da soli e avanza in un albero di 24 abilità.",
    },
    guide: {
      title: "Centro assistenza Calistify — guida utente",
      description:
        "Come registrare le sessioni, leggere i record personali automatici, usare l'albero delle abilità e risolvere i problemi più comuni di Calistify.",
    },
    terms: {
      title: "Termini di servizio — Calistify",
      description:
        "I termini che valgono quando usi Calistify: cos'è l'app, account, salute e sicurezza, uso accettabile e modifiche.",
    },
    privacy: {
      title: "Informativa sulla privacy — Calistify",
      description:
        "Cosa raccoglie Calistify, come vengono usati i dati di allenamento, chi li tratta e come esportarli o cancellarli.",
    },
  },
  help: {
    label: "Centro assistenza",
    title: "Come possiamo aiutarti?",
    subtitle:
      "Risposte brevi e concrete su sessioni, record personali, albero delle abilità e i tuoi dati.",
    search: "Cerca nella guida",
    searchEmpty: "Nessun articolo corrisponde alla ricerca.",
    topics: "Sfoglia per argomento",
    allArticles: "Tutti gli articoli",
    articles: (n: number) => `${n} articoli`,
    minutes: (n: number) => `${n} min di lettura`,
    onThisPage: "In questa pagina",
    helpful: "Questa pagina è stata utile?",
    yes: "Sì",
    no: "No",
    thanks: "Grazie, annotato.",
    related: "Articoli correlati",
    previous: "Precedente",
    next: "Successivo",
    openTopics: "Sfoglia argomenti",
    menu: "Argomenti",
    closeTopics: "Nascondi argomenti",
    feedback: {
      yesTitle: "Ottimo! Cosa ha funzionato meglio?",
      noTitle: "Ci dispiace — cosa ti ha bloccato?",
      yesOptions: [
        "La guida ha fatto quello che serviva",
        "È stato facile trovare l'informazione",
        "È stato facile capire il prodotto e le funzioni",
        "La documentazione è aggiornata",
      ],
      noOptions: [
        "La risposta non c'era",
        "È stato difficile trovarla",
        "I passaggi non funzionavano",
        "Mancava qualcosa o era vecchio",
      ],
      comment: "(Facoltativo) Vuoi raccontarci qualcosa in più della tua esperienza?",
      cancel: "Annulla",
      submit: "Invia feedback",
      thanksTitle: "Grazie per il tuo feedback!",
      thanksBody: "Ci aiuta a mantenere utile la guida.",
    },
  },
  site: {
    backToSite: "Torna al sito",
    lastUpdated: "Ultimo aggiornamento",
  },
};
