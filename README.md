# Westeros

Skin e script del forum **Cronache dei Sette Regni** (cdsrgdr.forumfree.it, prima tentativiwesteros), un GDR play by forum
nei Sette Regni, con storia e personaggi originali. Sistema di gioco: un Forged in the Dark fatto in casa
(dalla v16; prima *A Song of Ice and Fire Roleplaying* di Green Ronin, semplificato). Il sistema si basa su
*Blades in the Dark* (bladesinthedark.com), un prodotto di One Seven Design, sviluppato e scritto da John Harper,
e usato con la licenza Creative Commons Attribution 3.0 Unported.

## La skin nuova: «La Strada del Re» (cartella `motore/`, in prova)

Dal 24 dicembre 2026 c'e' una skin nuova, nata dal prototipo «La Strada del Re» con il motore
di Crystal Tokyo rifatto per i Sette Regni. Per ora la vede solo chi la apre apposta: tutti gli
altri vedono ancora la v17.

| File | Cosa contiene |
|---|---|
| `motore/scelta.js` | Il commutatore: di base scrive la v17; con `?cdsrdev` carica la skin nuova solo in quella scheda del browser |
| `motore/cdsr-boot.js` | Avvio: dati salvati, tema, cancello delle porte sbarrate |
| `motore/cdsr.css` | Tutta la grafica (motore ritinto + prototipo + ponti) |
| `motore/cdsr.js` | Tutti gli script: Strada del Re, Cittadella, Corveria, Banditore, uccellini, mercato, Galleria, calendario, padrino, Stare bene, scrittoio dell'araldo, Sala del Concilio, giochi della locanda, titoli di testa |
| `motore/contenuti/` | I testi delle discussioni di servizio e dei messaggi di prova |

- **Vederla**: aprire `https://cdsrgdr.forumfree.it/?cdsrdev` (vale per quella scheda finche' resta aperta);
  `?cdsrdev=<commit>` carica i file di un commit preciso; `?cdsrdev=0` torna alla v17.
- **Passare tutti alla skin nuova**: nel riquadro "in cima" aggiungere `NUOVA: 1` dentro `window.CT2 = {...}`.
- **Piede**: registro dei regni e alleanze, poi i crediti in grande a tutta larghezza (come su Incantatio);
  sotto resta sempre «Ti potrebbero interessare» di ForumFree.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `ws-boot.js` | Avvio: dati salvati, tema Notte/Giorno, ingresso riservato (la lettera sigillata) | Riquadro "in cima", per primo |
| `ws.css` | Tutta la grafica del forum (Notte a lume di candela, Giorno in pergamena) | Riquadro "in cima", su tutte le pagine |
| `ws.js` | Tutti gli script (vedi sotto) | Riquadro "in cima", su tutte le pagine |
| `ws-home.css` | La sala d'ingresso, gli stendardi dei regni e il focolare | Riquadro "homepage" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |
| `src/` | I sorgenti da cui nascono i file qui sopra (`python3 src/build_all.py v1`) | — |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub
non arrivano e nelle pagine di errore, dove ForumFree non carica i riquadri HTML.

## Cosa fanno gli script

- **Barra in alto**: emblema, guide, Tocca a te, calendario delle giocate, utenti, ricerca
  (Ctrl K), il tuo account, tema Notte/Giorno; i menu si aprono come lettere sigillate.
- **Il mio personaggio** (pannello a sinistra): ritratto a scudo, regione, ruolo, casata,
  titolo e statistiche derivate lette dalla scheda approvata.
- **Scorciatoie** (a destra): salti ai gruppi della homepage e pannello con tutti i personaggi.
- **Homepage**: la sala d'ingresso con le braci (o la neve, o le foglie: dipende dalla
  stagione scritta nel riquadro homepage), gli stendardi dei regni, la cronaca, i corvi,
  le ultime missive, i sussurri e il Concilio Ristretto; registro dei regni e alleanze.
