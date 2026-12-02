import type { HelpTranslation } from "./types.ts";

/** Italian copy for the help centre, keyed by the English ids/slugs. */
export const it: HelpTranslation = {
  updated: "novembre 2026",
  categories: {
    "getting-started": {
      title: "Per iniziare",
      description: "Installa l'app, impara il vocabolario e registra una prima sessione.",
    },
    logging: {
      title: "Registrare le sessioni",
      description: "Annota il lavoro e tieni giusti i numeri che lo circondano.",
    },
    "skills-and-progress": {
      title: "Abilità e progressi",
      description: "L'albero delle abilità, i suoi standard e i numeri che li seguono.",
    },
    troubleshooting: {
      title: "Problemi e dati",
      description: "Quando qualcosa sembra sbagliato e come portarti via il registro.",
    },
  },
  articles: {
    "start-here": {
      title: "Inizia qui: la tua prima sessione",
      summary:
        "Dai un nome alla giornata, aggiungi i movimenti che hai davvero fatto e salva. Tutto il giro dura circa un minuto.",
      sections: [
        {
          heading: "Cosa fa Calistify",
          blocks: [
            {
              p: "Calistify è un registro di allenamento, non un coach. Tu annoti quello che fai; lui tiene i conti: record personali, streak, volume settimanale e lo stato del tuo albero delle abilità. Non prescrive nulla, quindi qualsiasi sessione a corpo libero ci sta dentro.",
            },
            {
              p: "Poiché ogni numero nasce da ciò che inserisci, il registro vale quanto l'onestà dell'inserimento. Tutto qui.",
            },
          ],
        },
        {
          heading: "Registra la tua prima sessione",
          blocks: [
            {
              steps: [
                {
                  title: "Avvia una sessione",
                  body: "Apri l'app e avvia una nuova sessione. Dalle un nome che riconoscerai più avanti: «Spinta + core», «Tirata A», quello che vuoi.",
                },
                {
                  title: "Aggiungi i movimenti",
                  body: "Scegli gli esercizi che stai per fare dalla libreria di oltre 120. Aggiungili prima della prima serie, così registrare durante l'allenamento resta un gesto da due tocchi.",
                },
                {
                  title: "Inserisci le serie",
                  body: "Per ogni movimento aggiungi una riga per serie con ripetizioni, secondi di tenuta o peso aggiunto che hai davvero completato — non quelli del piano.",
                },
                {
                  title: "Salva",
                  body: "Al salvataggio ogni serie viene confrontata con i tuoi migliori risultati salvati, e volume, streak e record si aggiornano subito.",
                },
              ],
            },
          ],
        },
        {
          heading: "Cosa succede quando salvi",
          blocks: [
            {
              list: [
                "Ogni serie che supera il tuo miglior risultato su quel movimento diventa il nuovo record personale, e il valore precedente resta conservato perché si veda il salto.",
                "La sessione entra nel volume settimanale — e, se è la prima della settimana, nella tua streak.",
                "Gli stati dell'albero delle abilità non cambiano da soli. Si muovono solo quando lo dici tu.",
              ],
            },
            {
              note: {
                title: "💡 Inizia in piccolo",
                text: "Due movimenti che sai già fare, registrati oggi, valgono più di un piano perfetto da sei movimenti mai registrato.",
              },
            },
          ],
        },
      ],
    },
    "words-you-will-see": {
      title: "Le parole che usa Calistify",
      summary:
        "Otto termini coprono quasi tutto nell'app: sessione, movimento, serie, metrica, record, streak, volume e standard.",
      sections: [
        {
          heading: "Termini di allenamento",
          blocks: [
            {
              list: [
                "Sessione — un giorno di allenamento: un nome, una data e i movimenti allenati.",
                "Movimento — un esercizio dentro una sessione, come il pull-up o l'hollow body hold.",
                "Serie — un blocco di lavoro dentro un movimento: 8 ripetizioni, una tenuta di 30 secondi, o 6 ripetizioni con 10 kg aggiunti.",
                "Metrica — come viene valutato un movimento: ripetizioni, secondi di tenuta, o ripetizioni più carico aggiunto.",
              ],
            },
          ],
        },
        {
          heading: "Termini di progresso",
          blocks: [
            {
              list: [
                "Record (PR) — la tua serie migliore su un movimento. Si aggiorna da solo a ogni salvataggio.",
                "Streak — settimane consecutive con almeno una sessione. È settimanale, non giornaliera: il riposo programmato non costa nulla.",
                "Volume — totale delle ripetizioni valutate in una settimana, in grafico per le ultime dodici settimane.",
                "Standard — il test concreto che definisce un nodo di abilità: «3 × 10 pull-up strict», «20 s di L-sit».",
              ],
            },
          ],
        },
      ],
    },
    "install-on-your-phone": {
      title: "Installa Calistify sul telefono",
      summary:
        "Scarica Calistify su Android direttamente dal sito. Su iPhone non è ancora scaricabile.",
      sections: [
        {
          heading: "Su iPhone",
          blocks: [
            {
              p: "Calistify non può ancora essere scaricato su iPhone.",
            },
          ],
        },
        {
          heading: "Su Android",
          blocks: [
            {
              steps: [
                { title: "Apri il sito", body: "Apri Calistify dal browser del telefono." },
                { title: "Scorri fino in fondo", body: "Vai alla fine della pagina iniziale." },
                { title: "Tocca il pulsante di download", body: "L'app si scarica sul dispositivo: apri il file per completare l'installazione." },
              ],
            },
          ],
        },

        {
          heading: "Perché installarla",
          blocks: [
            {
              p: "La versione installata si apre a schermo intero senza l'interfaccia del browser, ti tiene connesso ed è a un tocco di distanza quando hai già il fiato corto. È lo stesso registro: le sessioni annotate sul telefono compaiono su ogni altro dispositivo in cui accedi.",
            },
          ],
        },
      ],
    },
    "log-a-session": {
      title: "Registrare una sessione",
      summary:
        "Tutto su come inserire le serie, modificare una sessione dopo e mantenere il registro esatto.",
      sections: [
        {
          heading: "Nome e data",
          blocks: [
            {
              p: "Dai a ogni sessione un nome che riconoscerai un mese dopo: il focus dell'allenamento di solito basta («Spinta + core», «Tirata A», «Giorno abilità»). La data predefinita è oggi; cambiala quando registri il lavoro di ieri, perché streak e volume si calcolano su quella.",
            },
          ],
        },
        {
          heading: "Aggiungi serie man mano",
          blocks: [
            {
              p: "Aggiungi una riga per serie mentre recuperi. Trenta secondi tra le serie non costano nulla e fanno la differenza tra un record esatto e una stima.",
            },
            {
              list: [
                "Ripetizioni per il lavoro dinamico: pull-up, dip, piegamenti, squat.",
                "Secondi per le posizioni statiche: hollow body hold, L-sit, verticale al muro, dead hang.",
                "Peso aggiunto quando indossi un gilet o una cintura: viene valutato insieme alle ripetizioni.",
              ],
            },
          ],
        },
        {
          heading: "Modificare ed eliminare",
          blocks: [
            {
              p: "Apri qualsiasi sessione dalla cronologia per modificarla o eliminarla. I record vengono ricalcolati quando una sessione cambia, così un errore di battitura corretto la domenica non lascia un record fantasma.",
            },
          ],
        },
      ],
    },
    "automatic-personal-records": {
      title: "Come funzionano i record personali automatici",
      summary:
        "Ogni serie viene valutata nel momento in cui salvi. Ecco esattamente cosa supera cosa.",
      sections: [
        {
          heading: "Come viene valutata una serie",
          blocks: [
            {
              p: "Ogni movimento ha una sola metrica, e si confronta solo quella. Il lavoro a ripetizioni si valuta in ripetizioni, le tenute in secondi, e il peso aggiunto entra nello stesso punteggio perché una serie più pesante non venga scambiata per una più leggera.",
            },
          ],
        },
        {
          heading: "Cosa vale come battere un record",
          blocks: [
            {
              list: [
                "Più ripetizioni con lo stesso peso aggiunto o superiore.",
                "Una tenuta più lunga, con lo stesso peso aggiunto o superiore.",
                "Le stesse ripetizioni con più peso aggiunto.",
              ],
            },
            {
              p: "Una serie con meno peso aggiunto del tuo massimo non sostituisce il record, per quante ripetizioni abbia. I record confrontano cose comparabili.",
            },
            {
              table: {
                head: ["Movimento", "Valutato in", "Batte il record quando"],
                rows: [
                  ["Pull-up, piegamento", "Ripetizioni", "Più ripetizioni, stesso carico o più"],
                  ["L-sit, dead hang", "Secondi", "Tenuta più lunga, stesso carico o più"],
                  ["Pull-up zavorrato", "Rip. + carico", "Stesse ripetizioni, più carico"],
                ],
              },
            },
          ],
        },
        {
          heading: "Perché il valore precedente resta",
          blocks: [
            {
              p: "Quando un record cade, il numero precedente viene conservato dietro il nuovo: da lì viene il salto «12 ripetizioni, +2» nella schermata dei record. Il progresso è il salto, non il numero in sé.",
            },
          ],
        },
      ],
    },
    "holds-added-weight-and-sides": {
      title: "Tenute, peso aggiunto e lavoro a una gamba",
      summary:
        "Le posizioni statiche, le serie caricate e il lavoro per lato si valutano diversamente, e il registro lo riflette.",
      sections: [
        {
          heading: "Movimenti a tenuta",
          blocks: [
            {
              p: "Statiche come hollow body hold, L-sit, verticale al muro e dead hang si inseriscono in secondi. Una tenuta pulita di 20 secondi a braccia tese è lo standard: ferma il cronometro quando la posizione si rompe, non quando tocchi terra.",
            },
          ],
        },
        {
          heading: "Peso aggiunto",
          blocks: [
            {
              p: "Se ti alleni con gilet o cintura, inserisci il carico aggiunto con la serie. È facoltativo e viene valutato insieme alle ripetizioni, non al loro posto, così una serie a corpo libero e una caricata restano confrontabili.",
            },
          ],
        },
        {
          heading: "Lavoro per gamba e per lato",
          blocks: [
            {
              p: "I movimenti a una gamba e a un braccio si registrano per lato: inserisci le ripetizioni completate su ciascun lato, non il totale. La simmetria vale la pena di essere vista, soprattutto nello squat pistol e nei piegamenti archer.",
            },
          ],
        },
      ],
    },
    "the-skill-tree": {
      title: "L'albero delle abilità",
      summary:
        "Cinque percorsi, ventiquattro standard e cosa significa ciascuno dei tre stati di un nodo.",
      sections: [
        {
          heading: "I cinque percorsi",
          blocks: [
            {
              list: [
                "Spinta — lavoro a terra fino al planche completo.",
                "Tirata — lavoro alla sbarra fino alla front lever.",
                "Verticale — prima l'equilibrio, poi la forza di spinta.",
                "Core — posizioni hollow che sostengono ogni altra abilità.",
                "Gambe — forza su una gamba e controllo in atterraggio.",
              ],
            },
            {
              p: "Ogni percorso è una scala di cinque standard, dalla prima ripetizione onesta all'abilità completa. Allena il nodo che hai davanti; il resto dell'albero mantiene il suo stato.",
            },
          ],
        },
        {
          heading: "I tre stati",
          blocks: [
            {
              list: [
                "Bloccato — non ancora iniziato. Visibile per farti vedere cosa arriva dopo.",
                "In allenamento — il nodo su cui stai lavorando ora.",
                "Padroneggiato — hai raggiunto lo standard e l'hai detto.",
              ],
            },
            {
              table: {
                head: ["Stato", "Significa", "Cosa lo muove"],
                rows: [
                  ["Bloccato", "Non ancora iniziato", "Padroneggiare il nodo prima"],
                  ["In allenamento", "Il nodo su cui sei", "Tu, quando inizi"],
                  ["Padroneggiato", "Hai raggiunto lo standard", "Tu, quando superi il test"],
                ],
              },
            },
          ],
        },
        {
          heading: "Cosa non è l'albero",
          blocks: [
            {
              p: "Non è una classifica e non è un certificato. Nulla viene assegnato automaticamente e nessun altro vede il tuo albero: è proprio per questo che continua a valere qualcosa per te.",
            },
          ],
        },
      ],
    },
    "mark-a-skill-mastered": {
      title: "Segnare un'abilità come padroneggiata",
      summary:
        "L'albero si muove solo se lo muovi tu. Ecco come farlo con onestà.",
      sections: [
        {
          heading: "Spostare un nodo",
          blocks: [
            {
              p: "Tocca l'abilità che stai allenando e portala da in allenamento a padroneggiata. Il nodo successivo della scala si sblocca quando quello prima è padroneggiato.",
            },
          ],
        },
        {
          heading: "Metti alla prova lo standard, non la sensazione",
          blocks: [
            {
              p: "Ogni nodo porta un criterio concreto: un numero di ripetizioni, un tempo di tenuta o un test tecnico pulito. Segnalo come padroneggiato quando raggiungi quel criterio in modo pulito, una volta. Ripetizioni lente, con slancio o a metà range sono l'allenamento, non il superamento.",
            },
            {
              note: {
                title: "🏆 Una regola utile",
                text: "Se non lo filmeresti per mostrarlo a un coach, non è ancora lo standard.",
              },
            },
          ],
        },
        {
          heading: "Tornare indietro",
          blocks: [
            {
              p: "La padronanza non è una trappola. Se un infortunio o una pausa lunga ti tolgono un'abilità, riporta il nodo a in allenamento. Un albero onesto è più utile di uno pieno.",
            },
          ],
        },
      ],
    },
    "reading-your-progress": {
      title: "Leggere i tuoi progressi",
      summary:
        "Streak, volume settimanale e migliori risultati per movimento: cosa significa ogni numero e cosa non può dirti.",
      sections: [
        {
          heading: "Il riepilogo",
          blocks: [
            {
              list: [
                "Streak — settimane consecutive con almeno una sessione. Una settimana saltata la riporta a zero.",
                "Sessioni — quanti giorni di allenamento hai registrato in tutto.",
                "Record — quanti record personali hai battuto.",
                "Abilità — quanti dei ventiquattro standard hai padroneggiato.",
              ],
            },
          ],
        },
        {
          heading: "Il grafico del volume",
          blocks: [
            {
              p: "Il grafico mostra il totale delle ripetizioni valutate nelle ultime dodici settimane. È il modo più rapido per vedere se un blocco sta davvero accumulando lavoro o se a due settimane dure sono seguite tre vuote.",
            },
          ],
        },
        {
          heading: "Cosa i numeri non possono dirti",
          blocks: [
            {
              p: "Il volume conta ripetizioni, non fatica. Una settimana di tecnica facile e una di sofferenza possono dare la stessa barra. Usa il grafico per vedere la forma del blocco, poi giudica tu la qualità del lavoro.",
            },
          ],
        },
      ],
    },
    "a-session-did-not-save": {
      title: "Una sessione non è stata salvata",
      summary:
        "Se una sessione sparisce, controlla in questo ordine prima di reinserirla.",
      sections: [
        {
          heading: "Controlla la connessione",
          blocks: [
            {
              p: "Il salvataggio richiede una connessione. Se l'app ha perso il segnale a metà sessione, l'inserimento potrebbe non essere arrivato al tuo account. Riapri l'app con una connessione stabile e cerca la sessione nella cronologia.",
            },
          ],
        },
        {
          heading: "Controlla di essere connesso",
          blocks: [
            {
              p: "Una sessione viene salvata sull'account che era connesso in quel momento. Se eri disconnesso — o connesso con un'email diversa dal solito — la sessione potrebbe essere su un altro account.",
            },
          ],
        },
        {
          heading: "Ancora niente?",
          blocks: [
            {
              p: "Reinserisci la sessione a memoria e vai avanti: un inserimento approssimativo è meglio di un buco nel registro. Se succede spesso, segnalalo tramite il canale di supporto dentro l'app con la data e i movimenti coinvolti.",
            },
          ],
        },
      ],
    },
    "numbers-look-wrong": {
      title: "I tuoi numeri sembrano sbagliati",
      summary:
        "Un record che non si è aggiornato, un volume troppo alto o una tenuta contata come ripetizioni.",
      sections: [
        {
          heading: "Un record non si è aggiornato",
          blocks: [
            {
              p: "I record confrontano cose comparabili. Una serie con meno peso aggiunto del tuo massimo non lo sostituisce, anche con più ripetizioni. Controlla peso e metrica della serie prima di dare per sbagliato il record.",
            },
          ],
        },
        {
          heading: "Il volume sembra troppo alto",
          blocks: [
            {
              p: "Il volume conta ogni serie valutata, comprese le serie di riscaldamento che hai inserito di proposito. Se un numero sembra gonfiato, apri la sessione e cerca un movimento duplicato o una serie inserita due volte.",
            },
          ],
        },
        {
          heading: "La metrica è sbagliata",
          blocks: [
            {
              p: "Ogni movimento ha una metrica fissa: ripetizioni, secondi o ripetizioni più carico. Se hai inserito una tenuta come ripetizioni, elimina la serie e reinseriscila: il punteggio segue la metrica, non il numero che hai digitato.",
            },
          ],
        },
      ],
    },
    "export-or-delete-your-data": {
      title: "Esporta o elimina i tuoi dati",
      summary:
        "Il tuo registro è tuo. Come portartene via una copia e cosa rimuove l'eliminazione.",
      sections: [
        {
          heading: "Esporta la cronologia",
          blocks: [
            {
              p: "Puoi esportare tutta la cronologia di allenamento dall'app — sessioni, movimenti, serie e stato dell'albero delle abilità — in un file che tieni tu. Fallo prima di eliminare un account se vuoi conservare il registro.",
            },
          ],
        },
        {
          heading: "Elimina l'account",
          blocks: [
            {
              p: "Eliminare l'account rimuove i tuoi dati di allenamento dai sistemi attivi. Non si torna indietro e il registro non può essere ripristinato.",
            },
          ],
        },
        {
          heading: "Cosa resta",
          blocks: [
            {
              p: "Nulla della tua cronologia di allenamento. Diagnostiche aggregate e non identificative possono essere conservate per un breve periodo per mantenere affidabile il servizio. L'informativa sulla privacy ha tutti i dettagli.",
            },
          ],
        },
      ],
    },
  },
};
