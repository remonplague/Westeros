/* Cronache dei Sette Regni - skin e script (cdsrgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati. */
try {
  var wsL = localStorage;
  Object.keys(wsL).forEach(function (k) {
    if (k.indexOf("wg-sheets4") === 0) {
      var x = JSON.parse(wsL.getItem(k) || "null");
      if (x && x.m && !Object.keys(x.m).length && Date.now() - x.t > 10000) wsL.removeItem(k);
    }
  });
} catch (e) {}
/* fotografie da Unsplash (licenza Unsplash), virate in seppia dalla skin */
/* nome del gruppo di un utente: il fondatore arriva con id 0, ma e' l'amministrazione */
function wsGroup(u, fb) {
  var g = (u && u.group) || {};
  if (/admin|founder/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Amministrazione";
  if (/moderat/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Moderazione";
  return (+g.id && g.name) || fb || "";
}
/* foto Unsplash (licenza Unsplash: uso libero, anche commerciale), in bianco e nero */
function wsPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=60&auto=format&fit=crop&sat=-100" : "";
}
/* segnaposto: concept art di Game of Thrones dello studio Karakter (karakter.de), come su W.A.N.D.S.
   Il nome e' quello della miniatura da 768px; le fasce grandi usano l'originale (senza la misura). */
function wsArt(f) {
  return f ? "https://karakter.de/wp-content/uploads/" + f : "";
}
var WG_CONFIG = {
  fullBar: true,
  bark: false,
  partners: [],
  title: "Cronache dei Sette Regni",
  absenceTopic: "",
  minChars: 0,
  tagline: "Gioco di ruolo play by forum ambientato a Westeros",
  banner: "",
  /* il Manuale: la sezione e le immagini dei capitoli (foto Unsplash, per numero di capitolo) */
  manualSection: "65112848",
  manualImg: {
    I: "1722182877533-7378b60bf1e8",
    II: "1779293109173-a5c9a0f71273",
    III: "1586165368502-1bad197a6461",
    IV: "1592781920723-2d37095ec0ef",
    V: "1584304636322-7fc611989b45",
    VI: "1779119913480-68b86e210052",
    VII: "1701958213755-9e8cb69a96d2",
    VIII: "1600081522768-cb2e80ed4491",
    IX: "1661968534218-46ae1a3f024b",
    X: "1581953399164-98ae0d8c5d68",
    XI: "1590966237968-8ef11924362d",
    XII: "1722182877533-7378b60bf1e8",
  },
  /* il Registro delle casate: la sezione in cui ogni casata ha la sua discussione ("Casata ...") */
  housesSection: "65112854",
  /* terre elencate nella testata della homepage (passandoci sopra cambia l'immagine) */
  heroLands: ["I Sette Regni", "Oltre i Regni"],
  banners: [
    wsPhoto("1612422499157-addd7df3526e", 1800),
    wsPhoto("1673211364111-6a84b565646c", 1800),
    wsPhoto("1629274747234-3607bb8b8334", 1800),
    wsPhoto("1725793407549-2db8bb5781d9", 1800),
    wsPhoto("1664997433963-138774f8dacc", 1800),
  ],
  nav: [
    { label: "Manuale", href: "/?f=65112848", icon: "book" },
    { label: "Corvi", href: "/?f=65123238", icon: "raven" },
  ],
  railLogo: "",
  rail: [
    { group: "Cronache" },
    { label: "Home", href: "/", icon: "home" },
    { label: "Manuale", href: "/?f=65112848", icon: "book" },
    { label: "Corvi", href: "/?f=65123238", icon: "raven" },
    { group: "La Cittadella" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Schede in revisione", href: "/?f=65112853", icon: "pen" },
    { label: "Schede approvate", href: "/?f=65112852", icon: "scroll" },
    { label: "Casate", href: "/?f=65112854", icon: "shield" },
    { group: "Archivi" },
    { label: "Giocate concluse", href: "/?f=65123243", icon: "archive" },
    { label: "Bacheca", href: "/?f=65112850", icon: "bell" },
  ],
  icons: {
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    castle: "M4 21V9l2-1V5h2v2h2V5h4v2h2V5h2v3l2 1v12M4 21h16M10 21v-5a2 2 0 0 1 4 0v5M8 12h.01M16 12h.01",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M4 6c3-1 5-1 8 0 3-1 5-1 8 0v5c0 5-4 9-8 9s-8-4-8-9zM8 11h2M14 11h2M9 16c2 1 4 1 6 0",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    flame: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z",
    rose: "M12 21v-7M12 14c-4 0-6-3-6-6 2 0 4 1 5 3M12 14c4 0 6-3 6-6-2 0-4 1-5 3M9 6c0-2 1.5-3 3-3s3 1 3 3-1.5 3-3 3-3-1-3-3z",
    arch: "M6 21V10a6 6 0 0 1 12 0v11M3 21h18",
    sword: "M14 4h6v6L9 21l-3-3zM5 14l5 5M3 21l3-3",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    horn: "M3 10v4h3l7 5V5L6 10zM16 8.5a5 5 0 0 1 0 7M19 6a8 8 0 0 1 0 12",
    poll: "M5 20V11M12 20V4M19 20v-6",
    move: "M5 12h14M13 6l6 6-6 6",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mark: "M6 3h12v18l-6-5-6 5z",
    close: "M6 6l12 12M18 6L6 18",
    down: "M6 9l6 6 6-6",
    crown: "M3 18h18M4 18L3 7l5 4 4-6 4 6 5-4-1 11",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    raven: "M3 14c3-1 5-3 6-6 1-2 3-3 5-3 2 0 3 1 4 2l3 1-3 1c0 4-2 7-6 8l-2 4-1-3-3 1 1-3c-2 0-3-1-4-2zM15 7h.01",
  },
  hiddenSections: [],
  stripCategories: [],
  housesPage: "",
  gameCategories: ["I Sette Regni", "Oltre i Regni", "Corvi e trame"],
  /* sezioni di gioco in homepage: "indice" (elenco miniato con anteprima) oppure "nastro" (regioni a fisarmonica) */
  gameLayout: "nastro",
  realmCategories: [],
  guideCategory: "",
  avatars: true,
  kingdoms: {},
  groups: {
    Amministratore: { acc: "#C39A52", motto: "Staff", icon: "crown" },
    Moderatore: { acc: "#B85A3C", motto: "Staff", icon: "help" },
    Staff: { acc: "#C39A52", motto: "Staff", icon: "crown" },
    Players: { acc: "#B49866", motto: "Giocatori", icon: "users" },
    Readers: { acc: "#9A8A74", motto: "Lettori", icon: "eye" },
  },
  registryTopic: "",
  doneSection: "65123243",
  sheetSections: ["65112852", "65112853"],
  turnSections: [
    "65112857", "65112858", "65123229", "65123230", "65123231", "65123232", "65123233", "65123234", "65123235",
    "65123236", "65123237", "65123238", "65123239", "65123240",
  ],
  hiddenUsers: [],
  credits: [
    ["Skin e codice", "Skylark"],
    ["Ispirazione", "The Rains of Castamere (solo come ispirazione)"],
    ["Ambientazione", "Il mondo delle Cronache del Ghiaccio e del Fuoco di George R. R. Martin, con storia e personaggi originali"],
    ["Sistema di gioco", "A Song of Ice and Fire Roleplaying (Green Ronin), in una versione semplificata"],
    ["Fotografie", "Unsplash"],
    ["Caratteri", "Cinzel, Cinzel Decorative, Alegreya, Alegreya Sans e IM Fell English (Google Fonts)"],
    ["Piattaforma", "ForumFree"],
  ],
  /* gruppi di sezioni: sottotitolo, iniziale e stemma (porta, catena, spade, ghiaccio, piume, candele) */
  catInfo: {
    "le porte": ["Primi passi", "P", "porta"],
    "la cittadella": ["Personaggi, casate e volti", "C", "catena"],
    "i sette regni": ["Dalla Barriera alle sabbie di Dorne", "R", "spade"],
    "oltre i regni": ["Ghiaccio a nord, mare a est", "O", "ghiaccio"],
    "corvi e trame": ["Missive, eventi e voci di corte", "T", "piume"],
    "fuori dal gioco": ["Accanto al focolare", "F", "candele"],
  },
  /* sezioni: colore, foto (Unsplash), citazione */
  sections: {
    f65112848: { acc: "#C39A52", img: wsArt("2019/11/KAR-GoT7-archmaester-768x415.jpg"), quote: "Prima di giurare, si leggono le leggi del regno." },
    f65112849: { acc: "#C39A52", img: wsArt("2019/11/KAR-GoT6-mereen-gates-768x430.jpg"), quote: "Ogni viaggiatore dice il proprio nome al cancello." },
    f65112850: { acc: "#B85A3C", img: wsArt("2019/11/KAR-GoT7-map-768x920.jpg"), quote: "I bandi della corte, inchiodati alla porta del salone." },
    f65112851: { acc: "#9A8A74", img: wsArt("2019/12/KAR-GoT5-bank-768x646.jpg"), quote: "Stendardi amici, giunti da altre terre." },
    f65112852: { acc: "#C39A52", img: wsArt("2019/11/KAR-GoT6-citadel-768x906.jpg"), quote: "Registrati e sigillati dai maestri della Cittadella." },
    f65112853: { acc: "#C39A52", img: wsArt("2019/11/KAR-GoT2-harrenhal-1-768x949.jpg"), quote: "Inchiostro ancora fresco, in attesa di ceralacca." },
    f65112854: { acc: "#B03A2E", img: wsArt("2019/12/KAR-GoT8-kingslanding12-768x432.jpg"), quote: "Ogni stemma racconta una guerra, ogni motto una promessa." },
    f65112855: { acc: "#C39A52", img: wsArt("2019/12/KAR-GoT8-winterfell2-768x432.jpg"), quote: "Un volto da prestare a un nome nuovo." },
    f65112856: { acc: "#B85A3C", img: wsArt("2019/11/KAR-GoT7-dragonstone3-768x432.jpg"), quote: "Il sangue chiama il sangue, e i debiti chiamano i debitori." },
    f65112857: { acc: "#A3B1B8", img: wsArt("2019/11/KAR-GoT8-winterfell3-768x395.jpg"), quote: "Nel Nord la neve cancella le orme, non i torti." },
    f65112858: { acc: "#5E8C80", img: wsArt("2019/11/KAR-GoT8-silence-1-768x415.jpg"), quote: "Ciò che il mare prende, il ferro lo riscatta." },
    f65123229: { acc: "#4A86A8", img: wsArt("2019/11/KAR-GoT2-harrenhal2-1-768x429.jpg"), quote: "Ogni guado ha visto passare un esercito." },
    f65123230: { acc: "#8EB2E0", img: wsPhoto("1715435967746-ecd128f73d29"), quote: "Alti come le vette, e altrettanto freddi." },
    f65123231: { acc: "#D4A72C", img: wsPhoto("1629274747234-3607bb8b8334"), quote: "L’oro scorre nelle colline come il sangue nelle vene." },
    f65123232: { acc: "#B03A2E", img: wsArt("2019/11/KAR-GoT4-redkeep-2-768x464.jpg"), quote: "Mille torri, mille orecchie, un solo trono." },
    f65123233: { acc: "#7AA255", img: wsArt("2019/11/KAR-GoT6-oldtown-768x430.jpg"), quote: "Anche la rosa più dolce nasconde le spine." },
    f65123234: { acc: "#8A7BB8", img: wsArt("2019/11/KAR-GoT3-dragonstine-768x665.jpg"), quote: "Qui le tempeste hanno un nome, e un rancore." },
    f65123235: { acc: "#D9783A", img: wsArt("2019/11/KAR-GoT6-mereen-park-768x432.jpg"), quote: "Il sole non perdona, e Dorne nemmeno." },
    f65123236: { acc: "#CFE3EA", img: wsArt("2019/12/KAR-GoT7-eastwatch2-768x433.jpg"), quote: "Oltre il ghiaccio, la notte è più lunga." },
    f65123237: { acc: "#B0619A", img: wsArt("2019/11/KAR-GoT5-bravos-768x368.jpg"), quote: "Ogni porto ha un prezzo, ogni prezzo un porto." },
    f65123238: { acc: "#9A8A74", img: wsPhoto("1572608705929-0e245b6fa24d"), quote: "Ali scure, parole scure." },
    f65123239: { acc: "#B85A3C", img: wsArt("2019/11/KAR-GoT6-wunwun2-768x439.jpg"), quote: "Quando i lord muovono le armate, i regni tremano." },
    f65123240: { acc: "#8A7BB8", img: wsArt("2019/11/KAR-GoT2-qarth-768x432.jpg"), quote: "Gli uccellini cantano a chi sa ascoltare." },
    f65123241: { acc: "#B49866", img: wsPhoto("1652862730477-782a6dcb2385"), quote: "Vino caldo, fuoco acceso, nessuna spada sul tavolo." },
    f65123242: { acc: "#B49866", img: wsPhoto("1586165368502-1bad197a6461"), quote: "Ogni gioco è un piccolo trono." },
    f65123243: { acc: "#9A8A74", img: wsArt("2019/12/KAR-GoT8-kingslanding15-768x432.jpg"), quote: "Storie concluse, custodite dai maestri." },
  },
};