- **Sezioni**: arazzo con foto, titolo inciso e frangia d'oro; elenco delle discussioni con i sigilli.
- **Discussioni**: intestazione a stendardo, scheda del personaggio accanto a ogni post,
  testo di gioco come una cronaca miniata (capolettera), turni (Tocca a te), risposta veloce.
- **Schede**: lettura della scheda dai campi (Nome, Ritratto, Regione, Casata, Titolo, Ruolo,
  Luogo di nascita, Eta', Fede, Temperamento, Citazione, Volto, Interpretato da), dalle 19
  abilita' del manuale (grado da 1 a 7, specialita' tra parentesi), da Destino e Armatura, e
  dalle parti Aspetto, Carattere, Storia, Abilita', Benefici, Svantaggi, Moodboard, Legami.
  Le statistiche derivate (Salute, Compostezza, Difesa, Intrigo) si calcolano da sole.
- **Profilo, lista utenti, Messenger, utenti collegati**: rifatti nello stile del forum.

Le regioni stanno in `src/realms.js` (blocco `VILL`: nome, colore, sezione, emblema) e le
sezioni in `src/config.js` (`WG_CONFIG.sections`: colore, foto, citazione).

## Aggiornare

I file arrivano al forum tramite jsDelivr, sempre con una versione fissa
(per esempio `@v1` nell'indirizzo, cioe' la release "v1").
Una modifica qui diventa visibile sul forum solo quando si pubblica una nuova
release e si aggiorna quel numero nei riquadri "in cima" e "homepage" di ForumFree.

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Grafiche originali: i forum di riferimento sono solo ispirazione.
- Foto da Unsplash (licenza Unsplash), virate in seppia e caricate dal loro sito.
- Nessun testo dei manuali copiato: il sistema e' riassunto con parole nostre.

## Versioni

- **v1**: prima versione. Notte a lume di candela (pietra, ferro, ottone, ceralacca) e Giorno
  in pergamena; Cinzel, Alegreya e IM Fell English; sala d'ingresso con anello d'ottone,
  emblema e braci; stendardi dei regni; ritratti a scudo e sigilli di ceralacca per le regioni;
  scheda con le abilita' di A Song of Ice and Fire Roleplaying.
- **v2**: luoghi delle regioni su una riga a parte (schede e testate), sigilli in alto a destra
  sulle schede delle sezioni, descrizioni non piu' coperte dalla foto, anello d'ottone piu' ampio
  e discreto, focolare piu' compatto, citazioni delle sezioni in corsivo, ritratto a scudo nel
  profilo, avvisi leggibili in modalita' Giorno, pulsanti della lettera d'ingresso leggibili.
- **v3**: notte piu' scura (ebano e noce, testo avorio, oro brunito e rosso sangue); Cormorant
  Garamond per i testi e le giocate; i gruppi di sezioni diventano capitoli numerati, ognuno con il
  suo stemma inciso e animato: l'arco con la saracinesca che si alza (Le Porte), la catena del
  maestro con un anello per ogni metallo (La Cittadella), il ventaglio di spade del trono (I Sette
  Regni), la corona di ghiaccio (Oltre i Regni), il ventaglio di penne di corvo (Corvi e trame), il
  candelabro acceso (Fuori dal gioco); ritratti in cornici dorate da galleria, con la targa d'ottone
  per il nome; nastro rosso sotto gli stendardi.
- **v4 (Nero)**: rifacimento completo. Sito nero e minimale, senza riquadri: i contenuti stanno sul
  nero con fili d'oro sottili. Homepage nuova: sala d'ingresso a tutta altezza, i corvi in arrivo in
  fila, il focolare su tre colonne (cronaca, ultime missive, sussurri e Concilio). Le sezioni di
  gioco diventano un nastro di scene: ogni regione e' una striscia verticale che si apre al passaggio
  con paesaggio, luoghi e ultima giocata. Gli stemmi dei capitoli reagiscono al passaggio: le spade si
  aprono a ventaglio, le penne diventano ali, il ghiaccio cresce, la chiave gira e la catena oscilla,
  le candele si accendono, la saracinesca si alza. Testate delle sezioni come scene a tutta larghezza,
  discussioni in righe sottili, cornici dei ritratti piu' sobrie. Il file `src/v4.css` e' l'ultimo
  strato della grafica.
- **v5**: nomi delle regioni ruotati (gli apostrofi restano al loro posto), niente doppia testata
  nelle pagine delle sezioni, testata piu' bassa nelle discussioni, barra di ordinamento sobria,
  focolare allineato a sinistra.
- **v6 "Miniatura"**: nuovo nome (Cronache dei Sette Regni) e nuovo indirizzo; colori da codice miniato
  (inchiostro, foglia d'oro, sangue di bue, lapislazzuli), trama a losanghe e grana; barra trasparente
  con il medaglione al centro; testata a tutto schermo in homepage e fascia a tutta larghezza nelle
  pagine interne (immagine della sezione, percorso e titolo); cronaca e corvi, "nel gioco" e "fuori dal
  gioco" separati, focolare (tagboard, sussurri, Concilio) dopo le sezioni; messaggi come pagine di un
  codice, con ritratto ad arco acuto e capolettera miniato. Ornamenti in src/ornaments.py (genera
  src/orn.css), strato in src/v6.css e src/v6.js. La v5 resta disponibile: basta rimettere @v5 nei riquadri
  (e il riquadro homepage della v5, nella release v5).
- **v7**: sezioni di gioco come "indice" del codice (elenco con numeri romani e anteprima con immagine,
  sigillo, citazione e descrizione); si torna alla fisarmonica della v4-v6 con gameLayout: "nastro" in
  src/config.js. Barra laterale destra di nuovo con i capitoli (sigilli). Nei messaggi ritratto piu' in basso
  e testo piu' grande.
- **v8 "Cinema"**: nero di sala con luce di candela (resta il calore, sparisce il marrone), concept art di
  Kieran Belshaw (Game of Thrones / House of the Dragon, ArtStation) come segnaposto nella testata e nelle
  sezioni (wsArt in src/config.js), titolo che entra come nei titoli di testa; messaggi con testo a 18px e
  ritratto piu' in alto; la scheda nei messaggi di gioco ha lo stesso arco acuto, capolettera color sangue.
- **v9**: piu' leggera. Nebbia mossa con transform (niente ridisegno continuo), braci a 30 fotogrammi con una
  sola immagine riusata, niente velo di grana su tutta la pagina e niente sfocatura dietro la barra,
  stemmi dei capitoli animati solo al passaggio, testate in pausa quando non si vedono, versione media
  delle illustrazioni nei quadri delle sezioni, entrata della testata piu' rapida.
- **v10 "Il tavolo"**: di nuovo foto Unsplash (licenza Unsplash) al posto delle concept art. Homepage
  rifatta: testata piu' bassa con l'elenco delle terre a destra (passandoci sopra cambia l'immagine e
  compaiono nome, motto, descrizione e attivita'), barra in fondo con stagione, evento e conto alla
  rovescia, chi e' online, numeri del forum; sotto, ultime a schede (nel gioco, fuori dal gioco, corvi,
  sussurri) e tagboard affiancate, con un invito alle sezioni quando le ultime sono poche. Sezioni:
  capitoli compatti (stemma piccolo accanto al titolo, numeri e pulsante per chiudere a destra), quadri
  con l'immagine dietro e la descrizione al passaggio, di nuovo la fisarmonica delle regioni (piu' bassa),
  categorie corte affiancate a coppie, contenuto piu' largo. Fasce delle pagine interne piu' basse.
  L'immagine della testata si cambia nel riquadro homepage (background-image); data-title="no" nasconde
  il titolo scritto se l'immagine nuova lo ha gia'. Strato in src/v10.css e src/v10.js. La v9 resta
  disponibile con @v9 nei riquadri (e il riquadro homepage della release v9).
- **v11**: fondo non piu' nero pieno ma bruno caldo (#1a1410) con la trama a losanghe piu' visibile e
  pozze di luce di candela; pannelli, messaggi e menu un tono sopra il fondo. Nuova immagine segnaposto
  della testata (montagne nella nebbia, Unsplash).
- **v12 "La biblioteca"**: il Manuale diventa un libro. Le discussioni della sezione Manuale con descrizione
  "Capitolo N · ..." sono capitoli: in cima alla sezione c'è la striscia dei capitoli; ogni capitolo si apre
  con immagine, indice che segue la lettura, parti numerate, schede, tabelle, note, esempi e modelli da
  copiare (testo in content/manuale, scritto con parole nostre: il manuale originale resta di Green Ronin).
  Il Registro delle casate: nella sezione Casate ogni "Casata ..." è una discussione con la scheda nel primo
  messaggio (stemma disegnato dai colori e dalla figura, motto, seggio, le sette risorse, possedimenti,
  membri, storia) e il diario nelle risposte; in cima alla sezione e nella discussione "Il registro delle
  casate" tutte le casate in schede, filtrabili per regione. Nelle sezioni di gioco, in testa, la
  panoramica della regione: Geografia, Storia, Casate (dal Registro) e I numeri (personaggi, giocate,
  risposte, risorse sommate). Testi delle regioni in src/regions.js, codice in src/v12.js e src/v12.css.
- **v13 "Compatto"**: tutto il sito in una colonna piu' stretta. La testata della homepage e le fasce
  delle sezioni e dei topic diventano riquadri larghi 1200px (ai lati si vede il fondo), il contenuto sta in
  1120px allineato alla testata, e i link della barra in alto restano dentro la stessa colonna. Sui telefoni
  (fino a 700px) testata e fasce tornano da bordo a bordo. Le due misure sono --ws-col e --ws-in in src/v13.css.
- **v14**: la testata e le fasce larghe quanto il forum (1120px), cosi' i bordi stanno sulla stessa linea;
  i link della barra in alto partono dove parte il testo della testata.
- **v15 "Cenere"**: il sito si spoglia. Grigio cenere, immagini in bianco e nero, un solo accento
  (ottone spento); Cormorant Garamond per i titoli, Alegreya per il testo, IBM Plex Mono per le etichette.
  Via cantonate, stemmi sui capitoli, losanghe, pozze di luce, nebbia, braci, uccelli e oro in rilievo.
  Homepage nuova: testata quieta (titolo e tre pulsanti), sotto una striscia con stagione, evento, chi c'e',
  numeri e una voce di corridoio; l'elenco delle terre esce dalla testata (resta il nastro delle regioni).
  Ritratti nei messaggi rettangolari, capolettera semplici, pulsanti a filo. Segnaposto: concept art di
  Game of Thrones dello studio Karakter (karakter.de, come su W.A.N.D.S.) in testata e in molte sezioni,
  le altre foto Unsplash in bianco e nero. Lo strato e' src/v15.css (ultimo); manuale, casate e regioni
  sono stati semplificati direttamente in src/v12.css; la homepage in src/home.css.
- **v16 "Il Concilio"**: sistema e grafica nuovi da capo.
  - *Sistema*: un Forged in the Dark fatto in casa (licenza CC BY 3.0, nota nel capitolo I). Tre attributi,
    Piuma (mente), Ferro (armi) e Gemma (corte), con quattro azioni ciascuno (0-4 punti); Tensione, cicatrici,
    ferite, rango 0-4, monete e forziere; otto archetipi con due principi e la Bilancia (-3..+3), il Bivio
    e l'ora della verita'; i doni del sangue (cavalcadraghi, sogni di drago, metamorfi...) fuori dagli
    attributi, ognuno con il suo fardello; le casate con cinque pilastri (Terre, Oro, Spade, Voce, Popolo),
    Presa, Tesoro, Inimicizie e il consiglio del mese; la guerra con schiere e orologi. Testi in
    content/manuale (capitoli I-XII), content/casate e content/schede; codice in src/realms.js (scheda nei
    post e nella pagina della scheda), src/v12.js (casate) e src/build_js.py (campi).
  - *Grafica*: niente piu' strati vecchi (layer, v4, v6, v10, v13, v15 non entrano nel CSS): il sito e' il
    motore piu' src/v12.css e src/v16.css. Nero piatto, foto in bianco e nero, un solo accento rosso sangue;
    Playfair Display nerissimo e maiuscolo con l'ombra rossa spostata per i titoli, IBM Plex Mono per le
    etichette, Source Serif 4 per il testo, Source Sans 3 per l'interfaccia. Barra laterale a icone a
    sinistra (si apre passandoci sopra; sui telefoni scende in basso), barra in alto sottile. Homepage:
    testata divisa (titolo a sinistra, immagine e indice numerato a destra), striscia del regno, ultime e
    focolare, capitoli con il numerale romano gigante e quadri numerati; le terre sono un mosaico con il Nord
    in grande. Nei messaggi il ritratto e' grande a sinistra (2:3) con sotto la scheda: archetipo, rango,
    attributi e azioni a punti, Tensione, Bilancia e doni.
  - Quali strati entrano nel CSS si decide in src/build_css.py (o con la variabile WS_LAYERS).
- **v17**: correzioni su "Il Concilio".
  - Barra laterale fissa e stretta (64px, non si apre: il nome delle voci compare al passaggio); in cima il
    ritratto del tuo personaggio, che apre il pannello "Il mio personaggio" (la lettera del forum e la
    linguetta laterale non ci sono piu'); in fondo su, tema, giu'. Icone medievali (castello, tomo, elmo,
    piuma d'oca, pergamena, scudo, forziere, lettera sigillata, corona...) in src/config.js, usate anche
    nella barra in alto. Nella barra destra solo la navigazione; nella barra in alto niente link alle sezioni.
  - La testata della homepage copre tutto lo schermo, con "Scorri" in basso a destra; la versione chiara
    ha la testata chiara. Niente piu' indice a destra nella testata.
  - La Corveria: la tagboard non sta piu' in homepage (via anche le schede "Nelle terre / Fuori dal gioco /
    Corvi / Sussurri"); si apre dal corvo nella barra a sinistra, da ogni pagina, come una lettera tra due
    rulli. Dentro, la homepage caricata con ?ws=corvi mostra solo la tagboard: i messaggi sono lettere
    sigillate, divise per giorno, le tue a destra.
  - Le terre: Approdo del Re (Le Terre della Corona) apre il mosaico in grande.
  - La Cittadella come schedario: a sinistra il fascicolo (le cinque sezioni con i numeri, come si entra
    nel regno, l'ultimo sigillo), a destra "Chi cammina a Westeros" (i volti della corte - prima le schede
    in evidenza -, le undici terre con chi le abita, che si aprono al clic).
  - Messaggi: colonna di 272px, ritratto 3:4 incorniciato (doppio filo, losanghe agli angoli, il segno
    della terra), capolettera miniato in UnifrakturMaguntia, piu' profondita'.
  - Scheda del personaggio: testata con il ritratto incorniciato, poi il cruscotto del sistema subito sotto
    (archetipo, rango, Bilancia; i tre attributi con le azioni; Tensione, cicatrici, ferite, armatura; doni
    del sangue e doti; monete, forziere, esperienza, conforto); le parti in piu' (il drago, i sogni...)
    diventano sezioni proprie. Codice in src/v17.js e src/v17.css (strato aggiunto in build_css.py).
