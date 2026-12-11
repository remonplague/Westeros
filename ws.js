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
  /* la barra in alto resta pulita: le sezioni stanno nella barra laterale */
  nav: [],
  railLogo: "",
  rail: [
    { group: "Cronache" },
    { label: "Home", href: "/", icon: "home" },
    { label: "Manuale", href: "/?f=65112848", icon: "book" },
    { label: "Corvi e trame", href: "/?f=65123238", icon: "mask" },
    { group: "La Cittadella" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Schede in revisione", href: "/?f=65112853", icon: "pen" },
    { label: "Schede approvate", href: "/?f=65112852", icon: "scroll" },
    { label: "Casate", href: "/?f=65112854", icon: "shield" },
    { group: "Archivi" },
    { label: "Giocate concluse", href: "/?f=65123243", icon: "archive" },
    { label: "Bacheca", href: "/?f=65112850", icon: "banner" },
  ],
  /* icone (tratto sottile, 24x24): quelle con lo stesso nome del motore lo sostituiscono ovunque, barra in alto compresa */
  icons: {
    home: "M4 21V9.5l1.5-1V5H8v2h2V5h4v2h2V5h2.5v3.5l1.5 1V21M3 21h18M10 21v-4.5a2 2 0 0 1 4 0V21M7.5 12.5h1M15.5 12.5h1",
    book: "M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5zM5 20.5A2.5 2.5 0 0 0 7.5 23H19v-5M19 8.5h2v4h-2M12 6.5v7M9.5 9h5",
    users: "M5.5 21v-6.5C5.5 9 8.4 5 12 5s6.5 4 6.5 9.5V21zM5.5 14h13M12 14v7M8.5 17.5h1.5M14 17.5h1.5M12 5V2.5M10.5 3.5h3",
    user: "M6 21v-1.5a6 6 0 0 1 12 0V21M12 13.5c2.2 0 4-1.8 4-4V7l-4-3.5L8 7v2.5c0 2.2 1.8 4 4 4zM8 7.5h8",
    scroll: "M7 3h11a2 2 0 0 1 2 2v12M7 3a2 2 0 0 0-2 2v13a3 3 0 0 0 3 3h10a2 2 0 0 0 2-2v-2H10v2a2 2 0 0 1-2 2M7 3a2 2 0 0 1 2 2v1H5M11 8.5h5M11 12h5",
    chat: "M3 6.5h18v11H3zM3 6.5l9 6 9-6M9.8 15.4a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0",
    mail: "M3 6.5h18v11H3zM3 6.5l9 6 9-6M9.8 15.4a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0",
    bell: "M12 3v1.5M7 16.5 8 10a4 4 0 0 1 8 0l1 6.5zM5 16.5h14M10.5 19.5a1.5 1.5 0 0 0 3 0",
    crown: "M3 18.5h18M4 18.5 3 8l5 4.2L12 5l4 7.2L21 8l-1 10.5M12 5V3.5M7.5 21h9",
    star: "M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z",
    archive: "M3.5 10a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v1h-17zM3.5 11h17v9h-17zM12 9v5M10.5 14h3",
    pen: "M20 3.5C13 4 8 9 6 16.5L5 21M20 3.5c-.5 6.5-4.5 10.5-11.5 11.5M15 7.5l-5.5 5.5",
    up: "M12 20V5M7.5 9.5 12 5l4.5 4.5M10 20l2-2 2 2",
    arrowdown: "M12 4v15M7.5 14.5 12 19l4.5-4.5M10 4l2 2 2-2",
    search: "M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.5 15.5l5.5 5.5M10.5 7v7M7 10.5h7",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.6-2.7 2.6M12 17h.01",
    rss: "M5 3v18M5 4h11l-2.5 4L16 12H5",
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    castle: "M4 21V9l2-1V5h2v2h2V5h4v2h2V5h2v3l2 1v12M4 21h16M10 21v-5a2 2 0 0 1 4 0v5M8 12h.01M16 12h.01",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M4 6c3-1 5-1 8 0 3-1 5-1 8 0v5c0 5-4 9-8 9s-8-4-8-9zM8 11h2M14 11h2M9 16c2 1 4 1 6 0",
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
    shield: "M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6zM12 3v18M4.2 11.5h15.6",
    raven: "M2.5 20.5 8 15M8 15c-.6-4.4 1.6-8 5-9.6 1.6-1.6 3.8-2 5.4-1.2L21.5 6l-2.8.9c.6 4.6-1.8 8.8-6.4 10.1M8 15c1.9.6 3.8.8 5.3 1.7M11.5 17l-.8 4.5M14 17l1.2 4.5M16.6 6.2h.01",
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
    ["Sistema di gioco", "Forged in the Dark fatto in casa, basato su Blades in the Dark (bladesinthedark.com) di One Seven Design, sviluppato e scritto da John Harper, con licenza Creative Commons Attribution 3.0 Unported"],
    ["Immagini", "Unsplash e, come segnaposto, concept art di Game of Thrones dello studio Karakter"],
    ["Caratteri", "Playfair Display, IBM Plex Mono, Source Serif 4, Source Sans 3 e UnifrakturMaguntia (Google Fonts)"],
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
(function (c) {
  var b = c.banners || [];
  if (!c.banner && b.length) c.banner = b[Math.floor(Math.random() * b.length)];
  if (/[?&]pag=/.test(document.URL)) document.documentElement.classList.add("wg-custom-page");
})(window.WG_CONFIG);
(function () {
  "use strict";
  var AMP = "&";
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  /* le regioni: il personaggio appartiene a una di queste (campo Regione della scheda) */
  var RI = {
    nord: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 5l2.5-1.5M9.5 20.5L12 19l2.5 1.5M3 10.2l2.6.2-.9 2.5M21 13.8l-2.6-.2.9-2.5M3 13.8l2.6-.2-.9-2.5M21 10.2l-2.6.2.9 2.5"/>',
    isole: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 10.5h8M5 14c0 4 3.2 7 7 7s7-3 7-7M5 14l-2 1.5M19 14l2 1.5"/>',
    fiumi: '<path d="M3 12c3-4 8-5.5 12-3l4-3v12l-4-3c-4 2.5-9 1-12-3z"/><path d="M8 11.5h.01M2 20c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/>',
    valle: '<path d="M2 21l6.5-10 4 5.5 3-4L22 21z"/><path d="M16.5 3.2a4 4 0 1 0 3.3 6.3 3.2 3.2 0 0 1-3.3-6.3z"/>',
    ovest: '<path d="M4 20l9-9M13 11c1-3 4-6 8-6-1 4-4 7-7 8M8 7c-3 0-5 2-5 4 2 0 4-1 5-4z"/><circle cx="17.5" cy="17.5" r="3"/>',
    corona: '<path d="M3 18h18M4 18L3 7l5 4 4-6 4 6 5-4-1 11"/><path d="M8 21h8"/>',
    altopiano: '<path d="M12 21v-7M12 14c-4 0-6-3-6-6 2 0 4 1 5 3M12 14c4 0 6-3 6-6-2 0-4 1-5 3M9 6c0-2 1.5-3 3-3s3 1 3 3-1.5 3-3 3-3-1-3-3zM12 18c-2-1.5-4-1.5-5 0"/>',
    tempesta: '<path d="M13 2L5 13.5h6L9.5 22 19 9.5h-6.5z"/>',
    dorne: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    barriera: '<path d="M3 21V9h18v12M3 13h18M3 17h18M8 9v4M14 9v4M11 13v4M17 13v4M6 17v4M13 17v4M19 17v4M3 9l2-4h14l2 4"/>',
    mare: '<path d="M3 16l2 4h14l2-4zM12 3v13M12 4.5l6 9.5h-6M12 6.5L7 14h5"/>',
    errante: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  };
  var VILL = [
    { k: "nord", re: /\bnord\b|grande inverno|porto bianco|moat cailin|bosco dei lupi|ultimo focolare|tumulo|piazza di torrhen|isola degli orsi/, name: "Il Nord", land: "Il Nord", kanji: "N", c: "#A3B1B8", f: "65112857" },
    { k: "isole", re: /isole di ferro|isola di ferro|pyke|harlaw|wyk|orkmont|uomini di ferro|nato dal ferro|nata dal ferro/, name: "Isole di Ferro", land: "Le Isole di Ferro", kanji: "I", c: "#5E8C80", f: "65112858" },
    { k: "fiumi", re: /terre dei fiumi|fiumi|delta delle acque|harrenhal|torri gemelle|occhio degli dei|tridente/, name: "Terre dei Fiumi", land: "Le Terre dei Fiumi", kanji: "F", c: "#4A86A8", f: "65123229" },
    { k: "valle", re: /\bvalle\b|nido dell.aquila|porto gabbiano|monti della luna|arryn/, name: "La Valle", land: "La Valle di Arryn", kanji: "V", c: "#8EB2E0", f: "65123230" },
    { k: "ovest", re: /terre dell.ovest|\bovest\b|occidente|castel granito|lannisport|dente d.oro|castamere/, name: "Terre dell’Ovest", land: "Le Terre dell’Ovest", kanji: "O", c: "#D4A72C", f: "65123231" },
    { k: "corona", re: /terre della corona|\bcorona\b|approdo del re|roccia del drago|acque nere|valle oscura|rosby/, name: "Terre della Corona", land: "Le Terre della Corona", kanji: "C", c: "#B03A2E", f: "65123232" },
    { k: "altopiano", re: /altopiano|alto giardino|vecchia citta|arbor|cittadella|alta fortezza/, name: "L’Altopiano", land: "L’Altopiano", kanji: "A", c: "#7AA255", f: "65123233" },
    { k: "tempesta", re: /tempesta|capo tempesta|tarth|marche|bosco della pioggia/, name: "Terre della Tempesta", land: "Le Terre della Tempesta", kanji: "T", c: "#8A7BB8", f: "65123234" },
    { k: "dorne", re: /dorne|dornish|dorniano|dorniana|lancia del sole|giardini dell.acqua|montagne rosse|rhoynar/, name: "Dorne", land: "Dorne", kanji: "D", c: "#D9783A", f: "65123235" },
    { k: "barriera", re: /oltre la barriera|barriera|castello nero|bruti|popolo libero|foresta stregata|guardiani della notte/, name: "Oltre la Barriera", land: "Oltre la Barriera", kanji: "B", c: "#CFE3EA", f: "65123236" },
    { k: "mare", re: /mare stretto|essos|citta libere|braavos|pentos|volantis|lys|myr|tyrosh|norvos|qohor|lorath|dothraki/, name: "Oltre il Mare Stretto", land: "Le Città Libere", kanji: "E", c: "#B0619A", f: "65123237" },
  ];
  var NUKE = { k: "errante", name: "Errante", land: "Senza una terra", kanji: "◆", c: "#B49866" };
  var NONE = { k: "none", name: "", land: "", kanji: "◆", c: "#C39A52" };
  /* sistema di gioco: Forged in the Dark adattato a Westeros. Tre attributi, quattro azioni ciascuno (0-4 punti).
     Il nome del primo attributo si cambia qui sotto (ATTRS[0].name) e nel Manuale. */
  var ATTRS = [
    { k: "piuma", name: "Piuma", acts: [["osservare", "Osservare"], ["studiare", "Studiare"], ["cacciare", "Cacciare"], ["tramare", "Tramare"]] },
    { k: "ferro", name: "Ferro", acts: [["combattere", "Combattere"], ["tirare", "Tirare"], ["cavalcare", "Cavalcare"], ["muoversi", "Muoversi"]] },
    { k: "gemma", name: "Gemma", acts: [["persuadere", "Persuadere"], ["ingannare", "Ingannare"], ["comandare", "Comandare"], ["frequentare", "Frequentare"]] },
  ];
  var STATS = [];
  ATTRS.forEach(function (A) {
    A.acts.forEach(function (x) {
      STATS.push(x);
    });
  });
  var RANKS = ["Popolano", "Cavaliere", "Nobile minore", "Grande casata", "Sangue reale"];
  var CONDS = [];
  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function num(v) {
    var m = String(v || "")
      .replace(",", ".")
      .match(/[0-9]+([.][0-9]+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function prof(mid) {
    return "/?act=Profile" + AMP + "MID=" + mid;
  }
  function villageOf(c) {
    c = c || {};
    var t = fold(c.villaggio),
      r = fold(c.regno);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(t)) return VILL[i];
    for (var j = 0; j < VILL.length; j++) if (VILL[j].re.test(r)) return VILL[j];
    if (t || r) return NUKE;
    return null;
  }
  /* sigillo di ceralacca con l'emblema della regione */
  function crest(v, cls) {
    var ic = RI[v.k];
    return (
      '<span class="al-crest ws-seal' +
      (cls ? " " + cls : "") +
      '" style="--vc:' +
      v.c +
      '">' +
      (ic
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic + "</svg>"
        : "<i>" + v.kanji + "</i>") +
      "</span>"
    );
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return s < 60 ? "adesso" : Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    if (s < 172800) return "ieri";
    if (s < 2592000) return Math.floor(s / 86400) + " giorni fa";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function dateIt(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return "";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function maxOf(v) {
    var s = String(v || ""),
      m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
    if (m) return +m[2];
    var n = num(s);
    return isNaN(n) ? 0 : n;
  }
  var BMOVES = {};
  function snum(v) {
    var m = String(v == null ? "" : v)
      .replace(/−/g, "-")
      .match(/[-+]?\s*[0-9]+/);
    return m ? parseInt(m[0].replace(/\s+/g, ""), 10) : NaN;
  }
  function sgn(n) {
    return isNaN(n) ? "-" : n > 0 ? "+" + n : String(n);
  }
  function h(x) {
    return String(x == null ? "" : x).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }
  /* punti in un'azione: da 0 a 4 */
  function rank(c, k) {
    var n = snum((c || {})[k]);
    return isNaN(n) ? 0 : Math.max(0, Math.min(4, n));
  }
  function specs() {
    return "";
  }
  function hasSystem(c) {
    c = c || {};
    if (c.archetipo) return true;
    for (var i = 0; i < STATS.length; i++) if (!isNaN(snum(c[STATS[i][0]]))) return true;
    return false;
  }
  function statRaw(c) {
    c = c || {};
    return STATS.map(function (s) {
      return snum(c[s[0]]);
    });
  }
  function statVals(c) {
    return STATS.map(function (s) {
      return rank(c, s[0]);
    });
  }
  /* valore di un attributo: quante delle sue azioni hanno almeno un punto */
  function attrVal(c, A) {
    return A.acts.filter(function (x) {
      return rank(c, x[0]) > 0;
    }).length;
  }
  function principles(c) {
    var p = String((c || {}).principi || "")
      .split(/\s*[\/·|,]\s*|\s+e\s+/)
      .map(function (x) {
        return x.trim();
      })
      .filter(Boolean);
    return p.length >= 2 ? [p[0], p[1]] : null;
  }
  /* la Bilancia: da -3 (primo principio) a +3 (secondo); "1 Dovere", "2 verso Libertà", "-1", "0" */
  function balVal(c) {
    var raw = String((c || {}).bilancia || "").trim();
    if (!raw) return NaN;
    var n = snum(raw);
    if (isNaN(n)) return 0;
    var P = principles(c),
      f = fold(raw);
    if (P && n > 0) {
      if (f.indexOf(fold(P[0])) > -1) return -Math.min(3, n);
      if (f.indexOf(fold(P[1])) > -1) return Math.min(3, n);
    }
    return Math.max(-3, Math.min(3, n));
  }
  function balance(c, big) {
    var P = principles(c);
    if (!P) return "";
    var v = balVal(c);
    if (isNaN(v)) v = 0;
    var cells = "";
    for (var i = -3; i <= 3; i++) cells += "<i" + (i === v ? ' class="on"' : i === 0 ? ' class="mid"' : "") + "></i>";
    return (
      '<div class="ws-bal' +
      (big ? " is-big" : "") +
      '" title="La Bilancia: ' +
      h(v === 0 ? "in equilibrio" : Math.abs(v) + " verso " + (v < 0 ? P[0] : P[1])) +
      '"><span class="ws-bal-a' +
      (v < 0 ? " is-on" : "") +
      '">' +
      h(P[0]) +
      '</span><span class="ws-bal-s">' +
      cells +
      '</span><span class="ws-bal-b' +
      (v > 0 ? " is-on" : "") +
      '">' +
      h(P[1]) +
      "</span></div>"
    );
  }
  function pips(n, max, cls) {
    var o = "";
    for (var i = 1; i <= max; i++) o += "<i" + (i <= n ? ' class="on"' : "") + "></i>";
    return '<span class="' + (cls || "ws-pips") + '">' + o + "</span>";
  }
  function listOf(v) {
    var t = String(v || "").trim();
    if (!t || /^(nessun[oa]?|-|—)$/i.test(t)) return [];
    return t
      .split(/\s*[;,]\s*(?![^()]*\))/)
      .map(function (x) {
        return x.trim();
      })
      .filter(Boolean);
  }
  function derived(c) {
    c = c || {};
    return {
      tensione: Math.max(0, Math.min(9, snum(c.tensione) || 0)),
      rango: snum(c.rango),
      monete: snum(c.monete),
      forziere: snum(c.forziere),
      esperienza: snum(c.esperienza),
    };
  }
  function radar() {
    return "";
  }
  function rankName(r) {
    return isNaN(r) ? "" : RANKS[Math.max(0, Math.min(4, r))] || "";
  }
  /* le tre colonne degli attributi, con le azioni a punti */
  function attrsHtml(c) {
    return (
      '<div class="ws-fd-attrs">' +
      ATTRS.map(function (A) {
        var v = attrVal(c, A);
        return (
          '<div class="ws-fd-attr is-' +
          A.k +
          '"><div class="ws-fd-ah"><b>' +
          h(A.name) +
          "</b><em>" +
          v +
          "</em></div>" +
          A.acts
            .map(function (x) {
              var r = rank(c, x[0]);
              return '<div class="ws-fd-act' + (r ? "" : " is-zero") + '"><span>' + h(x[1]) + "</span>" + pips(r, 4) + "</div>";
            })
            .join("") +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }
  /* il riquadro sotto il ritratto, nei messaggi e nel pannello */
  function statTiles(c, compact) {
    if (!hasSystem(c)) return "";
    var D = derived(c),
      dn = listOf(c.doni),
      top = [c.archetipo ? "<b>" + h(c.archetipo) + "</b>" : "", !isNaN(D.rango) ? "<span>Rango " + D.rango + (rankName(D.rango) ? " · " + h(rankName(D.rango)) : "") + "</span>" : ""]
        .filter(Boolean)
        .join("");
    return (
      '<div class="ws-fd' +
      (compact ? " is-compact" : "") +
      '">' +
      (top ? '<div class="ws-fd-top">' + top + "</div>" : "") +
      attrsHtml(c) +
      '<div class="ws-fd-row"><span class="ws-fd-k">Tensione</span>' +
      pips(D.tensione, 9, "ws-pips is-stress") +
      "<em>" +
      D.tensione +
      "/9</em></div>" +
      balance(c) +
      (dn.length
        ? '<div class="ws-fd-gifts">' +
          dn
            .map(function (g) {
              return "<span>" + h(g) + "</span>";
            })
            .join("") +
          "</div>"
        : "") +
      "</div>"
    );
  }
  /* la scheda completa: le stesse cose, piu' doti, ferite, cicatrici, ricchezza */
  function abilities(c) {
    if (!hasSystem(c)) return "";
    var D = derived(c),
      rows = [
        ["Doti", listOf(c.doti).join(" · ")],
        ["Doni del sangue", listOf(c.doni).join(" · ")],
        ["Ferite", listOf(c.ferite).join(" · ") || "nessuna"],
        ["Cicatrici", listOf(c.cicatrici).join(" · ") || "nessuna"],
        ["Armatura", c.armatura || ""],
        ["Conforto", c.conforto || ""],
        ["Ricchezza", [!isNaN(D.monete) ? D.monete + " monete" : "", !isNaN(D.forziere) ? "Forziere " + D.forziere : ""].filter(Boolean).join(" · ")],
        ["Esperienza", !isNaN(D.esperienza) ? String(D.esperienza) : ""],
      ].filter(function (r) {
        return r[1];
      });
    var top = [c.archetipo ? "<b>" + h(c.archetipo) + "</b>" : "", !isNaN(D.rango) ? "<span>Rango " + D.rango + (rankName(D.rango) ? " · " + h(rankName(D.rango)) : "") + "</span>" : ""]
      .filter(Boolean)
      .join("");
    return (
      '<div class="ws-fd is-full">' +
      (top ? '<div class="ws-fd-top">' + top + "</div>" : "") +
      attrsHtml(c) +
      '<div class="ws-fd-row"><span class="ws-fd-k">Tensione</span>' +
      pips(D.tensione, 9, "ws-pips is-stress") +
      "<em>" +
      D.tensione +
      "/9</em></div>" +
      balance(c, true) +
      '<dl class="ws-fd-dl">' +
      rows
        .map(function (r) {
          return "<div><dt>" + h(r[0]) + "</dt><dd>" + h(r[1]) + "</dd></div>";
        })
        .join("") +
      "</dl></div>"
    );
  }
  /* la pagina della scheda: il cruscotto del personaggio in gioco */
  var ATTR_SUB = { piuma: "mente e astuzia", ferro: "armi e corpo", gemma: "corte e parola" };
  function sheetSys(c) {
    if (!hasSystem(c)) return "";
    var D = derived(c),
      P = principles(c),
      bv = balVal(c),
      rk = !isNaN(D.rango) ? Math.max(0, Math.min(4, D.rango)) : NaN,
      sc = listOf(c.cicatrici),
      fe = listOf(c.ferite),
      dn = listOf(c.doni),
      dt = listOf(c.doti),
      xp = !isNaN(D.esperienza) ? D.esperienza : 0,
      k = function (t) {
        return '<span class="ws-k">' + h(t) + "</span>";
      };
    if (isNaN(bv)) bv = 0;
    var top =
      '<div class="ws-sy-top">' +
      '<div class="ws-sy-cell ws-sy-arch">' + k("Archetipo") + "<b>" + h(c.archetipo || "—") + "</b>" + (P ? "<small>" + h(P[0]) + " &middot; " + h(P[1]) + "</small>" : "") + "</div>" +
      '<div class="ws-sy-cell ws-sy-rank">' + k("Rango") + "<b>" + (isNaN(rk) ? "—" : rk) + "</b><small>" + h(rankName(rk) || "") + "</small>" + (isNaN(rk) ? "" : pips(rk, 4, "ws-pips is-rank")) + "</div>" +
      '<div class="ws-sy-cell ws-sy-bal">' + k("La Bilancia") + balance(c, true) + "<small>" + (P ? (bv === 0 ? "in equilibrio" : Math.abs(bv) + " verso " + h(bv < 0 ? P[0] : P[1])) : "") + "</small></div>" +
      "</div>";
    var attrs =
      '<div class="ws-sy-attrs">' +
      ATTRS.map(function (A) {
        var v = attrVal(c, A);
        return (
          '<div class="ws-sy-a is-' + A.k + '"><header><div><b>' + h(A.name) + "</b><span>" + h(ATTR_SUB[A.k] || "") + "</span></div><em>" + v + "</em></header>" +
          A.acts
            .map(function (x) {
              var r = rank(c, x[0]);
              return '<div class="ws-sy-act' + (r ? "" : " is-zero") + '"><span>' + h(x[1]) + "</span>" + pips(r, 4) + "</div>";
            })
            .join("") +
          "</div>"
        );
      }).join("") +
      "</div>";
    var scars = "";
    for (var i = 0; i < 4; i++) scars += "<i" + (sc[i] ? ' class="on" title="' + h(sc[i]) + '"' : "") + "></i>";
    var state =
      '<div class="ws-sy-state">' +
      '<div class="ws-sy-cell ws-sy-ten">' + k("Tensione") + pips(D.tensione, 9, "ws-pips is-stress") + "<em>" + D.tensione + "<small>/9</small></em></div>" +
      '<div class="ws-sy-cell">' + k("Cicatrici") + '<span class="ws-sy-scars">' + scars + "</span><b>" + h(sc.join(" · ") || "nessuna") + "</b></div>" +
      '<div class="ws-sy-cell">' + k("Ferite") + "<b>" + h(fe.join(" · ") || "nessuna") + "</b></div>" +
      '<div class="ws-sy-cell">' + k("Armatura") + "<b>" + h(c.armatura || "nessuna") + "</b></div>" +
      "</div>";
    var gifts = dn.length || dt.length
      ? '<div class="ws-sy-gifts">' +
        dn.map(function (g) {
          return '<div class="ws-sy-gift is-blood">' + k("Dono del sangue") + "<b>" + h(g) + "</b></div>";
        }).join("") +
        dt.map(function (g) {
          return '<div class="ws-sy-gift">' + k("Dote") + "<b>" + h(g) + "</b></div>";
        }).join("") +
        "</div>"
      : "";
    var coins = isNaN(D.monete) ? "" : pips(Math.max(0, Math.min(4, D.monete)), 4, "ws-pips is-coin");
    var chest = isNaN(D.forziere) ? 0 : Math.max(0, Math.min(40, D.forziere));
    var res =
      '<div class="ws-sy-res">' +
      '<div class="ws-sy-cell">' + k("Monete") + coins + "<em>" + (isNaN(D.monete) ? "—" : D.monete) + "<small>/4</small></em></div>" +
      '<div class="ws-sy-cell">' + k("Forziere") + '<span class="ws-sy-bar"><i style="width:' + (chest / 40) * 100 + '%"></i></span><em>' + chest + "<small>/40</small></em></div>" +
      '<div class="ws-sy-cell">' + k("Esperienza") + '<span class="ws-sy-bar is-xp"><i style="width:' + Math.min(100, (xp % 5) * 20) + '%"></i></span><em>' + xp + "<small> px</small></em></div>" +
      (c.conforto ? '<div class="ws-sy-cell is-wide">' + k("Conforto") + "<b>" + h(c.conforto) + "</b></div>" : "") +
      "</div>";
    return '<div class="ws-sy">' + top + attrs + state + gifts + res + "</div>";
  }
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function growth() {
    return "";
  }
  /* righe speciali in fondo ai post di gioco: per ora solo "Luogo:" */
  function postState(tbl) {
    if (!tbl) return null;
    var cell = tbl.querySelectorAll("td");
    cell = cell[cell.length - 1];
    if (!cell) return null;
    var st = {},
      lines = [],
      cur = [];
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      cur.push(n);
      if (n.nodeName === "BR") {
        lines.push(cur);
        cur = [];
      }
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (ns) {
      var t = ns
          .map(function (n) {
            return n.textContent || "";
          })
          .join("")
          .replace(/\s+/g, " ")
          .trim(),
        m = t.match(/^(luogo)\s*:\s*(.*)$/i);
      if (!m) return;
      st[fold(m[1])] = m[2].trim();
      ns.forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
    if (!Object.keys(st).length) return null;
    var last = cell.lastChild;
    while (last && (last.nodeName === "BR" || (last.nodeType === 3 && !last.textContent.trim()))) {
      var p = last.previousSibling;
      cell.removeChild(last);
      last = p;
    }
    return st;
  }
  function stateHtml() {
    return "";
  }
  function villageByText(s) {
    s = fold(s);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(s)) return VILL[i];
    return null;
  }
  window.NR = {
    VILL: VILL,
    NUKE: NUKE,
    NONE: NONE,
    STATS: STATS,
    fold: fold,
    num: num,
    prof: prof,
    villageOf: villageOf,
    villageByText: villageByText,
    crest: crest,
    ago: ago,
    dateIt: dateIt,
    maxOf: maxOf,
    statVals: statVals,
    radar: radar,
    snum: snum,
    sgn: sgn,
    statRaw: statRaw,
    fatigue: fatigue,
    conds: conds,
    balance: balance,
    principles: principles,
    balVal: balVal,
    statTiles: statTiles,
    abilities: abilities,
    sheetSys: sheetSys,
    derived: derived,
    hasSystem: hasSystem,
    rank: rank,
    RI: RI,
    growth: growth,
    postState: postState,
    stateHtml: stateHtml,
    BMOVES: BMOVES,
  };
})();
/* ===== WESTEROS - REGISTRO DEI PERSONAGGI: un solo caricamento per tutti i personaggi ===== */
(function () {
  function run(W) {
    if (W.alRegDone) return;
    W.alRegDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AL = window.NR || {},
      AMP = W.AMP || "&";
    var TID = String(C.registryTopic || "");
    if (!TID || !window.fetch || !window.DOMParser) return;
    var KEY = "al-reg1",
      AKEY = "al-acct1",
      TTL = 18e5,
      MARK = "NRREG1:",
      SECS = (C.sheetSections || []).map(String);
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function parseDoc(doc) {
      var p = one(".topic li.post table.color", doc) || one("li.post .color", doc);
      if (!p) return null;
      var s = p.textContent || "",
        i = s.indexOf(MARK);
      if (i < 0) return null;
      var a = s.indexOf("{", i),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) return null;
      try {
        var o = JSON.parse(s.slice(a, b + 1));
        return o && o.list ? o : null;
      } catch (e) {
        return null;
      }
    }
    var BID = d.body.id,
      here = BID === "topic" && param(location.search, "t") === TID;
    /* ----- lettura del registro (una pagina, tenuta per 30 minuti) ----- */
    var pending = null;
    function load(force) {
      if (here) {
        var r0 = parseDoc(d);
        W.store(KEY, { t: Date.now(), r: r0 });
        return P(r0);
      }
      var hit = W.store(KEY);
      if (!force && hit && hit.t > Date.now() - TTL) return P(hit.r || null);
      if (pending) return pending;
      pending = fetch("/?t=" + TID, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          W.store(KEY, { t: Date.now(), r: r });
          return r;
        })
        .catch(function () {
          return null;
        })
        .then(function (r) {
          pending = null;
          return r;
        });
      return pending;
    }
    function usable(r) {
      return r && r.t && r.list;
    }
    /* Aprendo Schedario o Approvate il registro si rilegge subito (al massimo ogni 2 minuti). */
    (function () {
      var f = param(location.search, "f");
      if (!f)
        all(".nav a").forEach(function (a) {
          var x = param(a.getAttribute("href"), "f");
          if (x) f = x;
        });
      if (!here && f && SECS.indexOf(f) > -1) {
        var hit = W.store(KEY);
        if (hit && hit.t < Date.now() - 12e4) W.store(KEY, { t: 0, r: null });
      }
    })();
    /* ----- dati dell'account (nome, avatar, gruppo) dall'API, a gruppi ----- */
    var AQ = {},
      timer = null;
    function acct(mid) {
      mid = String(mid);
      var c = W.store(AKEY) || {},
        u = c[mid];
      if (u && u.t > Date.now() - TTL) return P(u);
      if (AQ[mid]) return AQ[mid].p;
      var res,
        p = new Promise(function (r) {
          res = r;
        });
      AQ[mid] = { p: p, r: res };
      if (!timer) timer = setTimeout(flush, 0);
      return p;
    }
    function flush() {
      timer = null;
      var q = AQ,
        ids = Object.keys(q);
      AQ = {};
      P(W.apiUsers(ids))
        .then(function (us) {
          var c = W.store(AKEY) || {},
            by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = by[id] || {},
              o = { t: Date.now(), n: u.nickname || "", a: u.avatar || "", g: wsGroup(u, ""), m: u.messages || "" };
            c[id] = o;
            q[id].r(o);
          });
          var ks = Object.keys(c);
          if (ks.length > 300)
            ks.sort(function (a, b) {
              return c[a].t - c[b].t;
            })
              .slice(0, ks.length - 300)
              .forEach(function (k) {
                delete c[k];
              });
          W.store(AKEY, c);
        })
        .catch(function () {
          ids.forEach(function (id) {
            q[id].r({ n: "", a: "", g: "" });
          });
        });
    }
    /* ----- da qui in poi tutto il sito legge i personaggi dal registro ----- */
    var oldChar = W.getChar,
      oldIdx = W.sheetIndex;
    W.registry = load;
    W.sheetIndex = function () {
      return load().then(function (r) {
        if (!usable(r)) return oldIdx();
        var m = {};
        r.list.forEach(function (x) {
          if (x.s) m[String(x.m)] = x.s;
        });
        return m;
      });
    };
    W.getChar = function (mid) {
      mid = String(mid);
      return load().then(function (r) {
        if (!usable(r)) return oldChar(mid);
        var e = null;
        r.list.forEach(function (x) {
          if (String(x.m) === mid) e = x;
        });
        return acct(mid).then(function (u) {
          var c = {};
          if (e && e.s && e.s.ok && e.c)
            Object.keys(e.c).forEach(function (k) {
              c[k] = e.c[k];
            });
          c.mid = mid;
          c.nick = u.n || c.player || "";
          c.ava = u.a || "";
          c.gruppo = u.g || "";
          c.msg = u.m || "";
          if (e && e.s) c.sheet = e.s;
          return c;
        });
      });
    };
    /* ----- pagina del registro ----- */
    function isStaff() {
      var b = d.body.className;
      return /(^| )admin( |$)/.test(b) || /(^| )g1( |$)/.test(b);
    }
    function villageOf(c) {
      return AL.villageOf ? AL.villageOf(c) : null;
    }
    function page() {
      if (!here) return;
      var tp = one(".topic"),
        first = one("li.post", tp);
      if (!tp || !first) return;
      var r = parseDoc(d) || { v: 1, t: 0, list: [] };
      first.classList.add("al-reg-raw");
      var box = el("section", "al-reg");
      var list = one("ol.List", tp);
      (list && list.parentNode ? list.parentNode : tp).insertBefore(box, list || tp.firstChild);
      render(box, r);
      if (isStaff()) staffBox(box, r);
    }
    function render(box, r) {
      var ok = (r.list || []).filter(function (x) {
          return x.s && x.s.ok && x.c && x.c.nome;
        }),
        vills = {},
        none = 0;
      ok.forEach(function (x) {
        var v = villageOf(x.c);
        if (v) vills[v.k] = (vills[v.k] || 0) + 1;
        else none++;
      });
      var chips = (AL.VILL || [])
        .filter(function (v) {
          return vills[v.k];
        })
        .map(function (v) {
          return (
            '<button type="button" class="al-reg-chip" data-v="' + esc(v.k) + '" style="--vc:' + v.c + '"><b>' + vills[v.k] + "</b>" + esc(v.name) + "</button>"
          );
        })
        .join("");
      if (none) chips += '<button type="button" class="al-reg-chip" data-v="-"><b>' + none + "</b>Senza regione</button>";
      box.innerHTML =
        '<header class="al-reg-head"><span class="al-kick">La Cittadella</span><h2>Registro dei personaggi</h2><p>' +
        (ok.length
          ? "<b>" + ok.length + "</b> " + (ok.length === 1 ? "personaggio approvato" : "personaggi approvati")
          : "Ancora nessun personaggio nel registro.") +
        (r.t ? " · aggiornato " + esc(AL.ago ? AL.ago(r.t) : "") : "") +
        "</p></header>" +
        (ok.length
          ? '<div class="al-reg-tools"><input type="search" class="al-reg-q" placeholder="Cerca per nome, regione o giocatore" aria-label="Cerca nel registro"><div class="al-reg-chips"><button type="button" class="al-reg-chip is-on" data-v="">Tutti</button>' +
            chips +
            "</div></div>"
          : "") +
        '<div class="al-reg-grid"></div><div class="al-reg-staff"></div>';
      var grid = one(".al-reg-grid", box);
      ok.sort(function (a, b) {
        return (b.s.fame ? 1 : 0) - (a.s.fame ? 1 : 0) || String(a.c.nome).localeCompare(String(b.c.nome));
      });
      ok.forEach(function (x) {
        var c = x.c,
          v = villageOf(c),
          card = el("a", "al-reg-card" + (x.s.fame ? " is-fame" : ""));
        card.href = x.s.href;
        card.setAttribute("data-v", v ? v.k : "-");
        card.setAttribute("data-q", String([c.nome, c.casata, c.ruolo, c.villaggio, c.player].join(" ")).toLowerCase());
        if (v) card.style.setProperty("--vc", v.c);
        card.innerHTML =
          '<span class="al-reg-pic">' +
          (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(String(c.nome).charAt(0)) + "</i>") +
          (x.s.fame ? '<em title="Importante">★</em>' : "") +
          '</span><span class="al-reg-id"><b>' +
          esc(c.nome) +
          "</b><small>" +
          esc([c.ruolo, v ? v.name : c.villaggio].filter(Boolean).join(" · ")) +
          "</small>" +
          (c.casata ? "<span>Casata " + esc(c.casata) + "</span>" : "") +
          '<span class="al-reg-pl" data-mid="' +
          esc(x.m) +
          '">Interpretato da …</span></span>';
        grid.appendChild(card);
        acct(x.m).then(function (u) {
          var s = one(".al-reg-pl", card);
          if (s) s.textContent = "Interpretato da " + (u.n || c.player || "?");
        });
      });
      var q = one(".al-reg-q", box),
        cur = "";
      function filt() {
        var t = q ? q.value.trim().toLowerCase() : "";
        all(".al-reg-card", grid).forEach(function (cd) {
          var okV = !cur || cd.getAttribute("data-v") === cur,
            okQ = !t || cd.getAttribute("data-q").indexOf(t) > -1;
          cd.hidden = !(okV && okQ);
        });
      }
      if (q) q.addEventListener("input", filt);
      all(".al-reg-chip", box).forEach(function (b) {
        b.addEventListener("click", function () {
          cur = b.getAttribute("data-v");
          all(".al-reg-chip", box).forEach(function (x) {
            x.classList.toggle("is-on", x === b);
          });
          filt();
        });
      });
    }
    /* ----- strumenti dello staff: controllo e aggiornamento ----- */
    function grab(fid, ok) {
      var out = [];
      function pg(st) {
        return fetch("/?f=" + fid + (st ? AMP + "st=" + st : ""), { credentials: "same-origin" })
          .then(W.decodePage)
          .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html"),
              next = 0;
            all(".forum .big_list > li", doc).forEach(function (li) {
              var m = (li.className.match(/\bm(\d+)\b/) || [])[1],
                t = (li.className.match(/\bt(\d+)\b/) || [])[1],
                a = one(".web a", li);
              if (!m || !a || t === TID || li.classList.contains("annuncio")) return;
              if (/modello|regolamento|leggere|istruzioni|registro/i.test(tx(a))) return;
              out.push({ mid: m, href: a.getAttribute("href"), title: tx(a), ok: ok, fame: li.classList.contains("importante"), n: out.length });
            });
            all('a[href*="st="]', doc).forEach(function (a) {
              var h = a.getAttribute("href") || "";
              if (param(h, "f") !== fid) return;
              var s = +param(h, "st");
              if (s > st && (!next || s < next)) next = s;
            });
            return next ? pg(next) : out;
          });
      }
      return pg(0);
    }
    function lists() {
      return Promise.all(
        SECS.map(function (f, i) {
          return grab(f, i === 0);
        }),
      ).then(function (ls) {
        var map = {},
          order = [];
        ls.forEach(function (l) {
          l.forEach(function (x) {
            if (!map[x.mid]) {
              map[x.mid] = x;
              order.push(x.mid);
            }
          });
        });
        return order.map(function (m) {
          return map[m];
        });
      });
    }
    function staffBox(box, r) {
      var sb = one(".al-reg-staff", box);
      sb.innerHTML =
        '<div class="al-reg-adm"><div><b>Strumenti dello staff</b><p class="al-reg-msg">Controllo le schede…</p></div><button type="button" class="al-reg-go">Aggiorna registro</button></div>';
      var msg = one(".al-reg-msg", sb),
        go = one(".al-reg-go", sb);
      lists()
        .then(function (L) {
          var have = {},
            now = {};
          (r.list || []).forEach(function (x) {
            have[x.m] = x.s && x.s.ok ? "ok" : "wait";
          });
          L.forEach(function (x) {
            now[x.mid] = x.ok ? "ok" : "wait";
          });
          var add = 0,
            gone = 0,
            moved = 0;
          Object.keys(now).forEach(function (m) {
            if (!have[m]) add++;
            else if (have[m] !== now[m]) moved++;
          });
          Object.keys(have).forEach(function (m) {
            if (!now[m]) gone++;
          });
          var diff = add + gone + moved;
          msg.textContent = !r.t
            ? "Il registro è vuoto: premi il tasto per crearlo."
            : diff
              ? "Da aggiornare: " +
                [add ? add + " nuove" : "", moved ? moved + " approvate o spostate" : "", gone ? gone + " tolte" : ""].filter(Boolean).join(", ") +
                ". Le modifiche dentro le schede non si vedono da qui: aggiorna anche dopo averle cambiate."
              : "Nessuna scheda nuova o tolta. Se hai modificato una scheda, aggiorna comunque.";
          if (diff || !r.t) go.classList.add("is-hot");
        })
        .catch(function () {
          msg.textContent = "Non riesco a controllare le schede adesso.";
        });
      go.addEventListener("click", function () {
        if (go.disabled) return;
        go.disabled = true;
        msg.textContent = "Raccolgo le schede…";
        update(function (i, n) {
          msg.textContent = "Leggo le schede: " + i + " di " + n + "…";
        })
          .then(function (n) {
            msg.textContent = "Registro aggiornato: " + n + " personaggi. Ricarico…";
            W.store(KEY, { t: 0, r: null });
            setTimeout(function () {
              location.reload();
            }, 900);
          })
          .catch(function (e) {
            go.disabled = false;
            msg.textContent = "Aggiornamento non riuscito: " + (e && e.message ? e.message : "errore") + ".";
          });
      });
    }
    function update(progress) {
      return lists()
        .then(function (L) {
          var i = 0,
            out = [];
          function step() {
            if (i >= L.length) return P(out);
            var x = L[i++];
            progress(i, L.length);
            var e = { m: x.mid, s: { mid: x.mid, href: x.href, title: x.title, ok: x.ok, fame: x.fame, n: x.n } };
            if (!x.ok) {
              out.push(e);
              return step();
            }
            return fetch(x.href, { credentials: "same-origin" })
              .then(W.decodePage)
              .then(function (html) {
                var c = W.readSheetDoc ? W.readSheetDoc(new DOMParser().parseFromString(html, "text/html")) : null;
                if (c) {
                  delete c.galleria;
                  e.c = c;
                }
                out.push(e);
              })
              .catch(function () {
                out.push(e);
              })
              .then(function () {
                return new Promise(function (res) {
                  setTimeout(res, 250);
                });
              })
              .then(step);
          }
          return step();
        })
        .then(function (list) {
          return write({ v: 1, t: Date.now(), list: list }).then(function () {
            return list.filter(function (x) {
              return x.s.ok;
            }).length;
          });
        });
    }
    function ascii(s) {
      return s.replace(/[\u007f-￿\[\]<>&\/]/g, function (ch) {
        return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
      });
    }
    function write(data) {
      var ed = null;
      all("li.post", one(".topic"))
        .slice(0, 1)
        .forEach(function (li) {
          all("a", li).forEach(function (a) {
            if (/CODE=08/.test(a.getAttribute("href") || "")) ed = a.getAttribute("href");
          });
        });
      if (!ed) return Promise.reject(new Error("manca il tasto Modifica"));
      var json = JSON.stringify(data).replace(/"(?:[^"\\]|\\.)*"/g, function (x) {
        return ascii(x);
      });
      var body =
        "Elenco dei personaggi approvati, aggiornato dallo staff con il tasto Aggiorna registro. Non modificare questo messaggio a mano.\n[code]" +
        MARK +
        json +
        "[/code]";
      return fetch(ed, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            ta = one("textarea[name=Post]", doc),
            f = ta && ta.form;
          if (!f) throw new Error("modulo di modifica non trovato");
          var ps = new FormData();
          [].forEach.call(f.elements, function (e) {
            if (!e.name || e.disabled) return;
            var t = (e.type || "").toLowerCase();
            if (t === "file" || t === "button" || t === "reset" || t === "image") return;
            if (t === "submit") {
              if (/submit/i.test(e.name)) ps.append(e.name, e.value);
              return;
            }
            if ((t === "checkbox" || t === "radio") && !e.checked) return;
            ps.append(e.name, e.name === "Post" ? body : e.value);
          });
          var act = new URL(f.getAttribute("action") || location.pathname, location.href);
          if (act.origin !== location.origin) throw new Error("indirizzo del modulo inatteso");
          return fetch(act.href, { method: "POST", credentials: "same-origin", body: ps });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("il forum ha risposto " + res.status);
          return fetch("/?t=" + TID, { credentials: "same-origin" });
        })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          if (!r || r.t !== data.t) throw new Error("il messaggio non risulta aggiornato");
          return r;
        });
    }
    function boot() {
      setTimeout(function () {
        W.safe(page);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function brand() {
    var bar = document.querySelector(".wg-topbar");
    if (!bar || bar.querySelector(".al-brand")) return;
    var a = document.createElement("a");
    a.className = "al-brand";
    a.href = "/";
    a.innerHTML =
      '<span class="al-brand-plate al-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18"/><path d="M20 6.5v27M16.5 12h7M20 7.5"/><path class="al-dot" d="M11 25.5v-7l2.6 2.8 2.8-5 2.2 3.6L20 15l1.4 4.9 2.2-3.6 2.8 5 2.6-2.8v7z"/><path d="M11 28h18"/></svg></span><span class="al-brand-name"><em>Cronache</em> dei Sette Regni</span>';
    bar.insertBefore(a, bar.firstChild);
    var t = document.querySelector(".wg-theme-btn"),
      right = bar.querySelector("ul.right");
    if (t && right && !right.querySelector(".al-theme")) {
      var li = document.createElement("li");
      li.className = "al-theme";
      var b = document.createElement("button");
      b.type = "button";
      b.title = "Tema chiaro / scuro";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      b.addEventListener("click", function () {
        t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      li.appendChild(b);
      right.appendChild(li);
    }
  }
  function go() {
    brand();
    setTimeout(brand, 400);
    setTimeout(brand, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
(function () {
  function run(W) {
    if (W.al3Done) return;
    W.al3Done = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(tag, cls, html) {
      var e = d.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      crest = AL.crest,
      ago = AL.ago,
      dateIt = AL.dateIt,
      maxOf = AL.maxOf,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function sec(fid) {
      return "/?f=" + fid;
    }
    var IC = {
      clan: '<path d="M12 21v-6"/><path d="M5 9a7 7 0 0 1 14 0c0 3-3 6-7 6s-7-3-7-6z"/><path d="M12 15V5"/>',
      rank: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 12h8"/><path d="M3 12H1M23 12h-2"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      gate: '<path d="M3 6h18M5 10h14M7 6v15M17 6v15"/>',
      pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
      chakra: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      stamina: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      scroll: '<path d="M7 4h10a3 3 0 0 1 0 6H7"/><path d="M7 4a3 3 0 0 0 0 6v8a2 2 0 0 0 2 2h9"/><path d="M11 14h5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
      dna: '<path d="M7 3c0 7 10 7 10 14M17 3c0 7-10 7-10 14M8 7h8M8 13h8M7 21h0M17 21h0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      posts: '<path d="M4 5h16v11H9l-5 4z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      prev: '<path d="M15 18l-6-6 6-6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      similar: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      print: '<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M8 14h8v7H8z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      quote: '<path d="M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',
      text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      dot: '<circle cx="12" cy="12" r="2"/>',
      shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
      water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      earth: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
      yin: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    };
    function ico(n, cls) {
      return '<svg class="al3-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.dot) + "</svg>";
    }
    var ELEM = [
      [/fuoco|katon/, "fire", "#E8743B"],
      [/vento|futon|fuuton/, "wind", "#8FCB9B"],
      [/acqua|suiton/, "water", "#6FA8D9"],
      [/fulmine|raiton/, "bolt", "#C9B8FF"],
      [/terra|doton/, "earth", "#C29A6B"],
      [/yin|yang|in-yo|onmyo/, "yin", "#E8D48A"],
    ];
    function parts(v) {
      return String(v || "")
        .split(/[,;\/]+/)
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean);
    }
    function none(v) {
      return !v || /^(nessun[oa]?|-+|no|n\/a)(?![\s\S])/i.test(String(v).trim());
    }
    function chips(v, kind) {
      if (none(v)) return '<span class="al3-tag al3-tag-none">Nessuno</span>';
      return parts(v)
        .map(function (x) {
          var f = fold(x);
          for (var i = 0; i < ELEM.length; i++)
            if (ELEM[i][0].test(f)) return '<span class="al3-el" style="--ec:' + ELEM[i][2] + '">' + ico(ELEM[i][1]) + esc(x) + "</span>";
          return '<span class="al3-tag">' + ico(kind) + esc(x) + "</span>";
        })
        .join("");
    }
    function tabs(box) {
      var btns = all(".al3-tab", box),
        panes = all(".al3-pane", box);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x, j) {
            x.setAttribute("aria-selected", String(i === j));
          });
          panes.forEach(function (p, j) {
            p.hidden = i !== j;
          });
        });
      });
    }
    function paras(lines) {
      var out = [],
        cur = [];
      (lines || []).forEach(function (l) {
        if (l) cur.push(esc(l));
        else if (cur.length) {
          out.push(cur.join(" "));
          cur = [];
        }
      });
      if (cur.length) out.push(cur.join(" "));
      return out
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("");
    }
    var LAST = {};
    function pools(c, st) {
      var h = AL.stateHtml(c, st, true);
      return h ? '<div class="al3-pools av-pools">' + h + "</div>" : "";
    }
    function cardHtml(c, mid, game, st) {
      c = c || {};
      var sh = c.sheet,
        staff = /amministrat|moderat|staff/i.test(c.gruppo || "");
      var who =
        '<a class="al-pc-acc" href="' +
        esc(prof(mid)) +
        '">' +
        (c.ava ? '<img src="' + esc(c.ava) + '" alt="">' : "") +
        "<span>Interpretato da <b>" +
        esc(c.nick || "") +
        "</b></span>" +
        (staff ? "<em>" + esc(c.gruppo) + "</em>" : "") +
        "</a>";
      if (!c.nome || !sh)
        return (
          '<div class="al-pc-pic al-pc-nopic">' +
          crest(NONE, "al-crest-big") +
          '</div><div class="al-pc-name"><span>Senza scheda</span><small>Personaggio non ancora creato</small></div>' +
          who
        );
      var v = villageOf(c) || NONE;
      return (
        '<div class="al-pc-pic">' +
        (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : '<span class="al-me-ph">' + esc(c.nome.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>" +
        '<div class="al-pc-name"><a href="' +
        esc(sh.href) +
        '">' +
        esc(c.nome) +
        "</a><small>" +
        esc([c.ruolo, c.villaggio].filter(Boolean).join(" · ") || v.name || "") +
        "</small></div>" +
        AL.statTiles(c, true) +
        (game ? '<div class="al-pc-bars">' + AL.stateHtml(c, st, true) + "</div>" : "") +
        who
      );
    }
    function card(li, mid, game) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al-pc", td)) return;
      td.classList.add("al-has-pc");
      var shell = el("div", "al-pc is-loading");
      td.insertBefore(shell, td.firstChild);
      var st = li._avst || null;
      P(W.getChar(mid))
        .then(function (c) {
          var v = villageOf(c) || NONE;
          shell.innerHTML = cardHtml(c, mid, game, st);
          if (game && c && c.nome) ribMood(li, c);
          shell.classList.remove("is-loading");
          shell.style.setProperty("--vc", v.c);
          li.style.setProperty("--vc", v.c);
        })
        .catch(function () {
          shell.classList.remove("is-loading");
        });
    }
    function narr(tbl) {
      var cells = tbl.querySelectorAll("td"),
        cell = cells[cells.length - 1];
      if (!cell || cell.classList.contains("av-narr")) return;
      cell.classList.add("av-narr");
      var tw = d.createTreeWalker(cell, 4, null),
        nodes = [],
        n;
      while ((n = tw.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var p = t.parentNode;
        if (!p || (p.closest && p.closest("a,code,pre,.quote_top,.quote,.code,blockquote,.av-say"))) return;
        var s = t.nodeValue,
          re = /(«[^»]{1,800}»|“[^”]{1,800}”|"[^"\n]{1,800}")/g;
        if (!re.test(s)) return;
        re.lastIndex = 0;
        var fr = d.createDocumentFragment(),
          last = 0,
          m;
        while ((m = re.exec(s))) {
          if (m.index > last) fr.appendChild(d.createTextNode(s.slice(last, m.index)));
          var sp = d.createElement("span");
          sp.className = "av-say";
          sp.textContent = m[0];
          fr.appendChild(sp);
          last = re.lastIndex;
        }
        if (last < s.length) fr.appendChild(d.createTextNode(s.slice(last)));
        p.replaceChild(fr, t);
      });
      var f = cell.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.trim()) {
        var nx = f.nextSibling;
        cell.removeChild(f);
        f = nx;
      }
    }
    function editMark(li) {
      var bar = one(".al3-pbar-r", li);
      if (!bar || one(".al3-edited", bar)) return;
      var sp = one("tr.center > td.right span.edit", li),
        info = "";
      if (sp) {
        info = tx(sp).replace(/^modificato da\s*/i, "");
        var p = sp.previousSibling;
        while (p && (p.nodeName === "BR" || (p.nodeType === 3 && !p.nodeValue.trim()))) {
          var pr = p.previousSibling;
          p.parentNode.removeChild(p);
          p = pr;
        }
        sp.parentNode.removeChild(sp);
      }
      var m = info.match(/^(.*?)\s+-\s+(.+)$/),
        who = m ? m[1] : info,
        when = m ? m[2] : "";
      var b = el("span", "al3-edited" + (sp ? " is-on" : ""));
      b.setAttribute("tabindex", "0");
      b.setAttribute("data-av-tip", sp ? "Modificato|" + [who ? "da " + who : "", when].filter(Boolean).join(" · ") : "Mai modificato");
      b.setAttribute("aria-label", sp ? "Modificato da " + info : "Mai modificato");
      b.innerHTML = ico("edited");
      var pc = one(".al3-pcount", bar);
      bar.insertBefore(b, pc ? pc.nextSibling : bar.firstChild);
    }
    function ribBottom(li, n, place) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-b", td)) return;
      var r = el("div", "av-rib av-rib-b");
      r.innerHTML =
        '<span class="av-rib-n"><small>N°</small>' + n + "</span><i></i>" + (place ? '<span class="av-rib-p">' + ico("pin") + esc(place) + "</span>" : "");
      tbl.parentNode.insertBefore(r, tbl.nextSibling);
    }
    function ribMood(li, c) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-m", td)) return;
      var us = String((c && c.galleria) || "").match(/https?:\/\/[^\s,;]+/g) || [];
      if (!us.length) return;
      var r = el("div", "av-rib av-rib-m");
      r.innerHTML = us
        .slice(0, 5)
        .map(function (u) {
          return '<span><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
        })
        .join("");
      tbl.parentNode.insertBefore(r, tbl);
    }
    var ACQ = [];
    function acct(li, mid) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al3-ac", td)) return;
      var nk = one(".nick a", li),
        nick = nk ? tx(nk) : "",
        g = tx(one(".u_group dd", td)),
        ps = tx(one(".u_posts dd", td));
      if (!g || /^(utente|member)/i.test(g)) g = "Nuovo arrivato";
      td.classList.add("al-has-pc", "al3-has-ac");
      var b = el("div", "al3-ac");
      b.innerHTML =
        '<a class="al3-ac-pic" href="' +
        esc(prof(mid)) +
        '"><span>' +
        esc(nick.charAt(0)) +
        '</span></a><div class="al3-ac-id"><a class="al3-ac-nick" href="' +
        esc(prof(mid)) +
        '">' +
        esc(nick) +
        '</a><span class="al3-ac-grp' +
        (/staff|amministr|moderat/i.test(g) ? " is-staff" : "") +
        '">' +
        esc(g) +
        '</span></div><div class="al3-ac-facts"><div><b>' +
        esc(ps || "0") +
        "</b><span>Messaggi</span></div></div>";
      td.insertBefore(b, td.firstChild);
      ACQ.push([mid, b]);
    }
    function acctMeta() {
      var ids = [];
      ACQ.forEach(function (x) {
        if (ids.indexOf(x[0]) < 0) ids.push(x[0]);
      });
      if (!ids.length) return;
      P(W.apiUsers(ids))
        .then(function (us) {
          var by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ACQ.forEach(function (x) {
            var u = by[String(x[0])],
              p = one(".al3-ac-pic", x[1]);
            if (u && u.avatar && p) p.innerHTML = '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">';
          });
        })
        .catch(function () {});
    }
    function metaBar(li) {
      var pm = one(".wg-pmeta", li);
      if (!pm || one(".al3-pbar", li)) return;
      var bar = el("div", "al3-pbar"),
        right = el("div", "al3-pbar-r");
      var lt = one(".lt", pm),
        rt = one(".mini_buttons.rt", pm),
        pts = one(".mini_buttons.points", pm);
      if (lt) {
        lt.classList.add("al3-pbar-l");
        bar.appendChild(lt);
      }
      if (pts) right.appendChild(pts);
      if (rt)
        all("a", rt).forEach(function (a) {
          var label = tx(a),
            t = fold(label),
            k = /caratter/.test(t)
              ? "text"
              : /modific|edit/.test(t)
                ? "edit"
                : /cita|quot/.test(t)
                  ? "quote"
                  : /elimin|cancell|delet/.test(t)
                    ? "trash"
                    : "dot";
          if (k === "text") {
            a.classList.add("al3-pcount");
            right.appendChild(a);
            return;
          }
          a.classList.add("al3-pbtn");
          a.setAttribute("title", label);
          a.setAttribute("aria-label", label);
          a.insertAdjacentHTML("afterbegin", ico(k));
          right.appendChild(a);
        });
      bar.appendChild(right);
      var tb = one(":scope > table", li);
      li.insertBefore(bar, tb || li.firstChild);
      pm.parentNode.removeChild(pm);
    }
    function tools(tp) {
      all(".navsub a.wg-btn").forEach(function (a) {
        var s = one("span", a);
        if (s) {
          a.setAttribute("title", tx(s));
          a.setAttribute("aria-label", tx(s));
        }
        a.classList.add("al3-icob");
      });
      var bar = one(".title.top", tp),
        ns = one(".navsub.top", tp);
      if (!bar || !ns || one(".al3-tools", ns)) return;
      var L = all(".left a.wg-tlink", bar),
        R = all(".right a.wg-tlink", bar),
        lb = el("div", "al3-tools al3-tools-l"),
        cb = el("div", "al3-tools al3-tools-c");
      function btn(a, k, t) {
        a.className = "al3-tbtn";
        a.setAttribute("title", t);
        a.setAttribute("aria-label", t);
        a.innerHTML = ico(k);
        return a;
      }
      if (L[0]) lb.appendChild(btn(L[0], "prev", "Discussione precedente"));
      if (L[1]) lb.appendChild(btn(L[1], "next", "Discussione successiva"));
      R.forEach(function (a) {
        if (!a.classList.contains("track")) return;
        var t = tx(a) || "Segui la discussione";
        btn(a, "bell", t).classList.add("al3-follow");
        a.insertAdjacentHTML("beforeend", "<span>" + esc(t) + "</span>");
        cb.appendChild(a);
      });
      ns.insertBefore(cb, ns.firstChild);
      ns.insertBefore(lb, ns.firstChild);
      var mb = one(".skin_tbl > table.mback", tp);
      if (mb && ns.parentNode) {
        mb.classList.add("av-thead");
        ns.parentNode.insertBefore(mb, ns);
      }
      bar.classList.add("al3-hide");
      ns.classList.add("al3-ns");
    }
    function quick(game) {
      var f = d.getElementById("newReply");
      if (!f || f.classList.contains("al3-qr")) return;
      f.classList.add("al3-qr");
      var me = W.myId && W.myId(),
        t = one(".mtitle", f);
      if (!me || !t) return;
      if (!game) {
        var ua = one("a.user" + me),
          ui = ua && one(".avatar img", ua),
          un = ua ? tx(one(".nick", ua)) : "";
        if (un)
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (ui ? '<img src="' + esc(ui.getAttribute("src")) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(un) +
              "</b></span></span>",
          );
        return;
      }
      P(W.getChar(me))
        .then(function (c) {
          if (!c || !c.nome) return;
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(c.nome) +
              "</b></span></span>",
          );
        })
        .catch(function () {});
    }
    function summary(tp, posts) {
      var mids = [],
        count = {};
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/);
        if (!m) return;
        if (!count[m[1]]) {
          count[m[1]] = 0;
          mids.push(m[1]);
        }
        count[m[1]]++;
      });
      if (!mids.length) return;
      var place = all(".nav a").pop(),
        first = one(".al3-pbar-l", posts[0]),
        views = one(".title.bottom .views", tp);
      var box = el("section", "al3-sum");
      box.innerHTML =
        '<header class="al3-sum-h"><span class="al-kick">Riepilogo</span><h3>La giocata</h3></header>' +
        '<div class="al3-sum-facts">' +
        (place ? "<div>" + ico("pin") + "<span>Luogo</span><b>" + esc(tx(place)) + "</b></div>" : "") +
        (first ? "<div>" + ico("cal") + "<span>Iniziata</span><b>" + esc(tx(first).replace(/^inviato il\s*/i, "")) + "</b></div>" : "") +
        "<div>" +
        ico("posts") +
        "<span>Messaggi</span><b>" +
        posts.length +
        "</b></div>" +
        (views ? "<div>" + ico("eye") + "<span>Visite</span><b>" + esc(tx(views).replace(/[^0-9]/g, "")) + "</b></div>" : "") +
        '</div><div class="al3-sum-who"></div>';
      var who = one(".al3-sum-who", box);
      mids.forEach(function (mid) {
        var row = el("div", "al3-sum-p");
        who.appendChild(row);
        P(W.getChar(mid))
          .then(function (c) {
            if (!c) return;
            var v = villageOf(c) || NONE,
              has = !!c.nome,
              href = has && c.sheet ? c.sheet.href : prof(mid);
            row.style.setProperty("--vc", v.c);
            row.innerHTML =
              '<a class="al3-sum-pic" href="' +
              esc(href) +
              '">' +
              ((has ? c.ritratto : c.ava) ? '<img src="' + esc(has ? c.ritratto : c.ava) + '" alt="">' : "") +
              "</a>" +
              '<div class="al3-sum-id"><a href="' +
              esc(href) +
              '">' +
              esc(has ? c.nome : c.nick) +
              "</a><small>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
              "</small>" +
              '<span class="al3-sum-n">' +
              count[mid] +
              (count[mid] === 1 ? " messaggio" : " messaggi") +
              "</span></div>" +
              (has ? pools(c, LAST[mid]) : "");
          })
          .catch(function () {});
      });
      var after = one(".title.bottom", tp) || tp.lastChild;
      (after && after.parentNode ? after.parentNode : tp).insertBefore(box, after ? after.nextSibling : null);
    }
    function sheetParse(cell) {
      cell = cell.cloneNode(true);
      all("a", cell).forEach(function (a) {
        var u = a.getAttribute("href") || "";
        if (/^https?:/i.test(u) && /^https?:/i.test(tx(a))) a.parentNode.replaceChild(d.createTextNode(u), a);
      });
      var h = cell.innerHTML
        .replace(/<b>\s*([^<]{2,40}?)\s*<\/b>/gi, "\n[b]$1[/b]\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      var tmp = d.createElement("div");
      tmp.innerHTML = h;
      var F = {},
        S = [],
        cur = null;
      String(tmp.textContent || "")
        .split("\n")
        .forEach(function (raw) {
          var l = raw.replace(/\s+/g, " ").trim();
          if (!l) {
            if (cur) cur.body.push("");
            return;
          }
          if (/^modificato da /i.test(l)) return;
          var m = l.match(/^\[b\](.+?)\[\/b\]\s*(.*)/i);
          if (m) {
            cur = { title: m[1].trim(), body: [] };
            S.push(cur);
            if (m[2]) cur.body.push(m[2]);
            return;
          }
          if (cur) {
            cur.body.push(l);
            return;
          }
          var kv = l.match(/^([^:]{2,32}):\s*(.*)/);
          if (kv && !/^https?(?![\s\S])/i.test(kv[1])) F[fold(kv[1])] = kv[2].trim();
          else if (!F._quote) F._quote = l;
        });
      return { f: F, s: S };
    }
    function pick(F) {
      for (var i = 1; i < arguments.length; i++) if (F[arguments[i]]) return F[arguments[i]];
      return "";
    }
    function secOf(S, re) {
      for (var i = 0; i < S.length; i++) if (re.test(fold(S[i].title))) return S[i];
      return null;
    }
    function urls(s) {
      return String(s || "").match(/https?:\/\/[^\s,;]+/g) || [];
    }
    IC.edited = '<path d="M4 20h4l9-9-4-4-9 9z"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.8v1.9l1.2 1.1"/>';
    IC.home = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
    IC.grow = '<path d="M12 21V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>';
    IC.link = '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>';
    IC.fist =
      '<path d="M7 11V7a2 2 0 0 1 4 0v3"/><path d="M11 10V6a2 2 0 0 1 4 0v4"/><path d="M15 10V8a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0"/>';
    function techCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<article class="av-tech av-tech-plain"><p>' + esc(l) + "</p></article>";
      var lv = fold(p[2] || ""),
        k = /padron|master/.test(lv) ? 3 : /pratic|practic/.test(lv) ? 2 : 1,
        nm = ["", "Appresa", "Praticata", "Padroneggiata"][k],
        ap = fold(p[1] || ""),
        st = /attac|avanz|advance/.test(ap) ? "PAS" : /difend|manovr|defend/.test(ap) ? "CON" : /elud|osserv|evade/.test(ap) ? "CRE" : "",
        bx = "";
      for (var i = 1; i <= 3; i++) bx += "<i" + (i <= k ? ' class="on"' : "") + "></i>";
      return (
        '<article class="av-tech av-tech-' +
        k +
        '"><header><h4>' +
        esc(p[0]) +
        '</h4><span class="av-lpm" title="' +
        nm +
        '"><em>' +
        bx +
        "</em>" +
        nm +
        "</span></header>" +
        (p[1] ? '<span class="av-tech-ap">' + esc(p[1]) + (st ? "<b>" + st + "</b>" : "") + "</span>" : "") +
        (p.length > 3 ? "<p>" + esc(p.slice(3).join(" | ")) + "</p>" : "") +
        "</article>"
      );
    }
    function moveCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      return (
        '<article class="al3-ab">' +
        ico("spark") +
        "<div><h4>" +
        esc(p[0]) +
        "</h4>" +
        (p[1] ? "<p>" + esc(p.slice(1).join(" | ")) + "</p>" : "") +
        "</div></article>"
      );
    }
    function connCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<div class="av-conn"><p>' + esc(l) + "</p></div>";
      return '<div class="av-conn">' + ico("link") + "<div><b>" + esc(p[0]) + "</b><p>" + esc(p.slice(1).join(" | ")) + "</p></div></div>";
    }
    function sheetLines(sx) {
      return sx
        ? sx.body
            .map(function (l) {
              return l.replace(/^[-*•]\s*/, "");
            })
            .filter(Boolean)
        : [];
    }
    function story(body) {
      var h = "",
        qa = null,
        par = [];
      function fp() {
        if (par.length) {
          h += "<p>" + par.join(" ") + "</p>";
          par = [];
        }
      }
      function fq() {
        if (qa) {
          h += '<div class="av-qa"><h5>' + qa[0] + "</h5>" + (qa[1].length ? "<p>" + qa[1].join(" ") + "</p>" : "") + "</div>";
          qa = null;
        }
      }
      (body || []).forEach(function (l) {
        l = String(l)
          .replace(/^[-*•]\s*/, "")
          .trim();
        if (!l) {
          fq();
          fp();
          return;
        }
        var m = l.match(/^([^?]{4,220}\?)\s*(.*)$/);
        if (m) {
          fp();
          fq();
          qa = [esc(m[1]), m[2] ? [esc(m[2])] : []];
          return;
        }
        if (qa) {
          qa[1].push(esc(l));
          return;
        }
        par.push(esc(l));
      });
      fq();
      fp();
      return h;
    }
    function richBody(body, head) {
      var h = "",
        ul = [],
        first = true;
      function fl() {
        if (ul.length) {
          h += '<ul class="av-ul">' + ul.join("") + "</ul>";
          ul = [];
        }
      }
      (body || []).forEach(function (l) {
        l = String(l).trim();
        if (!l) {
          fl();
          return;
        }
        var b = l.match(/^[-*•]\s*(.+)/);
        if (b) {
          ul.push("<li>" + esc(b[1]) + "</li>");
          first = false;
          return;
        }
        fl();
        var m = head && first && l.match(/^([^:]{2,48}):\s*(.*)$/);
        if (m) h += '<h4 class="av-ft-n">' + esc(m[1]) + "</h4>" + (m[2] ? "<p>" + esc(m[2]) + "</p>" : "");
        else h += "<p>" + esc(l) + "</p>";
        first = false;
      });
      fl();
      return h;
    }
    function sheetHtml(x, mid) {
      var F = x.f,
        S = x.s;
      /* scheda di Westeros: identita', racconto e sistema di gioco */
      var c = {
        villaggio: pick(F, "regione", "terra", "provenienza"),
        regno: pick(F, "titolo", "rango"),
        natale: pick(F, "luogo di nascita", "citta natale", "citta", "origine"),
        casata: pick(F, "casata", "famiglia", "lignaggio"),
        ruolo: pick(F, "ruolo", "archetipo", "professione"),
        stile: pick(F, "fede", "religione", "dei"),
        atteggiamento: pick(F, "temperamento", "carattere"),
        eta: pick(F, "eta"),
      };
      /* abilita': nei campi in alto oppure nella parte "Abilita'" (righe "Agilita': 3 (Schivare 1B)") */
      var AB = {},
        abSec = secOf(S, /^abilit|^azioni/);
      (AL.STATS || []).forEach(function (st) {
        var v = F[st[0]] || F[fold(st[1])];
        if (v) AB[st[0]] = v;
      });
      if (abSec)
        abSec.body.forEach(function (l) {
          var m = String(l).match(/^\s*([^:]{2,32}):\s*(.+)$/);
          if (!m) return;
          var k = fold(m[1]),
            hit = (AL.STATS || []).filter(function (st) {
              return st[0] === k || fold(st[1]) === k;
            })[0];
          if (hit) AB[hit[0]] = m[2].trim();
        });
      ["archetipo", "principi", "bilancia", "rango", "monete", "forziere", "tensione", "cicatrici", "ferite", "armatura", "conforto", "doti", "doni", "esperienza"].forEach(function (k) {
        var v = pick(F, k);
        if (v) AB[k] = v;
      });
      if (!AB.doni) AB.doni = pick(F, "doni del sangue", "dono");
      if (!AB.esperienza) AB.esperienza = pick(F, "xp");
      if (!AB.tensione) AB.tensione = pick(F, "stress");
      var v = villageOf(c) || NONE,
        name = pick(F, "nome") || "Senza nome",
        pic = urls(pick(F, "ritratto"))[0] || "",
        quote = pick(F, "citazione") || F._quote || "";
      var mood = urls(pick(F, "moodboard", "immagini", "galleria"));
      var ms = secOf(S, /^moodboard|^immagini|^galleria/);
      if (ms) mood = mood.concat(urls(ms.body.join(" ")));
      var age = c.eta ? (/^[0-9]+$/.test(c.eta.trim()) ? c.eta.trim() + " anni" : c.eta) : "";
      var h = '<div class="al3-sheet av-sheet" style="--vc:' + v.c + '">';
      h +=
        '<div class="al3-sh-hero av-shero"><figure class="av-pic' +
        (pic ? "" : " av-pic-none") +
        '">' +
        (pic ? '<img src="' + esc(pic) + '" alt="">' : "") +
        crest(v, pic ? "" : "al-crest-big") +
        "</figure>";
      h +=
        '<div class="al3-sh-id"><span class="al-kick">Scheda personaggio</span><h2>' +
        esc(name) +
        '</h2><p class="al3-sh-sub">' +
        esc([c.ruolo, v.name || c.villaggio].filter(Boolean).join(" \u00b7 ")) +
        "</p>";
      if (quote) h += "<blockquote>" + esc(quote) + "</blockquote>";
      h += '<div class="al3-ids av-ids">';
      [
        ["gate", "Regione", v.name || c.villaggio, v.f],
        ["rank", "Ruolo", c.ruolo],
        ["pin", "Titolo", c.regno],
        ["home", "Luogo di nascita", c.natale],
        ["scroll", "Casata", c.casata],
        ["cal", "Et\u00e0", age],
      ].forEach(function (t) {
        if (!t[2]) return;
        var inner = ico(t[0]) + "<span>" + t[1] + "</span><b>" + esc(t[2]) + "</b>";
        h += t[3]
          ? '<a class="al3-idt" href="' + sec(t[3]) + '" title="Vai a ' + esc(v.land || "") + '">' + inner + "</a>"
          : '<div class="al3-idt">' + inner + "</div>";
      });
      h +=
        '</div><div class="al3-traits av-traits"><div><span>' +
        ico("spark") +
        "Fede</span><p>" +
        esc(c.stile || "-") +
        "</p></div><div><span>" +
        ico("heart") +
        "Temperamento</span><p>" +
        esc(c.atteggiamento || "-") +
        "</p></div></div></div></div>";
      if (AL.hasSystem && AL.hasSystem(AB))
        h +=
          '<section class="ws-sys2"><header class="ws-sys2-h"><span class="ws-k">Il personaggio in gioco</span><h3>Sistema</h3><p>Azioni da 0 a 4: il valore di un attributo \u00e8 il numero delle sue azioni con almeno un punto (capitolo IV del manuale).</p></header>' +
          AL.sheetSys(AB) +
          "</section>";
      var T = [
        ["aspetto", "Aspetto", "eye"],
        ["carattere", "Carattere", "heart"],
        ["storia", "Storia", "scroll"],
      ]
        .map(function (t) {
          return [secOf(S, new RegExp("^" + t[0])), t[1], t[2]];
        })
        .filter(function (t) {
          return t[0];
        });
      if (T.length || mood.length) {
        h += '<div class="al3-sh-tabs"><div class="al3-tabbar" role="tablist">';
        T.forEach(function (t, i) {
          h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + (i === 0) + '">' + ico(t[2]) + t[1] + "</button>";
        });
        if (mood.length) h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + !T.length + '">' + ico("grid") + "Moodboard</button>";
        h += "</div>";
        T.forEach(function (t, i) {
          h +=
            '<div class="al3-pane' +
            (t[1] === "Storia" ? " av-story" : "") +
            '"' +
            (i ? " hidden" : "") +
            ">" +
            (t[1] === "Storia" ? story(t[0].body) : paras(t[0].body)) +
            "</div>";
        });
        if (mood.length)
          h +=
            '<div class="al3-pane"' +
            (T.length ? " hidden" : "") +
            '><div class="al3-mood">' +
            mood
              .slice(0, 9)
              .map(function (u) {
                return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy"></a>';
              })
              .join("") +
            "</div></div>";
        h += "</div>";
      }
      var dn = secOf(S, /^benefici|^qualita|^pregi/),
        sv = secOf(S, /^svantaggi|^difetti|^inconvenienti/),
        cn = secOf(S, /^legami|^connession|^relazioni/);

      /* le parti in piu' della scheda (il drago, i sogni, un giuramento...) */
      S.forEach(function (x) {
        var t = fold(x.title || "");
        if (!t || /^(aspetto|carattere|storia|abilit|azioni|legami|connession|relazioni|benefici|qualita|pregi|svantaggi|difetti|inconvenienti|moodboard|immagini|galleria)/.test(t)) return;
        if (!sheetLines(x).length) return;
        h +=
          '<section class="al3-sh-sec ws-extra"><h3 class="al-box-h">' +
          ico("spark") +
          esc(x.title) +
          '</h3><div class="av-ft">' +
          richBody(x.body, false) +
          "</div></section>";
      });
      if ((dn && sheetLines(dn).length) || (sv && sheetLines(sv).length))
        h +=
          '<section class="al3-sh-sec ws-qual"><h3 class="al-box-h">' +
          ico("spark") +
          "Benefici e svantaggi</h3>" +
          '<div class="ws-qual-grid">' +
          (dn && sheetLines(dn).length ? '<div class="av-ft ws-q-good"><h4>Benefici</h4>' + richBody(dn.body, true) + "</div>" : "") +
          (sv && sheetLines(sv).length ? '<div class="av-ft ws-q-bad"><h4>Svantaggi</h4>' + richBody(sv.body, true) + "</div>" : "") +
          "</div></section>";
      h +=
        '<section class="al3-sh-sec"><h3 class="al-box-h">' +
        ico("link") +
        "Legami</h3>" +
        (cn && sheetLines(cn).length
          ? '<div class="av-conns">' + sheetLines(cn).map(connCard).join("") + "</div>"
          : '<p class="al3-note">Legami non ancora indicati.</p>') +
        "</section>";
      h +=
        '<footer class="al3-sh-foot">' +
        ico("user") +
        '<span>Interpretato da <a href="' +
        esc(prof(mid)) +
        '"><b>' +
        esc(pick(F, "interpretato da") || "") +
        "</b></a></span>" +
        (pick(F, "volto", "prestavolto") ? "<span>Volto: <b>" + esc(pick(F, "volto", "prestavolto")) + "</b></span>" : "") +
        "</footer>";
      return h + "</div>";
    }
    function sheet(li, mid) {
      var tbl = one("tr.center > td.right table.color", li);
      if (!tbl || one(".al3-sheet", li)) return;
      li.classList.add("al-is-sheet", "al3-is-sheet");
      var box = el("div", "al3-sheet-wrap", sheetHtml(sheetParse(tbl), mid));
      tbl.parentNode.insertBefore(box, tbl);
      tbl.classList.add("al3-hide");
      tabs(box);
    }
    function topic() {
      if (BID !== "topic") return;
      var tp = one(".topic");
      if (!tp) return;
      var ids = all(".nav a").map(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&;]f=([0-9]+)/);
        return m ? +m[1] : 0;
      });
      var game = ids.some(function (x) {
        return (C.turnSections || []).indexOf(String(x)) > -1;
      });
      var sheetSec = ids.some(function (x) {
        return (C.sheetSections || []).indexOf(String(x)) > -1;
      });
      tp.classList.add("al3-topic");
      if (game) tp.classList.add("al3-game");
      tools(tp);
      var posts = all("li.post", tp),
        PNO = +((location.search.match(/[?&;]st=([0-9]+)/) || [])[1] || 0),
        PLACE = (function () {
          var a = all(".nav a");
          return a.length > 1 ? tx(a[a.length - 1]) : "";
        })();
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/),
          mid = m ? m[1] : "";
        li.classList.add("al-post", "al3-post");
        metaBar(li);
        var tbl = one("tr.center > td.right table.color", li);
        editMark(li);
        if (game && tbl && mid) {
          var st0 = AL.postState(tbl);
          if (st0) {
            li._avst = st0;
            LAST[mid] = st0;
          }
          narr(tbl);
          PNO++;
          ribBottom(li, PNO, (st0 && st0.luogo) || PLACE);
        }
        if (sheetSec && tbl && /Nome\s*:/i.test(tbl.textContent) && /Ritratto\s*:/i.test(tbl.textContent)) return sheet(li, mid);
        if (mid) {
          if (game) card(li, mid, game);
          else acct(li, mid);
        }
      });
      acctMeta();
      quick(game);
      if (game && posts.length) summary(tp, posts);
    }
    function members() {
      if (BID !== "members") return;
      var box = one(".members"),
        rows = all(".members ol.big_list > li");
      if (!box || one(".al3-mem")) return;
      var ids = rows
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/);
          return m ? m[1] : "";
        })
        .filter(Boolean);
      var tbl = one(".skin_tbl", box),
        form = one(".title.bottom form", box);
      var wrap = el("section", "al3-mem");
      wrap.innerHTML =
        '<header class="al3-mem-h"><span class="al-kick">Il registro</span><h2>Lista utenti</h2><p>' +
        ids.length +
        (ids.length === 1 ? " utente" : " utenti") +
        ' in questa pagina</p></header><div class="al3-mem-grid"></div>';
      var grid = one(".al3-mem-grid", wrap);
      box.insertBefore(wrap, tbl);
      if (form) {
        var fb = el("div", "al3-mem-foot");
        fb.appendChild(form);
        wrap.appendChild(fb);
      }
      if (tbl) tbl.classList.add("al3-hide");
      Promise.all([
        P(W.apiUsers(ids)),
        P(W.sheetIndex()).catch(function () {
          return {};
        }),
      ])
        .then(function (r) {
          var users = r[0] || [],
            idx = r[1] || {},
            byId = {};
          (Array.isArray(users)
            ? users
            : Object.keys(users).map(function (k) {
                return users[k];
              })
          ).forEach(function (u) {
            byId[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = byId[id] || {},
              s = idx[id],
              g = wsGroup(u, "Nuovo arrivato");
            var seen = Date.parse(u.lastActivity || u.lastVisit || "");
            var cardE = el("article", "al3-uc");
            cardE.innerHTML =
              '<a class="al3-uc-ava" href="' +
              prof(id) +
              '">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : ico("user")) +
              "</a>" +
              '<div class="al3-uc-id"><a class="al3-uc-nick" href="' +
              prof(id) +
              '">' +
              esc(u.nickname || id) +
              "</a>" +
              (g ? '<span class="al3-grp">' + esc(g) + "</span>" : "") +
              "</div>" +
              '<dl class="al3-uc-st"><div><dt>' +
              ico("posts") +
              "Messaggi</dt><dd>" +
              esc(String(u.messages != null ? u.messages : "-")) +
              "</dd></div>" +
              "<div><dt>" +
              ico("cal") +
              "Iscritto</dt><dd>" +
              esc(dateIt(u.registration) || "-") +
              "</dd></div>" +
              "<div><dt>" +
              ico("clock") +
              "Visto</dt><dd>" +
              esc(isNaN(seen) ? "nascosto" : ago(seen)) +
              "</dd></div></dl>" +
              '<div class="al3-uc-ch">' +
              (s && s.ok
                ? '<span class="al3-wait">' + esc(s.title) + "</span>"
                : '<span class="al3-uc-none">' + (s ? "Scheda in revisione" : "Nessun personaggio") + "</span>") +
              "</div>";
            grid.appendChild(cardE);
            if (s && s.ok)
              P(W.getChar(id))
                .then(function (c) {
                  var v = villageOf(c) || NONE,
                    slot = one(".al3-uc-ch", cardE);
                  slot.style.setProperty("--vc", v.c);
                  slot.innerHTML =
                    '<a class="al3-uc-chr" href="' +
                    esc(s.href) +
                    '">' +
                    (c && c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
                    "<span><small>Personaggio</small><b>" +
                    esc((c && c.nome) || s.title) +
                    "</b><em>" +
                    esc([c && c.ruolo, v.name].filter(Boolean).join(" · ")) +
                    "</em></span>" +
                    (v.name ? crest(v) : "") +
                    "</a>";
                })
                .catch(function () {});
          });
        })
        .catch(function () {
          grid.innerHTML = '<p class="al3-note">Impossibile caricare la lista.</p>';
        });
    }
    function profile() {
      if (BID !== "profile") return;
      var pr = one(".profile");
      if (!pr || one(".al3-pf")) return;
      var mid = (location.search.match(/MID=([0-9]+)/) || [])[1] || "";
      var nick = tx(one(".nick", pr)),
        st = tx(one(".u_status dd", pr)).replace(/[*]/g, "").trim();
      var on = /online/i.test(st) && !/offline/i.test(st),
        grp = tx(one(".profile-group dd", pr));
      if (/^(utente|member)/i.test(grp)) grp = "Nuovo arrivato";
      var av = one(".left .avatar img", pr),
        mpA = one(".profile-mp dd a", pr),
        postsA = one("a.member_posts", pr);
      var editA = W.myId && String(W.myId()) === mid ? one('a[href*="CODE=01"]') : null;
      var SKIP = /profile-(title|www|location|interests|credits)/;
      var FI = {
        group: "shield",
        gender: "user",
        lang: "text",
        posts: "posts",
        joined: "cal",
        lastaction: "clock",
        favs: "heart",
        lastforum: "eye",
        search: "scroll",
        mp: "mail",
        email: "mail",
        contacts: "posts",
      };
      function btn(a, ic, t) {
        return a ? '<a class="al3-pf-btn" href="' + esc(a.getAttribute("href")) + '" title="' + t + '">' + ico(ic) + "<span>" + t + "</span></a>" : "";
      }
      function facts(list) {
        var box = el("div", "al3-pf-facts");
        list.forEach(function (dl) {
          if (!dl || !dl.className || SKIP.test(dl.className)) return;
          var dt = one("dt", dl),
            dd = one("dd", dl),
            k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
          if (!dd) return;
          var f = el("div", "al3-pf-fact", ico(FI[k] || "dot") + "<span>" + esc(tx(dt) || "Discussioni") + "</span><b></b>"),
            b = one("b", f);
          while (dd.firstChild) b.appendChild(dd.firstChild);
          if (k === "group" && /^(utente|member)$/i.test(tx(b))) b.textContent = "Nuovo arrivato";
          if (k === "posts") b.textContent = tx(b).replace(/\s*[(][\s\S]*/, "");
          if (!tx(b) && !one("img", b)) b.textContent = "-";
          box.appendChild(f);
        });
        return box;
      }
      function dls(id) {
        var li = one("#" + id, pr);
        return li ? all(":scope > dl", li) : [];
      }
      var t1 = dls("tab1"),
        t2 = dls("tab2"),
        t3 = dls("tab3");
      var main = t1.concat(
        t2.filter(function (d) {
          return /profile-(posts|joined|lastaction)/.test(d.className);
        }),
      );
      var rest = t2.filter(function (d) {
        return main.indexOf(d) < 0;
      });
      var joined = tx(one(".profile-joined dd", pr)).split(",")[0];
      var root = el(
        "section",
        "al3-pf",
        '<header class="al3-pf-hero"><span class="al3-pf-wm" aria-hidden="true">' +
          NONE.kanji +
          '</span><div class="al3-pf-who"><span class="al3-pf-chip">Profilo</span><h1 class="al3-pf-name">' +
          esc(nick) +
          '</h1><p class="al3-pf-sub"><span' +
          (on ? ' class="is-on"' : "") +
          "><i></i>" +
          esc(on ? "Online" : st || "Offline") +
          "</span>" +
          (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") +
          (joined ? "<span>Iscritto dal " + esc(joined) + "</span>" : "") +
          '</p></div><nav class="al3-pf-acts">' +
          btn(mpA, "mail", "Messaggio") +
          btn(postsA, "posts", "Messaggi") +
          btn(editA, "edit", "Modifica") +
          '</nav></header><div class="al3-pf-body"><aside class="al3-pf-side"><figure class="al3-pf-pic">' +
          (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") +
          '</figure><div class="al3-pf-plate"><i>' +
          NONE.kanji +
          "</i><b>" +
          esc(grp || "Forestiero") +
          '</b><small>Gruppo</small></div></aside><div class="al3-pf-main"><div class="al3-pf-char is-none"><span><small>Personaggio</small><b>Nessuna scheda approvata</b></span></div><nav class="al3-pf-tabs">' +
          ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"]
            .map(function (t, i) {
              return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + t + "</button>";
            })
            .join("") +
          "</nav></div></div>",
      );
      var mainEl = one(".al3-pf-main", root),
        panes = [];
      function pane(kid) {
        var p = el("div", "al3-pf-pane" + (panes.length ? "" : " is-on"));
        if (kid) p.appendChild(kid);
        mainEl.appendChild(p);
        panes.push(p);
        return p;
      }
      pane(facts(main));
      pane(facts(rest));
      pane(facts(t3));
      var sig = one("#tab4", pr),
        q = el("div", "al3-pf-sig");
      if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
      pane(tx(q) || one("img", q) ? q : el("p", "al3-pf-empty", "Nessuna firma."));
      var tw = pane(null),
        tb = one(".al3-pf-tabs button:last-child", root);
      function mvTr() {
        var tr = one("#tab102", pr);
        if (!tr) return false;
        tr.className = "";
        tr.style.display = "block";
        tw.appendChild(tr);
        tb.style.display = "";
        return true;
      }
      if (!mvTr()) {
        tb.style.display = "none";
        try {
          var mo = new MutationObserver(function () {
            if (mvTr()) mo.disconnect();
          });
          mo.observe(pr, { childList: true, subtree: true });
        } catch (e) {}
      }
      all(".al3-pf-tabs button", root).forEach(function (b, i) {
        b.addEventListener("click", function () {
          all(".al3-pf-tabs button", root).forEach(function (x, j) {
            x.classList.toggle("is-on", i === j);
          });
          panes.forEach(function (p, j) {
            p.classList.toggle("is-on", i === j);
          });
        });
      });
      pr.parentNode.insertBefore(root, pr);
      pr.style.display = "none";
      P(W.getChar(mid))
        .then(function (c) {
          var card = one(".al3-pf-char", root);
          if (!c || !c.nome || !c.sheet) {
            if (editA) card.insertAdjacentHTML("beforeend", '<a class="al3-pf-btn" href="/?f=65112852">' + ico("scroll") + "<span>Schedario</span></a>");
            return;
          }
          var v = villageOf(c) || NONE;
          root.style.setProperty("--vc", v.c);
          one(".al3-pf-wm", root).textContent = v.kanji;
          one(".al3-pf-plate", root).innerHTML =
            "<i>" + v.kanji + "</i><b>" + esc(v.name || "Senza regione") + "</b><small>" + esc(v.land || grp) + "</small>";
          var a = el(
            "a",
            "al3-pf-char",
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span><small>Personaggio</small><b>" +
              esc(c.nome) +
              "</b><em>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" \u00b7 ")) +
              "</em></span>" +
              ico("next"),
          );
          a.href = c.sheet.href;
          card.parentNode.replaceChild(a, card);
        })
        .catch(function () {});
    }
    function drawerMax() {
      var side = one(".al-side");
      if (!side) return;
      function fix() {
        var b = all(".al-bar", side);
        if (!b.length) return;
        var host = b[0].parentNode,
          h = "";
        b.forEach(function (bar) {
          var k = bar.classList.contains("al-bar-stamina") ? "stamina" : "chakra",
            v = maxOf(tx(one("b", bar)));
          if (v)
            h += '<div class="al3-maxv al3-maxv-' + k + '">' + ico(k) + "<b>" + v + "</b><span>" + (k === "chakra" ? "Chakra" : "Stamina") + "</span></div>";
          bar.parentNode.removeChild(bar);
        });
        if (h) host.insertAdjacentHTML("afterbegin", '<div class="al3-maxbox"><div class="al3-maxrow">' + h + "</div></div>");
      }
      fix();
      try {
        new MutationObserver(fix).observe(side, { childList: true, subtree: true });
      } catch (e) {}
    }
    function secView() {
      if (BID === "forum") {
        all(".navsub .buttons a.wg-btn").forEach(function (a) {
          a.classList.add("al3-icob");
          if (!a.title) a.title = tx(a);
        });
        var k = one("#keywords"),
          l = k && k.closest(".left");
        if (l) l.style.display = "none";
        all(".navsub.bottom .right select").forEach(function (s) {
          var r = s.closest(".right");
          if (r) r.style.display = "none";
        });
      }
      if (BID === "user" || BID === "msg")
        all("ul.list input").forEach(function (i) {
          if (/^(text|password|email|url|number)(?![\s\S])/.test(i.type)) i.classList.add("al3-in");
        });
      var sq = one("form.wg-fn-trigger input[name=q]");
      if (sq) {
        sq.removeAttribute("onblur");
        sq.removeAttribute("onfocus");
        if (sq.value === "Search") sq.value = "";
        sq.placeholder = "Ricerca";
      }
    }
    function boot() {
      setTimeout(function () {
        [topic, members, profile, drawerMax, secView].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var decodePage = W.decodePage,
      memberIds = W.memberIds,
      apiUsers = W.apiUsers,
      isHiddenUser = W.isHiddenUser,
      parseWhen = W.parseWhen;
    var PLUGIN_CSS =
      ".wg-fn{position: fixed;z-index: 9;top: 0;right: 0;bottom: 0;left: 0;display: none}.wg-fn.on{display: block}html.wg-fn-open{overflow: hidden}.wg-fn-back{position: absolute;top: 0;right: 0;bottom: 0;left: 0;background: rgba(7, 7, 7,.7);backdrop-filter: blur(4px);animation: wgFade .2s ease-out}@keyframes wgFade{from{opacity: 0}}@keyframes wgPop{from{opacity: 0;transform: translateY(-10px) scale(.98)}}@keyframes wgPulse{50%{opacity: .25}}.wg-fn-box{position: relative;display: flex;text-align: left;flex-direction: column;width: min(760px,calc(100vw - 32px));max-height: calc(86vh - 40px);margin: 11vh auto 0;overflow: hidden;background: var(--panel);border: 1px solid var(--line2);border-radius: 18px;box-shadow: 0 0 0 1px rgba(0,0,0,.5),0 40px 90px rgba(0,0,0,.75);animation: wgPop .22s cubic-bezier(.22,.8,.24,1)}.wg-fn-box::before{content: '';position: absolute;top: 0;left: 0;right: 0;height: 2px;background: linear-gradient(90deg,rgba(var(--acc-rgb),0),var(--gold),rgba(var(--acc-rgb),0))}.wg-fn-head{display: flex;align-items: center;gap: 14px;padding: 18px 22px;color: var(--gold-text);border-bottom: 1px solid var(--line2)}.wg-fn.is-loading .wg-fn-head svg{animation: wgPulse 1s ease-in-out infinite}.wg-fn-head .wg-fn-input{flex: 1 1 auto;min-width: 0;width: auto;height: auto;margin: 0;padding: 0;border: 0;border-radius: 0;outline: none;background: transparent;box-shadow: none;font: 400 19px/1.3 var(--f-text);color: var(--text-strong)}.wg-fn-head .wg-fn-input::placeholder{color: var(--faint)}.wg-fn kbd,.wg-fn-kbd{display: inline-flex;align-items: center;padding: 3px 7px;border-radius: 6px;background: var(--tile);border: 1px solid var(--line3);border-bottom-width: 2px;font: 700 10px/1.2 var(--f-heavy);letter-spacing: .06em;color: var(--muted)}.wg-fn-scopes{display: flex;flex-wrap: wrap;gap: 6px;padding: 12px 22px;border-bottom: 1px solid var(--line)}.wg-fn-scopes button{padding: 7px 12px;border: 1px solid var(--line2);border-radius: 20px;background: transparent;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);cursor: pointer;transition: background .15s,color .15s,border-color .15s}.wg-fn-scopes button:hover{color: var(--text-strong);border-color: var(--line3)}.wg-fn-scopes button.on{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-list{display: block;width: auto;flex: 1 1 auto;min-height: 120px;padding: 6px 12px 14px;overflow-y: auto;scrollbar-width: thin}.wg-fn-group h6{margin: 14px 10px 6px;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .2em;text-transform: uppercase;color: var(--gold-text)}.wg-fn-row{width: auto;display: flex;align-items: center;gap: 10px;padding: 8px 10px;border-radius: 12px;cursor: pointer;transition: background .12s}.wg-fn-main{flex: 1 1 auto;display: flex;align-items: center;gap: 14px;min-width: 0;color: inherit;text-decoration: none}.wg-fn-row.sel{background: var(--tile);box-shadow: inset 3px 0 0 var(--acc,var(--gold))}.wg-fn-ico,.wg-fn-ava{flex: 0 0 38px;display: flex;align-items: center;justify-content: center;width: 38px;height: 38px;overflow: hidden;border-radius: 10px;background: var(--panel2);border: 1px solid var(--line2);font: 700 16px var(--f-title);color: var(--acc,var(--muted));transition: background .12s,color .12s,border-color .12s}.wg-fn-row.sel .wg-fn-ico{color: var(--on-acc);background: var(--acc,var(--gold));border-color: var(--acc,var(--gold))}.wg-fn-ava img{display: block;width: 100%;height: 100%;object-fit: cover}.wg-fn-txt{flex: 1 1 auto;display: flex;flex-direction: column;gap: 3px;min-width: 0}.wg-fn-txt b{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 700 14px/1.25 var(--f-text);color: var(--text-strong)}.wg-fn-txt small{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 600 11px/1.3 var(--f-text);color: var(--dim)}.wg-fn-here .wg-fn-txt small{display: -webkit-box;white-space: normal;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font: 14px/1.4 var(--f-quote);color: var(--muted)}.wg-fn mark{padding: 0 1px;border-radius: 3px;background: rgba(var(--acc-rgb),.3);color: inherit}.wg-fn-new{flex: 0 0 auto;display: inline-flex;align-items: center;gap: 5px;padding: 6px 10px;border-radius: 8px;border: 1px solid var(--line2);font: 900 9px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);opacity: 0;transition: opacity .15s,background .15s,color .15s}.wg-fn-row.sel .wg-fn-new,.wg-fn-row:hover .wg-fn-new{opacity: 1}.wg-fn-new:hover{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-empty{margin: 34px 0;text-align: center;font: italic 16px var(--f-quote);color: var(--muted)}.wg-fn-foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px 16px;padding: 11px 22px;background: var(--head);border-top: 1px solid var(--line2);font: 700 10.5px var(--f-text);color: var(--dim)}.wg-fn-foot>span{display: inline-flex;align-items: center;gap: 4px}.wg-fn-foot kbd{margin: 0 2px}.wg-fn-state{margin-right: 8px;font-style: normal}.wg-fn-refresh{padding: 5px 10px;border: 1px solid var(--line2);border-radius: 7px;background: var(--tile);font: 900 9px var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--soft);cursor: pointer}.wg-fn-refresh:hover{color: var(--on-acc);background: var(--gold)}.menuwrap .wg-fn-trigger{position: relative}.menuwrap .wg-fn-trigger input{width: 170px;padding-right: 58px;cursor: pointer}.menuwrap .wg-fn-kbd{position: absolute;top: 50%;right: 20px;transform: translateY(-50%);pointer-events: none}.wg-flash{animation: wgFlash 2.4s ease-out}@keyframes wgFlash{0%,35%{box-shadow: 0 0 0 3px var(--gold),0 0 40px rgba(var(--acc-rgb),.35)}100%{box-shadow: 0 0 0 0 rgba(var(--acc-rgb),0)}}@media screen and (max-width: 768px){.wg-fn-box{max-height: calc(100vh - 90px);margin-top: 12px}.wg-fn-foot>span:first-child{display: none}}.wg-bar-compact .menuwrap .right .wg-nav-label{display: none}.wg-bar-boxed .menuwrap .wg-fn-trigger input{box-sizing: border-box;width: 120px;padding-right: 12px}.wg-bar-boxed .menuwrap .wg-nav a{gap: 5px}.wg-bar-boxed .menuwrap .wg-nav-label{letter-spacing: .02em}.wg-bar-boxed .menuwrap .wg-nav a{padding: 0 5px}.wg-bar-boxed .menuwrap .icon>a{padding: 0 6px}.menuwrap .wg-nav .wg-nav-label{display: none}";
    if (!d.getElementById("wg-plugin-css")) {
      var stl = d.createElement("style");
      stl.id = "wg-plugin-css";
      stl.textContent = PLUGIN_CSS;
      d.head.appendChild(stl);
    }
    var FN = { el: null, idx: null, loading: null, sel: 0, items: [], scope: "all" };
    var FN_SCOPES = [
      ["all", "Tutto"],
      ["section", "Sezioni"],
      ["topic", "Discussioni"],
      ["user", "Personaggi"],
      ["page", "Pagine"],
      ["here", "In questa pagina"],
    ];
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function slug(str) {
      return fold(str)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .join("-");
    }
    function fetchDoc(url) {
      return fetch(url, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function pool(list, n, fn) {
      var i = 0,
        workers = [];
      function next() {
        if (i >= list.length) return Promise.resolve();
        var item = list[i++];
        return Promise.resolve()
          .then(function () {
            return fn(item);
          })
          .catch(function () {})
          .then(next);
      }
      for (var k = 0; k < n; k++) workers.push(next());
      return Promise.all(workers);
    }
    function topicRows(doc, sec) {
      return qa(".big_list > li", doc)
        .map(function (li) {
          var a = qa(".bb a", li).filter(function (x) {
            var h = x.getAttribute("href") || "";
            return /[?&]t=\d+/.test(h) && !/[?&](st|view)=/.test(h);
          })[0];
          if (!a) return null;
          var who = q(".xx a", li);
          return {
            type: "topic",
            title: txt(a),
            href: a.getAttribute("href"),
            sub: sec.title + (who ? " \u00b7 " + txt(who) : ""),
            when: txt(q(".zz .when", li)),
          };
        })
        .filter(Boolean);
    }
    function secRow(li, cat) {
      var a = q(".web a", li);
      if (!a || (C.hiddenSections || []).indexOf(li.id) > -1) return null;
      return {
        type: "section",
        id: li.id,
        title: txt(a),
        href: a.getAttribute("href"),
        sub: cat,
        desc: txt(q(".desc", li)),
        topics: parseInt(txt(q(".yy em", li)).replace(/\D/g, ""), 10) || 0,
        subs: qa(".subs a", li).length,
      };
    }
    function buildIndex() {
      var hit = store("wg-fn3");
      if (hit && hit.sections && hit.t > Date.now() - 36e5) return Promise.resolve(hit);
      var idx = { t: Date.now(), sections: [], topics: [], pages: [] };
      (C.rail || []).forEach(function (r) {
        if (!r.group && r.href && r.href !== "#" && r.href !== "/?act=Search")
          idx.pages.push({ type: "page", title: r.label, href: r.href, sub: "Pagina", icon: r.icon });
      });
      var book = Promise.all(
        [
          ["regolamento", "Regolamento", "book"],
          ["ambientazione", "Ambientazione", "scroll"],
        ].map(function (pg) {
          return fetchDoc("/?pag=" + pg[0])
            .then(function (doc) {
              qa(".wg-ch", doc).forEach(function (ch) {
                idx.pages.push({
                  type: "page",
                  title: txt(q("h2", ch)),
                  href: "/?pag=" + pg[0] + "#" + ch.id,
                  sub: pg[1] + " \u00b7 " + txt(q(".wg-ch-title span", ch)),
                  icon: pg[2],
                  kw: qa("h3, h4, .wg-rules b, .wg-kcard b", ch).map(txt).join(" "),
                });
              });
            })
            .catch(function () {});
        }),
      );
      var secs = fetchDoc("/").then(function (doc) {
        qa(".board .big_list > li[id]", doc).forEach(function (li) {
          var cat = li.closest(".skin_tbl"),
            row = secRow(li, cat ? txt(q(".mtitle", cat)) : "");
          if (row) idx.sections.push(row);
        });
        var main = idx.sections.filter(function (x) {
          return x.topics > 0 || x.subs;
        });
        return pool(main, 4, function (sec) {
          return fetchDoc(sec.href).then(function (doc) {
            var subs = qa(".big_list > li[id]", doc)
              .filter(function (li) {
                return /^f\d+/.test(li.id);
              })
              .map(function (li) {
                return secRow(li, sec.title);
              })
              .filter(Boolean);
            idx.sections = idx.sections.concat(subs);
            idx.topics = idx.topics.concat(topicRows(doc, sec));
            return pool(
              subs.filter(function (x) {
                return x.topics > 0;
              }),
              3,
              function (sub) {
                return fetchDoc(sub.href).then(function (d2) {
                  idx.topics = idx.topics.concat(topicRows(d2, sub));
                });
              },
            );
          });
        });
      });
      return Promise.all([book, secs]).then(function () {
        var seen = {};
        idx.topics = idx.topics.filter(function (x) {
          var k = (x.href.match(/[?&]t=(\d+)/) || [])[1];
          if (!k || seen[k]) return false;
          seen[k] = 1;
          return true;
        });
        store("wg-fn3", idx);
        return idx;
      });
    }
    function roster() {
      var hit = store("wg-roster");
      if (hit && hit.list && hit.t > Date.now() - 18e5) return Promise.resolve(hit.list);
      return memberIds()
        .then(apiUsers)
        .then(function (users) {
          var list = users
            .filter(function (u) {
              return !+u.banned && !isHiddenUser(u.nickname);
            })
            .map(function (u) {
              return {
                type: "user",
                title: u.nickname,
                href: "/?act=Profile" + AMP + "MID=" + u.id,
                sub: wsGroup(u, "Nuovo arrivato"),
                ava: u.avatar || "",
                cls: (u.group && u.group["class"]) || "",
              };
            });
          store("wg-roster", { t: Date.now(), list: list });
          return list;
        });
    }
    function inPage(qq) {
      if (d.body.id !== "topic" || qq.length < 3) return [];
      var out = [];
      qa(".topic li.post").forEach(function (post) {
        var c = q(".color", post);
        if (!c) return;
        var text = (c.innerText || c.textContent).replace(/\s+/g, " ").trim(),
          i = fold(text).indexOf(qq);
        if (i < 0) return;
        out.push({
          type: "here",
          title: txt(q(".al-pc-pic:not(.al-pc-nopic)~.al-pc-name span", post)) || txt(q(".nick", post)) || "Messaggio",
          href: "#",
          snip: (i > 60 ? "\u2026" : "") + text.slice(Math.max(0, i - 60), i + qq.length + 80) + "\u2026",
          post: post,
        });
      });
      return out;
    }
    function score(it, toks) {
      var t = fold(it.title),
        hay = fold((it.sub || "") + " " + (it.desc || "") + " " + (it.kw || "")),
        sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i],
          p = t.indexOf(k);
        if (p === 0) sc += 6;
        else if (p > 0) sc += t.charAt(p - 1) === " " ? 4 : 2;
        else if (hay.indexOf(k) > -1) sc += 1;
        else return 0;
      }
      return sc;
    }
    function mark(text, toks) {
      var f = fold(text),
        out = "",
        i = 0,
        hits = [];
      toks.forEach(function (k) {
        var p = f.indexOf(k);
        if (p > -1) hits.push([p, p + k.length]);
      });
      hits
        .sort(function (a, b) {
          return a[0] - b[0];
        })
        .forEach(function (h) {
          if (h[0] < i) return;
          out += esc(text.slice(i, h[0])) + "<mark>" + esc(text.slice(h[0], h[1])) + "</mark>";
          i = h[1];
        });
      return out + esc(text.slice(i));
    }
    function fnRow(it, i, toks) {
      var sub = it.sub || "",
        extra = "",
        ico,
        acc = "";
      if (it.type === "user")
        ico = '<span class="wg-fn-ava">' + (isUrl(it.ava) ? '<img src="' + esc(it.ava) + '" alt="">' : esc(it.title.charAt(0))) + "</span>";
      else
        ico =
          '<span class="wg-fn-ico">' +
          svg(it.type === "section" ? "shield" : it.type === "topic" ? "scroll" : it.type === "here" ? "chat" : it.icon || "book", 16) +
          "</span>";
      if (it.type === "section") {
        var fid = (it.href.match(/[?&]f=(\d+)/) || [])[1],
          cfg = C.sections && C.sections["f" + fid];
        if (cfg && cfg.acc) acc = ' style="--acc: ' + esc(cfg.acc) + '"';
        if (it.topics) sub += (sub ? " \u00b7 " : "") + it.topics + (it.topics === 1 ? " discussione" : " discussioni");
        if (fid)
          extra =
            '<a class="wg-fn-new" href="/?act=Post' +
            AMP +
            "CODE=00" +
            AMP +
            "f=" +
            fid +
            '" title="Apri una nuova discussione qui">' +
            svg("plus", 12) +
            "<span>Nuova</span></a>";
      }
      if (it.type === "topic" && it.when) sub += " \u00b7 " + it.when;
      return (
        '<div class="wg-fn-row wg-fn-' +
        it.type +
        '" data-i="' +
        i +
        '" role="option"' +
        acc +
        '><a class="wg-fn-main" href="' +
        esc(it.href || "#") +
        '">' +
        ico +
        '<span class="wg-fn-txt"><b class="' +
        esc(it.cls || "") +
        '">' +
        (it.type === "here" ? esc(it.title) : mark(it.title, toks)) +
        "</b>" +
        "<small>" +
        (it.type === "here" ? mark(it.snip, toks) : esc(sub)) +
        "</small></span></a>" +
        extra +
        "</div>"
      );
    }
    function fnRender() {
      if (!FN.el) return;
      var raw = q(".wg-fn-input", FN.el).value.trim(),
        qq = fold(raw),
        toks = qq.split(/\s+/).filter(Boolean);
      var idx = FN.idx || { sections: [], topics: [], pages: [], users: [] },
        groups = [],
        all = FN.scope === "all";
      function add(type, label, items, limit) {
        if (!all && FN.scope !== type) return;
        if (items.length) groups.push([label, items.slice(0, all ? limit : 60)]);
      }
      function find(arr) {
        return arr
          .map(function (it) {
            return [score(it, toks), it];
          })
          .filter(function (x) {
            return x[0];
          })
          .sort(function (a, b) {
            return b[0] - a[0];
          })
          .map(function (x) {
            return x[1];
          });
      }
      if (!toks.length) {
        add(
          "page",
          "Vai a",
          idx.pages
            .filter(function (p) {
              return p.sub === "Pagina";
            })
            .concat(
              all
                ? []
                : idx.pages.filter(function (p) {
                    return p.sub !== "Pagina";
                  }),
            ),
          12,
        );
        if (all || FN.scope === "section") {
          var cats = {},
            order = [];
          idx.sections.forEach(function (x) {
            var c = x.sub || "Sezioni";
            if (!cats[c]) {
              cats[c] = [];
              order.push(c);
            }
            cats[c].push(x);
          });
          order.forEach(function (c) {
            groups.push([c, cats[c]]);
          });
        }
        add(
          "topic",
          "Discussioni recenti",
          idx.topics.slice().sort(function (a, b) {
            return parseWhen(b.when) - parseWhen(a.when);
          }),
          6,
        );
        add("user", "Personaggi", idx.users || [], 0);
      } else {
        add("section", "Sezioni", find(idx.sections), 6);
        add("topic", "Discussioni", find(idx.topics), 8);
        add("user", "Personaggi", find(idx.users || []), 6);
        add("page", "Pagine e regolamento", find(idx.pages), 5);
        if (d.body.id === "topic") add("here", "In questa pagina", inPage(qq), 6);
      }
      FN.items = [];
      var html = groups
        .filter(function (g) {
          return g[1].length;
        })
        .map(function (g) {
          return (
            '<div class="wg-fn-group"><h6>' +
            esc(g[0]) +
            "</h6>" +
            g[1]
              .map(function (it) {
                return fnRow(it, FN.items.push(it) - 1, toks);
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      if (!html)
        html =
          '<p class="wg-fn-empty">' +
          (FN.loading
            ? "Sto consultando gli archivi\u2026"
            : FN.scope === "here" && qq.length < 3
              ? "Scrivi almeno 3 lettere per cercare nei messaggi di questa pagina."
              : toks.length
                ? "Nessun risultato per \u201c" + esc(raw) + "\u201d."
                : "Niente da mostrare, per ora.") +
          "</p>";
      q(".wg-fn-list", FN.el).innerHTML = html;
      if (FN.sel >= FN.items.length) FN.sel = 0;
      fnHi(false);
    }
    function fnHi(scroll) {
      qa(".wg-fn-row", FN.el).forEach(function (r) {
        var on = +r.getAttribute("data-i") === FN.sel;
        r.classList.toggle("sel", on);
        if (on && scroll) r.scrollIntoView({ block: "nearest" });
      });
    }
    function fnHere(it) {
      fnClose();
      it.post.scrollIntoView({ behavior: "smooth", block: "center" });
      it.post.classList.add("wg-flash");
      setTimeout(function () {
        it.post.classList.remove("wg-flash");
      }, 2400);
    }
    function fnEnter(newTab) {
      var it = FN.items[FN.sel];
      if (!it) return;
      if (it.type === "here") {
        fnHere(it);
        return;
      }
      var a = q('.wg-fn-row[data-i="' + FN.sel + '"] .wg-fn-main', FN.el);
      if (a) a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true, ctrlKey: !!newTab, metaKey: !!newTab }));
    }
    function fnLoad(force) {
      if (force) {
        store("wg-fn3", {});
        store("wg-roster", {});
        FN.idx = null;
      }
      if (FN.idx || FN.loading) return;
      var st = q(".wg-fn-state", FN.el);
      st.textContent = "Sto consultando gli archivi\u2026";
      FN.el.classList.add("is-loading");
      FN.loading = Promise.all([
        buildIndex(),
        roster().catch(function () {
          return [];
        }),
      ])
        .then(function (r) {
          FN.idx = r[0];
          FN.idx.users = r[1];
          st.textContent = "Indice delle " + new Date(FN.idx.t).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        })
        .catch(function () {
          st.textContent = "Indice non disponibile";
        })
        .then(function () {
          FN.loading = null;
          FN.el.classList.remove("is-loading");
          fnRender();
        });
    }
    function fnBuild() {
      var el = d.createElement("div"),
        scopes = FN_SCOPES.filter(function (x) {
          return x[0] !== "here" || d.body.id === "topic";
        });
      el.className = "wg-fn";
      el.style.zIndex = "99000";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Cerca a Westeros");
      el.innerHTML =
        '<div class="wg-fn-back"></div><div class="wg-fn-box">' +
        '<div class="wg-fn-head">' +
        svg("search", 18) +
        '<input class="wg-fn-input" type="text" placeholder="Cerca sezioni, discussioni, personaggi\u2026" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
        '<div class="wg-fn-scopes">' +
        scopes
          .map(function (x, i) {
            return '<button type="button" data-scope="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + "</button>";
          })
          .join("") +
        "</div>" +
        '<div class="wg-fn-list" role="listbox"></div>' +
        '<div class="wg-fn-foot"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> scegli <kbd>Invio</kbd> apri <kbd>Tab</kbd> filtro</span>' +
        '<span><i class="wg-fn-state"></i><button type="button" class="wg-fn-refresh">Aggiorna</button></span></div></div>';
      d.body.appendChild(el);
      FN.el = el;
      var inp = q(".wg-fn-input", el),
        list = q(".wg-fn-list", el);
      function setScope(b) {
        FN.scope = b.getAttribute("data-scope");
        qa("[data-scope]", el).forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        FN.sel = 0;
        fnRender();
      }
      inp.addEventListener("input", function () {
        FN.sel = 0;
        fnRender();
      });
      inp.addEventListener("keydown", function (e) {
        var n = FN.items.length;
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
          e.preventDefault();
          FN.sel = (FN.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
          fnHi(true);
        } else if (e.key === "Enter") {
          e.preventDefault();
          fnEnter(e.ctrlKey || e.metaKey);
        } else if (e.key === "Tab") {
          e.preventDefault();
          var bs = qa("[data-scope]", el),
            cur = bs
              .map(function (b) {
                return b.getAttribute("data-scope");
              })
              .indexOf(FN.scope);
          setScope(bs[(cur + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]);
        }
      });
      q(".wg-fn-back", el).addEventListener("click", fnClose);
      q(".wg-fn-refresh", el).addEventListener("click", function () {
        fnLoad(true);
        inp.focus();
      });
      q(".wg-fn-scopes", el).addEventListener("click", function (e) {
        var b = e.target.closest("[data-scope]");
        if (b) {
          setScope(b);
          inp.focus();
        }
      });
      list.addEventListener("click", function (e) {
        var row = e.target.closest("[data-i]"),
          it = row && FN.items[+row.getAttribute("data-i")];
        if (!it) return;
        if (it.type === "here") {
          e.preventDefault();
          fnHere(it);
        } else if (!e.target.closest("a")) {
          FN.sel = +row.getAttribute("data-i");
          fnEnter(e.ctrlKey || e.metaKey);
        }
      });
      list.addEventListener("mousemove", function (e) {
        var row = e.target.closest("[data-i]");
        if (row && +row.getAttribute("data-i") !== FN.sel) {
          FN.sel = +row.getAttribute("data-i");
          fnHi(false);
        }
      });
    }
    function goTo(url) {
      var a = d.createElement("a");
      a.setAttribute("href", url);
      d.body.appendChild(a);
      a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true }));
    }
    function fnOpen(text) {
      if (W.BASE) {
        goTo(W.BASE + "/#cerca");
        return;
      }
      if (!FN.el) fnBuild();
      var inp = q(".wg-fn-input", FN.el);
      FN.el.classList.add("on");
      d.documentElement.classList.add("wg-fn-open");
      inp.value = text || "";
      FN.sel = 0;
      fnLoad(false);
      fnRender();
      setTimeout(function () {
        inp.focus();
        inp.select();
      }, 40);
    }
    function fnClose() {
      if (!FN.el) return;
      FN.el.classList.remove("on");
      d.documentElement.classList.remove("wg-fn-open");
    }
    function buildFastNav() {
      d.addEventListener("keydown", function (e) {
        var tag = (e.target && e.target.tagName) || "",
          typing = /input|textarea|select/i.test(tag) || (e.target && e.target.isContentEditable);
        var open = FN.el && FN.el.classList.contains("on");
        if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          if (open) fnClose();
          else fnOpen();
        } else if (e.key === "/" && !typing && !open) {
          e.preventDefault();
          fnOpen();
        } else if (e.key === "Escape" && open) fnClose();
      });
      qa(".menuwrap form").forEach(function (f) {
        if (f.id === "loginForm" || q("input[type=password]", f)) return;
        var inp = q("input[type=search], input[name=keyword], input[name=q], input[type=text], input:not([type])", f);
        if (!inp || f.getAttribute("data-wg")) return;
        f.setAttribute("data-wg", "1");
        f.classList.add("wg-fn-trigger");
        inp.setAttribute("readonly", "readonly");
        inp.setAttribute("placeholder", "Cerca\u2026");
        inp.insertAdjacentHTML("afterend", '<kbd class="wg-fn-kbd">Ctrl K</kbd>');
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("mousedown", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("focus", function () {
          inp.blur();
          fnOpen();
        });
      });
      qa('a[href*="act=Search"]')
        .filter(function (a) {
          return (a.getAttribute("href") || "").indexOf("CODE") < 0;
        })
        .forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            fnOpen();
          });
        });
      if (location.hash === "#cerca") {
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
        fnOpen();
      }
    }
    function buildGuestBar() {
      var f = d.getElementById("loginForm");
      if (!f || f.getAttribute("data-wg")) return;
      f.setAttribute("data-wg", "1");
      f.classList.add("wg-login");
      f.setAttribute("autocomplete", "on");
      var el = f.elements,
        u = el.UserName,
        p = el.PassWord,
        us = el.UserSafe;
      if (u) {
        if (/nick|mail/i.test(u.value)) u.value = "";
        ["onfocus", "onblur"].forEach(function (k) {
          u.removeAttribute(k);
        });
        u.setAttribute("placeholder", "Nome o email");
        u.setAttribute("autocomplete", "username");
        u.setAttribute("aria-label", "Nome o email");
        u.classList.add("wg-li-in");
      }
      if (p) {
        p.removeAttribute("onblur");
        p.style.display = "";
        p.setAttribute("placeholder", "Password");
        p.setAttribute("autocomplete", "current-password");
        p.setAttribute("aria-label", "Password");
        p.classList.add("wg-li-in");
      }
      if (el.PassSafe) el.PassSafe.remove();
      d.addEventListener(
        "submit",
        function (e) {
          if (e.target === f && us && u) us.value = u.value ? 1 : 0;
        },
        true,
      );
      var sub = q("input[type=submit]", f);
      if (sub) {
        sub.value = "Entra";
        sub.classList.add("wg-li-go");
      }
      var reg = q("a em", f);
      if (reg) {
        reg.parentNode.classList.add("wg-login-reg");
        reg.textContent = "Registrati";
      }
      qa(".login_with .btn-social:not(.login-dropdown) > span", f.parentNode).forEach(function (sp) {
        var img = q("img", sp),
          b = sp.parentNode;
        b.setAttribute("title", "Accedi con " + (b.getAttribute("data-service") || ""));
        if (img) sp.innerHTML = img.outerHTML;
      });
      var tg = q(".login_with .login-dropdown", f.parentNode);
      if (tg) {
        tg.setAttribute("title", "Altri modi per accedere");
        tg.innerHTML = svg("down", 12);
      }
      f.insertAdjacentHTML("beforebegin", '<span class="wg-guest-hi"><small>Benvenuto,</small><b>forestiero</b></span>');
    }
    if (d.body.classList.contains("guest")) W.safe(buildGuestBar);
    W.safe(buildFastNav);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.alDone) return;
    W.alDone = true;
    var C = W.C || {},
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      villageByText = AL.villageByText,
      crest = AL.crest,
      ago = AL.ago,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function store(k, v) {
      try {
        if (arguments.length > 1) localStorage.setItem(k, v);
        else return localStorage.getItem(k);
      } catch (e) {}
      return null;
    }
    function getDoc(url, ttl) {
      var key = "al-doc:" + url,
        now = Date.now(),
        hit = null;
      try {
        hit = JSON.parse(sessionStorage.getItem(key) || "null");
      } catch (e) {}
      if (hit && hit.t > now - (ttl || 9e4)) return Promise.resolve(new DOMParser().parseFromString(hit.h, "text/html"));
      return fetch(url, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ t: now, h: html }));
          } catch (e) {}
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function rowInfo(li, place) {
      var web = q(".web a", li),
        zz = q(".zz", li);
      if (!web || !zz) return null;
      var whenEl = q(".when", zz),
        when = whenEl ? txt(whenEl) : "";
      if (!when) return null;
      var whoA = q(".who a", zz),
        whereA = q(".where a", zz),
        whenA = q(".when a", zz);
      var isTopic = /(^| )t[0-9]+/.test(li.className);
      var r = {
        title: isTopic ? txt(web) : whereA ? txt(whereA) : "",
        href: isTopic ? (whenA ? whenA.getAttribute("href") : web.getAttribute("href")) : whereA ? whereA.getAttribute("href") : "",
        place: isTopic ? place || "" : txt(web),
        who: whoA ? txt(whoA) : "",
        whoHref: whoA ? whoA.getAttribute("href") : "",
        when: when,
        t: W.parseWhen(when) || 0,
      };
      return r.href ? r : null;
    }
    function feedItem(r) {
      return (
        '<a class="al-fi" href="' +
        esc(r.href) +
        '">' +
        W.avatarBox({ who: r.who || "?", whoHref: r.whoHref || "" }) +
        '<span class="al-fi-txt"><b>' +
        esc(r.title || "Discussione") +
        "</b><small>" +
        (r.place ? esc(r.place) : "") +
        (r.place && r.who ? " · " : "") +
        (r.who ? "di " + esc(r.who) : "") +
        "</small></span><time>" +
        esc(ago(r.t)) +
        "</time></a>"
      );
    }
    function pool(v) {
      var s = String(v || ""),
        m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
      if (m) return { cur: +m[1], max: +m[2] };
      var n = num(s);
      return isNaN(n) ? null : { cur: n, max: 100 };
    }
    function fact(f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }
    function natura(c) {
      return c.natura
        ? '<p class="al-nat">' +
            c.natura
              .split(/[,;\/]+/)
              .map(function (x) {
                x = x.trim();
                return x ? "<i>" + esc(x) + "</i>" : "";
              })
              .join("") +
            "</p>"
        : "";
    }
    function charName(c) {
      return c.nome || "";
    }
    function drawer() {
      if (d.body.classList.contains("guest") || q("#al-side")) return;
      var me = W.myId();
      if (!me) return;
      var side = d.createElement("aside");
      side.id = "al-side";
      side.className = "al-side";
      side.setAttribute("aria-label", "Il mio personaggio");
      side.innerHTML =
        '<div class="al-side-head"><span>Il mio personaggio</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-side-body"><p class="al-muted">Caricamento…</p></div>';
      var tab = d.createElement("button");
      tab.type = "button";
      tab.id = "al-side-tab";
      tab.className = "al-side-tab";
      tab.setAttribute("aria-controls", "al-side");
      tab.innerHTML = '<span class="al-tab-k">\u2726</span><span class="al-tab-l">Il mio personaggio</span>';
      d.body.appendChild(side);
      d.body.appendChild(tab);
      function set(open) {
        d.body.classList.toggle("al-side-open", open);
        tab.setAttribute("aria-expanded", String(open));
        store("al-side", open ? "1" : "0");
      }
      set(store("al-side") === "1");
      tab.addEventListener("click", function () {
        set(!d.body.classList.contains("al-side-open"));
      });
      q(".al-side-x", side).addEventListener("click", function () {
        set(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-side-open")) set(false);
      });
      var done = function (c) {
        W.safe(function () {
          fillSide(side, tab, c || {});
        });
      };
      if (W.getChar)
        W.getChar(me).then(done, function () {
          done(null);
        });
      else done(null);
    }
    function fillSide(side, tab, c) {
      var body = q(".al-side-body", side),
        sheet = c.sheet;
      if (!sheet) {
        body.innerHTML =
          '<div class="al-me-pic al-me-empty-pic">' +
          crest(NONE, "al-crest-big") +
          "</div>" +
          '<div class="al-me-empty"><b>Nessun personaggio, ancora</b><p>Il tuo personaggio prende vita con la scheda: ritratto, casata, regione e abilit\u00e0 compariranno qui.</p>' +
          '<a class="al-btn al-btn-main" href="/?f=65112853">Crea la scheda</a></div>';
        return;
      }
      var v = villageOf(c) || NONE;
      side.style.setProperty("--vc", v.c);
      tab.style.setProperty("--vc", v.c);
      q(".al-tab-k", tab).textContent = v.kanji;
      var name = charName(c) || sheet.title || "Senza nome";
      var h =
        '<div class="al-me-pic">' +
        (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="al-me-ph">' + esc(name.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>";
      h += '<div class="al-me-name"><b>' + esc(name) + "</b><small>" + esc([c.ruolo, c.villaggio].filter(Boolean).join(" · ")) + "</small></div>";
      if (!sheet.ok) h += '<p class="al-me-wait">Scheda in attesa di approvazione</p>';
      var age = c.eta ? (/^[0-9]+$/.test(String(c.eta).trim()) ? String(c.eta).trim() + " anni" : c.eta) : "";
      var facts = [
        ["Regione", v.name || c.villaggio],
        ["Titolo", c.regno],
        ["Luogo di nascita", c.natale],
        ["Casata", c.casata],
        ["Età", age],
      ].filter(function (f) {
        return f[1];
      });
      if (facts.length) h += '<dl class="al-facts">' + facts.map(fact).join("") + "</dl>";
      var st = AL.statTiles(c, true);
      if (st) h += '<div class="al-me-sh">Statistiche</div>' + st;
      if (c.stile) h += '<div class="al-me-sh">Dono</div><p class="al-me-txt">' + esc(c.stile) + "</p>";
      if (c.atteggiamento) h += '<div class="al-me-sh">Temperamento</div><p class="al-me-txt">' + esc(c.atteggiamento) + "</p>";
      if (c.citazione) h += '<blockquote class="al-me-q">' + esc(c.citazione) + "</blockquote>";
      h += '<div class="al-me-btns"><a class="al-btn" href="' + esc(sheet.href) + '">Apri la scheda</a></div>';
      body.innerHTML = h;
    }
    function home() {
      if (BID !== "board") return;
      var board = q("ul.board");
      if (!board) return;
      var summit = q("#al-summit");
      if (summit) {
        var cat = qa(".board > li.skin_tbl").filter(function (c) {
          return /quattro nazioni/.test(fold(txt(q(".mtitle", c))));
        })[0];
        if (cat) {
          cat.classList.add("al-realm");
          var hold = q(".mainbg", cat) || cat;
          hold.appendChild(summit);
        }
      }
      summitFeed();
      fitStage();
      registry();
    }
    var NAT = {};
    function nationRows(fid) {
      if (NAT[fid]) return NAT[fid];
      var v = null;
      VILL.forEach(function (x) {
        if (x.f === fid) v = x;
      });
      return (NAT[fid] = getDoc("/?f=" + fid, 18e4).then(function (doc) {
        var rows = [],
          seen = {};
        qa(".big_list > li", doc).forEach(function (li) {
          var r = rowInfo(li, v ? v.land : "");
          if (r) rows.push(r);
        });
        rows.sort(function (a, b) {
          return b.t - a.t;
        });
        return rows
          .filter(function (r) {
            if (seen[r.title + r.href]) return false;
            seen[r.title + r.href] = 1;
            return true;
          })
          .slice(0, 3);
      }));
    }
    function summitFeed() {
      qa("#al-summit .al-plate").forEach(function (p) {
        ["mouseenter", "focus"].forEach(function (ev) {
          p.addEventListener(ev, function () {
            setTimeout(function () {
              nationFeed(p.getAttribute("data-f"));
            }, 0);
          });
        });
      });
    }
    function nationFeed(fid) {
      var core = q("#al-summit .al-core");
      if (!core || !fid) return;
      var box = q(".al-core-feed", core);
      if (!box) {
        box = d.createElement("div");
        box.className = "al-core-feed";
        core.insertBefore(box, q(".al-core-foot", core));
      }
      box.setAttribute("data-f", fid);
      box.innerHTML = '<div class="al-cf-h">Ultime giocate</div><p class="al-muted">Caricamento…</p>';
      nationRows(fid)
        .then(function (rows) {
          if (box.getAttribute("data-f") !== fid || !box.isConnected) return;
          box.innerHTML =
            '<div class="al-cf-h">Ultime giocate</div>' +
            (rows.length ? rows.map(feedItem).join("") : '<p class="al-muted">Nessuna giocata ancora: la prima pagina di questa storia è tua.</p>');
          W.loadAvatars(box);
        })
        .catch(function () {});
    }
    function fitStage() {
      var st = q("#al-summit .al-stage");
      if (!st) return;
      function fit() {
        if (window.innerWidth <= 860) {
          st.style.zoom = "";
          return;
        }
        var w = st.parentNode.clientWidth;
        st.style.zoom = w && w < 1000 ? (w / 1000).toFixed(3) : "";
      }
      fit();
      window.addEventListener("resize", fit);
    }
    function avaLink(id, nick) {
      var href = prof(id);
      return '<a class="al-on" href="' + href + '" title="' + esc(nick) + '">' + W.avatarBox({ who: nick || "?", whoHref: href }) + "</a>";
    }
    function registry() {
      var st = q("ul.stats");
      if (!st || q("#al-registry")) return;
      var lis = qa(":scope > li", st),
        info = lis[1] || lis[0];
      var sec = d.createElement("section");
      sec.className = "al-registry";
      sec.id = "al-registry";
      sec.innerHTML =
        '<header class="al-sec-head"><span class="al-kick">Registro dei regni</span><h2 class="al-h2">Lo stato dei regni</h2></header>' +
        '<div class="al-reg-grid">' +
        '<div class="al-reg-col"></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Personaggi per regione</h3><div class="al-pop"><p class="al-muted">Censimento in corso…</p></div></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Gruppi</h3><div class="al-groups"><p class="al-muted">Caricamento…</p></div></div></div>';
      var old = q("section.wg-stats");
      if (old && old.parentNode) old.parentNode.insertBefore(sec, old);
      else st.parentNode.insertBefore(sec, st);
      W.loadAvatars(sec);
      var go = function () {
        W.safe(function () {
          census(q(".al-pop", sec));
          groups(q(".al-groups", sec));
        });
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (es) {
            if (es[0].isIntersecting) {
              io.disconnect();
              go();
            }
          },
          { rootMargin: "300px" },
        );
        io.observe(sec);
      } else go();
    }
    function census(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var mids = Object.keys(m || {})
            .filter(function (k) {
              return m[k] && m[k].ok;
            })
            .slice(0, 80);
          return Promise.all(
            mids.map(function (mid) {
              return W.getChar(mid).catch(function () {
                return null;
              });
            }),
          );
        })
        .then(function (chars) {
          var counts = {},
            total = 0;
          chars.forEach(function (c) {
            var v = c && villageOf(c);
            if (!v) return;
            counts[v.k] = (counts[v.k] || 0) + 1;
            total++;
          });
          var list = VILL.slice(0, 5).concat(
            VILL.slice(5)
              .concat([NUKE])
              .filter(function (v) {
                return counts[v.k];
              }),
          );
          var max = Math.max.apply(
            null,
            list
              .map(function (v) {
                return counts[v.k] || 0;
              })
              .concat([1]),
          );
          box.innerHTML =
            list
              .map(function (v) {
                var n = counts[v.k] || 0;
                return (
                  '<div class="al-pop-row" style="--vc:' +
                  v.c +
                  '"><span class="al-pop-k">' +
                  v.kanji +
                  '</span><span class="al-pop-name">' +
                  esc(v.name) +
                  '</span><span class="al-pop-bar"><i style="width:' +
                  ((n / max) * 100).toFixed(0) +
                  '%"></i></span><b>' +
                  n +
                  "</b></div>"
                );
              })
              .join("") +
            '<small class="al-muted al3-stat">' +
            (total ? "<b>" + total + "</b> personaggi con scheda approvata" : "Nessuna scheda approvata, per ora.") +
            "</small>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Censimento non disponibile.</p>';
        });
    }
    function groups(box) {
      if (!W.memberIds || !W.apiUsers) {
        box.innerHTML = "";
        return;
      }
      W.memberIds()
        .then(function (ids) {
          return W.apiUsers(ids);
        })
        .then(function (users) {
          var map = {},
            order = [];
          (users || []).forEach(function (u) {
            if (+u.banned || (W.isHiddenUser && W.isHiddenUser(u.nickname))) return;
            var g = wsGroup(u, "Nuovi arrivati");
            if (!map[g]) {
              map[g] = { name: g, cls: (u.group && u.group["class"]) || "", users: [] };
              order.push(g);
            }
            map[g].users.push(u);
          });
          if (!order.length) {
            box.innerHTML = '<p class="al-muted">Nessun gruppo da mostrare.</p>';
            return;
          }
          box.innerHTML = order
            .map(function (g) {
              var x = map[g];
              return (
                '<div class="al-group"><div class="al-group-h"><b class="' +
                esc(x.cls) +
                '">' +
                esc(x.name) +
                "</b><span>" +
                x.users.length +
                "</span></div>" +
                '<div class="al-on-list">' +
                x.users
                  .slice(0, 12)
                  .map(function (u) {
                    return avaLink(u.id, u.nickname);
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("");
          W.loadAvatars(box);
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Gruppi non disponibili.</p>';
        });
    }
    function partners() {
      if (q("#al-partners") || d.body.classList.contains("guest")) return;
      var list = (C.partners || []).filter(function (p) {
        return p && p.link;
      });
      var cells = list
        .map(function (p) {
          return (
            '<a class="al-pt" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener" title="' +
            esc(p.nome || "") +
            '">' +
            (p.banner
              ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum partner") + '" loading="lazy">'
              : "<span>" + esc(p.nome || p.link) + "</span>") +
            "</a>"
          );
        })
        .join("");
      for (var i = list.length; i < 6; i++) cells += '<a class="al-pt al-pt-empty" href="/?f=65112851"><span>Il tuo banner qui</span></a>';
      var sec = d.createElement("section");
      sec.id = "al-partners";
      sec.className = "al-partners";
      sec.innerHTML =
        '<div class="al-pt-head"><span class="al-kick">Alleanze</span><h3>Forum partner</h3><a href="/?f=65112851">Richiedi l’affiliazione</a></div><div class="al-pt-grid">' +
        cells +
        "</div>";
      var cont = q(".container");
      if (cont) cont.appendChild(sec);
      else d.body.appendChild(sec);
    }
    function tint() {
      if (BID !== "topic" && BID !== "forum") return;
      var v = villageByText(txt(q("ul.nav")) + " | " + d.title);
      if (v) {
        d.body.classList.add("al-tinted");
        d.documentElement.style.setProperty("--al-acc", v.c);
      }
      if (BID === "topic") {
        var mt = q(".topic table.mback .mtitle"),
          secs = qa("ul.nav a"),
          sec = secs.length > 1 ? txt(secs[secs.length - 1]) : "";
        if (mt) mt.setAttribute("data-k", v ? v.kanji : "\u2726");
        if (mt && !q(".al-topic-kick", mt))
          mt.insertAdjacentHTML(
            "afterbegin",
            '<div class="al-topic-kick">' + (v ? crest(v, "al-crest-topic") : "") + (sec ? "<span>" + esc(sec) + "</span>" : "") + "</div>",
          );
      } else if (v) {
        var head = q(".wg-sec-head");
        if (head && !q(".al-crest", head)) head.insertAdjacentHTML("afterbegin", crest(v, "al-crest-head"));
      }
    }
    var JUMPS = [
      ["f65112849", "Le Porte", "P"],
      ["f65112852", "La Cittadella", "C"],
      ["f65112857", "I Sette Regni", "R"],
      ["f65123236", "Oltre i Regni", "O"],
      ["f65123238", "Corvi e trame", "T"],
      ["f65123241", "Fuori dal gioco", "F"],
      ["al-registry", "Registro dei regni", "\u25C6"],
    ];
    function rail() {
      if (d.body.classList.contains("guest") || q("#al-rail")) return;
      var nav = d.createElement("nav");
      nav.id = "al-rail";
      nav.className = "al-rail";
      nav.setAttribute("aria-label", "Navigazione rapida");
      var h =
          '<button type="button" class="al-rail-btn al-rail-cast" data-tip="Personaggi di Westeros" aria-controls="al-cast"><span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20v-1a5 5 0 0 0-3.5-4.8"/></svg></span></button>',
        targets = [];
      if (BID === "board") {
        JUMPS.forEach(function (j) {
          var el = d.getElementById(j[0]);
          if (el && j[0].charAt(0) === "f") el = el.closest("li.skin_tbl");
          if (!el) return;
          targets.push(el);
          h +=
            '<button type="button" class="al-rail-btn al-rail-jump" data-i="' +
            (targets.length - 1) +
            '" data-tip="' +
            esc(j[1]) +
            '"><span>' +
            j[2] +
            "</span></button>";
        });
      }
      h +=
        '<button type="button" class="al-rail-btn al-rail-up" data-tip="Torna su"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>';
      nav.innerHTML = h;
      d.body.appendChild(nav);
      nav.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".al-rail-btn") : null;
        if (!b) return;
        if (b.classList.contains("al-rail-up")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (b.classList.contains("al-rail-cast")) {
          castToggle();
          return;
        }
        var t = targets[+b.getAttribute("data-i")];
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
      });
      if (targets.length && "IntersectionObserver" in window) {
        var btns = qa(".al-rail-jump", nav);
        var io = new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              var i = targets.indexOf(en.target);
              if (i > -1 && en.isIntersecting) {
                btns.forEach(function (x) {
                  x.classList.remove("is-on");
                });
                btns[i].classList.add("is-on");
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
        targets.forEach(function (t) {
          io.observe(t);
        });
      }
      cast();
    }
    var CAST = 0;
    function cast() {
      if (q("#al-cast")) return;
      var a = d.createElement("aside");
      a.id = "al-cast";
      a.className = "al-cast";
      a.setAttribute("aria-label", "Personaggi di Westeros");
      a.innerHTML =
        '<div class="al-side-head"><span>Personaggi di Westeros</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-cast-body"><p class="al-muted">Caricamento…</p></div>';
      d.body.appendChild(a);
      q(".al-side-x", a).addEventListener("click", function () {
        castToggle(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-cast-open")) castToggle(false);
      });
      if (store("al-cast") === "1") castToggle(true);
    }
    function castToggle(open) {
      if (typeof open !== "boolean") open = !d.body.classList.contains("al-cast-open");
      d.body.classList.toggle("al-cast-open", open);
      store("al-cast", open ? "1" : "0");
      var b = q("#al-rail .al-rail-cast");
      if (b) b.classList.toggle("is-on", open);
      if (open && !CAST) {
        CAST = 1;
        fillCast(q("#al-cast .al-cast-body"));
      }
    }
    function fillCast(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var list = Object.keys(m || {})
            .map(function (k) {
              return m[k];
            })
            .filter(function (x) {
              return x && x.ok;
            });
          return Promise.all(
            list.map(function (x) {
              return W.getChar(x.mid).then(
                function (c) {
                  return { x: x, c: c || {} };
                },
                function () {
                  return { x: x, c: {} };
                },
              );
            }),
          );
        })
        .then(function (rows) {
          if (!rows.length) {
            box.innerHTML = '<p class="al-muted al-cast-empty">Nessuna scheda approvata, per ora.</p>';
            return;
          }
          var nm = function (r) {
            return charName(r.c) || r.x.title || "";
          };
          rows.sort(function (a, b) {
            return nm(a).localeCompare(nm(b));
          });
          var fame = rows.filter(function (r) {
              return r.x.fame;
            }),
            rest = rows.filter(function (r) {
              return !r.x.fame;
            });
          var item = function (r, big) {
            var c = r.c,
              v = villageOf(c) || NONE,
              name = nm(r);
            return (
              '<a class="al-ci' +
              (big ? " al-ci-fame" : "") +
              '" href="' +
              esc(r.x.href) +
              '" style="--vc:' +
              v.c +
              '"><span class="al-ci-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(name.charAt(0)) + "</i>") +
              "</span>" +
              '<span class="al-ci-txt"><b>' +
              esc(name) +
              "</b><small>" +
              [v.name, c.ruolo].filter(Boolean).map(esc).join(" · ") +
              "</small>" +
              (c.nick ? "<em>Interpretato da " + esc(c.nick) + "</em>" : "") +
              "</span>" +
              (v.name ? crest(v, "al-crest-sm") : "") +
              "</a>"
            );
          };
          box.innerHTML =
            (fame.length
              ? '<h3 class="al-box-h">Muro della fama</h3><div class="al-cast-fame">' +
                fame
                  .map(function (r) {
                    return item(r, true);
                  })
                  .join("") +
                "</div>"
              : "") +
            '<h3 class="al-box-h">Personaggi attivi <span class="al-cast-n">' +
            rest.length +
            '</span></h3><div class="al-cast-list">' +
            (rest.length
              ? rest
                  .map(function (r) {
                    return item(r);
                  })
                  .join("")
              : '<p class="al-muted">Tutti i personaggi attivi sono nel Muro della fama.</p>') +
            "</div>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Elenco non disponibile.</p>';
        });
    }
    function userIco() {
      var a = q(".wg-topbar ul.left > li:first-child > a");
      if (!a || q(".al-user-ico", a)) return;
      a.insertAdjacentHTML(
        "afterbegin",
        '<span class="wg-ico al-user-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
      );
      a.setAttribute("title", "Il mio account");
    }
    function boot() {
      [userIco, drawer, home, tint, partners, rail].forEach(function (fn) {
        W.safe(fn);
      });
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function catName(id) {
      var h = id ? q("#" + id + " .mtitle") : null;
      return h ? h.getAttribute("data-ghost") || txt(h) : "";
    }
    function isGame(r) {
      var n = fold(catName(r.cat));
      return (
        !!n &&
        (C.gameCategories || []).some(function (g) {
          return fold(g) === n;
        })
      );
    }
    function tagRows(ol) {
      var me = W.myId ? W.myId() : "",
        fresh = false;
      qa(":scope > li", ol).forEach(function (li) {
        if (li.getAttribute("data-wg")) return;
        li.setAttribute("data-wg", "1");
        fresh = true;
        Array.from(li.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && !n.nodeValue.trim()) n.remove();
        });
        var nick = q(".nickname", li),
          mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] || "" : "";
        li.classList.add("wg-tm");
        if (mid && mid === me) li.classList.add("wg-tm-me");
        li.insertAdjacentHTML(
          "afterbegin",
          '<span class="wg-ava"' +
            (nick ? ' data-user="' + esc(nick.getAttribute("href") || "") + '"' : "") +
            ">" +
            esc((txt(nick) || "?").charAt(0)) +
            "</span>",
        );
      });
      if (fresh && C.avatars && W.loadAvatars) W.loadAvatars(ol);
    }
    W.tagRows = tagRows;
    function buildHub() {
      var hub = q(".wg-hub");
      if (!hub || hub.getAttribute("data-wg")) return;
      hub.setAttribute("data-wg", "1");
      var tabs = [
          ["tag", "tag", "Tagboard"],
          ["forum", "chat", "Forum"],
          ["gdr", "sword", "GDR"],
        ],
        cur = store("wg-hub");
      if (
        !tabs.some(function (t) {
          return t[0] === cur;
        })
      )
        cur = "tag";
      hub.innerHTML =
        '<div class="wg-hub-tabs" role="tablist">' +
        tabs
          .map(function (t) {
            return '<button type="button" role="tab" data-hub="' + t[0] + '">' + svg(t[1], 13) + "<span>" + t[2] + "</span></button>";
          })
          .join("") +
        "</div>" +
        tabs
          .map(function (t) {
            return (
              '<div class="wg-hub-pane" data-pane="' +
              t[0] +
              '">' +
              (t[0] === "tag" ? '<p class="wg-recent-empty">La tagboard non &egrave; attiva.</p>' : '<div class="wg-recent-list"></div>') +
              "</div>"
            );
          })
          .join("");
      function show(k) {
        cur = k;
        store("wg-hub", k);
        qa("[data-hub]", hub).forEach(function (b) {
          var on = b.getAttribute("data-hub") === k;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", String(on));
        });
        qa(".wg-hub-pane", hub).forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-pane") === k);
        });
      }
      hub.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hub]");
        if (b) show(b.getAttribute("data-hub"));
      });
      var tb = q(".container > div.tag") || q("div.tag");
      show(!tb && cur === "tag" ? "forum" : cur);
      if (tb) {
        var pane = q('[data-pane="tag"]', hub);
        pane.innerHTML = "";
        pane.classList.add("is-tag");
        pane.appendChild(tb);
        var ta = q("textarea", tb);
        if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio\u2026");
        var ol = q("#tagObject", tb);
        if (ol) {
          tagRows(ol);
          new MutationObserver(function () {
            tagRows(ol);
          }).observe(ol, { childList: true });
        }
      }
      (W.after = W.after || []).push(function () {
        W.renderRecent(
          q('[data-pane="forum"] .wg-recent-list', hub),
          function (r) {
            return !isGame(r);
          },
          6,
        );
        W.renderRecent(q('[data-pane="gdr"] .wg-recent-list', hub), isGame, 6);
      });
    }
    function markGameCats() {
      qa(".board > li.skin_tbl").forEach(function (c) {
        var n = fold(txt(q(".mtitle", c)));
        if (
          n &&
          (C.gameCategories || []).some(function (g) {
            return fold(g) === n;
          })
        )
          c.classList.add("wg-cat-game");
      });
    }
    if (d.body.id === "board") {
      W.safe(markGameCats);
      W.safe(buildHub);
    }
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.al3HomeDone || document.body.id !== "board") return;
    W.al3HomeDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      fold = AL.fold,
      villageOf = AL.villageOf,
      ago = AL.ago,
      prof = AL.prof;
    function chars() {
      return P(W.sheetIndex()).then(function (idx) {
        var ents = Object.keys(idx || {})
          .map(function (k) {
            return idx[k];
          })
          .filter(function (e) {
            return e && e.ok;
          });
        return Promise.all(
          ents.map(function (e) {
            return P(W.getChar(e.mid))
              .then(function (c) {
                return { e: e, c: c };
              })
              .catch(function () {
                return { e: e, c: null };
              });
          }),
        );
      });
    }
    function summit() {
      var sm = one(".al-summit");
      if (!sm || sm.classList.contains("al3-sm")) return;
      sm.classList.add("al3-sm");
      var core = one(".al-core", sm),
        stage = one(".al-stage", sm),
        S = C.sections || {},
        st = {};
      all(".al-plate", sm).forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/f=([0-9]+)/),
          fid = m ? m[1] : "",
          img = (S["f" + fid] || {}).img || "";
        var row = d.getElementById("f" + fid),
          when = row ? tx(one(".zz .when", row)) : "";
        st[fid] = { n: 0, g: row ? parseInt(tx(one(".topics em", row)), 10) || 0 : 0, t: when ? W.parseWhen(when) || 0 : 0, a: a };
        if (img) a.insertAdjacentHTML("afterbegin", '<span class="al3-pl-img" style="--pimg:url(' + esc(img) + ')"></span>');
        a.insertAdjacentHTML("beforeend", '<span class="al3-pl-st"><i data-k="n">0</i> personaggi · <i>' + st[fid].g + "</i> discussioni</span>");
        a.addEventListener("mouseenter", function () {
          if (core && img) {
            core.style.setProperty("--cimg", "url(" + img + ")");
            core.classList.add("al3-core-img");
          }
        });
      });
      if (stage && core)
        stage.addEventListener("mouseleave", function () {
          core.classList.remove("al3-core-img");
        });
      var tot = d.createElement("div");
      tot.className = "al3-sm-tot";
      sm.appendChild(tot);
      chars()
        .then(function (list) {
          list.forEach(function (x) {
            var v = villageOf(x.c);
            if (v && st[v.f]) st[v.f].n++;
          });
          var n = 0,
            g = 0,
            last = 0;
          Object.keys(st).forEach(function (k) {
            var s = st[k],
              i = one("[data-k=n]", s.a);
            if (i) i.textContent = s.n;
            n += s.n;
            g += s.g;
            last = Math.max(last, s.t);
          });
          tot.innerHTML =
            "<div><b>" +
            n +
            "</b><span>Personaggi delle Quattro Nazioni</span></div><div><b>" +
            g +
            "</b><span>Discussioni aperte</span></div><div><b>" +
            (last ? ago(last) : "-") +
            "</b><span>Ultima attività</span></div>";
        })
        .catch(function () {});
    }
    function alRecent() {
      return new Promise(function (res) {
        var n = 0;
        (function k() {
          if (Array.isArray(W.recent)) return res(W.recent);
          if (++n > 25) return res([]);
          setTimeout(k, 200);
        })();
      });
    }
    function registry() {
      var col = one(".al-registry .al-reg-col");
      if (!col || col.classList.contains("al3-rc")) return;
      col.classList.add("al3-rc");
      col.innerHTML =
        '<div class="al-day al3-hide"></div><h3 class="al-box-h">Visti di recente</h3><div class="al3-seen"><p class="al-muted">Caricamento…</p></div><p class="al3-seen-c"></p><div class="al3-newest"></div>';
      var box = one(".al3-seen", col),
        cnt = one(".al3-seen-c", col),
        nw = one(".al3-newest", col);
      Promise.all([
        P(W.memberIds()).then(function (ids) {
          return P(W.apiUsers(ids));
        }),
        P(W.active24()).catch(function () {
          return {};
        }),
        alRecent(),
      ])
        .then(function (r) {
          var users = Array.isArray(r[0]) ? r[0] : [],
            act = r[1] || {},
            on = {},
            seen = {},
            now = Date.now(),
            list = [],
            me = String(W.myId() || "");
          (act.list || []).forEach(function (u) {
            on[String(u.id)] = 1;
          });
          (r[2] || []).forEach(function (x) {
            var m = String(x.whoHref || "").match(/MID=([0-9]+)/);
            if (m && x.t > (seen[m[1]] || 0)) seen[m[1]] = x.t;
          });
          users.forEach(function (u) {
            var id = String(u.id),
              t = Date.parse(u.lastActivity || u.lastVisit || "");
            if (isNaN(t)) t = on[id] ? now : 0;
            if (id === me) t = now;
            if (seen[id] > t) t = seen[id];
            if (t && now - t <= 2592e6 && !(W.isHiddenUser && W.isHiddenUser(u.nickname))) list.push({ u: u, t: t });
          });
          list.sort(function (a, b) {
            return b.t - a.t;
          });
          box.innerHTML = list.length
            ? list
                .map(function (x) {
                  var u = x.u;
                  return (
                    '<a class="al3-seen-u" href="' +
                    prof(u.id) +
                    '" title="' +
                    esc(u.nickname) +
                    '"><span class="al3-seen-av">' +
                    (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : "") +
                    "</span><b>" +
                    esc(u.nickname) +
                    "</b><small>" +
                    (now - x.t < 864e5 ? "oggi" : ago(x.t)) +
                    "</small></a>"
                  );
                })
                .join("")
            : '<p class="al-muted">Nessuno negli ultimi 30 giorni.</p>';
          cnt.innerHTML = "<b>" + list.length + "</b>" + (list.length === 1 ? " persona" : " persone") + " negli ultimi 30 giorni";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Non disponibile.</p>';
        });
      chars()
        .then(function (list) {
          var best = null;
          list.forEach(function (x) {
            var n = x.e && x.e.n != null ? x.e.n : 1e9;
            if (!best || n < best.n) best = { n: n, x: x };
          });
          return best ? best.x : null;
        })
        .then(function (x) {
          if (!x || !x.c) return;
          var c = x.c,
            v = villageOf(c) || { c: "var(--gold)", name: "", kanji: "\u2726" };
          nw.style.setProperty("--vc", v.c);
          nw.innerHTML =
            '<span class="al3-nw-k"><svg class="al3-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 9.3l6.1-.7z"/></svg>Ultimo personaggio</span>' +
            '<a class="al3-nw" href="' +
            esc(x.e.href) +
            '"><span class="al3-nw-pic">' +
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
            '<span class="al-crest" style="--vc:' +
            v.c +
            '"><i>' +
            v.kanji +
            "</i></span></span>" +
            '<span class="al3-nw-id"><b>' +
            esc(c.nome || x.e.title) +
            "</b><em>" +
            esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
            "</em><small>Interpretato da " +
            esc(c.nick || "") +
            "</small></span></a>";
        })
        .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        [summit, registry].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== WESTEROS - TOCCA A TE: turni nelle giocate ===== */
(function () {
  function run(W) {
    if (W.alTurnsDone) return;
    W.alTurnsDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      BID = d.body.id,
      AL = window.NR || {};
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function ago(t) {
      return t && AL.ago ? AL.ago(t) : "";
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var TURNS = (C.turnSections || []).map(String),
      WIN = 12,
      KEEP = 30,
      MAXT = 60,
      TTL = 6e5,
      KEY = "al-turns1:" + ME,
      SKIP = (C.turnSkip || []).map(String);
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>';
    function isGame(f) {
      return TURNS.indexOf(String(f)) > -1;
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.x ? o : { t: 0, x: {} };
    }
    function save(o) {
      try {
        Object.keys(o.x)
          .sort(function (a, b) {
            return (o.x[b].lt || 0) - (o.x[a].lt || 0);
          })
          .slice(MAXT)
          .forEach(function (k) {
            delete o.x[k];
          });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    /* Il turno: tra chi ha scritto negli ultimi messaggi, tocca a chi aspetta da più tempo. */
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", lw: w.length ? w[w.length - 1][0] : "", solo: order.length < 2 };
    }
    function state(x) {
      var seq = (x.p || []).slice(),
        lp = seq[seq.length - 1],
        t;
      if (!seq.length) {
        t = { order: x.lw ? [x.lw] : [], next: x.lw && x.lw !== ME ? ME : "", lw: x.lw, solo: false, exact: false };
      } else {
        var extra = x.n != null && x.pc != null ? x.n - x.pc : (x.lt || 0) > lp[1] ? 2 : 0;
        if (extra > 0 && x.lw) seq.push([x.lw, x.lt, ""]);
        t = turnOf(seq);
        t.exact = extra < 2;
      }
      t.lt = Math.max(x.lt || 0, lp ? lp[1] : 0);
      t.mine = !!t.next && t.next === ME;
      return t;
    }
    function shown(x) {
      return x.me && isGame(x.f) && (!x.hide || (x.lt || 0) > x.hide);
    }
    function nameOf(mid) {
      var h = W.store("wg-char8:" + mid),
        c = h && h.c;
      return c ? c.nome || c.nick || "" : "";
    }
    /* ----- dentro la discussione ----- */
    function topicPage() {
      var tp = one(".topic"),
        tid = param(location.search, "t");
      if (!tp || !tid) return;
      var navs = all(".nav a"),
        fid = "";
      navs.forEach(function (a) {
        var f = param(a.getAttribute("href"), "f");
        if (f) fid = f;
      });
      if (!isGame(fid)) return;
      var posts = all("li.post", tp)
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/),
            pid = (li.id || "").replace(/\D/g, ""),
            w = one(".when", li) || one(".al3-pbar-l", li);
          return m && pid ? [m[1], when(tx(w)), pid] : null;
        })
        .filter(Boolean);
      if (!posts.length) return;
      var cur = +(param(location.search, "st") || 0),
        max = cur;
      all('a[href*="st="]').forEach(function (a) {
        var h = a.getAttribute("href") || "";
        if (param(h, "t") !== tid) return;
        var s = +param(h, "st");
        if (s > max) max = s;
      });
      var isLast = max <= cur;
      var o = load(),
        x = o.x[tid] || {},
        seq = merge(x.p, posts);
      if (
        x.me ||
        seq.some(function (q) {
          return q[0] === ME;
        })
      ) {
        var sn = tx(navs[navs.length - 1]),
          ti = d.title;
        if (sn && ti.slice(-(sn.length + 3)) === " - " + sn) ti = ti.slice(0, -(sn.length + 3));
        x.me = 1;
        x.ti = ti;
        x.f = fid;
        x.sn = sn;
        x.p = seq.slice(-KEEP);
        if (isLast) {
          var lp = seq[seq.length - 1];
          x.lw = lp[0];
          x.lt = lp[1];
          x.n = cur + posts.length - 1;
          x.pc = x.n;
        }
        o.x[tid] = x;
        save(o);
      }
      if (!isLast) return;
      var t = turnOf(seq);
      if (t.solo) return;
      bar(tp, t);
      qr(t);
    }
    function who(mid) {
      return P(W.getChar(mid))
        .then(function (c) {
          c = c || {};
          return { name: c.nome || c.nick || "", pic: c.nome ? c.ritratto : c.ava };
        })
        .catch(function () {
          return { name: "", pic: "" };
        });
    }
    function bar(tp, t) {
      if (one(".al-tt-bar", tp)) return;
      var mine = t.next === ME,
        box = el("section", "al-tt-bar" + (mine ? " is-me" : ""));
      box.innerHTML =
        '<span class="al-tt-k">' +
        ICO +
        'Turno</span><p class="al-tt-now">' +
        (mine ? '<b>Tocca a te!</b><a class="al-tt-go" href="#newReply">Rispondi</a>' : 'Tocca a <b data-mid="' + esc(t.next) + '">…</b>') +
        '</p><ol class="al-tt-ord" aria-label="Ordine dei turni"></ol>';
      var ol = one(".al-tt-ord", box);
      t.order.forEach(function (mid, i) {
        var li = el("li", i === 0 ? "is-next" : "", "<i>" + (i + 1) + "</i><span>…</span>");
        ol.appendChild(li);
        who(mid).then(function (w) {
          one("span", li).textContent = w.name || "?";
          if (w.pic) one("i", li).innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
        });
      });
      if (!mine)
        who(t.next).then(function (w) {
          var b = one("b[data-mid]", box);
          if (b) b.textContent = w.name || "?";
        });
      var list = one("ol.List", tp);
      if (list && list.parentNode) list.parentNode.insertBefore(box, list);
      else tp.insertBefore(box, tp.firstChild);
      var go = one(".al-tt-go", box);
      if (go)
        go.addEventListener("click", function (e) {
          var f = d.getElementById("newReply");
          if (!f) return;
          e.preventDefault();
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          var ta = one("textarea", f);
          if (ta)
            setTimeout(function () {
              ta.focus();
            }, 400);
        });
    }
    function qr(t) {
      var f = d.getElementById("newReply"),
        h = f && one(".mtitle", f);
      if (!h || one(".al-tt-qr", h)) return;
      var mine = t.next === ME,
        s = el("span", "al-tt-qr" + (mine ? " is-me" : ""), mine ? "È il tuo turno" : "Tocca a <b>…</b>");
      h.appendChild(s);
      if (!mine)
        who(t.next).then(function (w) {
          one("b", s).textContent = w.name || "?";
        });
    }
    /* ----- elenchi delle sezioni (anche quelli scaricati) ----- */
    function rows(doc, o, fid, sn) {
      var ch = false;
      all(".big_list > li", doc).forEach(function (li) {
        var t = (li.className.match(/\bt(\d+)\b/) || [])[1];
        if (!t) return;
        var st = (li.className.match(/\bm(\d+)\b/) || [])[1],
          x = o.x[t],
          wa = one(".zz .who a", li) || one('.zz a[class*="user"]', li),
          lw = wa ? (wa.className.match(/user(\d+)/) || [])[1] || param(wa.getAttribute("href"), "MID") : "",
          lt = when(tx(one(".zz .when", li))),
          n = +(tx(one(".replies", li)).replace(/\D/g, "") || 0);
        if (!x) {
          if (st !== ME && lw !== ME) return;
          x = o.x[t] = { me: 1, p: [] };
          ch = true;
        }
        x.ti = tx(one(".web a", li)) || x.ti;
        x.f = fid;
        if (sn) x.sn = sn;
        if (x.n == null || n > x.n || lt > (x.lt || 0)) {
          if (n !== x.n || lw !== x.lw) ch = true;
          x.n = n;
          if (lw) x.lw = lw;
          if (lt) x.lt = lt;
        }
      });
      return ch;
    }
    function forumPage() {
      var fid = param(location.search, "f");
      if (!isGame(fid)) return;
      var o = load();
      if (rows(d, o, fid, d.title.split(" - ")[0])) save(o);
    }
    function homePage() {
      var o = load(),
        ch = false;
      (W.recent || []).forEach(function (r) {
        var t = param(r.href, "t"),
          f = param(r.secHref, "f"),
          lw = param(r.whoHref, "MID"),
          lt = when(r.when),
          x = o.x[t];
        if (!t || !isGame(f)) return;
        if (!x) {
          if (lw !== ME) return;
          x = o.x[t] = { me: 1, p: [], ti: r.topic, f: f, sn: r.sec };
          ch = true;
        }
        if (lt > (x.lt || 0)) {
          x.lt = lt;
          x.lw = lw;
          ch = true;
        }
      });
      if (ch) save(o);
    }
    var busy = false;
    function refresh(force) {
      var o = load();
      if (busy || (!force && o.t > Date.now() - TTL) || (force && o.t > Date.now() - 6e4)) return P(false);
      busy = true;
      var fids = [];
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && (!x.lt || x.lt > Date.now() - 2592e6) && fids.indexOf(x.f) < 0) fids.push(x.f);
      });
      return Promise.all(
        fids.slice(0, 4).map(function (f) {
          return fetch("/?f=" + f, { credentials: "same-origin" })
            .then(W.decodePage)
            .then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              rows(doc, o, f, doc.title.split(" - ")[0]);
            })
            .catch(function () {});
        }),
      ).then(function () {
        o.t = Date.now();
        save(o);
        busy = false;
        return true;
      });
    }
    /* ----- pulsante e pannello nella barra in alto ----- */
    var btn = null,
      pop = null;
    function counts() {
      var o = load(),
        n = 0;
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && state(x).mine) n++;
      });
      return n;
    }
    function badge() {
      if (!btn) return;
      var n = counts(),
        em = one("em", btn);
      if (!n) {
        if (em) em.parentNode.removeChild(em);
        btn.classList.remove("is-on");
        return;
      }
      if (!em) {
        em = d.createElement("em");
        btn.appendChild(em);
      }
      em.textContent = n;
      btn.classList.add("is-on");
    }
    function topbar() {
      var labels = all(".wg-topbar a.wg-navlink"),
        ref = null;
      labels.forEach(function (a) {
        if (/notifich/i.test(tx(one(".wg-nav-label", a))) && !ref) ref = a.closest("li") || a;
      });
      if (!ref || one(".al-tt-btn")) return;
      var li = d.createElement(ref.tagName === "LI" ? "li" : "span");
      li.className = (ref.tagName === "LI" ? "menu " : "") + "al-tt-li";
      li.innerHTML =
        '<a class="wg-navlink al-tt-btn" href="#" title="Tocca a te" aria-label="Tocca a te" aria-haspopup="true" aria-expanded="false"><span class="wg-ico">' +
        ICO +
        '</span><span class="wg-nav-label">Tocca a te</span></a>';
      ref.parentNode.insertBefore(li, ref);
      btn = one("a", li);
      badge();
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
      d.addEventListener("click", function (e) {
        if (pop && !pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) close();
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && pop && !pop.hidden) close();
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      pop.style.top = Math.round(r.bottom + 8) + "px";
      pop.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 60)) + "px";
    }
    function close() {
      if (!pop) return;
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      if (pop && !pop.hidden) return close();
      if (!pop) {
        pop = el("div", "al-tt-pop");
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Tocca a te");
        d.body.appendChild(pop);
        pop.addEventListener("click", onPop);
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      render(false);
      refresh(false).then(function (ch) {
        if (ch && !pop.hidden) render(false);
        badge();
      });
    }
    function onPop(e) {
      var x = e.target.closest("[data-hide]"),
        r = e.target.closest(".al-tt-rf");
      if (x) {
        e.preventDefault();
        var o = load(),
          k = x.getAttribute("data-hide");
        if (o.x[k]) {
          o.x[k].hide = o.x[k].lt || Date.now();
          save(o);
        }
        render(false);
        badge();
      }
      if (r) {
        e.preventDefault();
        render(true);
        refresh(true).then(function () {
          render(false);
          badge();
        });
      }
    }
    function render(loading) {
      var o = load(),
        items = Object.keys(o.x)
          .filter(function (k) {
            return shown(o.x[k]);
          })
          .map(function (k) {
            return { k: k, x: o.x[k], s: state(o.x[k]) };
          })
          .sort(function (a, b) {
            return b.s.mine - a.s.mine || (b.s.lt || 0) - (a.s.lt || 0);
          }),
        need = [];
      function item(it) {
        var x = it.x,
          s = it.s,
          label;
        if (s.mine) label = s.exact ? "Tocca a te" : "Forse tocca a te";
        else if (s.next) {
          label = 'Tocca a <span data-mid="' + esc(s.next) + '">' + esc(nameOf(s.next) || "…") + "</span>";
          if (!nameOf(s.next)) need.push(s.next);
        } else label = "In attesa";
        return (
          '<div class="al-tt-row"><a class="al-tt-it' +
          (s.mine ? " is-me" : "") +
          '" href="/?t=' +
          esc(it.k) +
          '#newpost"><span class="al-tt-txt"><b>' +
          esc(x.ti || "Giocata") +
          "</b><small>" +
          esc([x.sn, s.lt ? ago(s.lt) : ""].filter(Boolean).join(" · ")) +
          '</small></span><em class="al-tt-st">' +
          label +
          '</em></a><button type="button" class="al-tt-x" data-hide="' +
          esc(it.k) +
          '" title="Togli dalla lista finché qualcuno non risponde" aria-label="Togli dalla lista">×</button></div>'
        );
      }
      var mine = items.filter(function (i) {
          return i.s.mine;
        }),
        wait = items.filter(function (i) {
          return !i.s.mine;
        });
      var h =
        '<header class="al-tt-head"><h3>Tocca a te</h3><small>' +
        (loading ? "Aggiorno…" : o.t ? "Aggiornato " + ago(o.t) : "") +
        '</small><button type="button" class="al-tt-rf">Aggiorna</button></header>';
      if (!items.length) h += '<p class="al-tt-empty">Nessuna giocata per ora. Le discussioni di gioco in cui scrivi compaiono qui da sole.</p>';
      else {
        if (mine.length) h += '<p class="al-tt-grp">Tocca a te</p>' + mine.map(item).join("");
        if (wait.length) h += '<p class="al-tt-grp">In attesa</p>' + wait.map(item).join("");
      }
      h += '<p class="al-tt-note">Il turno segue l\'ordine di chi scrive: tocca a chi aspetta da più tempo.</p>';
      pop.innerHTML = h;
      if (need.length)
        P(
          W.apiUsers(
            need.filter(function (v, i, a) {
              return a.indexOf(v) === i;
            }),
          ),
        )
          .then(function (us) {
            (us || []).forEach(function (u) {
              all('[data-mid="' + u.id + '"]', pop).forEach(function (s) {
                s.textContent = u.nickname;
              });
            });
          })
          .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        if (BID === "topic") W.safe(topicPage);
        if (BID === "forum") W.safe(forumPage);
        if (BID === "board") W.safe(homePage);
        W.safe(topbar);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function (C) {
  "use strict";
  if (!C) return;
  var d = document;
  var ICONS = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
    map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    scroll: "M8 3h11v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 3a3 3 0 0 0-3 3v10M11 8h5M11 12h5",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    crown: "M3 18h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z",
    rss: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
    pin: "M9 4h6l-1 6 3 3H7l3-3zM12 13v8",
    flame: "M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 3 5 5 5 8 0 4-3 7-7 7z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
    plus: "M12 5v14M5 12h14",
    reply: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    print: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    left: "M15 18l-6-6 6-6",
    right: "M9 18l6-6-6-6",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    up: "M18 15l-6-6-6 6",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    user: "M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
    folder: "M3 6h6l2 2h10v11H3z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    note: "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6",
  };
  function svg(name, size) {
    var s = size || 14;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      ((C.icons || {})[name] || ICONS[name] || ICONS.home) +
      '"/></svg>'
    );
  }
  var AMP = String.fromCharCode(38),
    LT = String.fromCharCode(60);
  function esc(s) {
    return String(s == null ? "" : s)
      .split(AMP)
      .join(AMP + "amp;")
      .split(LT)
      .join(AMP + "lt;")
      .split(">")
      .join(AMP + "gt;")
      .split('"')
      .join(AMP + "quot;")
      .split("'")
      .join(AMP + "#39;");
  }
  function q(sel, root) {
    return (root || d).querySelector(sel);
  }
  function qa(sel, root) {
    return Array.from((root || d).querySelectorAll(sel));
  }
  function txt(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function attr(el, name) {
    return el ? el.getAttribute(name) || "" : "";
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  var HERO_ART =
    "";
  function forumName() {
    if (C.title) return C.title;
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) {
      store("wg-name", rss);
      return rss;
    }
    return store("wg-name") || txt(q(".nav a")) || rss || d.title;
  }
  function buildHero() {
    var h = q(".header"),
      box = q(".container");
    if (!h && box) {
      box.insertAdjacentHTML("afterbegin", '<h1 class="header wg-hero"><a href="/"><span>' + esc(forumName()) + "</span></a></h1>");
      h = q(".header");
    }
    if (!h) return;
    if (C.banner) {
      h.style.setProperty("--banner", 'url("' + C.banner.split('"').join("") + '")');
      h.classList.add("has-img");
    } else if (!q(".wg-hero-art", h)) h.insertAdjacentHTML("afterbegin", HERO_ART);
    var a = q("a", h);
    if (a && C.tagline && !q(".wg-tagline", h)) a.insertAdjacentHTML("beforeend", '<span class="wg-tagline">' + esc(C.tagline) + "</span>");
  }
  function buildNav() {
    var right = q(".menuwrap .right");
    if (!right || q(".wg-nav", right) || !C.nav) return;
    right.insertAdjacentHTML(
      "afterbegin",
      C.nav
        .map(function (n) {
          return (
            '<li class="wg-nav"><a href="' +
            esc(abs(n.href)) +
            '" title="' +
            esc(n.label) +
            '"><span class="wg-ico">' +
            svg(n.icon) +
            '</span><span class="wg-nav-label">' +
            esc(n.label) +
            "</span></a></li>"
          );
        })
        .join(""),
    );
    qa("li.icon", right).forEach(function (li, i) {
      var sp = q(":scope > a > span", li);
      if (!sp || sp.classList.contains("wg-ico")) return;
      var name = li.classList.contains("rss") ? "rss" : li.classList.contains("help") ? "help" : i === 0 ? "star" : "users";
      sp.removeAttribute("style");
      sp.className = "wg-ico";
      sp.innerHTML = svg(name);
    });
  }
  function section(li) {
    var link = q(".web a", li),
      where = q(".zz .where a", li),
      who = q(".zz .who a", li);
    var nums = qa(".yy em", li).map(txt);
    var desc = q(".desc", li);
    return {
      id: li.id,
      name: txt(link),
      href: attr(link, "href") || "#",
      desc: desc ? desc.innerHTML.trim() : "",
      subs: qa(".subs a", li).map(function (a) {
        return { href: attr(a, "href"), label: txt(a) };
      }),
      topics: nums[0] || "0",
      replies: nums[1] || "0",
      when: where ? txt(q(".zz .when", li)) : "",
      topic: txt(where),
      topicHref: attr(where, "href"),
      who: txt(who),
      whoHref: attr(who, "href"),
      on: li.classList.contains("on"),
      cat: (li.closest(".skin_tbl") || {}).id || "",
      cfg: (C.sections && (C.sections[li.id] || C.sections[txt(link)])) || {},
    };
  }
  function avatarBox(s) {
    return '<span class="wg-ava" data-user="' + esc(s.whoHref) + '">' + esc(s.who.charAt(0)) + "</span>";
  }
  var RECENT = [],
    RAWCATS = [];
  function lastPost(s) {
    if (!s.topic) return '<div class="wg-last wg-last-empty">Nessun messaggio, per ora.</div>';
    RECENT.push({ topic: s.topic, href: s.topicHref, when: s.when, who: s.who, whoHref: s.whoHref, sec: s.name, secHref: s.href, cat: s.cat });
    return (
      avatarBox(s) +
      '<div class="wg-last"><a class="wg-last-title" href="' +
      esc(s.topicHref) +
      '">' +
      esc(s.topic) +
      "</a>" +
      '<div class="wg-last-when">' +
      esc(s.when) +
      "</div>" +
      '<div class="wg-last-who">Scritto da <a href="' +
      esc(s.whoHref) +
      '">' +
      esc(s.who) +
      "</a></div></div>"
    );
  }
  function count(s) {
    return '<span class="wg-count">' + esc(s.topics) + " discussioni &middot; " + esc(s.replies) + " risposte</span>";
  }
  function paint(el, cfg) {
    if (cfg.acc) el.style.setProperty("--acc", cfg.acc);
    if (cfg.img) {
      el.style.setProperty("--img", 'url("' + cfg.img.replace(/"/g, "") + '")');
      el.classList.add("has-img");
    } else {
      el.style.removeProperty("--img");
      el.classList.remove("has-img");
    }
  }
  function buildCard(li) {
    if (li.classList.contains("wg-card")) return;
    var s = section(li);
    if (!s.name) return;
    var chips = s.subs.length
      ? '<div class="wg-card-rule"></div><div class="wg-chips">' +
        s.subs
          .map(function (x) {
            return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
          })
          .join("") +
        "</div>"
      : "";
    li.classList.add("wg-card");
    paint(li, s.cfg);
    li.innerHTML =
      '<div class="wg-card-top"><h3 class="wg-card-title"><a href="' +
      esc(s.href) +
      '">' +
      esc(s.name) +
      "</a></h3>" +
      (s.desc ? '<div class="wg-card-desc">' + s.desc + "</div>" : "") +
      chips +
      "</div>" +
      '<div class="wg-card-bar">' +
      lastPost(s) +
      count(s) +
      "</div>";
  }
  function loadAvatars(root) {
    if (!window.fetch) return;
    var need = {},
      me = myId(),
      mine = q(".menuwrap .left .avatar img");
    if (me && mine && mine.getAttribute("src")) store("wg-ava2:" + me, { t: Date.now(), src: mine.getAttribute("src") });
    qa(".wg-ava[data-user]", root).forEach(function (box) {
      if (box.getAttribute("data-done")) return;
      box.setAttribute("data-done", "1");
      var id = (box.getAttribute("data-user").match(/MID=(\d+)/i) || [])[1];
      if (!id) return;
      box.setAttribute("data-mid", id);
      var hit = store("wg-ava2:" + id);
      if (hit && hit.src) setAva(box, hit.src);
      if (!hit || hit.t < Date.now() - 6e5) need[id] = 1;
    });
    var ids = Object.keys(need);
    if (!ids.length) return;
    apiUsers(ids)
      .then(function (users) {
        users.forEach(function (u) {
          var src = u.avatar || "";
          store("wg-ava2:" + u.id, { t: Date.now(), src: src });
          if (src)
            qa('.wg-ava[data-mid="' + u.id + '"]').forEach(function (b) {
              setAva(b, src);
            });
        });
      })
      .catch(function () {});
  }
  function setAva(box, src) {
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
  }
  function ghosts() {
    qa(".board .mtitle").forEach(function (h) {
      h.setAttribute("data-ghost", txt(h));
    });
  }
  function findCat(key) {
    if (!key) return null;
    var k = String(key).trim().toLowerCase();
    return (
      qa(".board > li.skin_tbl").filter(function (c) {
        return c.id.toLowerCase() === k || txt(q(".mtitle", c)).toLowerCase() === k;
      })[0] || null
    );
  }
  function buildStats() {
    var st = q("ul.stats");
    if (st) st.style.display = "none";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(),
      now = new Date(),
      day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/),
      dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function renderRecent(el, only, n) {
    var seen = {};
    var list = RECENT.filter(function (r) {
      if (!r.href || seen[r.href] || (only && !only(r))) return false;
      seen[r.href] = 1;
      r.t = parseWhen(r.when);
      return true;
    })
      .sort(function (a, b) {
        return b.t - a.t;
      })
      .slice(0, n || 6);
    if (!list.length) {
      el.innerHTML = '<p class="wg-recent-empty">Nessuna attivit&agrave; da mostrare.</p>';
      return;
    }
    el.innerHTML = list
      .map(function (r) {
        return (
          '<div class="wg-recent-item">' +
          avatarBox({ who: r.who || "?", whoHref: r.whoHref }) +
          '<div class="wg-recent-txt"><a class="wg-recent-title" href="' +
          esc(r.href) +
          '">' +
          esc(r.topic) +
          "</a>" +
          "<small>" +
          (r.sec ? 'in <a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> &middot; " : "") +
          "di " +
          esc(r.who) +
          "</small></div>" +
          "<time>" +
          esc(r.when) +
          "</time></div>"
        );
      })
      .join("");
  }
  /* campi della scheda di Westeros (nome interno, etichetta) - sistema Forged in the Dark */
  var FIELDS = [
    ["villaggio", "Regione"],
    ["regno", "Titolo"],
    ["natale", "Luogo di nascita"],
    ["casata", "Casata"],
    ["ruolo", "Ruolo"],
    ["stile", "Fede"],
    ["atteggiamento", "Temperamento"],
    ["eta", "Et\u00e0"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
    ["archetipo", "Archetipo"],
    ["principi", "Principi"],
    ["bilancia", "Bilancia"],
    ["rango", "Rango"],
    ["monete", "Monete"],
    ["forziere", "Forziere"],
    ["tensione", "Tensione"],
    ["cicatrici", "Cicatrici"],
    ["ferite", "Ferite"],
    ["armatura", "Armatura"],
    ["conforto", "Conforto"],
    ["doti", "Doti"],
    ["doni", "Doni"],
    ["esperienza", "Esperienza"],
    ["osservare", "Osservare"],
    ["studiare", "Studiare"],
    ["cacciare", "Cacciare"],
    ["tramare", "Tramare"],
    ["combattere", "Combattere"],
    ["tirare", "Tirare"],
    ["cavalcare", "Cavalcare"],
    ["muoversi", "Muoversi"],
    ["persuadere", "Persuadere"],
    ["ingannare", "Ingannare"],
    ["comandare", "Comandare"],
    ["frequentare", "Frequentare"],
  ];
  var ALIASES = {
    regione: "villaggio",
    terra: "villaggio",
    provenienza: "villaggio",
    titolo: "regno",
    "citta natale": "natale",
    origine: "natale",
    famiglia: "casata",
    lignaggio: "casata",
    professione: "ruolo",
    religione: "stile",
    "dei": "stile",
    carattere: "atteggiamento",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
    vizio: "conforto",
    stress: "tensione",
    trauma: "cicatrici",
    traumi: "cicatrici",
    xp: "esperienza",
    denaro: "monete",
    dono: "doni",
    "doni del sangue": "doni",
    dote: "doti",
    principio: "principi",
  };

  var KEYMAP = {};
  FIELDS.forEach(function (f) {
    KEYMAP[norm(f[1])] = f[0];
    KEYMAP[f[0]] = f[0];
  });
  Object.keys(ALIASES).forEach(function (k) {
    KEYMAP[norm(k)] = ALIASES[k];
  });
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function isUrl(s) {
    s = String(s || "").trim();
    return /^https?:\/\/\S+/i.test(s) && !/\s/.test(s);
  }
  function linesOf(el) {
    var out = [],
      cur = "";
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        var tag = c.nodeName;
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (tag === "BR") {
          out.push(cur);
          cur = "";
        } else if (tag === "A") cur += attr(c, "href") || c.textContent;
        else if (tag === "IMG") cur += attr(c, "src");
        else if (tag === "P" || tag === "DIV" || tag === "LI") {
          walk(c);
          out.push(cur);
          cur = "";
        } else if (c.nodeType === 1) walk(c);
      });
    }
    if (el) walk(el);
    out.push(cur);
    return out;
  }
  function parseChar(lines) {
    var o = {};
    lines.forEach(function (l) {
      var m = String(l).match(/^\s*([^:]{2,24}?)\s*:\s*(\S.*)/);
      if (!m) return;
      var k = KEYMAP[norm(m[1])];
      if (k && !o[k]) o[k] = m[2].trim();
    });
    return o;
  }
  function profileDl(root, re) {
    return (
      qa(".profile dl", root).filter(function (x) {
        return re.test(txt(q("dt", x)));
      })[0] || null
    );
  }
  function readProfile(root, mid) {
    var p = q(".profile", root);
    if (!p) return null;
    var interests = profileDl(root, /interessi/i);
    var c = parseChar(linesOf(interests ? q("dd", interests) : null));
    var img = q(".avatar img", p);
    var val = function (re) {
      var x = profileDl(root, re);
      return x ? txt(q("dd", x)) : "";
    };
    c.mid = mid;
    c.nick = txt(q(".nick", p));
    c.ava = img ? attr(img, "src") : "";
    c.sesso = c.sesso || val(/^sesso/i);
    c.gruppo = val(/^gruppo/i);
    c.msg = (val(/^messaggi/i).match(/[\d.]+/) || [""])[0];
    c.iscritto = val(/iscrizione/i);
    c.accesso = val(/ultimo accesso/i);
    c.online = /online/i.test(txt(q(".u_status dd", p)));
    var mail = q(".profile-email dd a", root),
      mp = q(".profile-mp dd a", root) || q(".profile-mp a", root);
    c.mailHref = mail ? attr(mail, "href") : "";
    c.mpHref = mp ? attr(mp, "href") : "";
    c.contatti = val(/altri contatti/i);
    return c;
  }
  function decodePage(r) {
    return r.arrayBuffer().then(function (buf) {
      var enc = d.characterSet || "windows-1252";
      try {
        return new TextDecoder(enc).decode(buf);
      } catch (e) {
        return new TextDecoder("utf-8").decode(buf);
      }
    });
  }
  function readSheetDoc(doc) {
    var sh = q(".wg-sheet", doc);
    if (!sh) {
      var fp = q("li.post .color", doc);
      if (!fp) return null;
      var pl = parseChar(linesOf(fp));
      return Object.keys(pl).length >= 4 ? pl : null;
    }
    var o = {};
    qa(".wg-sh-facts dt", sh).forEach(function (dt) {
      var k = KEYMAP[norm(txt(dt))],
        dd = dt.nextElementSibling;
      if (k && dd && txt(dd)) o[k] = txt(dd);
    });
    var src = function (sel) {
      var i = q(sel, sh);
      return i ? attr(i, "src") : "";
    };
    o.banner = src(".wg-sh-banner");
    o.stemma = src(".wg-sh-sigil");
    o.ritratto = src(".wg-sh-pic img");
    o.galleria = qa(".wg-sh-gal img", sh)
      .map(function (i) {
        return attr(i, "src");
      })
      .filter(function (u) {
        return isUrl(u) && !/placehold/.test(u);
      })
      .join(", ");
    var quote = q(".wg-sh-quote", sh);
    if (quote) o.citazione = txt(quote);
    var shn = q(".wg-sh-name", sh);
    if (shn) o.nome = txt(shn);
    var sub = q(".wg-sh-sub", sh);
    if (sub) o.titolo = txt(sub).split("\u00b7")[0].trim();
    qa(".wg-sh-foot span", sh).forEach(function (sp) {
      var t = txt(sp),
        bb = txt(q("b", sp));
      if (/interpretat|player|giocat/i.test(t)) o.player = bb;
      else if (/volto/i.test(t)) o.pv = bb;
    });
    Object.keys(o).forEach(function (k) {
      if (!o[k] || /placehold/.test(o[k])) delete o[k];
    });
    return o;
  }
  function withSheet(c) {
    FIELDS.forEach(function (f) {
      if (f[0] !== "scheda") delete c[f[0]];
    });
    return sheetFor(c)
      .then(function (x) {
        if (!x) return c;
        c.sheet = x;
        var tid = x.t || (String(x.href || "").match(/^(?:https?:\/\/[^\/]*\/)?\/?\?t=(\d+)/) || [])[1];
        if (tid && (!/^https?:/i.test(String(x.href || "")) || String(x.href).indexOf(location.host) > -1)) {
          if (x.u && !x.ok) return c;
          return apiJson("/api.php?t=" + tid).then(function (j) {
            var m = (j.messages || [])[0];
            if (!m) return c;
            var sh = readSheetDoc(
              new DOMParser().parseFromString(
                '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
                "text/html",
              ),
            );
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
        }
        return fetch(x.href, { credentials: "same-origin" })
          .then(decodePage)
          .then(function (html) {
            var sh = readSheetDoc(new DOMParser().parseFromString(html, "text/html"));
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
      })
      .catch(function () {
        return c;
      });
  }
  var charPending = {};
  function getChar(mid) {
    var key = "wg-char8:" + mid,
      hit = store(key);
    if (hit && hit.c && hit.t > Date.now() - 18e5) return Promise.resolve(hit.c);
    if (!charPending[mid]) {
      charPending[mid] = fetch("/?act=Profile" + AMP + "MID=" + mid, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return withSheet(readProfile(new DOMParser().parseFromString(html, "text/html"), mid) || { mid: mid });
        })
        .then(function (c) {
          store(key, { t: Date.now(), c: c });
          return c;
        });
    }
    return charPending[mid];
  }
  function normName(s) {
    return norm(
      String(s || "")
        .split("\u2019")
        .join("'"),
    );
  }
  function apiJson(u) {
    return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = document.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  var sheetPending = null;
  function sheetIndex() {
    var hit = store("wg-sheets5" + myId());
    if (hit && hit.m && hit.t > Date.now() - 18e5) return Promise.resolve(hit.m);
    if (sheetPending) return sheetPending;
    if (!window.fetch || !window.DOMParser) return Promise.resolve({});
    sheetPending = Promise.all(
      (C.sheetSections || []).map(function (id, i) {
        return apiJson("/api.php?f=" + id)
          .then(function (j) {
            return (j.threads || [])
              .map(function (x, k) {
                var inf = x.info || {},
                  m = String((inf.start || {}).id || ""),
                  ti = unHtml(x.title || "");
                if (!m || !ti) return null;
                if (/modello|regolamento|leggere|istruzioni|registro/i.test(ti)) return null;
                return { mid: m, href: "/?t=" + x.id, t: String(x.id), title: ti, ok: i === 0, fame: +inf.pinned === 1, u: +(inf.unread || 0) ? 1 : 0, n: k };
              })
              .filter(Boolean);
          })
          .catch(function () {
            return [];
          });
      }),
    ).then(function (lists) {
      var map = {};
      lists.forEach(function (list) {
        list.forEach(function (x) {
          if (!map[x.mid]) map[x.mid] = x;
        });
      });
      store("wg-sheets5" + myId(), { t: Date.now(), m: map });
      return map;
    });
    return sheetPending;
  }
  function sheetFor(c) {
    if (isUrl(c.scheda)) return Promise.resolve({ href: c.scheda, ok: true });
    return sheetIndex().then(function (m) {
      return m[c.mid] || null;
    });
  }
  function sectionCfg() {
    var ids = [],
      hit = null;
    qa(".nav a, .navsub a.current_forum").forEach(function (a) {
      var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
      if (m) ids.push(m);
    });
    var cur = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (cur) ids.push(cur);
    ids.forEach(function (id) {
      if (C.sections && C.sections["f" + id]) hit = C.sections["f" + id];
    });
    return hit;
  }
  function buildTopic() {
    var cfg = sectionCfg(),
      box = q(".topic");
    if (cfg && box) paint(box, cfg);
    var t = q(".topic .mtitle");
    if (t) t.setAttribute("data-ghost", txt(t));
    decorateTopicBars();
    decorateBackLink();
    quickReply();
    qa(".topic li.post").forEach(movePostMeta);
    qa(".topic li.post").forEach(function (post) {
      post.classList.add("wg-char");
    });
  }
  function movePostMeta(post) {
    var top = q("tr.top", post) || q(".title2.top", post),
      color = q(".color", post);
    if (!top || !color || q(".wg-pmeta", post)) return;
    var cell = q("td.right", top) || top,
      meta = d.createElement("div");
    meta.className = "wg-pmeta";
    Array.from(cell.children).forEach(function (el) {
      if (!el.classList.contains("Break")) meta.appendChild(el);
    });
    color.parentNode.insertBefore(meta, color);
    post.classList.add("wg-meta-in");
  }
  function decorateTopicBars() {
    qa(".topic .title .left a").forEach(function (a) {
      var t = txt(a);
      if (/precedente/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = svg("left", 12) + "<span>Precedente</span>";
      } else if (/successiva/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = "<span>Successiva</span>" + svg("right", 12);
      }
    });
    var map = { similar: ["layers", "Discussioni simili"], print: ["print", "Stampa"], track: ["bell", ""] };
    qa(".topic .title .right a").forEach(function (a) {
      Object.keys(map).forEach(function (k) {
        if (!a.classList.contains(k) || a.getAttribute("data-wg")) return;
        a.setAttribute("data-wg", "1");
        a.setAttribute("title", map[k][1] || txt(a));
        a.classList.add("wg-tlink", "wg-tbtn");
        a.innerHTML = svg(map[k][0], 14);
      });
    });
  }
  function decorateBackLink() {
    qa(".navsub a.current_forum").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a);
      a.classList.add("wg-back");
      a.innerHTML = '<span class="wg-back-ico">' + svg("left", 14) + '</span><span class="wg-back-txt"><small>Torna alla sezione</small>' + esc(t) + "</span>";
    });
  }
  function quickReply() {
    var ta = q("#newReply textarea"),
      cfg = sectionCfg();
    if (!ta || q(".wg-qr-count")) return;
    var min = cfg ? (C.minChars === undefined ? 1500 : C.minChars) : 0,
      box = d.createElement("div");
    ta.setAttribute("placeholder", "Scrivi la tua risposta\u2026");
    box.className = "wg-qr-count";
    ta.parentNode.insertBefore(box, ta.nextSibling);
    function upd() {
      var n = ta.value.length;
      box.innerHTML = "<b>" + n.toLocaleString("it-IT") + "</b> caratteri" + (min ? "<span>minimo " + min.toLocaleString("it-IT") + "</span>" : "");
      box.classList.toggle("ok", !min || n >= min);
    }
    ta.addEventListener("input", upd);
    upd();
  }
  var MENU_ICONS = [
    [/email|opzioni/i, "mail"],
    [/notifiche/i, "bell"],
    [/profilo/i, "user"],
    [/avatar/i, "image"],
    [/firma/i, "pen"],
    [/album/i, "layers"],
    [/upload/i, "upload"],
    [/impostazioni|lingua/i, "gear"],
    [/password/i, "lock"],
    [/^esci|logout/i, "logout"],
    [/invia|nuovo messaggio|scrivi/i, "send"],
    [/cartell/i, "folder"],
    [/archivi/i, "archive"],
    [/rubrica/i, "users"],
    [/note|appunti/i, "note"],
    [/messaggi/i, "chat"],
    [/discussion/i, "scroll"],
    [/amministra|pannello/i, "crown"],
    [/moderaz/i, "shield"],
    [/statistic/i, "clock"],
    [/preferit/i, "star"],
    [/cerca|ricerca/i, "search"],
  ];
  function decorateMenus() {
    qa(".menuwrap .menu > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        hit = MENU_ICONS.filter(function (m) {
          return m[0].test(t);
        })[0];
      a.classList.add("wg-mi");
      if (/^esci/i.test(t)) a.parentNode.classList.add("wg-mi-out");
      a.insertAdjacentHTML("afterbegin", '<span class="wg-mi-ico">' + (hit ? svg(hit[1], 14) : "<i></i>") + "</span>");
    });
  }
  function decorateButtons() {
    qa(".navsub .buttons a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        ic = /rispondi/i.test(t) ? "reply" : /nuov/i.test(t) ? "plus" : /sondaggio/i.test(t) ? "chat" : "pen";
      qa("img", a).forEach(function (i) {
        i.remove();
      });
      a.classList.add("wg-btn");
      a.insertAdjacentHTML("afterbegin", '<i class="wg-bico">' + svg(ic, 16) + "</i>");
    });
  }
  function decorateCreate() {
    qa(".menuwrap > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg") || !(/newforum/.test(attr(a, "href")) || /crea.*forum/i.test(txt(a)))) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink", "al-ff-create");
      a.setAttribute("title", txt(a) || "Crea il tuo forum");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg("plus") + "</span>");
    });
  }
  function decorateLeftMenu() {
    var map = [
      [/messenger/i, "chat"],
      [/discussioni/i, "scroll"],
      [/notifiche/i, "bell"],
      [/amministrazione/i, "crown"],
      [/moderazione/i, "shield"],
    ];
    qa(".menuwrap .left > li > a").forEach(function (a) {
      if (q(".avatar", a) || a.getAttribute("data-wg")) return;
      var t = txt(a),
        hit = map.filter(function (m) {
          return m[0].test(t);
        })[0];
      if (!hit) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg(hit[1]) + "</span>");
    });
  }
  function isHiddenUser(nick) {
    return (C.hiddenUsers || []).some(function (n) {
      return normName(n) === normName(nick);
    });
  }
  function myId() {
    var a = qa(".menuwrap .left a").filter(function (x) {
      return /\buser\d+/.test(x.className);
    })[0];
    return a ? (a.className.match(/user(\d+)/) || [])[1] : "";
  }
  var memPending = null;
  function memberIds() {
    var hit = store("wg-mem1");
    if (hit && hit.ids && hit.t > Date.now() - 18e5) return Promise.resolve(hit.ids.slice());
    if (memPending) return memPending;
    var out = [],
      seen = {};
    function page(st) {
      return fetch("/?act=Members" + AMP + "max_results=100" + AMP + "sort_key=posts" + AMP + "sort_order=desc" + AMP + "st=" + st, {
        credentials: "same-origin",
      })
        .then(decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var ids = qa(".members .big_list > li", doc)
            .map(function (li) {
              return (li.className.match(/box_m(\d+)/) || [])[1];
            })
            .filter(Boolean);
          ids.forEach(function (id) {
            if (!seen[id]) {
              seen[id] = 1;
              out.push(id);
            }
          });
          if (ids.length >= 100 && st < 900) return page(st + 100);
        });
    }
    memPending = page(0)
      .catch(function () {})
      .then(function () {
        memPending = null;
        if (out.length) store("wg-mem1", { t: Date.now(), ids: out });
        return out.slice();
      });
    return memPending;
  }
  function apiUsers(ids) {
    var chunks = [];
    for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
    return Promise.all(
      chunks.map(function (ch) {
        return fetch("/api.php?mid=" + ch.join(","), { credentials: "same-origin" })
          .then(function (r) {
            return r.json();
          })
          .catch(function () {
            return {};
          });
      }),
    ).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o).forEach(function (k) {
          if (/^m\d+/.test(k) && o[k] && o[k].id) users.push(o[k]);
        });
      });
      return users;
    });
  }
  function active24() {
    var hit = store("wg-active7" + myId());
    if (hit && hit.list && hit.staff && hit.t > Date.now() - 6e5) return Promise.resolve(hit);
    var me = myId(),
      limit = Date.now() - 864e5;
    return memberIds()
      .then(function (ids) {
        if (me && ids.indexOf(me) < 0) ids.push(me);
        return apiUsers(ids);
      })
      .then(function (users) {
        var list = users
          .filter(function (u) {
            if (+u.banned || isHiddenUser(u.nickname)) return false;
            if (String(u.id) === String(me)) return true;
            if (/online/i.test(u.status)) return true;
            var t = Date.parse(u.lastActivity || u.lastVisit);
            return !isNaN(t) && t >= limit;
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: (u.group && u.group["class"]) || "" };
          });
        var staff = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname) && u.group && /amministr|moderat|staff|admin/i.test(u.group.name || "");
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: u.group["class"] || "", role: u.group.name || "", ava: u.avatar || "" };
          })
          .sort(function (a, b) {
            return /amm|admin/i.test(b.role) - /amm|admin/i.test(a.role);
          });
        var counts = {};
        users.forEach(function (u) {
          var k = normName(u.group && u.group.name);
          if (k && !isHiddenUser(u.nickname)) counts[k] = (counts[k] || 0) + 1;
        });
        var newest = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname);
          })
          .sort(function (a, b) {
            return b.id - a.id;
          })[0];
        var res = { t: Date.now(), list: list, staff: staff, counts: counts, newest: newest ? { id: newest.id, nick: newest.nickname } : null };
        store("wg-active7" + myId(), res);
        return res;
      });
  }
  function buildUserCP() {
    ["textarea[name=Interests]", "input[name=member_title]", "input[name=Location]", "input[name=WebSite]"].forEach(function (s) {
      var e = q(s);
      if (e) {
        var r = e.closest("tr,dl,li") || e.parentNode;
        r.style.display = "none";
      }
    });
  }
  function buildForum() {
    var box = q(".forum");
    if (!box || q(".wg-sec-head")) return;
    var cfg = sectionCfg() || {};
    var fid = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
    var known = (store("wg-sec") || {})["f" + fid] || {};
    var name = known.name || txt(q(".mtitle", box)) || d.title;
    var crumbs = qa(".nav a").map(txt).slice(1);
    var head = d.createElement("div");
    head.className = "wg-sec-head";
    paint(head, cfg);
    head.innerHTML =
      '<div class="wg-sec-text">' +
      (crumbs.length ? "<small>" + esc(crumbs.join(" \u00b7 ")) + "</small>" : "") +
      '<h2 data-ghost="' +
      esc(name) +
      '">' +
      esc(name) +
      "</h2>" +
      (known.desc ? "<p>" + esc(known.desc) + "</p>" : "") +
      (cfg.seat || cfg.quote
        ? '<div class="wg-sec-meta">' +
          (cfg.seat ? "<span>Seggio \u00b7 " + esc(cfg.seat) + "</span>" : "") +
          (cfg.quote ? "<em>" + esc(cfg.quote) + "</em>" : "") +
          "</div>"
        : "") +
      '</div><div class="wg-sec-acts"></div>';
    var navEl = q(".container > .nav");
    if (navEl) navEl.parentNode.insertBefore(head, navEl.nextSibling);
    else box.parentNode.insertBefore(head, box);
    var acts = q(".wg-sec-acts", head);
    qa(".title.top a", box).forEach(function (a) {
      a.classList.add("wg-sec-link");
      acts.appendChild(a);
    });
    if (cfg.acc) d.body.style.setProperty("--acc", cfg.acc);
    qa(".container > .board > li.skin_tbl").forEach(function (cat) {
      var mt = q(".mtitle", cat);
      if (mt) {
        mt.textContent = "Luoghi";
        mt.setAttribute("data-ghost", "Luoghi");
      }
      qa(".big_list > li", cat).forEach(function (li) {
        buildCard(li);
        if (cfg.acc && !li.style.getPropertyValue("--acc")) li.style.setProperty("--acc", cfg.acc);
      });
    });
    topicRows(box);
  }
  function topicRows(box) {
    qa(".big_list > li", box).forEach(function (li) {
      if (li.getAttribute("data-wg")) return;
      li.setAttribute("data-wg", "1");
      li.classList.add("wg-trow");
      var pinned = li.classList.contains("annuncio") || li.classList.contains("importante");
      var aa = q(".aa", li),
        st = attr(q(".aa img", li), "alt");
      var ico =
        { B_PIN: "mark", B_ANNUNCIO: "horn", B_HOT: "flame", B_HOT_NN: "flame", B_POLL: "poll", B_POLL_NN: "poll", B_MOVED: "move", B_LOCKED: "lock" }[st] ||
        (li.classList.contains("chiusa") ? "lock" : pinned ? "mark" : "scroll");
      if (["B_NEW", "B_HOT", "B_POLL"].indexOf(st) > -1) li.classList.add("wg-unread");
      li.classList.remove("thumb");
      qa(".tmb", li).forEach(function (im) {
        im.remove();
      });
      if (aa) aa.innerHTML = '<span class="wg-ticon">' + svg(ico, 18) + "</span>";
      var bb = q(".bb", li);
      if (bb && pinned)
        bb.insertAdjacentHTML("afterbegin", '<span class="wg-ttag">' + (li.classList.contains("annuncio") ? "Annuncio" : "In evidenza") + "</span>");
      var who = q(".zz .who a", li),
        zz = q(".zz", li);
      if (who && zz && C.avatars)
        zz.insertAdjacentHTML("afterbegin", '<span class="wg-ava" data-user="' + esc(attr(who, "href")) + '">' + esc(txt(who).charAt(0)) + "</span>");
      var xx = q(".xx", li);
      if (xx && xx.firstChild) xx.insertAdjacentHTML("afterbegin", "<small>Aperta da</small>");
      var wf = (attr(q(".bb .where a", li), "href").match(/[?&]f=(\d+)/) || [])[1],
        sc = wf && C.sections && C.sections["f" + wf];
      if (sc && sc.acc) li.style.setProperty("--acc", sc.acc);
    });
    if (C.avatars) loadAvatars(d);
  }
  function rename() {
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) store("wg-real", rss);
    var real = store("wg-real") || rss || txt(q(".nav a"));
    if (!C.title || !real || real === C.title) return;
    function swap(t) {
      return t.split(real).join(C.title);
    }
    if (d.title.indexOf(real) > -1) d.title = swap(d.title);
    qa(".container > .header, .container > .nav, .menuwrap, .wg-stats, .wg-rail, .wg-sec-head").forEach(function (root) {
      var w = d.createTreeWalker(root, 4),
        n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf(real) > -1) n.nodeValue = swap(n.nodeValue);
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("Skin WG:", e);
    }
  }
  var BASE = "";
  function siteBase() {
    if (location.hostname.indexOf("msg.") !== 0) return "";
    var a = q(".nav li a") || q(".header a");
    try {
      return a ? new URL(a.href).origin : "";
    } catch (e) {
      return "";
    }
  }
  function abs(href) {
    return BASE && /^\//.test(href) ? BASE + href : href;
  }
  function alignBar() {
    var bar = q(".wg-topbar"),
      box = q(".container"),
      body = d.body;
    if (!bar || !box) return;
    var rail = q(".wg-rail"),
      rw = rail && rail.getClientRects().length ? 68 : 0,
      r = box.getBoundingClientRect(),
      room = r.left - rw,
      boxed = !C.fullBar && window.innerWidth > 768 && room > 110;
    if (!r.width) return;
    body.classList.toggle("wg-bar-boxed", boxed);
    ["left", "width", "right"].forEach(function (k) {
      bar.style.removeProperty(k);
    });
    body.classList.remove("wg-bar-compact");
    var av = q(".menuwrap .left > li:first-child > a .avatar");
    if (av) av.style.removeProperty("left");
    if (!boxed) return;
    bar.style.setProperty("left", r.left + "px", "important");
    bar.style.setProperty("width", r.width + "px", "important");
    bar.style.setProperty("right", "auto", "important");
    if (av && av.offsetWidth) {
      var w = av.offsetWidth,
        edge = !rw ? 0 : r.left - 236 > w + 20 ? 236 : 68;
      av.style.setProperty(
        "left",
        parseFloat(getComputedStyle(av).left) + edge + (r.left - edge - w) / 2 - av.getBoundingClientRect().left + "px",
        "important",
      );
    }
    var L = q(".menuwrap .left"),
      R = q(".menuwrap .right");
    if (L && R && R.getBoundingClientRect().left - L.getBoundingClientRect().right < 12) body.classList.add("wg-bar-compact");
  }
  function watchBar() {
    var raf = 0;
    function later() {
      if (!raf)
        raf = requestAnimationFrame(function () {
          raf = 0;
          alignBar();
        });
    }
    alignBar();
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    [200, 800, 2000].forEach(function (ms) {
      setTimeout(later, ms);
    });
  }
  function isLight() {
    return d.documentElement.classList.contains("wg-light");
  }
  function setTheme(light) {
    d.documentElement.classList.toggle("wg-light", light);
    try {
      localStorage.setItem("wg-theme", light ? "light" : "dark");
    } catch (e) {}
    qa(".wg-theme-btn").forEach(function (b) {
      b.classList.toggle("is-light", light);
      b.setAttribute("aria-pressed", String(light));
      var l = q(".wg-rail-label", b);
      if (l) l.textContent = light ? "Tema chiaro" : "Tema scuro";
    });
  }
  function buildRail() {
    if (q(".wg-rail") || !C.rail) return;
    var bar = q(".menuwrap");
    if (bar && bar.parentNode && bar.parentNode !== d.body) bar.parentNode.classList.add("wg-topbar");
    var here = location.pathname + location.search,
      name = forumName() || "W";
    function item(r) {
      if (r.group) return '<span class="wg-rail-group">' + esc(r.group) + "</span>";
      var on = r.href !== "#" && (r.href === "/" ? here === "/" : here.indexOf(r.href.replace(/^\//, "")) > -1);
      return (
        '<a class="wg-rail-item' +
        (on ? " on" : "") +
        (r.href === "#" ? " is-soon" : "") +
        '" href="' +
        esc(abs(r.href)) +
        '" title="' +
        esc(r.label) +
        '">' +
        '<span class="wg-rail-ico">' +
        svg(r.icon, 18) +
        '</span><span class="wg-rail-label">' +
        esc(r.label) +
        "</span></a>"
      );
    }
    var nav = d.createElement("nav");
    nav.className = "wg-rail";
    nav.style.zIndex = "999";
    nav.setAttribute("aria-label", "Menu laterale");
    nav.innerHTML =
      '<a class="wg-rail-crest" href="' +
      esc(abs("/")) +
      '" title="' +
      esc(name) +
      '"><span class="wg-rail-shield">' +
      (isUrl(C.railLogo) ? '<img src="' + esc(C.railLogo) + '" alt="">' : "<b>" + esc(name.charAt(0)) + "</b>") +
      '</span><span class="wg-rail-label wg-rail-name">' +
      esc(name) +
      "</span></a>" +
      '<div class="wg-rail-list">' +
      C.rail.map(item).join("") +
      "</div>" +
      '<div class="wg-rail-foot">' +
      '<button type="button" class="wg-rail-item wg-theme-btn" title="Cambia tema"><span class="wg-rail-ico wg-theme-ico">' +
      svg("moon", 16) +
      svg("sun", 16) +
      '</span><span class="wg-rail-label">Tema scuro</span><i class="wg-switch" aria-hidden="true"></i></button>' +
      '<button type="button" class="wg-rail-item wg-up-btn" title="Torna su"><span class="wg-rail-ico">' +
      svg("up", 18) +
      '</span><span class="wg-rail-label">Torna su</span></button></div>';
    d.body.appendChild(nav);
    d.body.classList.add("wg-has-rail");
    setTheme(isLight());
    q(".wg-theme-btn", nav).addEventListener("click", function () {
      setTheme(!isLight());
    });
    q(".wg-up-btn", nav).addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function freshSheets() {
    var ids = (C.sheetSections || []).map(String),
      f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (!f)
      qa(".nav a").forEach(function (a) {
        var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
        if (m) f = m;
      });
    if (!f || ids.indexOf(String(f)) < 0) return;
    var hit = store("wg-sheets4" + myId());
    if (hit && hit.t > Date.now() - 6e4) return;
    try {
      localStorage.removeItem("wg-sheets4" + myId());
      qa('li[class*="box_m"], .big_list > li').forEach(function (li) {
        var m = (li.className.match(/(?:box_m|\bm)(\d+)/) || [])[1];
        if (m) localStorage.removeItem("wg-char8:" + m);
      });
    } catch (e) {}
  }
  function init() {
    BASE = siteBase();
    safe(freshSheets);
    qa(".wg-update").forEach(function (el) {
      if ((el.getAttribute("style") || "").indexOf("--img") > -1) el.classList.add("has-img");
    });
    safe(buildRail);
    var API = {
      ready: true,
      BASE: BASE,
      abs: abs,
      C: C,
      q: q,
      qa: qa,
      txt: txt,
      esc: esc,
      svg: svg,
      store: store,
      isUrl: isUrl,
      AMP: AMP,
      decodePage: decodePage,
      memberIds: memberIds,
      apiUsers: apiUsers,
      isHiddenUser: isHiddenUser,
      parseWhen: parseWhen,
      safe: safe,
      loadAvatars: loadAvatars,
      myId: myId,
      recent: RECENT,
      renderRecent: renderRecent,
      getChar: getChar,
      sheetIndex: sheetIndex,
      readSheetDoc: readSheetDoc,
      sheetFor: sheetFor,
      avatarBox: avatarBox,
      rawCats: RAWCATS,
      active24: active24,
    };
    window.WG = API;
    (window.WG_PLUGINS || []).forEach(function (fn) {
      safe(function () {
        fn(API);
      });
    });
    safe(decorateMenus);
    safe(buildHero);
    safe(buildNav);
    safe(watchBar);
    safe(decorateLeftMenu);
    safe(decorateCreate);
    safe(decorateButtons);
    if (d.body.id === "user") safe(buildUserCP);
    if (d.body.id === "topic") safe(buildTopic);
    if (d.body.id === "forum") safe(buildForum);
    if (d.body.id === "search")
      safe(function () {
        var f = q(".forum");
        if (f) topicRows(f);
      });
    if (d.body.id === "board") safe(boardParts);
    (API.after || []).forEach(safe);
    if (C.avatars && d.body.id === "board")
      safe(function () {
        loadAvatars(d);
      });
    safe(rename);
    [1500, 4000].forEach(function (ms) {
      setTimeout(function () {
        safe(rename);
      }, ms);
    });
  }
  function boardParts() {
    safe(function () {
      var map = {};
      qa(".board .big_list > li[id]").forEach(function (li) {
        map[li.id] = { name: txt(q(".web a", li)), desc: txt(q(".desc", li)) };
      });
      store("wg-sec", map);
    });
    safe(ghosts);
    var realms = (C.realmCategories || []).map(findCat);
    qa(".board > li.skin_tbl").forEach(function (cat) {
      RAWCATS.push(cat.cloneNode(true));
      safe(function () {
        if (realms.indexOf(cat) < 0) qa(".big_list > li", cat).forEach(buildCard);
      });
    });
    safe(buildStats);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})(window.WG_CONFIG);

/* ===== WESTEROS - aspetto: intestazioni delle categorie e sezioni ===== */
(function () {
  function run(W) {
    if (W.avLookDone) return;
    W.avLookDone = true;
    var C = W.C || {},
      d = document;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    /* categorie: sottotitolo e ideogramma nel cerchio */
    function cats() {
      var info = C.catInfo || {};
      all(".board > li.skin_tbl").forEach(function (cat) {
        if (cat.getAttribute("data-av")) return;
        var t = one(".mtitle", cat);
        if (!t) return;
        var name = t.getAttribute("data-ghost") || tx(t),
          k = fold(name),
          x = info[k];
        cat.setAttribute("data-av", "1");
        cat.classList.add("av-cat");
        cat.classList.add("av-cat-" + k.replace(/[^a-z]+/g, "-"));
        if (x) {
          t.setAttribute("data-kick", x[0]);
          var c = one(".mback_center", cat) || t.parentNode;
          if (c) c.setAttribute("data-k", x[1]);
        }
      });
    }
    /* sezioni: motivo della fascia in alto */
    function cards() {
      var S = C.sections || {};
      all("li.wg-card").forEach(function (li) {
        if (li.getAttribute("data-av")) return;
        li.setAttribute("data-av", "1");
        var cfg = S[li.id] || {};
        li.classList.add("av-pat-" + (cfg.pat || "lattice"));
      });
    }
    /* pagina di una sezione: colore della sezione nella testata */
    function page() {
      if (d.body.id !== "forum" && d.body.id !== "topic") return;
      var S = C.sections || {},
        f = "";
      all("ul.nav a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
        if (m) f = m[1];
      });
      var m = location.search.match(/[?&]f=([0-9]+)/);
      if (m) f = m[1];
      var cfg = S["f" + f];
      if (cfg && cfg.acc) {
        d.documentElement.style.setProperty("--sec-acc", cfg.acc);
        d.body.classList.add("av-sec-" + (cfg.pat || "lattice"));
      }
    }
    /* pulsante giorno / notte nella barra in alto: sole di giorno, luna di notte */
    function themeBtn() {
      var b = one(".wg-topbar .al-theme button");
      if (!b || b.getAttribute("data-av")) return;
      b.setAttribute("data-av", "1");
      b.title = "Giorno / notte";
      b.setAttribute("aria-label", "Giorno / notte");
      b.innerHTML =
        '<svg class="av-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="av-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
    }
    /* barra in alto: i menu si aprono con un clic, in un pannello a tutta pagina */
    var PK = {
      account: ["A", "Il mio account"],
      msg: ["M", "Messenger"],
      disc: ["D", "Discussioni"],
      admin: ["A", "Amministrazione"],
      mod: ["M", "Moderazione"],
      users: ["U", "Utenti"],
      ff: ["F", "Utenti e ForumFree"],
    };
    var PI = {
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
      up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
      out: '<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      talk: '<path d="M4 5h16v11H9l-5 4z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
      box: '<path d="M3 7h18v13H3zM3 7l2-3h14l2 3M10 12h4"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      move: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4a3.5 3.5 0 0 1 0 7M19 14a5 5 0 0 1 3 5v1"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      check: '<path d="M5 12l5 5 9-10"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      grid: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
      dot: '<path d="M12 7l5 5-5 5-5-5z"/>',
    };
    var PW = [
      [/esci|logout/, "out"],
      [/password/, "key"],
      [/avatar|album|logo|immagin|emotic/, "img"],
      [/upload/, "up"],
      [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"],
      [/profilo|utente|convalida/, "user"],
      [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"],
      [/email|newsletter|messagg|invia|rubrica/, "mail"],
      [/notific/, "bell"],
      [/attive|popolari/, "fire"],
      [/cartell|archivi/, "folder"],
      [/chiudi|apri discus|blocca/, "lock"],
      [/rilievo|annuncio|importante/, "pin"],
      [/spost|trasferisc|unisci|dividi/, "move"],
      [/elimin|cancell|ban\b/, "trash"],
      [/gruppi|staff|utenti|membri|livelli/, "users"],
      [/cerca|search/, "search"],
      [/online/, "eye"],
      [/preferit|top /, "star"],
      [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"],
      [/lette|approva/, "check"],
      [/discussion|post|iscrizion|sezion/, "talk"],
      [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"],
    ];
    function pico(label) {
      var f = fold(label),
        k = "dot";
      for (var i = 0; i < PW.length; i++)
        if (PW[i][0].test(f)) {
          k = PW[i][1];
          break;
        }
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
    }
    function esc(x) {
      return String(x == null ? "" : x).replace(/[&<>"']/g, function (ch) {
        return "&#" + ch.charCodeAt(0) + ";";
      });
    }
    function kindOf(li) {
      var a = one(":scope > a", li);
      if (!a) return "";
      var t = fold(a.getAttribute("title") || "") + " " + fold(tx(a));
      if (li.parentNode && li.parentNode.classList.contains("left") && li === li.parentNode.firstElementChild) return "account";
      if (/messenger/.test(t)) return "msg";
      if (/amministraz/.test(t)) return "admin";
      if (/moderaz/.test(t)) return "mod";
      if (/^ ?discussioni\b/.test(t) && li.parentNode.classList.contains("left")) return "disc";
      if (li.classList.contains("icon") && !li.classList.contains("help")) return one('a[href*="act=Members"]', li) ? "users" : "ff";
      return "";
    }
    var POP = null,
      PLAST = null;
    function closePop() {
      if (!POP) return;
      POP.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      var p = POP;
      setTimeout(function () {
        if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p);
      }, 220);
      POP = null;
      if (PLAST && PLAST.focus) PLAST.focus();
    }
    function openPop(li, kind, trigger) {
      closePop();
      var ul = one(":scope > ul", li),
        top = one(":scope > a", li);
      if (!ul) return;
      var info = PK[kind] || ["\u2726", tx(top)];
      var groups = [{ h: "", items: [] }],
        links = [];
      function add(a, label) {
        links.push(a);
        groups[groups.length - 1].items.push(
          '<a class="av-pop-i" href="' +
            esc(/^javascript:/i.test(a.getAttribute("href") || "") ? "#" : a.getAttribute("href") || "#") +
            '"' +
            (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
            ' data-i="' +
            (links.length - 1) +
            '"><i>' +
            pico(label) +
            "</i><span>" +
            esc(label) +
            "</span></a>",
        );
      }
      var th = top && (top.getAttribute("href") || "");
      if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri il Messenger");
      function walk(u) {
        all(":scope > li", u).forEach(function (x) {
          var sub = one(":scope > ul", x),
            a = one(":scope > a", x),
            label = a ? tx(a) : tx(x);
          if (sub) {
            groups.push({ h: label || "", items: [] });
            all("a", sub).forEach(function (s) {
              if (tx(s)) add(s, tx(s));
            });
            groups.push({ h: "", items: [] });
            return;
          }
          if (a && label) {
            add(a, label);
            return;
          }
          if (label) groups.push({ h: label, items: [] });
          else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
        });
      }
      var uli = kind === "ff" ? one(".wg-topbar li.av-m-users") : null,
        uul = uli && one(":scope > ul", uli);
      if (kind === "users" || uul) {
        if (uul) groups[0].h = "Utenti";
        var on = d.createElement("a");
        on.setAttribute("href", "/?act=Online");
        add(on, "Chi \u00e8 online");
      }
      if (uul) {
        walk(uul);
        groups.push({ h: "ForumFree", items: [] });
      }
      walk(ul);
      var who = kind === "account" ? tx(one(".nick", top)) : "",
        ava = kind === "account" ? one(".avatar img", top) : null;
      var h =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-pop-t"><span class="av-pop-ghost" aria-hidden="true">' +
        info[0] +
        '</span><i class="av-pop-rod"></i><header class="av-pop-h">' +
        (ava ? '<span class="av-pop-ava"><img src="' + esc(ava.getAttribute("src")) + '" alt=""></span>' : "") +
        '<span class="av-pop-seal" aria-hidden="true">' +
        info[0] +
        '</span><div class="av-pop-tt"><small>Westeros · ' +
        esc(info[1]) +
        '</small><h2 id="av-pop-t">' +
        esc(who || info[1]) +
        '</h2></div><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="av-pop-body">';
      groups.forEach(function (g) {
        if (!g.items.length) return;
        h += '<section class="av-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="av-pop-grid">' + g.items.join("") + "</div></section>";
      });
      h += '</div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      var p = d.createElement("div");
      p.className = "av-pop av-pop-" + kind;
      p.innerHTML = h;
      d.body.appendChild(p);
      POP = p;
      PLAST = trigger;
      d.body.classList.add("av-pop-on");
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-x]");
        if (x) {
          e.preventDefault();
          closePop();
          return;
        }
        var it = e.target.closest(".av-pop-i");
        if (!it) return;
        var orig = links[+it.getAttribute("data-i")];
        if (!orig) return;
        var hr = orig.getAttribute("href") || "",
          special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
        if (special || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
          if (special) {
            e.preventDefault();
            closePop();
            setTimeout(function () {
              orig.click();
            }, 30);
          }
        }
      });
      requestAnimationFrame(function () {
        p.classList.add("is-open");
        var f = one(".av-pop-i", p);
        if (f) f.focus();
      });
    }
    function menus() {
      all(".wg-topbar .menuwrap li.menu, .menuwrap li.menu").forEach(function (li) {
        if (li.getAttribute("data-avm")) return;
        var kind = kindOf(li),
          top = one(":scope > a", li);
        if (!kind || !top || !one(":scope > ul", li)) return;
        li.setAttribute("data-avm", kind);
        li.classList.add("av-m", "av-m-" + kind);
        top.setAttribute("aria-haspopup", "dialog");
        if (kind === "ff") {
          top.removeAttribute("title");
          top.setAttribute("data-av-tip", PK.ff[1]);
          top.setAttribute("aria-label", PK.ff[1]);
        } else if (!top.getAttribute("title")) top.setAttribute("title", (PK[kind] || [])[1] || tx(top));
        top.addEventListener(
          "click",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(li, kind, top);
          },
          true,
        );
      });
      all(".wg-topbar ul.right>li.wg-nav>a").forEach(function (a) {
        var l = tx(one(".wg-nav-label", a)) || tx(a);
        a.removeAttribute("title");
        a.removeAttribute("data-av-tip");
        if (l) a.setAttribute("aria-label", l);
      });
      all(".wg-topbar ul.left>li.menu>a").forEach(function (a) {
        if (a.getAttribute("title") || a.getAttribute("data-av-tip") || a.classList.contains("al-tt-btn") || a.classList.contains("al-cal-btn")) return;
        var l = (tx(one(".wg-nav-label", a)) || tx(a)).replace(/[0-9]+/g, "").trim();
        if (l) {
          a.setAttribute("title", l);
          if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", l);
        }
      });
      var ffl = one(".wg-topbar ul.right>li.av-m-ff:not(.rss)");
      if (ffl)
        all(".wg-topbar ul.right>li").forEach(function (x) {
          var c = x.classList;
          if (
            c.contains("wg-nav") ||
            c.contains("av-m") ||
            c.contains("al-theme") ||
            c.contains("av-m-x") ||
            c.contains("login") ||
            one("form", x) ||
            getComputedStyle(x).display === "none"
          )
            return;
          c.add("av-m-x");
          ffl.parentNode.insertBefore(x, ffl.nextSibling);
        });
      if (!d.body.getAttribute("data-avm")) {
        d.body.setAttribute("data-avm", "1");
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && POP) closePop();
        });
      }
    }
    /* suggerimenti al passaggio del mouse, nello stile del pannello a destra (al posto di quelli grigi del browser) */
    var TIP = null,
      TNO = ".wg-topbar li.wg-nav a, .wg-topbar li.al-tt-li a, .wg-topbar .al-tt-btn, .wg-topbar li.al-cal-li a",
      TSEL =
        ".wg-topbar [title], .wg-topbar ul.left>li.menu>a, .wg-topbar [data-av-tip], .al3-ns [title], .al3-ns [data-av-tip], .al3-pbar [title], .al3-pbar [data-av-tip], .al3-tools [title]";
    function tipShow(t) {
      if (t.matches(TNO)) {
        t.removeAttribute("title");
        t.removeAttribute("data-av-tip");
        return;
      }
      var s = t.getAttribute("title");
      if (s) {
        t.setAttribute("data-av-tip", s);
        t.removeAttribute("title");
        if (!t.getAttribute("aria-label")) t.setAttribute("aria-label", s);
      }
      s = t.getAttribute("data-av-tip") || (t.closest(".wg-topbar") ? t.getAttribute("aria-label") : "");
      if (!s) return;
      if (!TIP) {
        TIP = d.createElement("div");
        TIP.className = "av-tip";
        TIP.setAttribute("role", "tooltip");
        d.body.appendChild(TIP);
      }
      var p = s.split("|");
      TIP.innerHTML = esc(p[0]) + (p[1] ? "<small>" + esc(p.slice(1).join(" ")) + "</small>" : "");
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(),
        w = TIP.offsetWidth,
        h = TIP.offsetHeight,
        x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8),
        y = t.closest(".wg-topbar") ? r.top + r.height / 2 + 23 : r.bottom + 10;
      if (y + h > innerHeight - 8) y = r.top - h - 10;
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function tips() {
      if (d.documentElement.getAttribute("data-avtip")) return;
      d.documentElement.setAttribute("data-avtip", "1");
      d.addEventListener(
        "mouseover",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t) tipShow(t);
        },
        true,
      );
      d.addEventListener(
        "focusin",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t && t.matches && t.matches(":focus-visible")) tipShow(t);
        },
        true,
      );
      function hide(e) {
        var t = e.target.closest && e.target.closest("[data-av-tip]");
        if (!t || !TIP) return;
        if (e.relatedTarget && t.contains(e.relatedTarget)) return;
        TIP.classList.remove("is-on");
      }
      d.addEventListener("mouseout", hide, true);
      d.addEventListener("focusout", hide, true);
      window.addEventListener(
        "scroll",
        function () {
          if (TIP) TIP.classList.remove("is-on");
        },
        { passive: true },
      );
    }
    /* Messenger: lettura di un messaggio come una lettera (mittente in testa, testo a tutta larghezza) */
    function msgView() {
      var b = d.body;
      if (!b || b.id !== "msg" || !b.classList.contains("code-03")) return;
      all("li.post").forEach(function (li) {
        if (li.getAttribute("data-avmv")) return;
        var tb = one(":scope > table", li);
        if (!tb) return;
        li.setAttribute("data-avmv", "1");
        li.classList.add("av-mv");
        var nick = one(".nick a", li),
          img = one("td.left .avatar img", li),
          g = tx(one(".u_group dd", li)),
          ps = tx(one(".u_posts dd", li)),
          jn = tx(one(".u_joined dd", li)),
          when = tx(one(".when", li)).replace(/^inviato il\s*/i, ""),
          btn = one("tr.top .mini_buttons.rt", li);
        if (/^(utente|member)$/i.test(g)) g = "Nuovo arrivato";
        var h = d.createElement("div");
        h.className = "av-mv-head";
        h.innerHTML =
          '<a class="av-mv-ava"' +
          (nick ? ' href="' + esc(nick.getAttribute("href") || "#") + '"' : "") +
          ">" +
          (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="">' : "<span>" + esc((tx(nick) || "?").charAt(0)) + "</span>") +
          '</a><div class="av-mv-who"><small class="av-mv-k">Da</small>' +
          (nick ? '<a href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(tx(nick)) + "</a>" : "<b>" + esc("Utente") + "</b>") +
          "<small>" +
          esc([g, ps ? ps + " messaggi" : "", jn ? "iscritto il " + jn : ""].filter(Boolean).join(" · ")) +
          '</small></div><div class="av-mv-side"><span class="av-mv-when">' +
          esc(when) +
          "</span></div>";
        if (btn) one(".av-mv-side", h).appendChild(btn);
        li.insertBefore(h, tb);
      });
    }
    /* utenti collegati: una scheda per persona (ritratto, personaggio, dove si trova, da quanto) */
    function onlineView() {
      var b = d.body;
      if (!b || b.id !== "online") return;
      var list = one(".online ol.big_list") || one("ol.big_list");
      if (!list || list.getAttribute("data-avon")) return;
      list.setAttribute("data-avon", "1");
      list.classList.add("av-on-list");
      var GRP = { gruppo1: "Staff", gruppo2: "Giocatore", gruppo3: "Lettore" },
        MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
        PIN =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>';
      function ago(t) {
        if (!t) return "";
        var m = Math.round((Date.now() - t) / 6e4),
          x = new Date(t);
        if (m < 1) return "adesso";
        if (m < 60) return m + " min fa";
        return "alle " + x.getHours() + ":" + ("0" + x.getMinutes()).slice(-2);
      }
      var nu = 0,
        ng = 0;
      all(":scope > li", list).forEach(function (li) {
        var mid = (li.className.match(/\bbox_m(\d+)/) || [])[1] || "",
          nick = one(".bb .nick a", li),
          img = one(".aa img", li),
          dev = one(".bb .nick div", li),
          what = one(".yy .what", li),
          wl = what ? one("a", what) : null,
          whenEl = one(".yy .when", li),
          mp = one(".zz .mini_buttons a", li);
        if (mid) nu++;
        else ng++;
        var g = "";
        if (nick)
          Object.keys(GRP).forEach(function (k) {
            if (nick.classList.contains(k)) g = k;
          });
        var doing = what
            ? tx(what)
                .replace(wl ? tx(wl) : "\u0000", "")
                .replace(/[:\s]+$/, "")
            : "",
          t = whenEl ? (W.parseWhen ? W.parseWhen(tx(whenEl)) : 0) : 0,
          name = nick ? tx(nick) : tx(one(".bb .nick", li)) || "Visitatore";
        var c = d.createElement("div");
        c.className = "av-on-card" + (mid ? "" : " is-guest") + (li.classList.contains("box_mine") ? " is-me" : "") + (g ? " av-on-" + g : "");
        c.innerHTML =
          (mid
            ? '<a class="av-on-pic" href="' +
              esc(nick.getAttribute("href") || "#") +
              '" tabindex="-1" aria-hidden="true">' +
              (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="" loading="lazy">' : "<span>" + esc(name.charAt(0)) + "</span>") +
              "</a>"
            : '<span class="av-on-pic av-on-guest" aria-hidden="true">\u2726</span>') +
          '<div class="av-on-id">' +
          (mid
            ? '<a class="av-on-name" href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(name) + "</a>"
            : '<b class="av-on-name">' + esc(/^\s*$/.test(name) ? "Visitatore" : name) + "</b>") +
          '<small class="av-on-sub">' +
          (g ? '<em class="av-on-g">' + GRP[g] + "</em>" : "") +
          '<span class="av-on-pl"></span></small></div>' +
          (mp && mid
            ? '<a class="av-on-mp" href="' +
              esc(mp.getAttribute("href") || "#") +
              '" aria-label="Scrivi un messaggio a ' +
              esc(name) +
              '" data-av-tip="Messaggio">' +
              MAIL +
              "</a>"
            : "") +
          '<div class="av-on-act">' +
          PIN +
          '<span class="av-on-doing">' +
          esc(doing || "In giro per il forum") +
          (wl ? ' <a href="' + esc(wl.getAttribute("href") || "#") + '">' + esc(tx(wl)) + "</a>" : "") +
          "</span>" +
          (t ? '<time title="' + esc(tx(whenEl)) + '">' + ago(t) + "</time>" : "") +
          "</div>" +
          (dev && tx(dev) ? '<small class="av-on-dev" title="Visibile solo allo staff">' + esc(tx(dev)) + "</small>" : "");
        li.classList.add("av-on-li");
        li.insertBefore(c, li.firstChild);
        if (mid && W.getChar)
          Promise.resolve(W.getChar(mid))
            .then(function (ch) {
              ch = ch || {};
              if (ch.nome && ch.nome !== name) {
                var n = one(".av-on-name", c);
                n.textContent = ch.nome;
                one(".av-on-pl", c).textContent = "Interpretato da " + name;
              }
              if (ch.ritratto) {
                var p = one(".av-on-pic", c);
                p.innerHTML = '<img src="' + esc(ch.ritratto) + '" alt="" loading="lazy">';
              }
            })
            .catch(function () {});
      });
      var bar = one(".online .title.bottom") || one(".title.bottom");
      var head = d.createElement("div");
      head.className = "av-on-head";
      head.innerHTML =
        '<p class="av-on-count"><b>' +
        nu +
        "</b> " +
        (nu === 1 ? "utente" : "utenti") +
        (ng ? " · <b>" + ng + "</b> " + (ng === 1 ? "visitatore" : "visitatori") : "") +
        "</p>";
      if (bar) head.appendChild(bar);
      list.parentNode.insertBefore(head, list);
    }
    /* gruppi di sezioni in homepage: quando si chiudono e riaprono, ForumFree riscrive la classe del gruppo
   (solo "skin_tbl box_minus/box_plus") e la grafica si perde; qui le nostre classi vengono rimesse subito */
    function keepCats() {
      if (!window.MutationObserver) return;
      var skip = { skin_tbl: 1, box_minus: 1, box_plus: 1, nascosta: 1 };
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var el = m.target,
            miss = String(m.oldValue || "")
              .split(/\s+/)
              .filter(function (c) {
                return c && !skip[c] && !el.classList.contains(c);
              });
          if (miss.length) el.classList.add.apply(el.classList, miss);
        });
      });
      all("ul.board>li.skin_tbl[id]").forEach(function (li) {
        if (li.getAttribute("data-avkeep")) return;
        li.setAttribute("data-avkeep", "1");
        mo.observe(li, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      });
    }
    function boot() {
      [keepCats, cats, cards, page, themeBtn, menus, tips, msgView, onlineView].forEach(function (fn) {
        W.safe(fn);
      });
      setTimeout(function () {
        W.safe(cats);
        W.safe(cards);
        W.safe(themeBtn);
      }, 800);
      setTimeout(function () {
        W.safe(themeBtn);
        W.safe(menus);
      }, 2000);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* ===== WESTEROS - CALENDARIO: giocate in corso, turni, eventi e assenze =====
   Si apre dall'icona accanto a "Tocca a te" (o con #calendario nell'indirizzo).
   Legge i dati solo quando si preme Aggiorna, e solo dall'API di ForumFree (api.php): nessuna pagina
   viene aperta, quindi le visite delle discussioni non cambiano. Le sezioni si rileggono solo se hanno
   messaggi nuovi, le discussioni solo se e' cambiato il numero di risposte e se le hai gia' lette
   (cosi' il segno "nuovo" resta finche' non le apri tu). In memoria, solo nel browser di chi lo usa:
   id delle discussioni, titoli, id di chi ha scritto e date dei messaggi, date delle assenze.
   - Ogni turno dura C.turnDays giorni (7) dall'ultimo messaggio; tocca a chi aspetta da piu' tempo.
   - Eventi: discussioni di gioco con il titolo che comincia per [Evento] (date facoltative nel titolo).
   - Assenze: messaggi nel topic C.absenceTopic, es. "Assente dal 10/12 al 15/12"; i giorni di assenza
     di chi deve rispondere spostano la scadenza in avanti. */
(function () {
  function run(W) {
    if (W.alCalDone) return;
    W.alCalDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var GAME = (C.turnSections || []).map(String),
      SKIP = (C.turnSkip || []).map(String),
      DAY = 864e5,
      TURN = +(C.turnDays || 7),
      WIN = 12,
      ACTIVE = 45,
      MAXS = 8,
      MAXT = 12,
      KEY = "al-cal1",
      CID = String(C.forumId || "1090762");
    var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      GG = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      GW = ["domenica", "luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato"];
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
    function dec(h) {
      var t = d.createElement("textarea");
      t.innerHTML = String(h || "");
      return t.value;
    }
    function day0(t) {
      var x = new Date(t);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    }
    function dm(t) {
      var x = new Date(t);
      return x.getDate() + "/" + (x.getMonth() + 1);
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function aj(u) {
      return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("api " + r.status);
        return r.json();
      });
    }
    function plain(h) {
      var x = new DOMParser().parseFromString(String(h || ""), "text/html");
      return String(x.body ? x.body.textContent : "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function msgs(j) {
      return ((j && j.messages) || [])
        .map(function (m) {
          var u = (m && m.user) || {},
            i = (m && m.info) || {};
          return m && m.id && u.id ? { id: String(m.id), m: String(u.id), t: Date.parse(i.date || "") || 0, c: m.content } : null;
        })
        .filter(Boolean);
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.v === 1 ? o : { v: 1, api: null, sec: {}, top: {}, abs: null };
    }
    function save(o) {
      try {
        var keep = {};
        Object.keys(o.sec).forEach(function (f) {
          (o.sec[f].rows || []).forEach(function (r) {
            keep[r.t] = 1;
          });
        });
        Object.keys(o.top).forEach(function (t) {
          if (!keep[t]) delete o.top[t];
        });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    /* ----- date scritte a mano: 10/12, 10/12/2026, 10 dicembre, "dal 10 al 15/12" ----- */
    function mon(w) {
      w = String(w || "")
        .toLowerCase()
        .slice(0, 3);
      for (var i = 0; i < 12; i++) if (MESI[i].slice(0, 3) === w) return i;
      return -1;
    }
    function dates(t, ref) {
      var out = [],
        R = new Date(ref || Date.now()),
        m;
      t = String(t || "").replace(
        /\bdal\s+(\d{1,2})\s+al\s+(\d{1,2})((?:\s*[\/.\-]\s*\d{1,2}(?:[\/.\-]\d{2,4})?)|(?:\s+[a-z\u00e0-\u00f9]{3,}))/gi,
        "dal $1$3 al $2$3",
      );
      var re = /\b(\d{1,2})(?:\s*[\/.\-]\s*(\d{1,2})(?:[\/.\-](\d{2,4}))?|\s+([a-z]{3,9})\.?(?:\s+(\d{4}))?)/gi;
      while ((m = re.exec(t))) {
        var dd = +m[1],
          mm = m[2] ? +m[2] - 1 : mon(m[4]),
          yy = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : m[5] ? +m[5] : 0;
        if (mm < 0 || mm > 11 || dd < 1 || dd > 31) continue;
        var y = yy || R.getFullYear(),
          x = new Date(y, mm, dd).getTime();
        if (!yy && x < (ref || Date.now()) - 60 * DAY) x = new Date(y + 1, mm, dd).getTime();
        out.push(x);
      }
      return out;
    }
    function isEvent(ti) {
      return /^\s*[\[(]\s*evento\b|^\s*evento\s*[:\-\u2013\u2014]/i.test(String(ti || ""));
    }
    function evTitle(ti) {
      return (
        String(ti || "")
          .replace(/^\s*[\[(]\s*evento\s*[\])]?\s*[:\-\u2013\u2014]?\s*/i, "")
          .replace(/^\s*evento\s*[:\-\u2013\u2014]\s*/i, "")
          .replace(/\s*[(\[]\s*\d{1,2}[^)\]]*[)\]]\s*$/, "") || ti
      );
    }
    /* ----- turni (stessa regola di "Tocca a te") ----- */
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", solo: order.length < 2 };
    }
    function awayAt(abs, mid, t) {
      for (var i = 0; i < abs.length; i++) {
        var x = abs[i];
        if (x.m === mid && t >= x.a && t <= x.b) return x;
      }
      return null;
    }
    function due(lt, mid, abs) {
      var end = lt + TURN * DAY,
        used = {},
        frozen = 0,
        again = true,
        n = 0;
      while (again && n++ < 12) {
        again = false;
        abs.forEach(function (x, i) {
          if (used[i] || x.m !== mid) return;
          var s = Math.max(x.a, lt),
            e = Math.min(x.b, end);
          if (e > s) {
            used[i] = 1;
            end += e - s;
            frozen += e - s;
            again = true;
          }
        });
      }
      return { end: end, frozen: frozen };
    }
    /* ----- caricamento ----- */
    function api(o) {
      return aj("/api.php?cid=" + CID)
        .then(function (j) {
          var s = {},
            k = {};
          (function walk(list) {
            (list || []).forEach(function (x) {
              var id = String(x.id || "");
              if (id) {
                var lt = x.lastTopic || {},
                  v = {
                    n: dec(x.name || ""),
                    d: lt.date ? Date.parse(lt.date) : 0,
                    c: +(x.topics || 0),
                    k: +(x.topics || 0) + "/" + +(x.replies || 0) + "@" + (lt.date || ""),
                  };
                k[id] = v.k;
                if (GAME.indexOf(id) > -1) s[id] = v;
              }
              walk(x.subsections || x.sections);
            });
          })(j.sections);
          o.api = { t: Date.now(), s: s, k: k };
          return s;
        })
        .catch(function () {
          return (o.api && o.api.s) || {};
        });
    }
    function sections(o, s) {
      var now = Date.now(),
        ids = Object.keys(s)
          .filter(function (f) {
            return s[f].d ? s[f].d > now - ACTIVE * DAY : s[f].c > 0;
          })
          .sort(function (a, b) {
            return s[b].d - s[a].d || s[b].c - s[a].c;
          }),
        todo = ids
          .filter(function (f) {
            var c = o.sec[f];
            return !c || c.k !== s[f].k;
          })
          .slice(0, MAXS);
      Object.keys(o.sec).forEach(function (f) {
        if (ids.indexOf(f) < 0) delete o.sec[f];
      });
      return Promise.all(
        todo.map(function (f) {
          return aj("/api.php?f=" + f)
            .then(function (j) {
              o.sec[f] = { k: s[f].k, n: s[f].n, rows: rowsOf(j) };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return ids;
      });
    }
    function topics(o, ids) {
      var now = Date.now(),
        list = [];
      ids.forEach(function (f) {
        var c = o.sec[f];
        if (!c) return;
        (c.rows || []).forEach(function (r) {
          if (r.x) return;
          var ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: c.n, r: r });
        });
      });
      list.sort(function (a, b) {
        return (b.r.lt || 0) - (a.r.lt || 0);
      });
      var todo = list
        .filter(function (x) {
          var c = o.top[x.r.t];
          return (!c || c.n !== x.r.n) && !x.r.u;
        })
        .slice(0, MAXT);
      return Promise.all(
        todo.map(function (x) {
          var tot = x.r.n + 1,
            got = [];
          function pg(st, k) {
            return aj("/api.php?t=" + x.r.t + (st ? "&st=" + st : "")).then(function (j) {
              var ms = msgs(j);
              got = got.concat(ms);
              if (ms.length && st + ms.length < tot && k < 2) return pg(st + ms.length, k + 1);
            });
          }
          return pg(Math.max(0, tot - 15), 0)
            .then(function () {
              var old = (o.top[x.r.t] || {}).p || [];
              o.top[x.r.t] = {
                n: x.r.n,
                p: merge(
                  old,
                  got.map(function (q) {
                    return [q.m, q.t, q.id];
                  }),
                ).slice(-30),
              };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return list;
      });
    }
    function absences(o) {
      var id = String(C.absenceTopic || "");
      if (!id) return P([]);
      var A = o.abs,
        K = (o.api && o.api.k) || {};
      if (A && A.id === id && A.f && A.k && K[A.f] === A.k) return P(A.l);
      var all = [],
        info = {};
      function pg(st, k) {
        return aj("/api.php?t=" + id + (st ? "&st=" + st : "")).then(function (j) {
          if (j.info) info = j.info;
          var ms = msgs(j);
          all = all.concat(ms);
          var tot = +(info.replies || 0) + 1,
            nx = st + ms.length;
          if (!st && nx < tot - 45) nx = tot - 45;
          if (ms.length && nx < tot && k < 4) return pg(nx, k + 1);
        });
      }
      return pg(0, 0)
        .then(function () {
          var map = {},
            seen = {},
            sp = String(info.start_pid || "");
          all
            .sort(function (a, b) {
              return a.t - b.t;
            })
            .forEach(function (q) {
              if (seen[q.id] || q.id === sp) return;
              seen[q.id] = 1;
              var m = q.m,
                t0 = q.t || Date.now(),
                t = plain(q.c);
              if (!t || /GG\/MM/i.test(t)) return;
              if (/rientrat|tornat|sono di nuovo|fine (dell')?assenza|annull/i.test(t)) {
                (map[m] || []).forEach(function (p) {
                  if (p[1] > t0) p[1] = t0;
                });
                return;
              }
              var ds = dates(t, t0),
                a,
                z;
              if (!ds.length && !/\bassent|\bvia\b|vacanz|ferie|impegn|\bpausa|non (ci )?sar[o\u00f2]|non potr[o\u00f2]|\bfuori\b|lontan|\bgiorn/i.test(t))
                return;
              if (ds.length > 1) {
                a = ds[0];
                z = ds[ds.length - 1];
              } else if (ds.length === 1) {
                if (/\b(dal|da|a partire)\b/i.test(t) && !/\bfino\b/i.test(t)) {
                  a = ds[0];
                  z = ds[0] + 6 * DAY;
                } else {
                  a = day0(t0);
                  z = ds[0];
                }
              } else {
                a = day0(t0);
                var nd = t.match(/\b(\d{1,2})\s+giorn/i);
                z = a + ((nd ? Math.max(1, +nd[1]) : 7) - 1) * DAY;
              }
              if (z < a) {
                var k = a;
                a = z;
                z = k;
              }
              (map[m] = map[m] || []).push([day0(a), day0(z) + DAY - 1]);
            });
          var l = [];
          Object.keys(map).forEach(function (m) {
            map[m].forEach(function (p) {
              if (p[1] > p[0]) l.push({ m: m, a: p[0], b: p[1] });
            });
          });
          var f = String(info.section_id || "");
          o.abs = { id: id, f: f, k: K[f] || "", l: l };
          return l;
        })
        .catch(function () {
          return (o.abs && o.abs.l) || [];
        });
    }
    function rowsOf(j) {
      return (j.threads || []).map(function (x) {
        var i = x.info || {},
          n = i.stats || {},
          a = i.start || {},
          z = i.last || {};
        return {
          t: String(x.id),
          ti: dec(x.title || ""),
          st: String(a.id || ""),
          lw: String(z.id || ""),
          lt: Date.parse(z.date || "") || 0,
          n: +(n.replies || 0),
          x: /clos|chius/i.test(String(i.status || "")) ? 1 : 0,
          u: +(i.unread || 0) ? 1 : 0,
        };
      });
    }
    function done(o) {
      var id = String(C.doneSection || ""),
        K = (o.api && o.api.k) || {};
      if (!id) return P();
      var c = o.done;
      if (c && c.k && c.k === K[id]) return P();
      return aj("/api.php?f=" + id)
        .then(function (j) {
          o.done = { k: K[id] || "", n: dec((j.info && j.info.name) || "Giocate concluse"), rows: rowsOf(j).slice(0, 30) };
        })
        .catch(function () {});
    }
    function doneList(o) {
      var list = [],
        seen = {};
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.x && !seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: f, sn: o.sec[f].n, r: r });
          }
        });
      });
      if (o.done)
        (o.done.rows || []).forEach(function (r) {
          if (!seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: String(C.doneSection || ""), sn: o.done.n, r: r });
          }
        });
      return list
        .sort(function (a, b) {
          return (b.r.lt || 0) - (a.r.lt || 0);
        })
        .slice(0, 30)
        .map(function (x) {
          var r = x.r,
            tp = o.top[r.t],
            parts = [];
          (tp ? tp.p : []).concat([[r.st], [r.lw]]).forEach(function (q) {
            var m = q && q[0];
            if (m && parts.indexOf(m) < 0 && SKIP.indexOf(String(m)) < 0) parts.push(m);
          });
          return {
            t: r.t,
            ti: r.ti,
            sn: x.sn,
            ev: isEvent(r.ti),
            lt: r.lt || 0,
            lw: r.lw,
            parts: parts,
            order: parts,
            done: true,
            st: "done",
            mine: false,
            me: parts.indexOf(ME) > -1,
          };
        });
    }
    /* ----- modello: una voce per giocata ----- */
    function uniq(list) {
      var by = {};
      list.forEach(function (x) {
        var k = x.r.t,
          c = by[k];
        if (!c || (x.r.lt || 0) > (c.r.lt || 0)) by[k] = x;
      });
      return Object.keys(by).map(function (k) {
        return by[k];
      });
    }
    function model(o, list, abs) {
      var now = Date.now();
      return uniq(list).map(function (x) {
        var r = x.r,
          tp = o.top[r.t],
          seq = tp ? tp.p.slice() : [],
          lp = seq[seq.length - 1],
          g = { t: r.t, ti: r.ti, sn: x.sn, ev: isEvent(r.ti), lt: Math.max(r.lt || 0, lp ? lp[1] : 0), parts: [], next: "", solo: false, exact: !!tp };
        if (tp && r.lw && lp && lp[0] !== r.lw && (r.lt || 0) > lp[1]) seq.push([r.lw, r.lt, ""]);
        if (seq.length) {
          var seen = {};
          seq.forEach(function (q) {
            if (!seen[q[0]] && SKIP.indexOf(String(q[0])) < 0) {
              seen[q[0]] = 1;
              g.parts.push(q[0]);
            }
          });
          var t = turnOf(seq);
          g.next = t.next;
          g.solo = t.solo;
          g.order = t.order;
        } else {
          [r.st, r.lw].forEach(function (m) {
            if (m && g.parts.indexOf(m) < 0) g.parts.push(m);
          });
          g.solo = g.parts.length < 2;
          g.next = g.solo
            ? ""
            : g.parts.filter(function (m) {
                return m !== r.lw;
              })[0] || "";
          g.order = g.next
            ? [g.next].concat(
                g.parts.filter(function (m) {
                  return m !== g.next;
                }),
              )
            : g.parts.slice();
        }
        if (g.ev) {
          g.span = dates(r.ti, r.lt);
          if (g.span.length === 1) g.span.push(g.span[0]);
        }
        if (!g.solo && g.lt) {
          var dd = due(g.lt, g.next, abs);
          g.due = dd.end;
          g.frozen = dd.frozen;
          var aw = awayAt(abs, g.next, now);
          g.away = aw;
          g.st = aw ? "pause" : g.due < now ? "late" : g.due - now < 2 * DAY ? "soon" : "ok";
        } else g.st = "wait";
        g.mine = g.next === ME;
        return g;
      });
    }
    /* ----- nomi e ritratti ----- */
    var WHO = {};
    function who(mid) {
      if (!WHO[mid])
        WHO[mid] = P(W.getChar(mid))
          .then(function (c) {
            c = c || {};
            return { name: c.nome || c.nick || "", nick: c.nick || "", pic: (c.nome && c.ritratto) || c.ava || "" };
          })
          .catch(function () {
            return { name: "", nick: "", pic: "" };
          });
      return WHO[mid];
    }
    function fillNames(root) {
      all("[data-mid]", root).forEach(function (n) {
        var mid = n.getAttribute("data-mid");
        who(mid).then(function (w) {
          if (n.classList.contains("av-cal-av")) {
            n.title = w.name + (w.nick && w.nick !== w.name ? " (" + w.nick + ")" : "");
            if (w.pic) n.innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
            else n.textContent = (w.name || "?").charAt(0);
          } else n.textContent = mid === ME && !n.classList.contains("av-cal-nm") ? "te" : w.name || "?";
        });
      });
    }

    /* ----- eventi: "[Evento]" diventa un'etichetta dorata, con le date leggibili ----- */
    function fmtSpan(sp) {
      if (!sp.length) return "";
      var a = new Date(sp[0]),
        b = new Date(sp[sp.length - 1]);
      if (sp.length < 2 || day0(sp[0]) === day0(sp[sp.length - 1])) return a.getDate() + " " + MESI[a.getMonth()];
      return a.getMonth() === b.getMonth()
        ? "dal " + a.getDate() + " al " + b.getDate() + " " + MESI[b.getMonth()]
        : "dal " + a.getDate() + " " + MESI[a.getMonth()] + " al " + b.getDate() + " " + MESI[b.getMonth()];
    }
    function decorate() {
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return /^\s*[\[(]\s*evento\s*[\])]/i.test(n.nodeValue) &&
              !(n.parentElement && n.parentElement.closest("script,style,textarea,input,select,[contenteditable],.av-pop,.av-ev-done"))
              ? 1
              : 3;
          },
        }),
        list = [],
        n;
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (n) {
        var el = n.parentElement;
        if (!el) return;
        var raw = n.nodeValue,
          span = dates(raw, Date.now()),
          ti = evTitle(raw).trim(),
          head = el.closest(".av-thead"),
          frag = d.createDocumentFragment(),
          chip = d.createElement("em");
        chip.className = "av-ev-chip";
        chip.textContent = "Evento";
        if (head) {
          var kick = one(".al-topic-kick", head);
          if (kick && !one(".av-ev-chip", kick)) kick.appendChild(chip);
          head.classList.add("av-thead-ev");
        } else frag.appendChild(chip);
        frag.appendChild(d.createTextNode(ti));
        if (span.length) {
          var wh = d.createElement("small");
          wh.className = "av-ev-when";
          wh.textContent = fmtSpan(span);
          frag.appendChild(wh);
        }
        el.replaceChild(frag, n);
        el.classList.add("av-ev-done");
        var row = el.closest("li.wg-trow");
        if (row) row.classList.add("av-ev-row");
      });
    }
    /* ----- finestra ----- */
    var box = null,
      trig = null,
      S = { y: 0, m: 0, sel: 0, data: null, done: [], abs: [], busy: false, f: "all", t: 0 };
    function chip(g) {
      var now = Date.now();
      if (g.done) return '<span class="av-cal-due">Conclusa' + (g.lt ? " \u00b7 " + dm(g.lt) : "") + "</span>";
      if (g.st === "wait") return '<span class="av-cal-due">In attesa di altri</span>';
      if (g.st === "pause")
        return '<span class="av-cal-due" title="Il conteggio riparte al rientro">In pausa \u00b7 assente fino al ' + dm(g.away.b) + "</span>";
      var left = g.due - now,
        lab;
      if (left < 0) {
        var n = Math.ceil(-left / DAY);
        lab = "Scaduto da " + n + (n === 1 ? " giorno" : " giorni");
      } else if (day0(g.due) === day0(now)) lab = "Scade oggi";
      else if (day0(g.due) === day0(now + DAY)) lab = "Scade domani";
      else lab = "Fra " + Math.ceil(left / DAY) + " giorni";
      return (
        '<span class="av-cal-due" title="Scadenza: ' +
        esc(GW[new Date(g.due).getDay()] + " " + dm(g.due)) +
        (g.frozen ? " (spostata per assenza)" : "") +
        '">' +
        lab +
        (g.frozen ? " \u00b7 +" + Math.round(g.frozen / DAY) + " g" : "") +
        "</span>"
      );
    }
    function card(g) {
      var ord = (g.order && g.order.length ? g.order : g.parts).slice(),
        pp =
          ord
            .slice(0, 6)
            .map(function (m, i) {
              return '<i class="av-cal-av' + (i === 0 && g.st !== "wait" && !g.done ? " is-cur" : "") + '" data-mid="' + esc(m) + '"></i>';
            })
            .join("") + (ord.length > 6 ? '<i class="av-cal-av av-cal-more">+' + (ord.length - 6) + "</i>" : "");
      var w = g.done
        ? g.lw
          ? 'Ultimo messaggio di <b data-mid="' + esc(g.lw) + '">\u2026</b>'
          : "Conclusa"
        : g.st === "wait"
          ? "Solo " + (g.parts[0] ? '<b data-mid="' + esc(g.parts[0]) + '">\u2026</b>' : "un giocatore")
          : g.mine
            ? "<b>Tocca a te</b>"
            : 'Tocca a <b data-mid="' + esc(g.next) + '">\u2026</b>';
      return (
        '<a class="av-cal-g is-' +
        g.st +
        (g.mine ? " is-me" : "") +
        (g.ev ? " is-ev" : "") +
        '" href="/?t=' +
        esc(g.t) +
        '&amp;view=getnewpost"><span class="av-cal-g-top"><small>' +
        esc(g.sn || "") +
        "</small>" +
        (g.ev
          ? '<em class="av-cal-tag">Evento' +
            (g.span && g.span.length ? " \u00b7 " + dm(g.span[0]) + (g.span[1] !== g.span[0] ? "\u2013" + dm(g.span[1]) : "") : "") +
            "</em>"
          : "") +
        '</span><b class="av-cal-g-ti">' +
        esc(g.ev ? evTitle(g.ti) : g.ti) +
        '</b><span class="av-cal-g-pp"' +
        (g.done ? "" : ' title="In ordine di turno"') +
        ">" +
        pp +
        '</span><span class="av-cal-g-bot"><span class="av-cal-who">' +
        w +
        "</span>" +
        chip(g) +
        "</span></a>"
      );
    }
    function awayRow(x) {
      var now = Date.now(),
        on = now >= x.a && now <= x.b;
      return (
        '<div class="av-cal-a' +
        (on ? " is-on" : "") +
        '"><i class="av-cal-av" data-mid="' +
        esc(x.m) +
        '"></i><span><b data-mid="' +
        esc(x.m) +
        '">\u2026</b><small>' +
        (on ? "Assente fino al " + dm(x.b) : "Dal " + dm(x.a) + " al " + dm(x.b)) +
        "</small></span></div>"
      );
    }
    function dayInfo(t) {
      var e = t + DAY - 1,
        g = S.data || [];
      return {
        turn: g.filter(function (x) {
          return x.due && x.st !== "wait" && x.due >= t && x.due <= e;
        }),
        ev: g.filter(function (x) {
          return x.ev && x.span && x.span.length && x.span[0] <= e && x.span[1] + DAY - 1 >= t;
        }),
        away: S.abs.filter(function (x) {
          return x.a <= e && x.b >= t;
        }),
      };
    }
    function grid() {
      var first = new Date(S.y, S.m, 1),
        start = first.getTime() - ((first.getDay() + 6) % 7) * DAY,
        today = day0(Date.now()),
        h = "";
      GG.forEach(function (n) {
        h += '<span class="av-cal-wd">' + n + "</span>";
      });
      for (var i = 0; i < 42; i++) {
        var t = day0(start + i * DAY + 3600e3 * 3),
          dt = new Date(t),
          inm = dt.getMonth() === S.m,
          inf = dayInfo(t),
          cls =
            "av-cal-d" +
            (inm ? "" : " is-out") +
            (t === today ? " is-today" : "") +
            (t < today ? " is-past" : "") +
            (S.sel === t ? " is-sel" : "") +
            (inf.ev.length ? " has-ev" : "") +
            (inf.away.length ? " has-away" : "");
        var dots = "";
        if (inf.turn.length) {
          var me = inf.turn.some(function (x) {
            return x.mine;
          });
          dots += '<i class="k-turn' + (me ? " k-me" : "") + '"></i>';
          if (inf.turn.length > 1) dots += '<i class="k-turn"></i>';
        }
        if (inf.away.length) dots += '<i class="k-away"></i>';
        var lab =
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          (inf.turn.length ? ", " + inf.turn.length + (inf.turn.length === 1 ? " scadenza" : " scadenze") : "") +
          (inf.ev.length ? ", evento" : "") +
          (inf.away.length ? ", " + inf.away.length + (inf.away.length === 1 ? " assenza" : " assenze") : "");
        h +=
          '<button type="button" class="' +
          cls +
          '" data-d="' +
          t +
          '" aria-label="' +
          esc(lab) +
          '"' +
          (S.sel === t ? ' aria-pressed="true"' : "") +
          "><b>" +
          dt.getDate() +
          '</b><span class="av-cal-dots">' +
          dots +
          "</span></button>";
        if (i === 34 && new Date(start + 35 * DAY + 3600e3 * 3).getMonth() !== S.m) break;
      }
      return h;
    }
    function side() {
      var g = (S.data || []).slice(),
        h = "",
        now = Date.now();
      if (S.sel) {
        var inf = dayInfo(S.sel),
          dt = new Date(S.sel);
        h +=
          '<div class="av-cal-sh"><h3>' +
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          '</h3><button type="button" class="av-cal-all" data-all="1">Tutte le giocate</button></div>';
        var gt = inf.turn.filter(function (x) {
          return !x.ev;
        });
        if (inf.ev.length) h += "<h4>Eventi</h4>" + inf.ev.map(card).join("");
        if (gt.length) h += "<h4>Giocate</h4>" + gt.map(card).join("");
        if (inf.away.length) h += "<h4>Assenti</h4>" + inf.away.map(awayRow).join("");
        if (!inf.ev.length && !gt.length && !inf.away.length) h += '<p class="av-cal-none">Nessuna scadenza, evento o assenza in questo giorno.</p>';
        return h;
      }
      var rank = { late: 0, pause: 1, soon: 2, ok: 3, wait: 4 };
      g.sort(function (a, b) {
        return b.ev - a.ev || b.mine - a.mine || rank[a.st] - rank[b.st] || (a.due || 9e15) - (b.due || 9e15);
      });
      var meIn = function (x) {
          return x.parts.indexOf(ME) > -1;
        },
        nMine = g.filter(meIn).length,
        nTurn = g.filter(function (x) {
          return x.mine;
        }).length,
        tot = g.length,
        F = S.f,
        TT = { all: "In corso", mine: "Le mie giocate", turn: "Tocca a me", done: "Concluse" };
      if (F === "mine") g = g.filter(meIn);
      else if (F === "turn")
        g = g.filter(function (x) {
          return x.mine;
        });
      else if (F === "done") g = (S.done || []).slice();
      var cnt =
        F === "done"
          ? g.length + (g.length === 1 ? " giocata conclusa" : " giocate concluse")
          : tot + (tot === 1 ? " giocata" : " giocate") + (nTurn ? " \u00b7 <b>" + nTurn + " tocca a te</b>" : "");
      h +=
        '<div class="av-cal-sh"><h3>' +
        TT[F] +
        '</h3><span class="av-cal-n">' +
        cnt +
        '</span></div><div class="av-cal-fl" role="group" aria-label="Mostra">' +
        [
          ["all", "Tutte"],
          ["mine", "Le mie" + (nMine ? " \u00b7 " + nMine : "")],
          ["turn", "Tocca a me" + (nTurn ? " \u00b7 " + nTurn : "")],
          ["done", "Concluse"],
        ]
          .map(function (b) {
            return '<button type="button" data-fl="' + b[0] + '" aria-pressed="' + (F === b[0]) + '">' + b[1] + "</button>";
          })
          .join("") +
        "</div>";
      var ge = g.filter(function (x) {
          return x.ev;
        }),
        gg = g.filter(function (x) {
          return !x.ev;
        });
      ge.sort(function (a, b) {
        return F === "done" ? b.lt - a.lt : ((a.span && a.span[0]) || 9e15) - ((b.span && b.span[0]) || 9e15);
      });
      var none = {
        all: "Nessuna giocata attiva negli ultimi " + ACTIVE + " giorni.",
        mine: "Non partecipi a nessuna giocata in corso.",
        turn: "Al momento non tocca a te in nessuna giocata.",
        done: "Nessuna giocata conclusa, per ora.",
      };
      h += g.length
        ? (ge.length ? "<h4>Eventi</h4>" + ge.map(card).join("") : "") + (gg.length ? (ge.length ? "<h4>Giocate</h4>" : "") + gg.map(card).join("") : "")
        : S.busy
          ? '<p class="av-cal-none">Caricamento\u2026</p>'
          : !S.t
            ? '<p class="av-cal-none">Premi <b>Aggiorna</b> per caricare le giocate.<br><button type="button" class="av-cal-go" data-rf="1">Aggiorna</button></p>'
            : '<p class="av-cal-none">' + none[F] + "</p>";
      if (F === "done") return h;
      var aw = S.abs
        .filter(function (x) {
          return x.b >= now;
        })
        .sort(function (a, b) {
          return a.a - b.a;
        });
      if (aw.length) h += "<h4>Assenze</h4>" + aw.map(awayRow).join("");
      return h;
    }
    function paint() {
      if (!box) return;
      one(".av-cal-mt", box).textContent = MESI[S.m] + " " + S.y;
      one(".av-cal-grid", box).innerHTML = grid();
      var sd = one(".av-cal-side", box);
      sd.innerHTML = side();
      fillNames(sd);
      var t = S.t ? new Date(S.t) : null;
      one(".av-cal-st", box).textContent = S.busy
        ? "Aggiornamento\u2026"
        : t
          ? "Aggiornato " + (day0(S.t) === day0(Date.now()) ? "alle " : "il " + dm(S.t) + " alle ") + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2)
          : "";
    }
    function compute(o, list, abs) {
      S.abs = abs || [];
      S.data = model(o, list || [], S.abs);
      S.done = doneList(o);
      dot();
    }
    function fromCache() {
      var o = load(),
        list = [];
      S.t = o.t || 0;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          var now = Date.now(),
            ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if (r.x) return;
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: o.sec[f].n, r: r });
        });
      });
      compute(o, list, o.abs ? o.abs.l : []);
    }
    function refresh() {
      if (S.busy) return;
      S.busy = true;
      paint();
      var o = load();
      api(o)
        .then(function (s) {
          return Promise.all([
            sections(o, s).then(function (ids) {
              return topics(o, ids);
            }),
            absences(o),
            done(o),
          ]);
        })
        .then(function (r) {
          o.t = Date.now();
          save(o);
          compute(o, r[0], r[1]);
        })
        .catch(function () {})
        .then(function () {
          S.busy = false;
          S.t = load().t || S.t;
          paint();
        });
    }
    function open() {
      if (box) return;
      var now = new Date();
      S.y = now.getFullYear();
      S.m = now.getMonth();
      S.sel = 0;
      fromCache();
      box = d.createElement("div");
      box.className = "av-pop av-pop-cal";
      box.innerHTML =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-cal-t"><span class="av-pop-ghost" aria-hidden="true">C</span><i class="av-pop-rod"></i><header class="av-pop-h"><span class="av-pop-seal" aria-hidden="true">C</span><div class="av-pop-tt"><small>Westeros \u00b7 Turni, eventi e assenze</small><h2 id="av-cal-t">Calendario delle giocate</h2></div><span class="av-cal-st" aria-live="polite"></span><button type="button" class="av-cal-rf" data-rf="1" aria-label="Aggiorna"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">\u00d7</button></header>' +
        '<div class="av-cal-body"><section class="av-cal-mon"><div class="av-cal-nav"><button type="button" data-nav="-1" aria-label="Mese precedente">\u2039</button><b class="av-cal-mt"></b><button type="button" data-nav="1" aria-label="Mese successivo">\u203a</button></div><div class="av-cal-grid"></div>' +
        '<ul class="av-cal-leg"><li><i class="k-turn"></i>Scadenza di un turno</li><li><i class="k-turn k-me"></i>Tocca a te</li><li><i class="k-ev"></i>Evento</li><li><i class="k-away"></i>Assenze</li></ul>' +
        '<p class="av-cal-rule">Ogni turno dura <b>' +
        TURN +
        " giorni</b> dall\u2019ultimo messaggio. Se chi deve rispondere ha segnalato un\u2019assenza, il conteggio si ferma per quei giorni." +
        (C.absenceTopic ? ' <a href="/?t=' + esc(C.absenceTopic) + '&amp;view=getlastpost">Segnala un\u2019assenza</a>' : "") +
        '</p></section><section class="av-cal-side" aria-live="polite"></section></div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      d.body.appendChild(box);
      d.body.classList.add("av-pop-on");
      box.addEventListener("click", onClick);
      paint();
      requestAnimationFrame(function () {
        box.classList.add("is-open");
        var f = one(".av-cal-d.is-today", box) || one(".av-pop-x", box);
        if (f) f.focus();
      });
    }
    function close() {
      if (!box) return;
      var b = box;
      box = null;
      b.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
      }, 220);
      if (trig) trig.focus();
      if (location.hash === "#calendario") history.replaceState(null, "", location.pathname + location.search);
    }
    function onClick(e) {
      if (e.target.closest("[data-x]")) {
        e.preventDefault();
        close();
        return;
      }
      var fo = e.target.closest("[data-fl]");
      if (fo) {
        S.f = fo.getAttribute("data-fl");
        paint();
        return;
      }
      var n = e.target.closest("[data-nav]");
      if (n) {
        S.m += +n.getAttribute("data-nav");
        if (S.m < 0) {
          S.m = 11;
          S.y--;
        }
        if (S.m > 11) {
          S.m = 0;
          S.y++;
        }
        paint();
        return;
      }
      var dd = e.target.closest(".av-cal-d");
      if (dd) {
        var t = +dd.getAttribute("data-d");
        S.sel = S.sel === t ? 0 : t;
        var dt = new Date(t);
        if (dt.getMonth() !== S.m) {
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
        }
        paint();
        var k = one('.av-cal-d[data-d="' + t + '"]', box);
        if (k) k.focus();
        return;
      }
      if (e.target.closest("[data-all]")) {
        S.sel = 0;
        paint();
        return;
      }
      if (e.target.closest("[data-rf]")) {
        refresh();
      }
    }
    function dot() {}
    function topbar() {
      var b = one(".wg-topbar .al-tt-btn");
      if (!b) return false;
      if (b.getAttribute("data-cal")) return true;
      b.setAttribute("data-cal", "1");
      b.setAttribute("aria-haspopup", "dialog");
      trig = b;
      b.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        },
        true,
      );
      return true;
    }
    function learn() {
      if (d.body.id !== "topic") return;
      var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
      if (!t) return;
      var o = load(),
        row = null;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.t === t) row = r;
        });
      });
      if (!row) return;
      row.u = 0;
      var ps = all("li.post")
        .map(function (li) {
          var m = li.className.match(/box_m(\d+)/),
            pid = (li.id || "").replace(/\D/g, "");
          return m && pid ? [m[1], when(tx(one(".when", li))), pid] : null;
        })
        .filter(Boolean);
      if (ps.length) {
        var c = o.top[t] || {},
          p = merge(c.p || [], ps).slice(-30),
          lp = p[p.length - 1];
        o.top[t] = { n: lp && lp[1] >= (row.lt || 0) - 6e4 ? row.n : c.n, p: p };
      }
      save(o);
    }
    function boot() {
      setTimeout(function () {
        try {
          learn();
        } catch (e) {}
      }, 600);
      [0, 1500, 4000].forEach(function (ms) {
        setTimeout(function () {
          try {
            decorate();
          } catch (e) {}
        }, ms);
      });
      var n = 0;
      (function k() {
        if (topbar() || ++n > 20) return;
        setTimeout(k, 300);
      })();
      if (location.hash === "#calendario") setTimeout(open, 400);
      d.addEventListener("keydown", function (e) {
        if (!box) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        var a = d.activeElement;
        if (!a || !a.classList.contains("av-cal-d")) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var t = day0(+a.getAttribute("data-d") + step * DAY + 3600e3 * 3),
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        if (!x) {
          var dt = new Date(t);
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
          paint();
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        }
        if (x) x.focus();
      });
      window.addEventListener("hashchange", function () {
        if (location.hash === "#calendario") open();
      });
    }
    boot();
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== WESTEROS - homepage: gli stendardi portano alla regione ===== */
(function () {
  function go(e) {
    var a = e.target.closest ? e.target.closest("a.ws-bn, a.ws-cue") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.closest ? el.closest("li.skin_tbl") || el : el;
    e.preventDefault();
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  }
  document.addEventListener("click", go);
})();
/* ===== WESTEROS - homepage: il Concilio Ristretto, con i ritratti ===== */
(function () {
  function run(W) {
    if (W.wsStaffDone || document.body.id !== "board") return;
    W.wsStaffDone = true;
    var box = document.querySelector(".ws-council-list[data-auto]");
    if (!box || !W.memberIds || !W.apiUsers) return;
    var esc = W.esc;
    Promise.resolve(W.memberIds())
      .then(function (ids) {
        return W.apiUsers(ids);
      })
      .then(function (users) {
        var staff = (users || []).filter(function (u) {
          return /^(Amministrazione|Moderazione)$/.test(wsGroup(u)) && !(W.isHiddenUser && W.isHiddenUser(u.nickname));
        });
        if (!staff.length) return;
        staff.sort(function (a, b) {
          return (wsGroup(a) === "Amministrazione" ? 0 : 1) - (wsGroup(b) === "Amministrazione" ? 0 : 1);
        });
        box.innerHTML = staff
          .map(function (u) {
            var n = String(u.nickname || "");
            return (
              '<a class="ws-mem" href="/?act=Profile&amp;MID=' +
              u.id +
              '"><span class="ws-pic">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">' : esc(n.charAt(0))) +
              '</span><span class="ws-mem-t"><b>' +
              esc(n) +
              "</b><small>" +
              esc(wsGroup(u) === "Amministrazione" ? "Primo Cavaliere" : wsGroup(u) === "Moderazione" ? "Consigliere" : wsGroup(u)) +
              "</small></span></a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== WESTEROS - la sala: braci, neve o foglie secondo la stagione; sussurri; stendardi ===== */
(function () {
  var d = document;
  function ready(fn) {
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  /* particelle nella sala d'ingresso: la stagione la decide lo staff con data-season nel riquadro homepage */
  function particles() {
    var hall = d.querySelector(".ws-hero") || d.querySelector(".ws-hall"),
      cv = hall && hall.querySelector("canvas.ws-embers");
    if (!cv || !cv.getContext || cv.getAttribute("data-on")) return;
    cv.setAttribute("data-on", "1");
    var seasonEl = d.querySelector("[data-season]"),
      season = ((seasonEl && seasonEl.getAttribute("data-season")) || "estate").toLowerCase();
    hall.setAttribute("data-season", season);
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ctx = cv.getContext("2d"),
      W = 0,
      H = 0,
      dpr = 1,
      P = [],
      N = season === "inverno" ? 70 : season === "autunno" ? 26 : 38,
      lastT = 0,
      ember = d.createElement("canvas"),
      run = true;
    function light() {
      return d.documentElement.classList.contains("wg-light");
    }
    function size() {
      var r = hall.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(p, first) {
      p.x = Math.random() * W;
      if (season === "inverno" || season === "autunno") {
        p.y = first ? Math.random() * H : -10;
        p.vy = season === "inverno" ? 0.25 + Math.random() * 0.6 : 0.35 + Math.random() * 0.5;
        p.r = season === "inverno" ? 0.8 + Math.random() * 2.2 : 2.5 + Math.random() * 3;
      } else {
        p.y = first ? Math.random() * H : H + 10;
        p.vy = -(0.25 + Math.random() * 0.7);
        p.r = 0.6 + Math.random() * 1.8;
      }
      p.vx = (Math.random() - 0.5) * 0.3;
      p.ph = Math.random() * Math.PI * 2;
      p.life = 0;
      p.rot = Math.random() * Math.PI;
      p.hue = Math.random();
      return p;
    }
    for (var i = 0; i < N; i++) P.push(spawn({}, true));
    /* una brace disegnata una volta sola e poi copiata: molto piu' leggera di un gradiente per particella */
    ember.width = ember.height = 32;
    (function () {
      var c = ember.getContext("2d"),
        g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "rgba(255,205,130,1)");
      g.addColorStop(0.35, "rgba(255,140,50,.6)");
      g.addColorStop(1, "rgba(255,90,20,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 32, 32);
    })();
    function draw(now) {
      /* 30 fotogrammi al secondo bastano per braci e neve */
      if (now && now - lastT < 32) {
        if (run && !still) requestAnimationFrame(draw);
        return;
      }
      lastT = now || 0;
      ctx.clearRect(0, 0, W, H);
      var L = light();
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.life += 1;
        p.ph += 0.02;
        p.x += p.vx + Math.sin(p.ph) * (season === "autunno" ? 0.7 : 0.25);
        p.y += p.vy;
        if (p.y < -12 || p.y > H + 12 || p.x < -20 || p.x > W + 20) spawn(p, false);
        var a;
        if (season === "inverno") {
          a = 0.35 + 0.45 * Math.abs(Math.sin(p.ph * 0.5));
          ctx.fillStyle = L ? "rgba(120,130,140," + a * 0.7 + ")" : "rgba(240,246,255," + a + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
        } else if (season === "autunno") {
          p.rot += 0.02;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.hue < 0.5 ? "rgba(178,92,40,.75)" : p.hue < 0.8 ? "rgba(201,150,60,.7)" : "rgba(130,50,30,.7)";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.7, 0, 0, 6.283);
          ctx.fill();
          ctx.restore();
        } else {
          a = Math.max(0, Math.min(1, (H - p.y) / H)) * (0.5 + 0.5 * Math.sin(p.ph * 3));
          if (L) {
            ctx.fillStyle = "rgba(150,110,50," + a * 0.45 + ")";
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, 6.283);
            ctx.fill();
          } else {
            ctx.globalAlpha = a;
            ctx.drawImage(ember, p.x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8);
            ctx.globalAlpha = 1;
          }
        }
      }
      if (run && !still) requestAnimationFrame(draw);
    }
    size();
    draw();
    window.addEventListener("resize", size);
    if ("IntersectionObserver" in window && !still) {
      new IntersectionObserver(function (es) {
        var vis = es[0] && es[0].isIntersecting;
        if (vis && !run) {
          run = true;
          requestAnimationFrame(draw);
        } else if (!vis) run = false;
      }).observe(hall);
    }
  }
  /* sussurri: una voce alla volta */
  function whispers() {
    var box = d.querySelector(".ws-whisper-list");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var li = [].slice.call(box.querySelectorAll("li"));
    if (li.length < 2) {
      if (li[0]) li[0].classList.add("is-on");
      return;
    }
    var i = 0;
    li[0].classList.add("is-on");
    setInterval(function () {
      li[i].classList.remove("is-on");
      i = (i + 1) % li.length;
      li[i].classList.add("is-on");
    }, 6500);
  }
  /* stendardi: un tizzone acceso sulle regioni con messaggi nuovi, e il sigillo sulle schede delle sezioni */
  function banners() {
    var NR = window.NR || {};
    [].slice.call(d.querySelectorAll("a.ws-bn")).forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace(/^#/, ""),
        li = id && d.getElementById(id);
      if (li && li.classList.contains("on")) a.classList.add("is-new");
    });
    if (!NR.VILL || !NR.crest) return;
    NR.VILL.forEach(function (v) {
      var li = d.getElementById("f" + v.f);
      if (!li || li.querySelector(".ws-card-seal")) return;
      var s = d.createElement("span");
      s.className = "ws-card-seal";
      s.innerHTML = NR.crest(v, "al-crest-sm");
      li.appendChild(s);
    });
  }
  /* luoghi dopo il simbolo nelle descrizioni: "... \u2726 Grande Inverno, Porto Bianco" diventa una riga a parte */
  function places() {
    [].slice.call(d.querySelectorAll(".wg-card .wg-card-desc, .wg-sec-text > p")).forEach(function (el) {
      if (el.getAttribute("data-ws-pl") || el.querySelector(".ws-places")) return;
      var t = el.textContent || "",
        i = t.indexOf("\u2726");
      if (i < 0) return;
      el.setAttribute("data-ws-pl", "1");
      var head = t.slice(0, i).trim(),
        list = t
          .slice(i + 1)
          .split(",")
          .map(function (x) {
            return x.trim();
          })
          .filter(Boolean);
      var esc = function (x) {
        return x.replace(/[&<>"']/g, function (ch) {
          return "&#" + ch.charCodeAt(0) + ";";
        });
      };
      el.innerHTML = esc(head) + '<span class="ws-places">' + list.map(esc).join("<i>\u25C6</i>") + "</span>";
    });
  }
  ready(function () {
    try {
      places();
    } catch (e) {}
    setTimeout(function () {
      try {
        places();
      } catch (e) {}
    }, 700);
    setTimeout(function () {
      try {
        places();
      } catch (e) {}
    }, 2200);
    try {
      particles();
    } catch (e) {}
    try {
      whispers();
    } catch (e) {}
    setTimeout(function () {
      try {
        banners();
      } catch (e) {}
    }, 900);
    setTimeout(function () {
      try {
        banners();
      } catch (e) {}
    }, 2600);
  });
})();
/* ===== WESTEROS - testate dei gruppi: uno stemma inciso per ogni capitolo ===== */
(function () {
  var d = document,
    CX = 320,
    CY = 236;
  function f(n) {
    return Math.round(n * 10) / 10;
  }
  function rot(a, inner) {
    return '<g transform="rotate(' + f(a) + " " + CX + " " + CY + ')">' + inner + "</g>";
  }
  var DEFS =
    "<defs>" +
    '<linearGradient id="wsGilt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a6"/><stop offset=".45" stop-color="#c39a4c"/><stop offset=".6" stop-color="#7d5a22"/><stop offset="1" stop-color="#e9cb83"/></linearGradient>' +
    '<linearGradient id="wsSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1714"/><stop offset=".5" stop-color="#6e655d"/><stop offset=".56" stop-color="#9a9188"/><stop offset="1" stop-color="#231d19"/></linearGradient>' +
    '<linearGradient id="wsRaven" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050404"/><stop offset=".5" stop-color="#1d1b22"/><stop offset="1" stop-color="#070606"/></linearGradient>' +
    '<linearGradient id="wsIce" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fc4d6" stop-opacity=".35"/><stop offset=".5" stop-color="#e9f6fb" stop-opacity=".85"/><stop offset="1" stop-color="#7aa6bd" stop-opacity=".35"/></linearGradient>' +
    '<linearGradient id="wsStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3f35"/><stop offset="1" stop-color="#231c16"/></linearGradient>' +
    '<linearGradient id="wsWax" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdbd98"/><stop offset=".5" stop-color="#f6eedb"/><stop offset="1" stop-color="#b8a47c"/></linearGradient>' +
    '<radialGradient id="wsFlame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff7d6"/><stop offset=".45" stop-color="#ffc25a"/><stop offset="1" stop-color="#e2561c" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="wsGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb35a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="wsSweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff3d2" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    "</defs>";
  /* il trono: un ventaglio di spade */
  function spade() {
    var n = 19,
      out = [];
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1),
        a = -74 + 148 * t,
        L = 92 + 70 * Math.cos((a * Math.PI) / 180) + (i % 2 ? -14 : 8),
        r0 = 62,
        g = r0 + 20;
      var blade = "M-3.6 -" + g + "L-3.6 -" + f(g + L - 13) + "L0 -" + f(g + L) + "L3.6 -" + f(g + L - 13) + "L3.6 -" + g + "Z";
      var hilt =
        '<circle cx="0" cy="-' + r0 + '" r="3.4" fill="url(#wsGilt)"/>' +
        '<rect x="-1.9" y="-' + (r0 + 18) + '" width="3.8" height="17" fill="#3a2614"/>' +
        '<path d="M-12.5 -' + (g - 1) + "Q0 -" + (g + 3) + " 12.5 -" + (g - 1) + "L12.5 -" + (g + 2.6) + "Q0 -" + (g + 6.4) + " -12.5 -" + (g + 2.6) + 'Z" fill="url(#wsGilt)"/>';
      out.push({
        a: a,
        s:
          '<g class="ws-f" style="--a:' + f(a) + 'deg"><g transform="translate(' + CX + " " + CY + ')"><path d="' + blade + '" fill="url(#wsSteel)" stroke="#e6c77e" stroke-opacity=".55" stroke-width=".7"/>' +
          '<path d="M0 -' + (g + 4) + "L0 -" + f(g + L - 18) + '" stroke="#0b0806" stroke-opacity=".5" stroke-width=".8"/>' + hilt + "</g></g>",
      });
    }
    out.sort(function (x, y) {
      return Math.abs(y.a) - Math.abs(x.a);
    });
    return out
      .map(function (o) {
        return o.s;
      })
      .join("");
  }
  /* i corvi: un ventaglio di penne nere */
  function piume() {
    var n = 23,
      out = [];
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1),
        a = -82 + 164 * t,
        L = 86 + 80 * Math.pow(Math.cos((a * Math.PI) / 180), 0.8) + (i % 3 ? 0 : -12),
        r0 = 54,
        w = 9 + 3 * Math.cos((a * Math.PI) / 180);
      var vane =
        "M0 -" + r0 + "C" + f(w) + " -" + f(r0 + L * 0.25) + " " + f(w + 2) + " -" + f(r0 + L * 0.72) + " 0 -" + f(r0 + L) +
        "C-" + f(w + 2) + " -" + f(r0 + L * 0.72) + " -" + f(w) + " -" + f(r0 + L * 0.25) + " 0 -" + r0 + "Z";
      out.push({
        a: a,
        s:
          '<g class="ws-f" style="--a:' + f(a) + 'deg"><g transform="translate(' + CX + " " + CY + ')"><path d="' + vane + '" fill="url(#wsRaven)" stroke="#9fb2dc" stroke-opacity=".5" stroke-width=".8"/>' +
          '<path d="M0 -' + r0 + "L0 -" + f(r0 + L - 4) + '" stroke="#e6c77e" stroke-opacity=".38" stroke-width=".7"/>' +
          '<path d="M0 -' + f(r0 + L * 0.45) + "l" + f(w * 0.7) + " -" + f(L * 0.09) + "M0 -" + f(r0 + L * 0.62) + "l-" + f(w * 0.7) + " -" + f(L * 0.08) + '" stroke="#8ea0c8" stroke-opacity=".25" stroke-width=".6"/></g></g>',
      });
    }
    out.sort(function (x, y) {
      return Math.abs(y.a) - Math.abs(x.a);
    });
    return out
      .map(function (o) {
        return o.s;
      })
      .join("");
  }
  /* la Cittadella: la catena del maestro, un anello per ogni metallo */
  function catena() {
    var M = [
        ["#e3c172", "#fff0bf"],
        ["#cfd4da", "#ffffff"],
        ["#6e6863", "#a7a09a"],
        ["#c56f3c", "#f2a273"],
        ["#a77b3b", "#e0b26a"],
        ["#2d2927", "#6b625c"],
        ["#77838d", "#c7d2da"],
      ],
      n = 25,
      R = 156,
      h = '<g class="ws-chain">';
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1),
        a = -88 + 176 * t,
        r = (a * Math.PI) / 180,
        x = CX + R * Math.sin(r),
        y = CY - R * Math.cos(r),
        m = M[i % M.length],
        flat = i % 2;
      h +=
        '<g transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(a + 90) + ')">' +
        '<ellipse rx="13" ry="' + (flat ? 3 : 7.5) + '" fill="none" stroke="#0a0706" stroke-width="5.6"/>' +
        '<ellipse rx="13" ry="' + (flat ? 3 : 7.5) + '" fill="none" stroke="' + m[0] + '" stroke-width="3.6"/>' +
        '<ellipse rx="13" ry="' + (flat ? 3 : 7.5) + '" fill="none" stroke="' + m[1] + '" stroke-opacity=".55" stroke-width="1" transform="translate(-.6 -.8)"/></g>';
    }
    h += "</g>";
    /* il pendente: una chiave d'ottone, che gira al passaggio */
    h +=
      '<g transform="translate(' + CX + " " + (CY - R - 40) + ')"><g class="ws-key"><circle r="13" fill="none" stroke="url(#wsGilt)" stroke-width="3.4"/><path d="M0 13v44M0 44h10M0 52h7" stroke="url(#wsGilt)" stroke-width="3.4" fill="none"/></g></g>';
    return h;
  }
  /* le porte: arco di pietra e saracinesca che si alza al passaggio */
  function porta() {
    var Ro = 158,
      Ri = 128,
      h = "",
      i,
      n = 15;
    var grid = "";
    for (i = -6; i <= 6; i++) grid += '<path d="M' + (CX + i * 20) + " " + (CY - Ri) + "V" + (CY + 4) + '" stroke="#3b322b" stroke-width="5"/>';
    for (i = 1; i <= 5; i++) grid += '<path d="M' + (CX - Ri) + " " + (CY - i * 26) + "H" + (CX + Ri) + '" stroke="#3b322b" stroke-width="4"/>';
    for (i = -6; i <= 6; i++) {
      grid += '<path d="M' + (CX + i * 20 - 4) + " " + (CY + 4) + "l4 12 4 -12z" + '" fill="#3b322b"/>';
      for (var j = 1; j <= 5; j++) grid += '<circle cx="' + (CX + i * 20) + '" cy="' + (CY - j * 26) + '" r="1.6" fill="#e6c77e" fill-opacity=".7"/>';
    }
    h +=
      '<clipPath id="wsArch"><path d="M' + (CX - Ri) + " " + (CY + 20) + "V" + CY + "A" + Ri + " " + Ri + " 0 0 1 " + (CX + Ri) + " " + CY + "V" + (CY + 20) + 'Z"/></clipPath>' +
      '<path d="M' + (CX - Ri) + " " + CY + "A" + Ri + " " + Ri + ' 0 0 1 ' + (CX + Ri) + " " + CY + 'Z" fill="#0a0706" fill-opacity=".85"/>' +
      '<g clip-path="url(#wsArch)"><g class="ws-grate">' + grid + '<path d="M' + (CX - Ri) + " " + (CY - Ri) + "H" + (CX + Ri) + '" stroke="none"/></g></g>';
    for (i = 0; i < n; i++) {
      var a0 = Math.PI * (i / n),
        a1 = Math.PI * ((i + 1) / n),
        k = i === (n - 1) / 2 ? 10 : 0;
      var p = function (r, a) {
        return f(CX - r * Math.cos(a)) + " " + f(CY - r * Math.sin(a));
      };
      h +=
        '<path d="M' + p(Ri, a0) + "L" + p(Ro + k, a0) + "A" + (Ro + k) + " " + (Ro + k) + " 0 0 1 " + p(Ro + k, a1) + "L" + p(Ri, a1) + "A" + Ri + " " + Ri + " 0 0 0 " + p(Ri, a0) +
        'Z" fill="url(#wsStone)" stroke="#e6c77e" stroke-opacity=".35" stroke-width=".8"/>';
    }
    return h;
  }
  /* oltre i regni: una corona di ghiaccio */
  function ghiaccio() {
    var n = 17,
      out = [];
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1),
        a = -76 + 152 * t,
        L = 70 + 90 * Math.cos((a * Math.PI) / 180) + (i % 2 ? -16 : 10),
        r0 = 58,
        w = 8 + (i % 3) * 3;
      var sh =
        "M0 -" + r0 + "L" + f(w) + " -" + f(r0 + L * 0.38) + "L" + f(w * 0.5) + " -" + f(r0 + L * 0.74) + "L0 -" + f(r0 + L) +
        "L-" + f(w * 0.55) + " -" + f(r0 + L * 0.68) + "L-" + f(w * 0.9) + " -" + f(r0 + L * 0.33) + "Z";
      out.push({
        a: a,
        s:
          '<g class="ws-f" style="--a:' + f(a) + 'deg"><g transform="translate(' + CX + " " + CY + ')"><path d="' + sh + '" fill="url(#wsIce)" stroke="#eaf7ff" stroke-opacity=".6" stroke-width=".8"/>' +
          '<path d="M0 -' + r0 + "L0 -" + f(r0 + L) + '" stroke="#ffffff" stroke-opacity=".35" stroke-width=".6"/></g></g>',
      });
    }
    out.sort(function (x, y) {
      return Math.abs(y.a) - Math.abs(x.a);
    });
    var snow = "";
    for (var s = 0; s < 26; s++) snow += '<circle class="ws-snow" cx="' + (60 + ((s * 97) % 520)) + '" cy="' + (20 + ((s * 53) % 190)) + '" r="' + (0.8 + (s % 3) * 0.6) + '" fill="#f4fbff" fill-opacity=".7"/>';
    return (
      out
        .map(function (o) {
          return o.s;
        })
        .join("") + snow
    );
  }
  /* fuori dal gioco: un candelabro acceso */
  function candele() {
    var n = 9,
      h = '<path d="M150 218Q320 236 490 218" stroke="url(#wsGilt)" stroke-width="5" fill="none"/>',
      i;
    for (i = 0; i < n; i++) {
      var t = i / (n - 1),
        x = 160 + 320 * t,
        base = 218 + 18 * Math.sin(Math.PI * t) - 1,
        H = 50 + 70 * Math.sin(Math.PI * t) + (i % 2 ? -10 : 0),
        top = base - 10 - H;
      h +=
        '<circle cx="' + f(x) + '" cy="' + f(top - 14) + '" r="30" fill="url(#wsGlow)" class="ws-glow"/>' +
        '<path d="M' + f(x - 11) + " " + f(base - 2) + "h22l-4 -10h-14z" + '" fill="url(#wsGilt)"/>' +
        '<rect x="' + f(x - 6) + '" y="' + f(top) + '" width="12" height="' + f(H) + '" fill="url(#wsWax)"/>' +
        '<path d="M' + f(x - 6) + " " + f(top + 2) + "q3 8 1 16 q-1 4 -1 0z" + '" fill="#f6eedb" fill-opacity=".8"/>' +
        '<path d="M' + f(x) + " " + f(top) + "v-5" + '" stroke="#2a1a10" stroke-width="1.2"/>' +
        '<g class="ws-fl"><path class="ws-flame" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's" d="M' + f(x) + " " + f(top - 4) + "c-6 -6 -5 -14 0 -22 5 8 6 16 0 22z" + '" fill="url(#wsFlame)"/></g>';
    }
    return h;
  }
  var ART = { spade: spade, piume: piume, catena: catena, porta: porta, ghiaccio: ghiaccio, candele: candele };
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(x) {
    return String(x || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  var n = 0;
  function build() {
    var info = (window.WG_CONFIG || {}).catInfo || {};
    [].slice.call(d.querySelectorAll(".board > li.skin_tbl")).forEach(function (cat) {
      var c = cat.querySelector(".mback_center"),
        t = cat.querySelector(".mtitle");
      if (!c || !t || c.querySelector(".ws-arc")) return;
      var name = t.getAttribute("data-ghost") || t.textContent,
        x = info[fold(name)] || [],
        kind = x[2] || "spade",
        fn = ART[kind];
      if (!fn) return;
      n++;
      var box = d.createElement("div");
      box.className = "ws-arc ws-arc-" + kind;
      box.setAttribute("aria-hidden", "true");
      box.innerHTML =
        '<svg viewBox="0 0 640 250" preserveAspectRatio="xMidYMax meet">' +
        DEFS.replace(/id="ws/g, 'id="ws' + n + "_").replace(/url\(#ws/g, "url(#ws" + n + "_") +
        fn().replace(/id="ws/g, 'id="ws' + n + "_").replace(/url\(#ws/g, "url(#ws" + n + "_") +
        "</svg>";
      c.insertBefore(box, c.firstChild);
      cat.classList.add("ws-chapter", "ws-ch-" + kind);
    });
  }
  function go() {
    try {
      build();
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", go);
  else go();
  setTimeout(go, 600);
  setTimeout(go, 1800);
})();

/* ===== WESTEROS - sezioni di gioco: le regioni come un nastro di scene che si aprono ===== */
(function () {
  var d = document;
  function open(li) {
    var list = li.parentNode;
    [].slice.call(list.children).forEach(function (x) {
      x.classList.toggle("is-open", x === li);
    });
  }
  function build() {
    if (((window.WG_CONFIG || {}).gameLayout || "nastro") !== "nastro") return;
    var game = ((window.WG_CONFIG || {}).gameCategories || []).map(function (x) {
      return String(x).toLowerCase();
    });
    [].slice.call(d.querySelectorAll(".board > li.skin_tbl")).forEach(function (cat) {
      var t = cat.querySelector(".mtitle"),
        name = t ? String(t.getAttribute("data-ghost") || t.textContent).trim().toLowerCase() : "";
      if (game.indexOf(name) < 0 && !cat.classList.contains("wg-cat-game")) return;
      var list = cat.querySelector(".big_list");
      if (!list || list.getAttribute("data-ws-realm")) return;
      var cards = [].slice.call(list.children).filter(function (x) {
        return x.classList.contains("wg-card");
      });
      if (!cards.length) return;
      list.setAttribute("data-ws-realm", "1");
      cat.classList.add("ws-realm");
      cards.forEach(function (li) {
        var a = li.querySelector(".wg-card-title a");
        if (a && !li.querySelector(".ws-enter")) {
          var e = d.createElement("a");
          e.className = "ws-enter";
          e.href = a.getAttribute("href");
          e.textContent = "entra";
          li.appendChild(e);
        }
        li.setAttribute("tabindex", "0");
        li.addEventListener("mouseenter", function () {
          open(li);
        });
        li.addEventListener("focusin", function () {
          open(li);
        });
        li.addEventListener("click", function (ev) {
          if (!li.classList.contains("is-open")) {
            ev.preventDefault();
            open(li);
          }
        });
      });
      var start =
        cards.filter(function (x) {
          return x.classList.contains("on");
        })[0] || cards[0];
      open(start);
    });
  }
  function go() {
    try {
      build();
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", go);
  else go();
  setTimeout(go, 700);
  setTimeout(go, 2000);
})();


/* ===== CRONACHE v6 - testata a tutta larghezza, barra trasparente, ultime dal regno, focolare ===== */
(function () {
  var d = document,
    html = d.documentElement,
    C = window.WG_CONFIG || {};
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(x) {
    return String(x || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function one(s, r) {
    return (r || d).querySelector(s);
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {}
  }

  /* la barra diventa piena quando si scende; le immagini delle testate scorrono piu' piano (profondita') */
  var tick = false;
  function onScroll() {
    if (tick) return;
    tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var y = window.scrollY || window.pageYOffset || 0;
      html.classList.toggle("ws-scrolled", y > 24);
      var bg = one(".ws-hero-bg") || one(".ws-band-bg");
      if (bg && y < 1400) bg.style.transform = "translate3d(0," + (y * 0.28).toFixed(1) + "px,0)";
    });
  }

  /* corvi che attraversano la testata, ogni tanto */
  var BIRD =
    '<svg viewBox="0 0 64 32"><path class="ws-wl" d="M31 17C26 9 15 5 2 8c11 1 19 5 26 12z"/><path class="ws-wr" d="M33 17c5-8 16-12 29-9-11 1-19 5-26 12z"/>' +
    '<path d="M28 17c1-2 3-3 5-3 2 0 4 1 5 2l3 0-3 1c-1 2-3 3-5 3l-2 3 0-3c-2 0-3-1-3-3z"/></svg>';
  function birds(h) {
    var box = one(".ws-hero-birds", h);
    if (!box || box.childNodes.length) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var set = [
      [16, 34, 0],
      [24, 26, -1.2],
      [30, 22, -2.1],
    ];
    box.innerHTML = set
      .map(function (b, i) {
        return '<span class="ws-bird" style="--y:' + b[0] + "%;--s:" + b[1] + "px;--d:" + (b[2] + 3) + "s;--f:" + (0.42 + i * 0.07).toFixed(2) + 's">' + BIRD + "</span>";
      })
      .join("");
  }

  /* homepage: la testata esce dal riquadro e copre tutta la larghezza */
  function hero() {
    var h = one(".ws-hero"),
      c = one(".container");
    if (!h || !c) return;
    if (h.parentNode !== d.body) d.body.insertBefore(h, c);
    html.classList.add("ws-banded", "ws-home");
    birds(h);
  }

  /* pagine interne: una fascia a tutta larghezza con l'immagine della sezione, il percorso e il titolo */
  /* il titolo della discussione puo' arrivare dopo la fascia: lo si porta dentro appena c'e' */
  function bandLate(bd) {
    var inn = one(".ws-band-in", bd);
    if (!inn) return;
    var th = d.body.id === "topic" ? one(".topic > table.mback") || one(".topic table.av-thead") : null,
      head = !one(".wg-sec-head", bd) ? one(".wg-sec-head") : null,
      gen = one(".ws-band-title", inn);
    if (th && !bd.contains(th)) {
      inn.appendChild(th);
      if (gen) gen.remove();
    } else if (head) {
      inn.appendChild(head);
      bd.classList.add("ws-band-sec");
      if (gen) gen.remove();
    }
  }
  function band() {
    if (d.body.id === "board") return;
    var old = one(".ws-band");
    if (old) return bandLate(old);
    var c = one(".container");
    if (!c) return;
    var fid = (d.body.className.match(/(?:^|\s)f(\d+)(?:\s|$)/) || [])[1],
      sec = fid && C.sections ? C.sections["f" + fid] : null,
      head = one(".wg-sec-head"),
      img = "";
    if (head) {
      var v = getComputedStyle(head).getPropertyValue("--img");
      if (v && v.indexOf("url(") > -1) img = v.trim();
    }
    if (!img && sec && sec.img) img = 'url("' + sec.img + '")';
    if (!img) {
      var hh = one(".container > .header"),
        v2 = hh ? hh.style.getPropertyValue("--banner") || getComputedStyle(hh).getPropertyValue("--banner") : "";
      if (v2 && v2.indexOf("url(") > -1) img = v2.trim();
    }
    if (!img && C.banners && C.banners[0]) img = 'url("' + C.banners[0] + '")';
    /* nella fascia serve la versione grande dell'illustrazione */
    if (img.indexOf("artstation.com") > -1) img = img.replace("/medium/", "/large/");
    if (img.indexOf("images.unsplash.com") > -1) img = img.replace(/([?&]w=)\d+/, "$11800");
    else if (img.indexOf("karakter.de") > -1) img = img.replace(/-\d+x\d+(\.jpe?g)$/, "$1");
    var b = d.createElement("div");
    b.className = "ws-band ws-band-" + (d.body.id || "page") + (head ? " ws-band-sec" : "");
    if (sec && sec.acc) b.style.setProperty("--acc", sec.acc);
    b.innerHTML =
      '<div class="ws-band-bg" aria-hidden="true"></div><div class="ws-band-veil" aria-hidden="true"></div>' +
      '<div class="ws-band-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="ws-band-in"></div>';
    if (img) one(".ws-band-bg", b).style.backgroundImage = img;
    var inn = one(".ws-band-in", b),
      nav = one(".container > ul.nav") || one("ul.nav");
    if (nav) inn.appendChild(nav);
    var th = d.body.id === "topic" ? one(".topic table.av-thead") || one(".topic > table.mback") : null;
    if (head) inn.appendChild(head);
    else if (th) inn.appendChild(th);
    else
      inn.insertAdjacentHTML(
        "beforeend",
        '<div class="ws-band-title"><span>gioco di ruolo &middot; play by forum</span><b>' + String(C.title || "").replace(/[<>&]/g, "") + "</b></div>",
      );
    d.body.insertBefore(b, c);
    html.classList.add("ws-banded");
  }

  /* homepage: il focolare (tagboard, sussurri, Concilio) va dopo le sezioni */
  function afterBoard() {
    var a = one(".ws-after"),
      b = one(".container ul.board");
    if (a && b && b.nextElementSibling !== a) b.parentNode.insertBefore(a, b.nextSibling);
  }
  function tagboard(W) {
    var box = one(".ws-tag-box");
    if (!box || box.getAttribute("data-on")) return;
    var tb = one(".container > div.tag") || one("div.tag");
    if (!tb) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = "";
    box.appendChild(tb);
    var ta = one("textarea", tb);
    if (ta) ta.setAttribute("placeholder", "Scrivi accanto al fuoco…");
    var ol = one("#tagObject", tb);
    if (ol && W && W.tagRows) {
      W.tagRows(ol);
      new MutationObserver(function () {
        W.tagRows(ol);
      }).observe(ol, { childList: true });
    }
  }
  function catName(id) {
    var h = id ? one("#" + id + " .mtitle") : null;
    return h ? h.getAttribute("data-ghost") || h.textContent : "";
  }
  function isGame(r) {
    var n = fold(catName(r.cat));
    return (
      !!n &&
      (C.gameCategories || []).some(function (g) {
        return fold(g) === n;
      })
    );
  }
  function news(W) {
    if (!W || !W.renderRecent) return;
    var g = one('[data-ws-recent="gdr"]'),
      f = one('[data-ws-recent="forum"]');
    if (g) W.renderRecent(g, isGame, 5);
    if (f)
      W.renderRecent(
        f,
        function (r) {
          return !isGame(r);
        },
        5,
      );
  }

  /* sezioni di gioco: l'indice del codice. A destra l'elenco delle terre con il numero romano,
     a sinistra l'anteprima (immagine, sigillo, descrizione) che cambia al passaggio del mouse */
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
  function esc(x) {
    return String(x || "").replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function indice() {
    if ((C.gameLayout || "nastro") !== "indice") return;
    var game = (C.gameCategories || []).map(fold);
    [].slice.call(d.querySelectorAll(".board > li.skin_tbl")).forEach(function (cat) {
      var t = one(".mtitle", cat),
        name = t ? fold(t.getAttribute("data-ghost") || t.textContent) : "";
      if (game.indexOf(name) < 0 && !cat.classList.contains("wg-cat-game")) return;
      var list = one(".big_list", cat),
        main = one(".mainbg", cat);
      if (!list || !main) return;
      if (list.getAttribute("data-ws-ix")) {
        if (list._wsRefresh) list._wsRefresh();
        return;
      }
      var cards = [].filter.call(list.children, function (x) {
        return x.classList.contains("wg-card");
      });
      if (!cards.length) return;
      list.setAttribute("data-ws-ix", "1");
      cat.classList.add("ws-index");
      var v = d.createElement("div");
      v.className = "ws-ix-view";
      v.innerHTML =
        '<div class="ws-ix-img" aria-hidden="true"><i></i><i></i></div>' +
        '<div class="ws-ix-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
        '<span class="ws-ix-seal" aria-hidden="true"></span><q class="ws-ix-quote"></q>' +
        '<div class="ws-ix-cap"><span class="ws-ix-num"></span><b class="ws-ix-name"></b><p class="ws-ix-desc"></p><a class="ws-ix-go" href="#">entra</a></div>';
      main.insertBefore(v, list);
      var imgs = v.querySelectorAll(".ws-ix-img i"),
        flip = 0,
        cur = null,
        tot = ROMAN[cards.length - 1] || String(cards.length);
      function show(li) {
        if (!li) return;
        var i = cards.indexOf(li);
        cards.forEach(function (x) {
          x.classList.toggle("is-on", x === li);
        });
        var a = one(".wg-card-title a", li),
          href = a ? a.getAttribute("href") : "#",
          img = li.style.getPropertyValue("--img") || getComputedStyle(li).getPropertyValue("--img"),
          sec = C.sections ? C.sections[li.id] : null,
          desc = one(".wg-card-desc", li),
          seal = one(".ws-card-seal", li),
          head = "";
        if (desc) {
          var c = desc.cloneNode(true),
            pl = one(".ws-places", c);
          if (pl) pl.remove();
          head = c.textContent.replace(/\s+/g, " ").trim();
        }
        if (cur !== li) {
          var nx = imgs[flip ^ 1];
          nx.style.backgroundImage = img || "none";
          nx.classList.add("on");
          imgs[flip].classList.remove("on");
          flip ^= 1;
        }
        cur = li;
        var acc = li.style.getPropertyValue("--acc");
        if (acc) v.style.setProperty("--acc", acc);
        one(".ws-ix-num", v).innerHTML = esc(ROMAN[i] || i + 1) + "<small> / " + esc(tot) + "</small>";
        one(".ws-ix-name", v).textContent = a ? a.textContent : "";
        one(".ws-ix-desc", v).textContent = head;
        one(".ws-ix-quote", v).textContent = (sec && sec.quote) || "";
        one(".ws-ix-seal", v).innerHTML = seal ? seal.innerHTML : "";
        var go = one(".ws-ix-go", v);
        go.setAttribute("href", href);
        go.innerHTML = "entra <span>" + esc(a ? a.textContent : "") + "</span>";
      }
      cards.forEach(function (li, i) {
        li.setAttribute("data-ix", ROMAN[i] || String(i + 1));
        li.addEventListener("mouseenter", function () {
          show(li);
        });
        li.addEventListener("focusin", function () {
          show(li);
        });
        li.addEventListener("click", function (e) {
          if (e.target.closest && e.target.closest("a")) return;
          var a = one(".wg-card-title a", li);
          if (a) location.href = a.href;
        });
      });
      list._wsRefresh = function () {
        show(cur);
      };
      show(
        cards.filter(function (x) {
          return x.classList.contains("on");
        })[0] || cards[0],
      );
    });
  }

  /* messaggi di gioco: via gli a capo iniziali, cosi' il capolettera miniato prende la prima lettera */
  function narrTrim() {
    [].slice.call(d.querySelectorAll("td.av-narr")).forEach(function (c) {
      if (c.getAttribute("data-ws-trim")) return;
      c.setAttribute("data-ws-trim", "1");
      var n = c.firstChild;
      while (n && ((n.nodeType === 3 && !n.nodeValue.trim()) || n.nodeName === "BR")) {
        var nx = n.nextSibling;
        c.removeChild(n);
        n = nx;
      }
    });
  }

  /* testate fuori dallo schermo: animazioni in pausa */
  function watchOff() {
    if (!("IntersectionObserver" in window)) return;
    [].slice.call(d.querySelectorAll(".ws-hero, .ws-band")).forEach(function (el) {
      if (el.getAttribute("data-ws-io")) return;
      el.setAttribute("data-ws-io", "1");
      new IntersectionObserver(function (es) {
        el.classList.toggle("is-off", !(es[0] && es[0].isIntersecting));
      }).observe(el);
    });
  }

  function run(W) {
    safe(hero);
    safe(afterBoard);
    if (d.body.id === "board") {
      safe(function () {
        tagboard(W);
      });
      (W.after = W.after || []).push(function () {
        safe(function () {
          news(W);
        });
        safe(afterBoard);
      });
    } else {
      (W.after = W.after || []).push(function () {
        safe(band);
      });
    }
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);

  function boot() {
    safe(hero);
    safe(indice);
    safe(narrTrim);
    safe(watchOff);
    if (!one(".ws-grain")) d.body.insertAdjacentHTML("beforeend", '<div class="ws-grain" aria-hidden="true"></div>');
    onScroll();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  [600, 1200, 2600].forEach(function (ms) {
    setTimeout(function () {
      boot();
      safe(band);
    }, ms);
  });
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ===== CRONACHE v10 - "Il tavolo": testata con le terre, schede a schede, capitoli compatti ===== */
(function () {
  var d = document,
    html = d.documentElement,
    C = window.WG_CONFIG || {};
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
  function fold(x) {
    return String(x || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function one(s, r) {
    return (r || d).querySelector(s);
  }
  function all(s, r) {
    return [].slice.call((r || d).querySelectorAll(s));
  }
  function esc(x) {
    return String(x || "").replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {}
  }
  function clean(el) {
    if (!el) return "";
    var c = el.cloneNode(true);
    all(".ws-places", c).forEach(function (x) {
      x.remove();
    });
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function catTitle(cat) {
    var t = one(".mtitle", cat);
    return t ? t.getAttribute("data-ghost") || t.textContent : "";
  }
  function big(url) {
    /* nella testata serve la foto larga */
    return String(url || "").replace(/([?&]w=)\d+/, "$11800");
  }

  /* ---------- la testata: le terre a destra, passandoci sopra cambia la scena ---------- */
  function lands() {
    var hero = one(".ws-hero"),
      nav = hero && one("[data-ws-lands]", hero);
    if (!nav || nav.getAttribute("data-on")) return;
    var want = (C.heroLands || []).map(fold),
      groups = [];
    all(".board > li.skin_tbl").forEach(function (cat) {
      var name = catTitle(cat);
      if (want.indexOf(fold(name)) < 0) return;
      var cards = all(".big_list > li.wg-card", cat);
      if (cards.length) groups.push({ name: name.trim(), cards: cards });
    });
    if (!groups.length) return;
    nav.setAttribute("data-on", "1");
    var items = [],
      h = "";
    groups.forEach(function (g) {
      h += '<span class="ws-lands-h">' + esc(g.name) + "</span><div class=\"ws-lands-g\">";
      g.cards.forEach(function (li, i) {
        var a = one(".wg-card-title a", li);
        if (!a) return;
        var sec = (C.sections || {})[li.id] || {},
          img = sec.img || "",
          acc = sec.acc || "",
          cnt = clean(one(".wg-count", li)),
          n = (cnt.match(/\d+/) || ["0"])[0],
          k = items.length;
        items.push({
          name: a.textContent.trim(),
          href: a.getAttribute("href"),
          img: big(img),
          acc: acc,
          quote: sec.quote || "",
          desc: clean(one(".wg-card-desc", li)),
          count: cnt,
          last: clean(one(".wg-last-title", li)),
          group: g.name,
          num: (ROMAN[i] || i + 1) + " / " + (ROMAN[g.cards.length - 1] || g.cards.length),
          on: li.classList.contains("on"),
        });
        h +=
          '<a class="ws-land' +
          (li.classList.contains("on") ? " is-new" : "") +
          '" data-k="' +
          k +
          '" href="' +
          esc(a.getAttribute("href")) +
          '"' +
          (acc ? ' style="--la:' + esc(acc) + '"' : "") +
          "><i>" +
          esc(ROMAN[i] || i + 1) +
          "</i><b>" +
          esc(a.textContent.trim()) +
          "</b><em>" +
          (+n ? esc(n) : "") +
          "</em></a>";
      });
      h += "</div>";
    });
    nav.innerHTML = h;
    var layers = all(".ws-hero-bg i", hero),
      cap = one(".ws-hero-cap", hero),
      flip = 0,
      home = layers[0] ? layers[0].style.backgroundImage : "",
      cur = -1,
      t = null,
      loaded = false;
    function preload() {
      if (loaded) return;
      loaded = true;
      items.forEach(function (it) {
        if (it.img) new Image().src = it.img;
      });
    }
    function scene(bg) {
      if (!layers[1]) return;
      var nx = layers[flip ^ 1];
      nx.style.backgroundImage = bg || "none";
      nx.classList.add("on");
      layers[flip].classList.remove("on");
      flip ^= 1;
    }
    function show(k) {
      clearTimeout(t);
      if (k === cur) return;
      cur = k;
      var it = items[k];
      if (!it) return;
      all(".ws-land", nav).forEach(function (x) {
        x.classList.toggle("is-on", +x.getAttribute("data-k") === k);
      });
      scene(it.img ? 'url("' + it.img + '")' : home);
      hero.classList.add("is-land");
      if (it.acc) hero.style.setProperty("--la", it.acc);
      if (cap)
        cap.innerHTML =
          '<span class="ws-cap-k">' +
          esc(it.group) +
          " &middot; " +
          esc(it.num) +
          '</span><b class="ws-cap-name">' +
          esc(it.name) +
          "</b>" +
          (it.quote ? "<q>" + esc(it.quote) + "</q>" : "") +
          (it.desc ? "<p>" + esc(it.desc) + "</p>" : "") +
          '<span class="ws-cap-meta">' +
          esc(it.count) +
          (it.last ? " &middot; ultima: <b>" + esc(it.last) + "</b>" : "") +
          "</span>";
    }
    function back() {
      clearTimeout(t);
      t = setTimeout(function () {
        cur = -1;
        all(".ws-land", nav).forEach(function (x) {
          x.classList.remove("is-on");
        });
        hero.classList.remove("is-land");
        scene(home);
      }, 260);
    }
    nav.addEventListener("mouseover", function (e) {
      preload();
      var a = e.target.closest && e.target.closest(".ws-land");
      if (a) show(+a.getAttribute("data-k"));
    });
    nav.addEventListener("focusin", function (e) {
      preload();
      var a = e.target.closest && e.target.closest(".ws-land");
      if (a) show(+a.getAttribute("data-k"));
    });
    nav.addEventListener("mouseleave", back);
    nav.addEventListener("focusout", function (e) {
      if (!nav.contains(e.relatedTarget)) back();
    });
  }

  /* ---------- la barra in fondo alla testata: chi c'e', i numeri, il conto alla rovescia ---------- */
  function online(W) {
    var box = one("[data-ws-online]");
    if (!box || box.getAttribute("data-on")) return;
    var st = one("ul.stats");
    if (!st) return;
    box.setAttribute("data-on", "1");
    var seen = {},
      who = [];
    all("li a[href*='MID=']", st).forEach(function (a) {
      var id = ((a.getAttribute("href") || "").match(/MID=(\d+)/) || [])[1];
      if (!id || seen[id] || (a.closest && a.closest(".bottom"))) return;
      seen[id] = 1;
      who.push({ id: id, nick: a.textContent.replace(/\*/g, "").trim(), href: a.getAttribute("href") });
    });
    var leg = one("#online_legends"),
      guests = 0;
    if (leg) (leg.textContent.match(/\d+/g) || []).forEach(function (n) {
      guests += +n;
    });
    if (!who.length) {
      box.innerHTML = "<em>" + (guests ? guests + (guests === 1 ? " viandante" : " viandanti") : "nessuno, per ora") + "</em>";
      return;
    }
    box.innerHTML =
      who
        .slice(0, 7)
        .map(function (u) {
          return '<a class="ws-face wg-ava" data-user="' + esc(u.href) + '" href="' + esc(u.href) + '" title="' + esc(u.nick) + '">' + esc(u.nick.charAt(0)) + "</a>";
        })
        .join("") +
      (who.length > 7 ? "<span class=\"ws-face-more\">+" + (who.length - 7) + "</span>" : "") +
      '<span class="ws-face-n">' +
      who.length +
      (guests ? " + " + guests : "") +
      "</span>";
    if (W && W.loadAvatars) W.loadAvatars(box);
  }
  function stats(W) {
    var box = one("[data-ws-stats]");
    if (!box || box.getAttribute("data-on")) return;
    var st = one("ul.stats .bottom") || one("ul.stats");
    if (!st) return;
    var tx = st.textContent.replace(/\s+/g, " "),
      msg = (tx.match(/([\d.]+)\s+messaggi/) || [])[1],
      top = (tx.match(/([\d.]+)\s+discussioni/) || [])[1],
      usr = (tx.match(/([\d.]+)\s+utenti,/) || [])[1];
    if (!msg && !usr) return;
    box.setAttribute("data-on", "1");
    function cell(n, l) {
      return "<div><b>" + esc(n || "0") + "</b><small>" + l + "</small></div>";
    }
    box.innerHTML = cell(usr, "giocatori") + '<div class="ws-st-pg"><b>&ndash;</b><small>personaggi</small></div>' + cell(top, "discussioni") + cell(msg, "messaggi");
    if (W && W.sheetIndex)
      W.sheetIndex()
        .then(function (m) {
          var n = Object.keys(m || {}).filter(function (k) {
            return m[k] && m[k].ok;
          }).length;
          var b = one(".ws-st-pg b", box);
          if (b) b.textContent = n;
        })
        .catch(function () {});
  }
  function countdown() {
    all("[data-ws-count]").forEach(function (el) {
      var t = Date.parse(el.getAttribute("data-ws-count"));
      if (isNaN(t)) return;
      var ms = t - Date.now(),
        h = Math.floor(ms / 36e5),
        g = Math.floor(h / 24),
        s;
      if (ms <= 0) s = ms > -6 * 36e5 ? "in corso" : "concluso";
      else if (g >= 2) s = "tra " + g + " giorni";
      else if (h >= 2) s = "tra " + h + " ore";
      else s = "tra " + Math.max(1, Math.round(ms / 6e4)) + " minuti";
      el.textContent = s;
      el.classList.toggle("is-soon", ms > 0 && ms < 864e5);
    });
  }

  /* ---------- i riquadri a schede (ultime, corvi, sussurri) ---------- */
  function tabs() {
    all(".ws-tabs").forEach(function (box) {
      if (box.getAttribute("data-on")) return;
      box.setAttribute("data-on", "1");
      var btns = all(".ws-tabs-nav button", box),
        panes = all(".ws-tab", box),
        key = "ws-tab:" + (box.getAttribute("data-key") || "home");
      function pick(name, save) {
        btns.forEach(function (b) {
          var on = b.getAttribute("data-tab") === name;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        panes.forEach(function (p) {
          p.classList.toggle("is-on", p.getAttribute("data-tab") === name);
        });
        if (save)
          try {
            localStorage.setItem(key, name);
          } catch (e) {}
      }
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          pick(b.getAttribute("data-tab"), true);
        });
      });
      var start = "";
      try {
        start = localStorage.getItem(key) || "";
      } catch (e) {}
      if (
        !btns.some(function (b) {
          return b.getAttribute("data-tab") === start;
        })
      )
        start = btns[0] ? btns[0].getAttribute("data-tab") : "";
      pick(start, false);
    });
  }
  /* il numero accanto alle schede delle ultime */
  function tabCounts() {
    all(".ws-tabs-nav button[data-tab]").forEach(function (b) {
      var p = one('.ws-tab[data-tab="' + b.getAttribute("data-tab") + '"]'),
        n = p ? all(".wg-recent-item, .ws-u, .ws-whisper-list li", p).length : 0,
        em = one("em", b);
      if (!n) return;
      if (!em) {
        em = d.createElement("em");
        b.appendChild(em);
      }
      em.textContent = n;
    });
  }

  /* ---------- poche ultime: sotto, un invito con le sezioni da aprire ---------- */
  function invites() {
    var game = (C.gameCategories || []).map(fold);
    all(".ws-tab [data-ws-recent]").forEach(function (list) {
      var kind = list.getAttribute("data-ws-recent"),
        n = all(".wg-recent-item", list).length,
        box = list.nextElementSibling && list.nextElementSibling.classList.contains("ws-invite") ? list.nextElementSibling : null;
      if (!box) {
        var chips = [];
        all(".board > li.skin_tbl").forEach(function (cat) {
          var g = game.indexOf(fold(catTitle(cat))) > -1 || cat.classList.contains("wg-cat-game");
          if ((kind === "gdr") !== g) return;
          all(".big_list > li.wg-card", cat).forEach(function (li) {
            var a = one(".wg-card-title a", li),
              sec = (C.sections || {})[li.id] || {};
            if (a && chips.length < 9)
              chips.push('<a class="ws-chip" href="' + esc(a.getAttribute("href")) + '"' + (sec.acc ? ' style="--la:' + esc(sec.acc) + '"' : "") + ">" + esc(a.textContent.trim()) + "</a>");
          });
        });
        if (!chips.length) return;
        list.insertAdjacentHTML(
          "afterend",
          '<div class="ws-invite"><b>' +
            (kind === "gdr" ? "Le terre aspettano" : "La corte \u00E8 aperta") +
            "</b><p>" +
            (kind === "gdr" ? "Ogni giocata comincia da un luogo. Scegline uno e apri la prima scena." : "Presentati, prenota un volto, porta la tua scheda alla Cittadella.") +
            '</p><div class="ws-chips">' +
            chips.join("") +
            "</div></div>",
        );
        box = list.nextElementSibling;
      }
      box.hidden = n >= 4;
    });
  }

  /* ---------- homepage: capitoli compatti, accanto i numeri; le categorie corte vanno a coppie ---------- */
  function chapters() {
    if (d.body.id !== "board") return;
    var board = one(".container > ul.board") || one("ul.board");
    if (!board) return;
    if (!board.id) board.id = "ws-board";
    var cats = all(":scope > li.skin_tbl", board);
    cats.forEach(function (cat) {
      var c = one(".mback_center", cat);
      if (!c || one(".ws-ch-meta", c)) return;
      var cards = all(".big_list > li.wg-card", cat);
      if (!cards.length) return;
      var top = 0,
        rep = 0,
        fresh = 0;
      cards.forEach(function (li) {
        var n = (clean(one(".wg-count", li)).match(/\d+/g) || []).map(Number);
        top += n[0] || 0;
        rep += n[1] || 0;
        if (li.classList.contains("on")) fresh++;
      });
      c.insertAdjacentHTML(
        "beforeend",
        '<span class="ws-ch-meta"><b>' +
          cards.length +
          "</b> " +
          (cards.length === 1 ? "sezione" : "sezioni") +
          " &middot; <b>" +
          top +
          '</b> discussioni<span class="ws-ch-rep"> &middot; <b>' +
          rep +
          "</b> risposte</span>" +
          (fresh ? ' &middot; <i class="ws-ch-new">' + fresh + (fresh === 1 ? " novit&agrave;" : " novit&agrave;") + "</i>" : "") +
          '</span><button type="button" class="ws-ch-fold" aria-label="Apri o chiudi il capitolo" title="Apri o chiudi"></button>',
      );
      /* il pulsante non fa nulla da solo: il clic risale al titolo, che ForumFree usa per aprire e chiudere */
    });
    /* coppie: due categorie corte (al massimo 3 sezioni) una accanto all'altra */
    if (board.getAttribute("data-ws-pairs")) return;
    if (!cats.length || !one(".big_list > li.wg-card", cats[0])) return;
    board.setAttribute("data-ws-pairs", "1");
    var run = [];
    function flush() {
      for (var i = 0; i + 1 < run.length; i += 2) {
        run[i].classList.add("ws-half");
        run[i + 1].classList.add("ws-half");
      }
      run = [];
    }
    cats.forEach(function (cat) {
      var n = all(".big_list > li.wg-card", cat).length;
      if (n && n <= 3) run.push(cat);
      else flush();
    });
    flush();
  }

  /* il pulsante "entra nel regno" scende alle sezioni */
  function cue() {
    var a = one(".ws-hero a[href='#ws-board']");
    if (!a || a.getAttribute("data-on")) return;
    a.setAttribute("data-on", "1");
    a.addEventListener("click", function (e) {
      var b = one("#ws-board");
      if (!b) return;
      e.preventDefault();
      var y = b.getBoundingClientRect().top + (window.scrollY || 0) - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  }
  function noTitle() {
    var h = one(".ws-hero");
    if (h && h.getAttribute("data-title") === "no") html.classList.add("ws-hero-notitle");
  }

  function run(W) {
    if (d.body.id !== "board") return;
    (W.after = W.after || []).push(function () {
      safe(chapters);
      safe(lands);
      safe(function () {
        online(W);
      });
      safe(function () {
        stats(W);
      });
      setTimeout(function () {
        safe(tabCounts);
        safe(invites);
      }, 400);
    });
    setTimeout(function () {
      safe(function () {
        online(W);
      });
      safe(function () {
        stats(W);
      });
      safe(tabCounts);
      safe(invites);
    }, 1500);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);

  function boot() {
    if (d.body.id !== "board") return;
    safe(noTitle);
    safe(tabs);
    safe(countdown);
    safe(cue);
    safe(chapters);
    safe(lands);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  [700, 1600, 3000].forEach(function (ms) {
    setTimeout(boot, ms);
  });
  setInterval(function () {
    safe(countdown);
  }, 60000);
})();

/* ===== CRONACHE - le regioni: geografia e storia mostrate in testa alle sezioni di gioco =====
   Una voce per sezione (f + numero della sezione). casate: i nomi come nel Registro delle casate. */
window.WS_REGIONS = {
  f65112857: {
    nome: "Il Nord",
    clima: "Estati brevi e fresche, inverni lunghi e feroci. La neve può cadere anche d'estate.",
    capitale: "Grande Inverno",
    luoghi: "Grande Inverno, Porto Bianco, Moat Cailin, il Bosco dei Lupi, l'Isola degli Orsi",
    casate: ["Stark"],
    geo: "Il più vasto dei Sette Regni, grande quanto tutti gli altri messi insieme e popolato meno di ciascuno. Foreste di pini e di alberi diga, brughiere, paludi, colline e montagne si stendono dalla Barriera fino all'Incollatura, la striscia di paludi che lo separa dal sud e che si attraversa solo passando sotto le torri di Moat Cailin. Sulla costa orientale sorge Porto Bianco, l'unica vera città; a ovest l'Isola degli Orsi e le coste rocciose del Mare del Tramonto.",
    storia: "Qui i Primi Uomini resistettero più a lungo agli Andali, e qui gli antichi dei sono ancora pregati nei boschi sacri. Per millenni il Nord ebbe i suoi re, gli Stark di Grande Inverno, che sconfissero rivali come i Bolton e i Re delle Paludi. Davanti ai draghi di Aegon, Torrhen Stark scelse di inginocchiarsi piuttosto che veder bruciare il suo esercito, e da allora fu chiamato il Re che si Inginocchiò.",
  },
  f65112858: {
    nome: "Le Isole di Ferro",
    clima: "Venti gelidi, piogge continue, mari grigi e tempeste improvvise.",
    capitale: "Pyke",
    luoghi: "Pyke, Harlaw, Grande Wyk, Vecchia Wyk, Orkmont",
    casate: ["Greyjoy"],
    geo: "Un arcipelago di isole rocciose al largo della costa occidentale, nella Baia di Ferro. Poca terra coltivabile, molta pietra, miniere di ferro e stagno, e porti da cui partono le navi lunghe. Le isole maggiori sono Pyke, Harlaw, Grande Wyk, Vecchia Wyk, Orkmont, Blacktyde e Saltcliffe; il castello di Pyke sorge su faraglioni uniti da ponti di corda.",
    storia: "Gli uomini di ferro vissero per secoli di razzie sulle coste di tutto l'Occidente, seguendo l'Antica Via: si prende ciò che si vuole con la forza, e chi paga in oro è disprezzato. Sotto i re della casata Hoare conquistarono le Terre dei Fiumi e costruirono Harrenhal, ma il fuoco di Aegon distrusse la fortezza e la loro stirpe. Da allora le Isole sono guidate dai Greyjoy e restano la parte più indocile del regno.",
  },
  f65123229: {
    nome: "Le Terre dei Fiumi",
    clima: "Mite e umido, con nebbie mattutine lungo i fiumi e piene in primavera.",
    capitale: "Delta delle Acque",
    luoghi: "Delta delle Acque, Harrenhal, le Torri Gemelle, l'Occhio degli Dei, il Tridente",
    casate: ["Tully"],
    geo: "Il cuore verde di Westeros, attraversato dai tre rami del Tridente che si uniscono prima di sfociare nella Baia dei Granchi. Campi, frutteti, boschi e villaggi, guadi e ponti contesi. Al centro si apre il grande lago dell'Occhio degli Dei, sulla cui riva si alzano le torri fuse di Harrenhal; a nord le Torri Gemelle sorvegliano l'unico ponte sul Forca Verde.",
    storia: "Senza confini naturali da difendere, le Terre dei Fiumi sono sempre state conquistate da qualcuno: dalle Terre della Tempesta, dalle Isole di Ferro, dall'Ovest. Proprio da qui partì la rovina dei re di ferro: quando Aegon sbarcò, i lord dei fiumi guidati dai Tully si ribellarono a Harren il Nero. Ogni grande guerra dei Sette Regni è passata da questi campi, e ogni guado ha la sua battaglia.",
  },
  f65123230: {
    nome: "La Valle di Arryn",
    clima: "Mite nel fondovalle, gelido e ventoso sulle vette dei Monti della Luna.",
    capitale: "Il Nido dell'Aquila",
    luoghi: "Il Nido dell'Aquila, Porto Gabbiano, le Porte della Luna, la Porta Insanguinata, le Dita",
    casate: ["Arryn"],
    geo: "Una valle fertile e riparata, chiusa su tre lati dai Monti della Luna e aperta sul mare a est, verso Porto Gabbiano e le Dita. Vi si entra da occidente per la Strada Alta, che sale fino alla Porta Insanguinata; sulle montagne vivono clan selvaggi che nessun signore ha mai domato. Il Nido dell'Aquila, in cima a una vetta, è raggiungibile soltanto a piedi o a dorso di mulo.",
    storia: "Fu la prima terra conquistata dagli Andali quando attraversarono il Mare Stretto, e i loro discendenti, gli Arryn, vi regnarono come Re della Montagna e della Valle. Nessun esercito ha mai preso il Nido dell'Aquila con la forza: il re Ronnel Arryn lo consegnò ai Targaryen soltanto quando vide un drago posarsi nel suo cortile.",
  },
  f65123231: {
    nome: "Le Terre dell'Ovest",
    clima: "Temperato, con piogge portate dal Mare del Tramonto e inverni miti sulla costa.",
    capitale: "Castel Granito",
    luoghi: "Castel Granito, Lannisport, il Dente d'Oro, Castamere",
    casate: ["Lannister"],
    geo: "Colline, valli e montagne affacciate sul Mare del Tramonto, scavate da miniere d'oro e d'argento che sono la fortuna della regione. Castel Granito è ricavato dentro un'immensa roccia sopra il porto di Lannisport, la città più ricca dopo Approdo del Re e Vecchia Città. A est il Dente d'Oro sorveglia il passo verso le Terre dei Fiumi.",
    storia: "I Re della Roccia governarono l'Ovest per millenni, arricchendosi con l'oro delle colline. Loren Lannister si alleò con i Gardener contro Aegon e perse nel Campo di Fuoco, l'unica battaglia in cui tutti e tre i draghi combatterono insieme; si arrese e restò signore delle sue terre. Da allora l'oro dell'Ovest ha pesato su ogni decisione della Corona.",
  },
  f65123232: {
    nome: "Le Terre della Corona",
    clima: "Mite, con estati afose e la nebbia che sale dalla Baia delle Acque Nere.",
    capitale: "Approdo del Re",
    luoghi: "Approdo del Re, Roccia del Drago, Driftmark, Valle Oscura, Rosby",
    casate: ["Targaryen"],
    geo: "I domini diretti del re, intorno alla Baia delle Acque Nere: colline e boschi, la foce del fiume Acque Nere e la grande città di Approdo del Re, con le sue tre colline, la Fortezza Rossa, il Grande Tempio e i vicoli del Fondo delle Pulci. Al largo, nella baia dei Relitti, si alzano le isole di Roccia del Drago e di Driftmark; sulla costa, cittadine come Valle Oscura e Rosby.",
    storia: "Quando Aegon sbarcò, qui non c'era che un villaggio di pescatori. Sul colle dove piantò lo stendardo nacque la città, e attorno alla città le terre della Corona, ricavate da quelle delle Terre dei Fiumi e della Tempesta. Ad Approdo del Re si decidono le sorti dei Sette Regni: in sala del trono, nel Concilio ristretto, nei corridoi e nelle camere da letto.",
  },
  f65123233: {
    nome: "L'Altopiano",
    clima: "Il più dolce di Westeros: estati lunghe e calde, inverni brevi e gentili.",
    capitale: "Alto Giardino",
    luoghi: "Alto Giardino, Vecchia Città, la Cittadella, l'Arbor, il Mander",
    casate: ["Tyrell"],
    geo: "Una distesa di campi, frutteti, vigne e fiumi lenti, la terra più fertile e popolosa del continente. Il fiume Mander la attraversa fino al mare; sulla sua riva sorge Alto Giardino, con i suoi giardini e i suoi tornei. A sud-ovest Vecchia Città, la città più antica dei Sette Regni, con la Cittadella dei maestri e il faro di Alta Torre; al largo, le isole dell'Arbor e i loro vini.",
    storia: "Qui regnarono per secoli i Gardener, re cavallereschi che fecero dell'Altopiano la patria delle canzoni e dei tornei. L'ultimo di loro morì nel Campo di Fuoco, e il suo attendente Harlen Tyrell consegnò Alto Giardino ad Aegon senza combattere. Le grandi famiglie dell'Altopiano, più antiche dei Tyrell, non lo hanno mai dimenticato del tutto.",
  },
  f65123234: {
    nome: "Le Terre della Tempesta",
    clima: "Burrasche dal Mare Stretto, piogge torrenziali, venti che piegano gli alberi.",
    capitale: "Capo Tempesta",
    luoghi: "Capo Tempesta, Tarth, il Bosco della Pioggia, le Marche dorniane",
    casate: ["Baratheon"],
    geo: "Coste frastagliate sulla Baia dei Naufragi, le foreste umide del Bosco della Pioggia, montagne a sud e le Marche dorniane, terra di confine e di guerre continue con Dorne. Al largo l'isola di Tarth, chiamata l'Isola di Zaffiro per il colore del mare. Capo Tempesta, con le sue mura spesse e lisce, è la fortezza che nessuna tempesta ha mai abbattuto.",
    storia: "I Re della Tempesta, discendenti di Durran Flagello degli Dei, regnarono qui per migliaia di anni e arrivarono a dominare le Terre dei Fiumi. L'ultimo, Argilac l'Arrogante, cadde contro Orys Baratheon, che ne sposò la figlia e ne prese lo stemma. Le Marche sono rimaste per secoli la spada del regno contro Dorne.",
  },
  f65123235: {
    nome: "Dorne",
    clima: "Caldo e secco: deserti di sabbia rossa e bianca, oasi e coste soleggiate.",
    capitale: "Lancia del Sole",
    luoghi: "Lancia del Sole, i Giardini dell'Acqua, il Sangueverde, il Passo del Principe, la Strada delle Ossa",
    casate: ["Martell"],
    geo: "L'estremo sud di Westeros, chiuso a nord dalle Montagne Rosse e attraversato da pochi fiumi preziosi, come il Sangueverde, lungo i quali si concentrano campi e città. Il resto è deserto, montagna e costa. Lancia del Sole guarda il mare dall'estremità orientale; poco lontano, i Giardini dell'Acqua con le loro vasche e fontane. Per entrare dal nord si passa per il Passo del Principe o per la Strada delle Ossa.",
    storia: "Quando la principessa Nymeria arrivò dal Rhoyne con diecimila navi, il suo popolo si mescolò con i dorniani e cambiò per sempre Dorne: leggi diverse, eredità anche alle figlie, costumi più liberi. Dorne respinse i draghi di Aegon con una guerra di imboscate e restò indipendente per quasi due secoli. Entrò nei Sette Regni con un matrimonio, e ancora oggi i suoi sovrani si chiamano principi.",
  },
  f65123236: {
    nome: "Oltre la Barriera",
    clima: "Gelo, neve e notti lunghissime. D'inverno il freddo uccide più della guerra.",
    capitale: "Nessuna: il popolo libero non ha re, se non quelli che si sceglie",
    luoghi: "Castello Nero, la Foresta Stregata, il Pugno dei Primi Uomini, i Denti di Ghiaccio",
    casate: [],
    geo: "Al di là della Barriera, alta settecento piedi e lunga cento leghe, comincia la Foresta Stregata, che si spinge a nord fino ai Denti di Ghiaccio e alle terre dei ghiacci perenni. Ci sono fiumi gelati, valli nascoste, il Pugno dei Primi Uomini, villaggi di caverne e di capanne. Lungo la Barriera i Guardiani della notte presidiano i castelli rimasti, con Castello Nero al centro.",
    storia: "La Barriera fu innalzata, si dice, da Brandon il Costruttore dopo la Lunga Notte, per difendere gli uomini da ciò che veniva dal nord. I Guardiani della notte giurano di difenderla per tutta la vita. Al di là vive il popolo libero, che i Sette Regni chiamano bruti: clan che non si inchinano a nessuno e che di tanto in tanto si uniscono sotto un Re oltre la Barriera per tentare di passare a sud.",
  },
  f65123237: {
    nome: "Oltre il Mare Stretto",
    clima: "Da quello mite delle Città Libere a quello torrido del Mare Dothraki e della Baia degli Schiavisti.",
    capitale: "Nessuna: ogni città fa storia a sé",
    luoghi: "Braavos, Pentos, Volantis, Lys, il Mare Dothraki, Valyria",
    casate: [],
    geo: "Il continente di Essos, a est di Westeros. Sulla costa occidentale le nove Città Libere: Braavos sulla sua laguna, Pentos, Myr, Lys, Tyrosh, Volantis, Norvos, Qohor e Lorath, ciascuna con i suoi costumi, i suoi dèi e i suoi commerci. Più all'interno le praterie sconfinate dei dothraki, a sud la penisola fumante dove sorgeva Valyria, e ancora oltre le città ghiscari della Baia degli Schiavisti.",
    storia: "Le Città Libere nacquero come colonie e alleate di Valyria; quando la Libera Fortezza fu distrutta dal Disastro, rimasero sole e cominciarono a farsi la guerra. Oggi sono potenze di mercanti, banchieri e mercenari: la Banca di Ferro di Braavos presta oro ai re, e le compagnie di ventura combattono per chi paga meglio. Per molti esuli di Westeros, l'altra sponda del Mare Stretto è l'unica salvezza.",
  },
};

/* ===== CRONACHE v12 - "La biblioteca": il Manuale come libro, il Registro delle casate, le regioni ===== */
(function () {
  var d = document,
    C = window.WG_CONFIG || {},
    REG = window.WS_REGIONS || {};
  var MAN = String(C.manualSection || "65112848"),
    CAS = String(C.housesSection || "65112854");
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(x) {
    return String(x || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/[’']/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }
  function one(s, r) {
    return (r || d).querySelector(s);
  }
  function all(s, r) {
    return [].slice.call((r || d).querySelectorAll(s));
  }
  function esc(x) {
    return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("[ws v12]", e);
    }
  }
  function bodyHas(c) {
    return d.body.classList.contains(c);
  }
  function sectionId() {
    var m = d.body.className.match(/\bf(\d+)\b/);
    return m ? m[1] : "";
  }
  function photo(id, w) {
    if (!id) return "";
    if (/^https?:/.test(id)) return id;
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1600) + "&q=60&auto=format&fit=crop&sat=-100";
  }
  function roman(n) {
    return ROMAN[n - 1] || String(n);
  }
  function romanVal(r) {
    var i = ROMAN.indexOf(String(r || "").toUpperCase());
    return i < 0 ? 0 : i + 1;
  }
  var store = {
    get: function (k, max) {
      try {
        var o = JSON.parse(localStorage.getItem("wsl:" + k) || "null");
        if (o && Date.now() - o.t < (max || 18e5)) return o.v;
      } catch (e) {}
      return null;
    },
    set: function (k, v) {
      try {
        localStorage.setItem("wsl:" + k, JSON.stringify({ t: Date.now(), v: v }));
      } catch (e) {}
    },
    drop: function (k) {
      try {
        localStorage.removeItem("wsl:" + k);
      } catch (e) {}
    },
  };
  function getDoc(url) {
    return fetch(url, { credentials: "same-origin" })
      .then(function (r) {
        return r.arrayBuffer();
      })
      .then(function (buf) {
        var html;
        try {
          html = new TextDecoder(d.characterSet || "windows-1252").decode(buf);
        } catch (e) {
          html = new TextDecoder("utf-8").decode(buf);
        }
        return new DOMParser().parseFromString(html, "text/html");
      });
  }

  /* ---------- dal messaggio alle righe: il grassetto resta [b]...[/b], i blocchi di codice restano interi ---------- */
  function isCode(n) {
    if (n.nodeType !== 1) return false;
    var c = " " + (n.className || "") + " ";
    return n.nodeName === "PRE" || /\scode\s|\scodebox\s|\scode_box\s/.test(c);
  }
  function isCodeTop(n) {
    return n.nodeType === 1 && /\bcode_top\b|\bcodetop\b/.test(n.className || "");
  }
  /* le faccine di ForumFree (per esempio "X)") tornano testo: nel Manuale non servono */
  function imgText(c) {
    var alt = c.getAttribute("alt") || "";
    if (alt && alt.length <= 4) return alt;
    return "";
  }
  function postBlocks(el) {
    var out = [],
      cur = "";
    function push() {
      out.push({ t: "line", v: cur });
      cur = "";
    }
    function inline(n) {
      var s = "";
      Array.from(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) s += c.nodeValue;
        else if (c.nodeName === "BR") s += "\n";
        else if (c.nodeName === "B" || c.nodeName === "STRONG") s += "[b]" + inline(c) + "[/b]";
        else if (c.nodeName === "I" || c.nodeName === "EM") s += "[i]" + inline(c) + "[/i]";
        else if (c.nodeName === "A") s += "[url=" + (c.getAttribute("href") || "") + "]" + c.textContent + "[/url]";
        else if (c.nodeName === "IMG") s += imgText(c);
        else if (c.nodeType === 1) s += inline(c);
      });
      return s;
    }
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (c.nodeName === "BR") push();
        else if (isCodeTop(c)) return;
        else if (isCode(c)) {
          if (cur.trim()) push();
          cur = "";
          out.push({ t: "code", v: (c.innerText || c.textContent || "").replace(/ /g, " ").replace(/\r/g, "") });
        } else if (c.nodeName === "B" || c.nodeName === "STRONG") cur += "[b]" + inline(c) + "[/b]";
        else if (c.nodeName === "I" || c.nodeName === "EM") cur += "[i]" + inline(c) + "[/i]";
        else if (c.nodeName === "A") cur += "[url=" + (c.getAttribute("href") || "") + "]" + c.textContent + "[/url]";
        else if (c.nodeName === "IMG") cur += imgText(c);
        else if (c.nodeName === "P" || c.nodeName === "DIV" || c.nodeName === "LI" || c.nodeName === "BLOCKQUOTE") {
          walk(c);
          push();
        } else if (c.nodeType === 1 && c.nodeName !== "SCRIPT" && c.nodeName !== "STYLE") walk(c);
      });
    }
    walk(el);
    push();
    /* il testo puo' contenere i tag scritti a mano (BBCode non convertito) */
    var res = [];
    out.forEach(function (b) {
      if (b.t === "code") return res.push(b);
      String(b.v)
        .split("\n")
        .forEach(function (l) {
          res.push({ t: "line", v: l.replace(/ /g, " ").replace(/\s+$/, "") });
        });
    });
    /* [code]...[/code] lasciati come testo */
    var fin = [],
      inCode = null;
    res.forEach(function (b) {
      if (b.t === "code") return fin.push(b);
      var l = b.v;
      if (inCode !== null) {
        var e = l.indexOf("[/code]");
        if (e > -1) {
          inCode.push(l.slice(0, e));
          fin.push({ t: "code", v: inCode.join("\n") });
          inCode = null;
        } else inCode.push(l);
        return;
      }
      var s = l.indexOf("[code]");
      if (s > -1) {
        var rest = l.slice(s + 6),
          e2 = rest.indexOf("[/code]");
        if (s > 0) fin.push({ t: "line", v: l.slice(0, s) });
        if (e2 > -1) fin.push({ t: "code", v: rest.slice(0, e2) });
        else inCode = [rest];
        return;
      }
      fin.push(b);
    });
    if (inCode) fin.push({ t: "code", v: inCode.join("\n") });
    return fin;
  }
  /* testo in linea: [b], [i], [url] -> html sicuro */
  function inl(s) {
    var h = esc(s);
    h = h.replace(/\[b\]([\s\S]*?)\[\/b\]/g, "<b>$1</b>").replace(/\[i\]([\s\S]*?)\[\/i\]/g, "<i>$1</i>");
    h = h.replace(/\[url=([^\]]*)\]([\s\S]*?)\[\/url\]/g, function (m, u, t) {
      u = u.replace(/&#38;/g, "&");
      if (!/^(https?:|\/|#|\?)/.test(u)) return t;
      return '<a href="' + esc(u) + '">' + t + "</a>";
    });
    h = h.replace(/«([^»]*)»/g, '<q class="ws-q">$1</q>');
    return h;
  }
  function headOf(l) {
    var m = String(l).match(/^\s*\[b\]([^\[]+)\[\/b\]\s*$/);
    return m ? m[1].trim() : "";
  }

  /* ---------- il testo di un capitolo: parti, schede, elenchi, tabelle, note, esempi, modelli ---------- */
  function parseParts(blocks) {
    var parts = [],
      cur = null,
      intro = [];
    blocks.forEach(function (b) {
      if (b.t === "line") {
        var h = headOf(b.v);
        if (h) {
          cur = { title: h, items: [] };
          parts.push(cur);
          return;
        }
        if (/^\s*(Titolo|Descrizione)\s*:/.test(b.v) && !cur) return;
        if (/^\s*---\s*$/.test(b.v)) return;
      }
      (cur ? cur.items : intro).push(b);
    });
    if (intro.some(function (b) {
      return b.t === "code" || String(b.v).trim();
    }))
      parts.unshift({ title: "", items: intro });
    return parts;
  }
  function renderItems(items) {
    var h = "",
      i = 0;
    function run(re) {
      var arr = [];
      while (i < items.length && items[i].t === "line" && re.test(items[i].v)) {
        arr.push(items[i].v);
        i++;
      }
      return arr;
    }
    while (i < items.length) {
      var b = items[i];
      if (b.t === "code") {
        h +=
          '<div class="ws-cx-code"><div class="ws-cx-code-h"><span>Modello da copiare</span><button type="button" class="ws-cx-copy">Copia</button></div><pre>' +
          esc(b.v.replace(/^\n+|\n+$/g, "")) +
          "</pre></div>";
        i++;
        continue;
      }
      var l = b.v;
      if (!l.trim()) {
        i++;
        continue;
      }
      if (/^\s*-\s+\[b\]/.test(l)) {
        var cards = run(/^\s*-\s+\[b\]/);
        h +=
          '<div class="ws-cx-cards' +
          (cards.length > 6 ? " is-many" : "") +
          '">' +
          cards
            .map(function (c) {
              var m = c.replace(/^\s*-\s+/, "").match(/^\[b\]([\s\S]*?)\[\/b\]\s*:?\s*([\s\S]*)$/) || ["", c, ""],
                txt = m[2],
                sp = "";
              var k = txt.search(/\s*Specialità:\s*/);
              if (k > -1) {
                sp = txt.slice(k).replace(/^\s*Specialità:\s*/, "").replace(/\.\s*$/, "");
                txt = txt.slice(0, k);
              }
              var req = "";
              var r = txt.match(/^\s*\(([^)]*)\)\s*/);
              if (r) {
                req = r[1];
                txt = txt.slice(r[0].length);
              }
              txt = txt.replace(/^[a-zà-ù]/, function (x) {
                return x.toUpperCase();
              });
              return (
                '<div class="ws-cx-card"><b>' +
                inl(m[1]) +
                "</b>" +
                (req ? '<small class="ws-cx-req">' + inl(req) + "</small>" : "") +
                "<p>" +
                inl(txt) +
                "</p>" +
                (sp
                  ? '<div class="ws-cx-chips">' +
                    sp
                      .split(/\s*,\s*/)
                      .map(function (x) {
                        return "<i>" + esc(x) + "</i>";
                      })
                      .join("") +
                    "</div>"
                  : "") +
                "</div>"
              );
            })
            .join("") +
          "</div>";
        continue;
      }
      if (/^\s*\*\s+/.test(l)) {
        var li = run(/^\s*\*\s+/);
        h +=
          '<ul class="ws-cx-list">' +
          li
            .map(function (x) {
              return "<li>" + inl(x.replace(/^\s*\*\s+/, "")) + "</li>";
            })
            .join("") +
          "</ul>";
        continue;
      }
      if (/^\s*\|.*\|\s*$/.test(l)) {
        var rows = run(/^\s*\|.*\|\s*$/).map(function (x) {
          return x
            .trim()
            .replace(/^\||\|$/g, "")
            .split("|")
            .map(function (c) {
              return c.trim();
            });
        });
        h +=
          '<div class="ws-cx-table"><table><thead><tr>' +
          rows[0]
            .map(function (c) {
              return "<th>" + inl(c) + "</th>";
            })
            .join("") +
          "</tr></thead><tbody>" +
          rows
            .slice(1)
            .map(function (r) {
              return (
                "<tr>" +
                r
                  .map(function (c, j) {
                    return "<td" + (j === 0 ? ' class="is-k"' : "") + ">" + inl(c) + "</td>";
                  })
                  .join("") +
                "</tr>"
              );
            })
            .join("") +
          "</tbody></table></div>";
        continue;
      }
      if (/^\s*(>|&gt;)\s*/.test(l)) {
        h += '<aside class="ws-cx-note">' + inl(l.replace(/^\s*(>|&gt;)\s*/, "")) + "</aside>";
        i++;
        continue;
      }
      if (/^\s*Esempio\s*:/.test(l)) {
        h += '<aside class="ws-cx-ex"><span>Esempio</span><p>' + inl(l.replace(/^\s*Esempio\s*:\s*/, "")) + "</p></aside>";
        i++;
        continue;
      }
      h += "<p>" + inl(l) + "</p>";
      i++;
    }
    return h;
  }
  function wordsOf(parts) {
    var n = 0;
    parts.forEach(function (p) {
      p.items.forEach(function (b) {
        n += String(b.v || "").split(/\s+/).length;
      });
    });
    return n;
  }

  /* ---------- il Manuale: i capitoli sono le discussioni con descrizione "Capitolo ..." ---------- */
  function chaptersFrom(doc) {
    var out = [];
    all(".bb h3.web a, h3.web a", doc).forEach(function (a) {
      var row = a.closest("li") || a.parentNode.parentNode,
        de = row ? one("h4.desc, .desc", row) : null,
        desc = de ? de.textContent.trim() : "",
        m = desc.match(/^\s*Capitolo\s+([IVXL]+)\s*[·\-–:.]?\s*(.*)$/i),
        t = ((a.getAttribute("href") || "").match(/[?&]t=(\d+)/) || [])[1];
      if (!m || !t) return;
      if (out.some(function (c) {
        return c.t === t;
      }))
        return;
      out.push({ t: t, n: romanVal(m[1]), title: a.textContent.trim(), sub: m[2].trim() });
    });
    out.sort(function (a, b) {
      return a.n - b.n;
    });
    return out;
  }
  function chapterImg(n) {
    var m = C.manualImg || {};
    return photo(m[roman(n)] || m[n] || "", 1600);
  }
  function loadChapters() {
    var c = store.get("ws-manual", 6e5);
    if (c && c.length) return Promise.resolve(c);
    return getDoc("/?f=" + MAN).then(function (doc) {
      var list = chaptersFrom(doc);
      if (list.length) store.set("ws-manual", list);
      return list;
    });
  }
  function stripHtml(list, curT) {
    return (
      '<nav class="ws-cx-strip" aria-label="Capitoli del Manuale"><button type="button" class="ws-cx-arrow is-prev" aria-label="Capitoli precedenti"></button><div class="ws-cx-track">' +
      list
        .map(function (c) {
          return (
            '<a class="ws-cx-ch' +
            (c.t === curT ? " is-on" : "") +
            '" href="/?t=' +
            c.t +
            '" style="--img:url(&quot;' +
            esc(chapterImg(c.n).replace("w=1600", "w=600")) +
            '&quot;)"><i>' +
            roman(c.n) +
            "</i><b>" +
            esc(c.title) +
            "</b><small>" +
            esc(c.sub) +
            "</small></a>"
          );
        })
        .join("") +
      '</div><button type="button" class="ws-cx-arrow is-next" aria-label="Capitoli successivi"></button></nav>'
    );
  }
  function wireStrip(root) {
    var tr = one(".ws-cx-track", root);
    if (!tr) return;
    all(".ws-cx-arrow", root).forEach(function (b) {
      b.addEventListener("click", function () {
        tr.scrollBy({ left: (b.classList.contains("is-next") ? 1 : -1) * tr.clientWidth * 0.8, behavior: "smooth" });
      });
    });
    var on = one(".ws-cx-ch.is-on", tr);
    if (on) tr.scrollLeft = Math.max(0, on.offsetLeft - tr.clientWidth / 2 + on.clientWidth / 2);
    /* trascinare con il mouse */
    var down = false,
      sx = 0,
      sl = 0,
      moved = false;
    tr.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      sx = e.clientX;
      sl = tr.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 5) moved = true;
      tr.scrollLeft = sl - dx;
    });
    window.addEventListener("pointerup", function () {
      down = false;
    });
    tr.addEventListener(
      "click",
      function (e) {
        if (moved) {
          e.preventDefault();
          moved = false;
        }
      },
      true,
    );
  }
  /* indice nella sezione del Manuale */
  function manualIndex() {
    if (d.body.id !== "forum" || sectionId() !== MAN || one(".ws-cx-index")) return;
    var list = chaptersFrom(d);
    if (!list.length) return;
    store.set("ws-manual", list);
    var box = d.createElement("section");
    box.className = "ws-cx-index";
    box.innerHTML =
      '<div class="ws-cx-index-h"><span class="ws-cx-k">Il Manuale &middot; ' +
      list.length +
      (list.length === 1 ? " capitolo" : " capitoli") +
      "</span><h2>Si legge prima di giurare</h2><p>Sfoglia i capitoli o trascinali: ognuno si apre come una pagina, con l'indice che ti segue.</p></div>" +
      stripHtml(list, "");
    var anchor = one(".container > .navsub.top") || one(".container > .forum");
    if (!anchor) return;
    anchor.parentNode.insertBefore(box, anchor);
    wireStrip(box);
  }
  /* il capitolo: la pagina del libro */
  function manualChapter() {
    if (d.body.id !== "topic" || !bodyHas("f" + MAN) || one(".ws-cx")) return;
    var post = one(".topic li.post"),
      body = post && one("td.right .color", post);
    if (!body) return;
    var t = (d.body.className.match(/\bt(\d+)\b/) || [])[1];
    var hdesc = one(".ws-band .wg-sec-text p, .ws-band .mdesc, .topic .mdesc, .ws-band-sub");
    var descTxt = "";
    all(".ws-band *, .topic > table.mback *").some(function (n) {
      var m = n.childElementCount === 0 && (n.textContent || "").match(/^\s*Capitolo\s+([IVXL]+)\s*[·\-–:.]?\s*(.*)$/i);
      if (m) descTxt = n.textContent.trim();
      return !!m;
    });
    var mm = descTxt.match(/^\s*Capitolo\s+([IVXL]+)\s*[·\-–:.]?\s*(.*)$/i);
    if (!mm) return;
    var n = romanVal(mm[1]),
      sub = mm[2],
      titleEl = one(".ws-band h1, .ws-band .wg-sec-text h2, .topic .mtitle, h1.ws-band-title"),
      title = titleEl ? titleEl.textContent.trim() : d.title.split(" - ")[0];
    var parts = parseParts(postBlocks(body));
    if (!parts.length) return;
    var words = wordsOf(parts),
      mins = Math.max(1, Math.round(words / 200)),
      img = chapterImg(n);
    var numbered = 0;
    var h =
      '<div class="ws-cx" data-n="' +
      n +
      '">' +
      '<div class="ws-cx-strip-slot"></div>' +
      '<header class="ws-cx-hero"' +
      (img ? ' style="--img:url(&quot;' + esc(img) + '&quot;)"' : "") +
      '><div class="ws-cx-hero-in"><span class="ws-cx-k">Il Manuale &middot; Capitolo ' +
      roman(n) +
      '<em class="ws-cx-of"></em></span><h1>' +
      esc(title) +
      "</h1><p>" +
      esc(sub) +
      '</p><small>' +
      parts.filter(function (p) {
        return p.title;
      }).length +
      " parti &middot; " +
      mins +
      ' min di lettura</small></div><div class="ws-cx-initial" aria-hidden="true">' +
      esc((title.replace(/^(il|lo|la|i|gli|le|l')\s*/i, "").charAt(0) || "M").toUpperCase()) +
      '</div></header><div class="ws-cx-body"><aside class="ws-cx-toc"><span class="ws-cx-k">In questo capitolo</span><ol>' +
      parts
        .map(function (p, i) {
          if (!p.title) return "";
          numbered++;
          return '<li><a href="#ws-cx-' + i + '"><i>' + ("0" + numbered).slice(-2) + "</i>" + esc(p.title) + "</a></li>";
        })
        .join("") +
      '</ol></aside><div class="ws-cx-parts">';
    numbered = 0;
    parts.forEach(function (p, i) {
      if (p.title) numbered++;
      h +=
        '<section class="ws-cx-part' +
        (p.title ? "" : " is-intro") +
        '" id="ws-cx-' +
        i +
        '">' +
        (p.title ? '<h2><i>&sect; ' + ("0" + numbered).slice(-2) + "</i>" + esc(p.title) + "</h2>" : "") +
        renderItems(p.items) +
        "</section>";
    });
    h += '</div></div><footer class="ws-cx-foot"></footer></div>';
    var wrap = d.createElement("div");
    wrap.innerHTML = h;
    var cx = wrap.firstChild;
    var table = one(":scope > table", post);
    post.classList.add("ws-cx-post");
    if (table) post.insertBefore(cx, table);
    else post.appendChild(cx);
    d.body.classList.add("ws-cx-on");
    /* il primo paragrafo di ogni parte con il capolettera */
    all(".ws-cx-part > p:first-of-type", cx).forEach(function (p) {
      if (p.previousElementSibling && p.previousElementSibling.nodeName === "H2") p.classList.add("is-lead");
    });
    wireCopy(cx);
    tocSpy(cx);
    loadChapters()
      .then(function (list) {
        if (!list.length) return;
        var slot = one(".ws-cx-strip-slot", cx);
        slot.innerHTML = stripHtml(list, t);
        wireStrip(slot);
        var of = one(".ws-cx-of", cx);
        var last = list[list.length - 1];
        if (of && last) of.textContent = " di " + roman(last.n);
        var i = -1;
        list.forEach(function (c, k) {
          if (c.t === t) i = k;
        });
        var prev = list[i - 1],
          next = list[i + 1];
        one(".ws-cx-foot", cx).innerHTML =
          (prev
            ? '<a class="ws-cx-go is-prev" href="/?t=' + prev.t + '"><small>Capitolo ' + roman(prev.n) + "</small><b>" + esc(prev.title) + "</b></a>"
            : "<span></span>") +
          '<a class="ws-cx-go is-all" href="/?f=' +
          MAN +
          '"><small>Il Manuale</small><b>Tutti i capitoli</b></a>' +
          (next
            ? '<a class="ws-cx-go is-next" href="/?t=' + next.t + '"><small>Capitolo ' + roman(next.n) + "</small><b>" + esc(next.title) + "</b></a>"
            : "<span></span>");
      })
      .catch(function () {});
  }
  function wireCopy(root) {
    all(".ws-cx-copy", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var pre = one("pre", b.closest(".ws-cx-code"));
        var txt = pre ? pre.textContent : "";
        var done = function () {
          b.textContent = "Copiato";
          b.classList.add("is-done");
          setTimeout(function () {
            b.textContent = "Copia";
            b.classList.remove("is-done");
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () {});
        else {
          var r = d.createRange();
          r.selectNodeContents(pre);
          var s = window.getSelection();
          s.removeAllRanges();
          s.addRange(r);
          try {
            d.execCommand("copy");
            done();
          } catch (e) {}
        }
      });
    });
  }
  function tocSpy(cx) {
    var links = all(".ws-cx-toc a", cx);
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) {
      map[a.getAttribute("href").slice(1)] = a;
      a.addEventListener("click", function (e) {
        var t = d.getElementById(a.getAttribute("href").slice(1));
        if (!t) return;
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
      });
    });
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.remove("is-on");
          });
          var a = map[e.target.id];
          if (a) a.classList.add("is-on");
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    all(".ws-cx-part[id]", cx).forEach(function (s) {
      io.observe(s);
    });
  }

  /* ---------- le casate ---------- */
  /* i cinque pilastri della casata (capitolo X), da 0 a 4 */
  var RES = [
    ["terre", "Terre"],
    ["oro", "Oro"],
    ["spade", "Spade"],
    ["voce", "Voce"],
    ["popolo", "Popolo"],
  ];
  var RMAX = 4;
  var HKEYS = {
    casata: "nome",
    regione: "regione",
    seggio: "seggio",
    signore: "signore",
    fedelta: "fedelta",
    rango: "rango",
    motto: "motto",
    stemma: "stemma",
    colori: "colori",
    simbolo: "simbolo",
    partizione: "partizione",
    possedimenti: "possedimenti",
    membri: "membri",
    terre: "terre",
    oro: "oro",
    spade: "spade",
    voce: "voce",
    popolo: "popolo",
    presa: "presa",
    tesoro: "tesoro",
    inimicizie: "inimicizie",
  };
  function parseHouse(blocks) {
    var o = { storia: [] },
      inStory = false;
    blocks.forEach(function (b) {
      if (b.t !== "line") return;
      var l = b.v,
        h = headOf(l);
      if (h) {
        inStory = /storia/i.test(h);
        return;
      }
      if (inStory) {
        if (l.trim()) o.storia.push(l.trim());
        return;
      }
      var m = l.match(/^\s*([^:]{2,24}):\s*(.*)$/);
      if (!m) return;
      var k = HKEYS[fold(m[1]).replace(/[^a-z]/g, "")];
      if (k) o[k] = m[2].trim();
    });
    if (!o.nome) return null;
    RES.forEach(function (r) {
      var n = parseInt(String(o[r[0]] || "").replace(/[^0-9-]/g, ""), 10);
      o[r[0]] = isNaN(n) ? null : n;
    });
    return o;
  }
  function housesFrom(doc) {
    var out = [];
    all(".bb h3.web a, h3.web a", doc).forEach(function (a) {
      var t = ((a.getAttribute("href") || "").match(/[?&]t=(\d+)/) || [])[1],
        ti = a.textContent.trim();
      if (!t || !/^casata\s/i.test(ti)) return;
      if (out.some(function (x) {
        return x.t === t;
      }))
        return;
      out.push({ t: t, title: ti });
    });
    return out;
  }
  var housesP = null;
  function loadHouses(force) {
    if (housesP && !force) return housesP;
    var c = !force && store.get("ws-houses", 9e5);
    if (c) return (housesP = Promise.resolve(c));
    housesP = getDoc("/?f=" + CAS)
      .then(function (doc) {
        var list = housesFrom(doc);
        return Promise.all(
          list.map(function (x) {
            return getDoc("/?t=" + x.t)
              .then(function (td) {
                var fp = one("li.post td.right .color", td) || one("li.post .color", td);
                var h = fp ? parseHouse(postBlocks(fp)) : null;
                if (h) h.t = x.t;
                return h;
              })
              .catch(function () {
                return null;
              });
          }),
        );
      })
      .then(function (arr) {
        var list = arr.filter(Boolean);
        store.set("ws-houses", list);
        return list;
      });
    return housesP;
  }
  function realmOf(h) {
    var NR = window.NR;
    var f = fold(h.regione || "");
    for (var k in REG) if (fold(REG[k].nome) === f || f.indexOf(fold(REG[k].nome).replace(/^(il|la|le|l') ?/, "")) > -1) return k;
    if (NR && NR.villageByText) {
      var v = NR.villageByText(h.regione || "");
      if (v && v.f) return "f" + v.f;
    }
    return "";
  }
  function realmColor(f) {
    var sec = (C.sections || {})[f] || {};
    return sec.acc || "#c4a467";
  }
  var RANKS = { "casata reale": 0, "grande casata": 1, "casata minore": 2, "casata dei giocatori": 3 };
  function sortHouses(a, b) {
    var ra = RANKS[fold(a.rango)] != null ? RANKS[fold(a.rango)] : 4,
      rb = RANKS[fold(b.rango)] != null ? RANKS[fold(b.rango)] : 4;
    return ra - rb || fold(a.nome).localeCompare(fold(b.nome));
  }
  /* le figure dello stemma (disegni nostri, a tratto) */
  var CHARGE = {
    lupo: '<path d="M5 3.5l3.6 5h6.8L19 3.5l.8 7.6-2.9 3.9-3 1.6L12 21l-1.9-4.4-3-1.6-2.9-3.9z"/><path d="M9.3 11.4l1.4.7M14.7 11.4l-1.4.7M11.2 17.4h1.6"/>',
    piovra: '<path d="M12 3.2c2.6 0 4.3 1.9 4.3 4.3 0 1.6-.7 2.6-1.3 3.4M12 3.2c-2.6 0-4.3 1.9-4.3 4.3 0 1.6.7 2.6 1.3 3.4"/><path d="M9 10.9c-1.6 2.8-3.4 3.8-5.6 3.6M10.4 11.4c-.8 3.6-2.2 6-4.3 7.6M12 11.6v8.6M13.6 11.4c.8 3.6 2.2 6 4.3 7.6M15 10.9c1.6 2.8 3.4 3.8 5.6 3.6"/>',
    trota: '<path d="M3 12c3-4 8-5.5 12-3l4-3v12l-4-3c-4 2.5-9 1-12-3z"/><path d="M8 11.5h.01"/>',
    falco: '<path d="M12 9.5c-1.2-2.8-4-4.6-8.5-4.2 1.4 1.4 2.2 3 2.6 4.9-1.3.1-2.4.6-3.3 1.4 2.6.3 4.7 1.2 6.3 2.8L8 20l4-2.6L16 20l-1.1-5.6c1.6-1.6 3.7-2.5 6.3-2.8-.9-.8-2-1.3-3.3-1.4.4-1.9 1.2-3.5 2.6-4.9-4.5-.4-7.3 1.4-8.5 4.2z"/>',
    leone: '<path d="M12 3.5l2 2.2 2.9-.7.6 2.9 2.7 1.3-1.3 2.7 1.3 2.7-2.7 1.3-.6 2.9-2.9-.7-2 2.2-2-2.2-2.9.7-.6-2.9-2.7-1.3 1.3-2.7-1.3-2.7 2.7-1.3.6-2.9 2.9.7z"/><path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM11 13.6h2"/>',
    cervo: '<path d="M12 21v-5.5M9.2 15.5h5.6l-.9 3.2h-3.8z"/><path d="M12 15.5L8 10.5M12 15.5l4-5M8 10.5L4.8 7.8M8 10.5V5.5M8 7.6L5.6 4.4M16 10.5l3.2-2.7M16 10.5V5.5M16 7.6l2.4-3.2"/>',
    rosa: '<path d="M12 21v-7M12 14c-4 0-6-3-6-6 2 0 4 1 5 3M12 14c4 0 6-3 6-6-2 0-4 1-5 3M9 6c0-2 1.5-3 3-3s3 1 3 3-1.5 3-3 3-3-1-3-3zM12 18c-2-1.5-4-1.5-5 0"/>',
    sole: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><path d="M4 20L20 4"/>',
    drago: '<path d="M4 18c2.5-.3 4.6-1.6 6-4 .3 1.8 1.3 3 3 3.6-.6-2.4 0-4.6 2-6.6.2 2.4 1.4 4 3.6 4.8-.2-3.2-1.5-6-4-8.2 1.6-.4 3.1-1.2 4.4-2.6-3.4-.6-6.4.2-9 2.4-.4-1.6-1.4-2.8-3-3.4.4 2.4-.2 4.6-1.8 6.6C4.6 12.6 4 15.2 4 18z"/><path d="M15.2 7.6h.01"/>',
    corona: '<path d="M3 18h18M4 18L3 7l5 4 4-6 4 6 5-4-1 11"/><path d="M8 21h8"/>',
    torre: '<path d="M7 21V9h10v12M5.5 9h13l-1-3H6.5zM6.5 6V3.5h2V5h2V3.5h3V5h2V3.5h2V6M10.5 21v-4a1.5 1.5 0 0 1 3 0v4M11 12.5h2"/>',
    spada: '<path d="M12 2.5l1.6 2.5v10h-3.2V5zM7.5 15h9M12 15v4.2M10.6 20.6a1.4 1.4 0 1 0 2.8 0 1.4 1.4 0 0 0-2.8 0"/>',
    stella: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>',
    albero: '<path d="M12 21v-6M12 15c-4.5 0-7-2.6-7-5.8 0-2.6 1.8-4.5 4-4.9C9.6 2.9 10.7 2.2 12 2.2s2.4.7 3 2.1c2.2.4 4 2.3 4 4.9 0 3.2-2.5 5.8-7 5.8zM9.5 21h5"/>',
    nave: '<path d="M3 16l2 4h14l2-4zM12 3v13M12 4.5l6 9.5h-6M12 6.5L7 14h5"/>',
    luna: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 15 7 7 0 0 1-5-15z"/>',
    ascia: '<path d="M8 21L19 6M14 4.5c2.6-.4 5 .6 6.5 2.6L17 11.8c-.7-2.3-1.7-4-3-5.1z"/>',
    chiave: '<circle cx="7.5" cy="12" r="3.5"/><path d="M11 12h10M17 12v3M20 12v2"/>',
    fiamma: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.7-5.2 3.6-8.8 1.3 1.4 1.7 2.8 1.6 4.3 1.7-1.3 2.6-3.7 2.3-7.3 3.4 2.5 6 6.4 6 11.2 0 4.2-2.8 6.8-7 6.8z"/>',
  };
  function hcolors(h) {
    var c = String(h.colori || "")
      .split(/[,;\s]+/)
      .filter(function (x) {
        return /^#?[0-9a-f]{3,6}$/i.test(x);
      })
      .map(function (x) {
        return x.charAt(0) === "#" ? x : "#" + x;
      });
    return [c[0] || "#3a2d22", c[1] || "#d8c07a", c[2] || c[1] || "#d8c07a"];
  }
  var sid = 0;
  function shield(h, size) {
    var c = hcolors(h),
      p = fold(h.partizione || ""),
      ch = CHARGE[fold(h.simbolo || "")] || "",
      id = "wsS" + ++sid,
      path = "M6 4h88v46c0 26-20 42-44 52C26 92 6 76 6 50z",
      ord = "";
    if (/troncato/.test(p)) ord = '<rect x="0" y="0" width="100" height="45" fill="' + c[0] + '"/><rect x="0" y="45" width="100" height="70" fill="' + c[1] + '" opacity=".55"/>';
    else if (/partito/.test(p)) ord = '<rect x="50" y="0" width="50" height="110" fill="' + c[1] + '" opacity=".5"/>';
    else if (/inquartato/.test(p)) ord = '<rect x="50" y="0" width="50" height="45" fill="' + c[1] + '" opacity=".5"/><rect x="0" y="45" width="50" height="70" fill="' + c[1] + '" opacity=".5"/>';
    else if (/banda/.test(p)) ord = '<path d="M-10 0L20 0 110 90 110 120z" fill="' + c[1] + '" opacity=".45"/>';
    else if (/capriolo/.test(p)) ord = '<path d="M0 82L50 36 100 82 100 100 50 54 0 100z" fill="' + c[1] + '" opacity=".45"/>';
    else if (/croce/.test(p)) ord = '<rect x="42" y="0" width="16" height="110" fill="' + c[1] + '" opacity=".45"/><rect x="0" y="34" width="100" height="16" fill="' + c[1] + '" opacity=".45"/>';
    else if (/fascia/.test(p)) ord = '<rect x="0" y="36" width="100" height="22" fill="' + c[1] + '" opacity=".45"/>';
    return (
      '<svg class="ws-shield" viewBox="0 0 100 106" width="' +
      (size || 56) +
      '" aria-hidden="true"><defs><clipPath id="' +
      id +
      '"><path d="' +
      path +
      '"/></clipPath><linearGradient id="' +
      id +
      'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs><g clip-path="url(#' +
      id +
      ')"><rect width="100" height="106" fill="' +
      c[0] +
      '"/>' +
      ord +
      (ch
        ? '<g transform="translate(22 18) scale(2.33)" fill="none" stroke="' +
          c[2] +
          '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
          ch +
          "</g>"
        : '<text x="50" y="66" text-anchor="middle" font-size="44" font-family="Cormorant Garamond,Georgia,serif" fill="' + c[2] + '">' + esc((h.nome || "?").charAt(0)) + "</text>") +
      '<rect width="100" height="106" fill="url(#' +
      id +
      'g)"/></g><path d="' +
      path +
      '" fill="none" stroke="#d9bd7c" stroke-width="3"/><path d="M12 9h76v41c0 22-17 36-38 45-21-9-38-23-38-45z" fill="none" stroke="#d9bd7c" stroke-opacity=".4" stroke-width="1"/></svg>'
    );
  }
  function hnum(v) {
    var n = parseInt(String(v == null ? "" : v).replace(/[^0-9-]/g, ""), 10);
    return isNaN(n) ? null : n;
  }
  function bars(h, mini) {
    return (
      '<div class="ws-hres' +
      (mini ? " is-mini" : "") +
      '">' +
      RES.map(function (r) {
        var v = h[r[0]];
        if (v == null) return "";
        return (
          '<div class="ws-hr" title="' +
          r[1] +
          ": " +
          v +
          '"><span>' +
          (mini ? r[1].slice(0, 3) : r[1]) +
          "</span><i><b style=\"width:" +
          Math.max(2, Math.min(100, (v / (mini === "sum" ? RMAX * 3 : RMAX)) * 100)) +
          '%"></b></i><em>' +
          v +
          "</em></div>"
        );
      }).join("") +
      "</div>"
    );
  }
  function houseCard(h) {
    var f = realmOf(h),
      col = realmColor(f),
      reg = REG[f];
    return (
      '<a class="ws-hcard" href="/?t=' +
      esc(h.t) +
      '" style="--hc:' +
      esc(hcolors(h)[1]) +
      ";--rc:" +
      esc(col) +
      '">' +
      shield(h, 64) +
      '<div class="ws-hcard-t"><small>' +
      esc(h.rango || "Casata") +
      "</small><b>" +
      esc(h.nome) +
      "</b>" +
      (h.motto ? "<q>" + esc(h.motto) + "</q>" : "") +
      '<span class="ws-hcard-m">' +
      esc(h.seggio || "") +
      (reg ? " &middot; " + esc(reg.nome) : h.regione ? " &middot; " + esc(h.regione) : "") +
      "</span></div>" +
      bars(h, true) +
      "</a>"
    );
  }
  function registryHtml(list) {
    if (!list.length)
      return '<p class="ws-reg-empty">Il Registro è ancora vuoto. Le casate si aprono nella sezione Casate con il modello del capitolo XII del Manuale.</p>';
    list = list.slice().sort(sortHouses);
    var groups = {},
      order = [];
    list.forEach(function (h) {
      var f = realmOf(h) || "altro";
      if (!groups[f]) {
        groups[f] = [];
        order.push(f);
      }
      groups[f].push(h);
    });
    var regOrder = Object.keys(REG);
    order.sort(function (a, b) {
      var ia = regOrder.indexOf(a),
        ib = regOrder.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    var tot = {};
    RES.forEach(function (r) {
      tot[r[0]] = 0;
    });
    return (
      '<div class="ws-reg-filter" role="tablist"><button type="button" class="is-on" data-r="">Tutte <em>' +
      list.length +
      "</em></button>" +
      order
        .map(function (f) {
          return (
            '<button type="button" data-r="' +
            esc(f) +
            '" style="--rc:' +
            esc(realmColor(f)) +
            '">' +
            esc(REG[f] ? REG[f].nome : "Altre terre") +
            " <em>" +
            groups[f].length +
            "</em></button>"
          );
        })
        .join("") +
      '</div><div class="ws-reg-grid">' +
      order
        .map(function (f) {
          return groups[f]
            .map(function (h) {
              return houseCard(h).replace('class="ws-hcard"', 'class="ws-hcard" data-r="' + esc(f) + '"');
            })
            .join("");
        })
        .join("") +
      "</div>"
    );
  }
  function wireFilter(box) {
    all(".ws-reg-filter button", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var r = b.getAttribute("data-r");
        all(".ws-reg-filter button", box).forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        all(".ws-hcard", box).forEach(function (c) {
          c.hidden = !!r && c.getAttribute("data-r") !== r;
        });
      });
    });
  }
  /* il Registro: in cima alla sezione Casate e nella discussione "Il registro delle casate" */
  function registry() {
    var inSection = d.body.id === "forum" && sectionId() === CAS,
      inTopic = d.body.id === "topic" && bodyHas("f" + CAS) && /registro/i.test(d.title);
    if ((!inSection && !inTopic) || one(".ws-reg")) return;
    var box = d.createElement("section");
    box.className = "ws-reg";
    box.innerHTML =
      '<div class="ws-reg-h"><span class="ws-cx-k">Il Registro delle casate</span><h2>Stemmi, motti e risorse</h2><p>Ogni casata ha la sua scheda e il suo diario. Passa sopra una casata per vederne le risorse, aprila per leggerne la storia.</p></div><div class="ws-reg-body"><p class="ws-reg-empty">Sto consultando gli araldi&hellip;</p></div>';
    if (inSection) {
      var anchor = one(".container > .navsub.top") || one(".container > .forum");
      if (!anchor) return;
      anchor.parentNode.insertBefore(box, anchor);
    } else {
      var post = one(".topic li.post");
      if (!post) return;
      var table = one(":scope > table", post);
      post.classList.add("ws-reg-post");
      if (table) post.insertBefore(box, table.nextSibling);
      else post.appendChild(box);
    }
    loadHouses(inSection)
      .then(function (list) {
        one(".ws-reg-body", box).innerHTML = registryHtml(list);
        wireFilter(box);
      })
      .catch(function () {
        one(".ws-reg-body", box).innerHTML = '<p class="ws-reg-empty">Gli araldi non rispondono. Riprova tra poco.</p>';
      });
  }
  /* la scheda della casata, nel primo messaggio della sua discussione */
  function houseSheet() {
    if (d.body.id !== "topic" || !bodyHas("f" + CAS) || one(".ws-hs")) return;
    var post = one(".topic li.post"),
      body = post && one("td.right .color", post);
    if (!body) return;
    var h = parseHouse(postBlocks(body));
    if (!h) return;
    h.t = (d.body.className.match(/\bt(\d+)\b/) || [])[1];
    var f = realmOf(h),
      reg = REG[f],
      col = realmColor(f),
      tes = hnum(h.tesoro),
      nem = hnum(h.inimicizie);
    var hold = String(h.possedimenti || "")
      .split(/\s*;\s*/)
      .filter(Boolean)
      .map(function (x) {
        var p = x.split(/\s*,\s*/);
        return (
          '<div class="ws-hs-hold"><b>' +
          esc(p[0]) +
          "</b>" +
          (p[1] ? "<small>" + esc(p[1]) + "</small>" : "") +
          (p[2] && /\d/.test(p[2]) ? "" : p[2] ? "<em>" + esc(p[2]) + "</em>" : "") +
          "</div>"
        );
      })
      .join("");
    var mem = String(h.membri || "")
      .split(/\s*;\s*/)
      .filter(Boolean)
      .map(function (x) {
        var p = x.split(/\s*\|\s*/);
        return "<li><b>" + esc(p[0]) + "</b>" + (p[1] ? "<span>" + esc(p[1]) + "</span>" : "") + "</li>";
      })
      .join("");
    var facts = [
      ["Seggio", h.seggio],
      ["Regione", reg ? reg.nome : h.regione],
      ["Signore", h.signore],
      ["Fedeltà", h.fedelta],
      ["Rango", h.rango],
      ["Stemma", h.stemma],
    ]
      .filter(function (x) {
        return x[1];
      })
      .map(function (x) {
        return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>";
      })
      .join("");
    var hh =
      '<div class="ws-hs" style="--hc:' +
      esc(hcolors(h)[1]) +
      ";--hf:" +
      esc(hcolors(h)[0]) +
      ";--rc:" +
      esc(col) +
      '"><header class="ws-hs-head"><div class="ws-hs-shield">' +
      shield(h, 150) +
      '</div><div class="ws-hs-id"><span class="ws-cx-k">' +
      esc(h.rango || "Casata") +
      (reg ? " &middot; " + esc(reg.nome) : "") +
      "</span><h1>Casata " +
      esc(h.nome) +
      "</h1>" +
      (h.motto ? "<q>" + esc(h.motto) + "</q>" : "") +
      '<dl class="ws-hs-facts">' +
      facts +
      '</dl></div></header><div class="ws-hs-grid"><section class="ws-hs-box"><h3>I pilastri</h3>' +
      bars(h, false) +
      '<div class="ws-hs-tri">' +
      '<div><small>Presa</small><b>' + esc(h.presa || "salda") + "</b></div>" +
      (tes != null ? "<div><small>Tesoro</small><b>" + tes + "<i>/12</i></b></div>" : "") +
      (nem != null ? '<div class="' + (nem >= 7 ? "is-hot" : "") + '"><small>Inimicizie</small><b>' + nem + "<i>/9</i></b></div>" : "") +
      "</div>" +
      '<p class="ws-hs-note">Ogni mese il consiglio della casata fa una mossa: entrate, mantenimento e un\u2019azione (capitolo X del Manuale).</p>' +
      '</section><section class="ws-hs-box"><h3>I possedimenti</h3>' +
      (hold ? '<div class="ws-hs-holds">' + hold + "</div>" : '<p class="ws-hs-note">Nessun possedimento registrato.</p>') +
      (mem ? '<h3 class="is-sub">I membri</h3><ul class="ws-hs-mem">' + mem + "</ul>" : "") +
      "</section></div>" +
      (h.storia.length
        ? '<section class="ws-hs-story"><h3>La storia</h3>' +
          h.storia
            .map(function (p, i) {
              return "<p" + (i === 0 ? ' class="is-lead"' : "") + ">" + inl(p) + "</p>";
            })
            .join("") +
          "</section>"
        : "") +
      '<p class="ws-hs-diary">Le risposte a questa discussione sono il diario della casata: fortune e azioni, mese per mese.</p></div>';
    var w = d.createElement("div");
    w.innerHTML = hh;
    var table = one(":scope > table", post);
    post.classList.add("ws-hs-post");
    if (table) post.insertBefore(w.firstChild, table);
    else post.appendChild(w.firstChild);
    d.body.classList.add("ws-hs-on");
  }

  /* ---------- le regioni: panoramica in testa alle sezioni di gioco ---------- */
  function regionPanel(W) {
    if (d.body.id !== "forum") return;
    var f = "f" + sectionId(),
      R = REG[f];
    if (!R || one(".ws-rg")) return;
    var col = realmColor(f),
      sec = (C.sections || {})[f] || {};
    var places = R.luoghi
      ? String(R.luoghi).split(/\s*,\s*/)
      : all(".ws-band .ws-places")
          .map(function (x) {
            return x.textContent;
          })
          .join("◆")
          .split("◆")
          .map(function (x) {
            return x.trim();
          })
          .filter(Boolean);
    var box = d.createElement("section");
    box.className = "ws-rg";
    box.style.setProperty("--rc", col);
    box.innerHTML =
      '<div class="ws-rg-nav" role="tablist"><span class="ws-cx-k">' +
      esc(R.nome) +
      '</span><button type="button" class="is-on" data-p="geo">Geografia</button><button type="button" data-p="storia">Storia</button><button type="button" data-p="casate">Casate <em class="ws-rg-nc">&middot;</em></button><button type="button" data-p="numeri">I numeri</button></div>' +
      '<div class="ws-rg-pane is-on" data-p="geo"><div class="ws-rg-cols"><p class="is-lead">' +
      esc(R.geo) +
      '</p><dl class="ws-rg-facts"><div><dt>Capitale</dt><dd>' +
      esc(R.capitale) +
      "</dd></div><div><dt>Clima</dt><dd>" +
      esc(R.clima) +
      "</dd></div>" +
      (places.length ? "<div><dt>Luoghi</dt><dd>" + esc(places.join(", ")) + "</dd></div>" : "") +
      (sec.quote ? "<div><dt>Si dice</dt><dd><q>" + esc(sec.quote) + "</q></dd></div>" : "") +
      '</dl></div></div><div class="ws-rg-pane" data-p="storia"><p class="is-lead">' +
      esc(R.storia) +
      '</p></div><div class="ws-rg-pane" data-p="casate"><p class="ws-reg-empty">Sto consultando gli araldi&hellip;</p></div><div class="ws-rg-pane" data-p="numeri"><p class="ws-reg-empty">Sto contando&hellip;</p></div>';
    var anchor = one(".container > .navsub.top") || one(".container > .forum");
    if (!anchor) return;
    anchor.parentNode.insertBefore(box, anchor);
    all(".ws-rg-nav button", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-p");
        all(".ws-rg-nav button", box).forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        all(".ws-rg-pane", box).forEach(function (x) {
          x.classList.toggle("is-on", x.getAttribute("data-p") === p);
        });
        try {
          localStorage.setItem("ws-rg-tab", p);
        } catch (e) {}
      });
    });
    try {
      var last = localStorage.getItem("ws-rg-tab");
      var lb = last && one('.ws-rg-nav button[data-p="' + last + '"]', box);
      if (lb) lb.click();
    } catch (e) {}
    /* i numeri della sezione, dalla lista delle discussioni */
    var topics = all(".container .forum h3.web a").length,
      replies = 0;
    all(".container .forum .replies em").forEach(function (e) {
      replies += parseInt(e.textContent, 10) || 0;
    });
    loadHouses(false)
      .then(function (list) {
        var mine = list.filter(function (h) {
          return realmOf(h) === f;
        });
        mine.sort(sortHouses);
        var nc = one(".ws-rg-nc", box);
        if (nc) nc.textContent = mine.length;
        one('.ws-rg-pane[data-p="casate"]', box).innerHTML = mine.length
          ? '<div class="ws-reg-grid is-compact">' + mine.map(houseCard).join("") + "</div>"
          : '<p class="ws-reg-empty">Nessuna casata registrata in questa terra. Le nuove casate si fondano con il capitolo X del Manuale.</p>';
        var sum = {};
        RES.forEach(function (r) {
          sum[r[0]] = 0;
        });
        mine.forEach(function (h) {
          RES.forEach(function (r) {
            sum[r[0]] += h[r[0]] || 0;
          });
        });
        numbers(mine.length, sum);
      })
      .catch(function () {
        numbers(0, null);
      });
    function numbers(nh, sum) {
      var pane = one('.ws-rg-pane[data-p="numeri"]', box);
      var pcs = "&ndash;";
      var draw = function () {
        pane.innerHTML =
          '<div class="ws-rg-stats"><div><b>' +
          pcs +
          "</b><small>personaggi</small></div><div><b>" +
          topics +
          "</b><small>giocate</small></div><div><b>" +
          replies +
          "</b><small>risposte</small></div><div><b>" +
          nh +
          "</b><small>casate</small></div></div>" +
          (sum && nh
            ? '<h4 class="ws-rg-h4">I pilastri della regione <small>somma delle casate registrate</small></h4>' +
              '<div class="ws-hres is-sum">' +
              RES.map(function (r) {
                var v = sum[r[0]],
                  mx = RMAX * Math.max(1, nh);
                return (
                  '<div class="ws-hr"><span>' +
                  r[1] +
                  '</span><i><b style="width:' +
                  Math.max(2, Math.min(100, (v / mx) * 100)) +
                  '%"></b></i><em>' +
                  v +
                  "</em></div>"
                );
              }).join("") +
              "</div>"
            : "");
      };
      draw();
      if (W && W.sheetIndex && W.getChar)
        W.sheetIndex()
          .then(function (m) {
            var mids = Object.keys(m || {})
              .filter(function (k) {
                return m[k] && m[k].ok;
              })
              .slice(0, 80);
            return Promise.all(
              mids.map(function (mid) {
                return W.getChar(mid).catch(function () {
                  return null;
                });
              }),
            );
          })
          .then(function (chars) {
            var NR = window.NR,
              n = 0;
            chars.forEach(function (c) {
              var v = c && NR && NR.villageOf ? NR.villageOf(c) : null;
              if (v && "f" + v.f === f) n++;
            });
            pcs = n;
            draw();
          })
          .catch(function () {});
    }
  }

  function boot(W) {
    safe(manualIndex);
    safe(manualChapter);
    safe(registry);
    safe(houseSheet);
    safe(function () {
      regionPanel(W);
    });
  }
  function run(W) {
    (W.after = W.after || []).push(function () {
      boot(W);
    });
    boot(W);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  if (d.readyState === "loading")
    d.addEventListener("DOMContentLoaded", function () {
      boot(window.WG);
    });
  [800, 2000].forEach(function (ms) {
    setTimeout(function () {
      boot(window.WG);
    }, ms);
  });
})();

/* ===== CRONACHE v17 - barra fissa con il ritratto, la Corveria, la Cittadella come schedario, testata a tutto schermo ===== */
(function () {
  var d = document,
    html = d.documentElement,
    C = window.WG_CONFIG || {},
    I = C.icons || {};
  function one(s, r) {
    return (r || d).querySelector(s);
  }
  function all(s, r) {
    return [].slice.call((r || d).querySelectorAll(s));
  }
  function esc(x) {
    return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("[ws v17]", e);
    }
  }
  function ico(p, sw, sz) {
    var s = sz || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.7) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  function bg(u) {
    return /^https?:/.test(u || "") ? " style=\"background-image:url('" + esc(String(u).replace(/'/g, "%27")) + "')\"" : "";
  }
  var ARROW = '<svg class="ws-arr" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var FRAMED = false;
  try {
    FRAMED = window.self !== window.top;
  } catch (e) {
    FRAMED = true;
  }

  /* ---------- dentro la Corveria: la homepage mostra solo i corvi (la tagboard) ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function letters() {
    var ol = d.getElementById("tagObject");
    if (!ol) return;
    var last = "";
    all("li.wg-tm", ol).forEach(function (li) {
      var w = one(".when", li);
      if (w && !w.getAttribute("data-full")) {
        var full = w.textContent.trim();
        w.setAttribute("data-full", full);
        w.setAttribute("title", full);
        var tm = full.match(/(\d{1,2}[:.]\d{2})\s*$/);
        if (tm) w.textContent = tm[1];
        var dm = full.match(/^(\d{1,2})\/(\d{1,2})(?:\/\d+)?\s/);
        li.setAttribute("data-dayk", dm ? dm[1] + " " + (MESI[+dm[2] - 1] || dm[2]) : "oggi");
      }
      var day = li.getAttribute("data-dayk") || "",
        lab = one(".ws-dayl", li),
        first = !!day && day !== last;
      li.classList.toggle("ws-day1", first);
      if (first) {
        if (!lab) {
          lab = d.createElement("span");
          lab.className = "ws-dayl";
          li.insertBefore(lab, li.firstChild);
        }
        lab.textContent = day;
      } else if (lab) lab.remove();
      last = day;
    });
  }
  if (FRAMED && /[?&]ws=corvi(&|$)/.test(location.search)) {
    html.classList.add("ws-fr-corvi");
    var tries = 0;
    var lift = function () {
      var box = one(".ws-tag-box[data-on]"),
        tag = box ? one(".tag", box) : tries > 40 ? one("div.tag") : null;
      if (!tag || !d.body) {
        if (tries++ < 120) setTimeout(lift, 150);
        return;
      }
      var root = one(".ws-corvi-root");
      if (!root) {
        root = d.createElement("div");
        root.className = "ws-corvi-root";
        d.body.insertBefore(root, d.body.firstChild);
      }
      root.appendChild(box || tag);
      var ta = one("textarea, input[type=text]", root);
      if (ta) ta.setAttribute("placeholder", "Scrivi il messaggio da legare alla zampa…");
      var sb = one("input[type=submit], button[type=submit]", root);
      if (sb) {
        if (sb.tagName === "INPUT") sb.value = "Manda il corvo";
        else sb.textContent = "Manda il corvo";
      }
      html.classList.add("ws-fr-ok");
      letters();
      setTimeout(letters, 700);
      var ol = d.getElementById("tagObject");
      if (ol && window.MutationObserver)
        new MutationObserver(function () {
          letters();
        }).observe(ol, { childList: true });
    };
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", lift);
    else lift();
    d.addEventListener(
      "click",
      function (e) {
        var a = e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (!h || h.charAt(0) === "#" || /^javascript:/i.test(h)) return;
        a.target = "_top";
      },
      true,
    );
  }

  /* ---------- la Corveria: la finestra dei corvi, da ogni pagina ---------- */
  var box = null;
  function corveria() {
    if (box) {
      box.classList.toggle("is-on", !box.classList.contains("is-on"));
      return;
    }
    box = d.createElement("div");
    box.className = "ws-cv-wrap";
    box.innerHTML =
      '<div class="ws-cv-bg" data-x="1"></div>' +
      '<div class="ws-cv" role="dialog" aria-label="La Corveria">' +
      '<span class="ws-cv-rod" aria-hidden="true"></span>' +
      '<header class="ws-cv-h"><span class="ws-cv-av" aria-hidden="true">' +
      ico(I.raven || "", 1.5, 22) +
      '</span><div><b>La Corveria</b><small>i corvi della Cittadella &middot; per tutto il regno</small></div><button type="button" class="ws-cv-x" data-x="1" aria-label="Chiudi">&times;</button></header>' +
      '<p class="ws-cv-warn">Un corvo, un messaggio. Le ali si stancano: scrivi breve.</p>' +
      '<div class="ws-cv-scr"><iframe title="La Corveria" src="/?ws=corvi"></iframe><div class="ws-cv-load"><i></i>I corvi tornano alla torre&hellip;</div></div>' +
      '<span class="ws-cv-rod is-b" aria-hidden="true"></span></div>';
    d.body.appendChild(box);
    var fr = one("iframe", box);
    fr.addEventListener("load", function () {
      var n = 0;
      (function ok() {
        var ready = false;
        try {
          var dd = fr.contentDocument;
          ready = dd.documentElement.classList.contains("ws-fr-ok");
          /* in prova: il codice nuovo entra anche nella finestra */
          var dev = sessionStorage.getItem("wsdev-dev-runner.js");
          if (dev && !fr.getAttribute("data-dev") && !ready && n > 6) {
            fr.setAttribute("data-dev", "1");
            fr.contentWindow.eval(dev);
          }
        } catch (e) {
          ready = true;
        }
        if (ready || n++ > 60) box.classList.add("is-ready");
        else setTimeout(ok, 150);
      })();
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-x]")) box.classList.remove("is-on");
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box) box.classList.remove("is-on");
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        box.classList.add("is-on");
      });
    });
  }
  window.wsCorveria = corveria;

  /* ---------- la barra laterale: fissa, il ritratto in cima, su / tema / giu' in fondo ---------- */
  var tip = null;
  function rail(W) {
    var r = one("nav.wg-rail");
    if (!r) return;
    if (!r.getAttribute("data-ws17")) {
      r.setAttribute("data-ws17", "1");
      var foot = one(".wg-rail-foot", r),
        th = foot && one(".wg-theme-btn", foot),
        up = foot && one(".wg-up-btn", foot);
      if (foot && th && up) {
        var ic = one(".wg-rail-ico", up);
        if (ic) ic.innerHTML = ico(I.up || "M12 19V5M6 11l6-6 6 6");
        foot.insertBefore(up, th);
        var dn = d.createElement("button");
        dn.type = "button";
        dn.className = "wg-rail-item ws-down-btn";
        dn.setAttribute("title", "Vai in fondo");
        dn.innerHTML = '<span class="wg-rail-ico">' + ico(I.arrowdown || "M12 5v14M6 13l6 6 6-6") + '</span><span class="wg-rail-label">Vai in fondo</span>';
        foot.appendChild(dn);
        dn.addEventListener("click", function () {
          window.scrollTo({ top: d.documentElement.scrollHeight, behavior: "smooth" });
        });
      }
      var list = one(".wg-rail-list", r);
      if (list && !one(".ws-corvi-btn", list)) {
        var g = d.createElement("span");
        g.className = "wg-rail-group";
        g.textContent = "Strumenti";
        list.appendChild(g);
        var b = d.createElement("button");
        b.type = "button";
        b.className = "wg-rail-item ws-corvi-btn";
        b.setAttribute("title", "La Corveria");
        b.innerHTML = '<span class="wg-rail-ico">' + ico(I.raven || "", 1.6) + '</span><span class="wg-rail-label">La Corveria</span>';
        b.addEventListener("click", function (e) {
          e.preventDefault();
          corveria();
        });
        list.appendChild(b);
      }
      /* il nome di ogni voce al passaggio, accanto alla barra */
      r.addEventListener("mouseover", function (e) {
        var a = e.target.closest ? e.target.closest(".wg-rail-item, .ws-who") : null;
        if (!a) return;
        var t = a.getAttribute("data-t") || a.getAttribute("title") || ((one(".wg-rail-label", a) || {}).textContent || "");
        if (a.getAttribute("title")) {
          a.setAttribute("data-t", a.getAttribute("title"));
          a.removeAttribute("title");
        }
        if (!t) return;
        tip = tip || d.body.appendChild(d.createElement("span"));
        tip.className = "ws-tip";
        tip.textContent = t;
        var rc = a.getBoundingClientRect();
        tip.style.left = rc.right + 12 + "px";
        tip.style.top = rc.top + rc.height / 2 - 13 + "px";
        tip.hidden = false;
      });
      r.addEventListener("mouseout", function () {
        if (tip) tip.hidden = true;
      });
    }
    who(W, r);
  }
  /* in cima alla barra: il ritratto del tuo personaggio (apre il pannello), non la lettera del forum */
  function who(W, r) {
    var crest = one(".wg-rail-crest", r);
    if (!crest) return;
    if (d.body.classList.contains("guest")) {
      crest.classList.add("ws-gone");
      return;
    }
    if (!W || !W.myId || !W.myId()) return;
    var b = d.createElement("button");
    b.type = "button";
    b.className = "ws-who";
    b.setAttribute("title", "Il mio personaggio");
    b.innerHTML = '<span class="ws-who-pic"><i>' + ico(I.user || "", 1.6, 20) + "</i></span>";
    crest.parentNode.replaceChild(b, crest);
    b.addEventListener("click", function () {
      var t = one("#al-side-tab");
      if (t) t.click();
    });
    if (W.getChar)
      W.getChar(W.myId()).then(function (c) {
        if (!c) return;
        var pic = one(".ws-who-pic", b);
        if (c.ritratto && /^https?:/.test(c.ritratto)) pic.innerHTML = '<img src="' + esc(c.ritratto) + '" alt="">';
        else if (c.nome) pic.innerHTML = "<b>" + esc(c.nome.charAt(0)) + "</b>";
        if (c.nome) b.setAttribute(b.getAttribute("data-t") ? "data-t" : "title", c.nome + " · il mio personaggio");
      });
  }

  /* ---------- la testata della homepage: tutto lo schermo, "scorri" scende al forum ---------- */
  function hero() {
    var h = one(".ws-hero");
    if (!h || h.getAttribute("data-ws17")) return;
    h.setAttribute("data-ws17", "1");
    var b = one(".ws-scroll", h);
    if (!b) {
      b = d.createElement("button");
      b.type = "button";
      b.className = "ws-scroll";
      b.innerHTML = "<span>Scorri</span><i></i>";
      h.appendChild(b);
    }
    b.addEventListener("click", function () {
      var to = one(".ws-strip") || one(".board");
      if (to) window.scrollTo({ top: to.getBoundingClientRect().top + window.pageYOffset - 58, behavior: "smooth" });
    });
  }

  /* ---------- la Cittadella: il fascicolo a sinistra, chi cammina nei regni a destra ---------- */
  function num(t) {
    var m = String(t || "").match(/\d+/);
    return m ? +m[0] : 0;
  }
  function cittadella(W) {
    var cat = one("#c65112852") || all(".board>li.skin_tbl").filter(function (li) {
      return /cittadella/i.test((one(".mtitle", li) || {}).textContent || "");
    })[0];
    if (!cat || one(".ws-cit", cat)) return;
    var gl = one(".big_list", cat);
    if (!gl) return;
    var cards = all(":scope>li.wg-card", gl);
    if (!cards.length) return;
    var info = cards.map(function (li) {
      var a = one(".wg-card-title a", li),
        lt = one(".wg-card-bar .wg-last-title a", li) || one(".wg-card-bar .wg-last-title", li);
      return {
        id: li.id,
        t: a ? a.textContent.trim() : "",
        h: a ? a.getAttribute("href") : "#",
        n: num((one(".wg-count", li) || {}).textContent),
        img: (li.style.getPropertyValue("--img") || "").trim(),
        last: lt
          ? {
              t: lt.textContent.trim(),
              h: lt.getAttribute("href") || "#",
              who: ((one(".wg-card-bar .wg-last-who a", li) || one(".wg-card-bar .wg-last-who", li) || {}).textContent || "").replace(/^\s*scritto da\s*/i, "").trim(),
              when: ((one(".wg-card-bar .wg-last-when", li) || {}).textContent || "").trim(),
            }
          : null,
      };
    });
    var byId = {};
    info.forEach(function (x) {
      byId[x.id] = x;
    });
    var first = info[0],
      revision = byId.f65112853 || {},
      approved = byId.f65112852 || first,
      faces = byId.f65112855 || {},
      sub = ((one(".mtitle", cat) || {}).getAttribute ? one(".mtitle", cat).getAttribute("data-sub") : "") || "";
    var lastOf = info
      .filter(function (x) {
        return x.last;
      })
      .sort(function (a, b) {
        return String(b.last.when).localeCompare(String(a.last.when));
      })[0];
    var rows = info
      .map(function (x, i) {
        return '<a class="ws-dos-r" href="' + esc(x.h) + '"><i>' + ("0" + (i + 1)).slice(-2) + "</i><span>" + esc(x.t) + "</span><b>" + (x.n || "") + "</b>" + ARROW + "</a>";
      })
      .join("");
    var wrap = d.createElement("div");
    wrap.className = "ws-cit";
    wrap.innerHTML =
      '<div class="ws-dos">' +
      '<a class="ws-dos-ph" href="' + esc(approved.h) + '"' + (approved.img ? ' style="--img:' + esc(approved.img) + '"' : "") + '><span class="ws-dos-stamp">Archivio<br>dei maestri</span><strong>La Cittadella</strong><em>' + esc(sub || "Personaggi, casate e volti") + "</em></a>" +
      '<div class="ws-dos-b"><p>Ogni nome che entra nei Sette Regni passa da qui: i maestri leggono, sigillano e archiviano.</p>' +
      '<div class="ws-dos-rows">' + rows + "</div>" +
      '<div class="ws-dos-steps"><span class="ws-k">Come si entra nel regno</span><ol>' +
      '<li><b>Prenota un volto</b><small>nei Prestavolti, prima di tutto il resto</small></li>' +
      '<li><b>Scrivi la scheda</b><small>in Schede in revisione, dal modello del capitolo XII</small></li>' +
      '<li><b>Attendi il sigillo</b><small>i maestri la leggono e la approvano</small></li></ol></div>' +
      (lastOf ? '<div class="ws-dos-f"><span class="ws-k">Ultimo sigillo</span><a href="' + esc(lastOf.last.h) + '"><b>' + esc(lastOf.last.t) + "</b><small>" + esc(lastOf.last.who) + (lastOf.last.when ? " &middot; " + esc(lastOf.last.when) : "") + "</small></a></div>" : "") +
      "</div></div>" +
      '<aside class="ws-court" aria-label="Chi cammina nei Sette Regni"><p class="ws-court-wait">I maestri sfogliano i registri&hellip;</p></aside>';
    gl.classList.add("ws-cit-src");
    gl.parentNode.insertBefore(wrap, gl.nextSibling);
    cat.classList.add("ws-cat-cit");
    court(W, one(".ws-court", wrap), { wait: revision.n || 0, facesHref: faces.h || "/?f=65112855", allHref: approved.h || "/?f=65112852" });
  }
  function court(W, aside, o) {
    var NR = window.NR || {},
      VILL = NR.VILL || [],
      RI = NR.RI || {};
    if (!W || !W.sheetIndex || !W.getChar) return paintCourt(aside, [], o, VILL, RI);
    W.sheetIndex()
      .then(function (m) {
        var mids = Object.keys(m || {})
          .filter(function (k) {
            return m[k] && m[k].ok;
          })
          .slice(0, 120);
        return Promise.all(
          mids.map(function (mid) {
            return W.getChar(mid).catch(function () {
              return null;
            });
          }),
        );
      })
      .then(function (l) {
        paintCourt(
          aside,
          (l || []).filter(function (c) {
            return c && c.nome;
          }),
          o,
          VILL,
          RI,
        );
      })
      .catch(function () {
        paintCourt(aside, [], o, VILL, RI);
      });
  }
  function paintCourt(aside, l, o, VILL, RI) {
    var NR = window.NR || {},
      by = {};
    l.forEach(function (c) {
      var v = NR.villageOf ? NR.villageOf(c) : null;
      if (v && v.k) (by[v.k] = by[v.k] || []).push(c);
    });
    var lived = Object.keys(by).length;
    var heroes = l.filter(function (c) {
      return c.sheet && c.sheet.fame;
    });
    if (!heroes.length) heroes = l.slice(0, 4);
    var cards = heroes
      .slice(0, 4)
      .map(function (c) {
        var v = (NR.villageOf && NR.villageOf(c)) || {};
        return (
          '<a class="ws-face-c" href="' + esc((c.sheet && c.sheet.href) || "#") + '" style="--vc:' + esc(v.c || "") + '"><span class="ws-face-pic"' + bg(c.ritratto) + "><i>" + esc(v.kanji || "") + "</i></span><b>" + esc(c.nome) + "</b><small>" + esc([c.archetipo || c.ruolo, v.name].filter(Boolean).join(" · ")) + "</small></a>"
        );
      })
      .join("");
    for (var k = Math.min(heroes.length, 4); k < 4; k++) cards += '<span class="ws-face-c is-empty"><span class="ws-face-pic"></span><b>Il prossimo volto</b><small>scelto dai maestri</small></span>';
    var grid = VILL.map(function (v) {
      var who = by[v.k] || [],
        fc = who
          .slice(0, 3)
          .map(function (c) {
            return '<span class="ws-ld-face"' + bg(c.ritratto) + "></span>";
          })
          .join("");
      return (
        '<a class="ws-ld' + (who.length ? " is-on" : "") + '" href="/?f=' + esc(v.f || "") + '" data-k="' + esc(v.k) + '" style="--vc:' + esc(v.c) + '" title="' + esc(v.land) + (who.length ? "" : " · ancora vuota") + '">' +
        '<span class="ws-ld-n">' + esc(v.kanji) + "</span>" +
        (RI[v.k] ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + RI[v.k] + "</svg>" : "") +
        '<span class="ws-ld-g">' + esc(v.name) + "</span>" +
        (who.length ? '<span class="ws-ld-faces">' + fc + (who.length > 3 ? "<i>+" + (who.length - 3) + "</i>" : "") + '</span><span class="ws-ld-c">' + who.length + "</span>" : "") +
        "</a>"
      );
    }).join("");
    aside.innerHTML =
      '<div class="ws-court-h"><span class="ws-k">I registri dei regni</span><h3>Chi cammina a Westeros</h3>' +
      "<p><b>" + l.length + "</b> " + (l.length === 1 ? "personaggio sigillato" : "personaggi sigillati") + " <i>/</i> <b>" + lived + "</b> " + (lived === 1 ? "terra abitata" : "terre abitate") + " <i>/</i> <b>" + (o.wait || 0) + "</b> in attesa</p></div>" +
      '<div class="ws-faces-w"><div class="ws-faces-h"><span>I volti della corte</span><i>' + Math.min(heroes.length, 4) + " " + (heroes.length === 1 ? "volto" : "volti") + '</i></div><div class="ws-faces-row">' + cards + "</div></div>" +
      '<div class="ws-lds">' + grid + "</div>" +
      '<div class="ws-ld-drawer" hidden></div>' +
      '<div class="ws-court-f"><a href="' + esc(o.allHref) + '">Tutte le schede' + ARROW + '</a><a href="' + esc(o.facesHref) + '">Prenota un volto' + ARROW + "</a></div>";
    var drawer = one(".ws-ld-drawer", aside);
    aside.addEventListener("click", function (e) {
      var x = e.target.closest ? e.target.closest(".ws-ld-x") : null;
      if (x) {
        e.preventDefault();
        drawer.hidden = true;
        all(".ws-ld.is-open", aside).forEach(function (o2) {
          o2.classList.remove("is-open");
        });
        return;
      }
      var cb = e.target.closest ? e.target.closest("a.ws-ld.is-on") : null;
      if (!cb) return;
      e.preventDefault();
      var k = cb.getAttribute("data-k"),
        v = VILL.filter(function (y) {
          return y.k === k;
        })[0] || {},
        who = by[k] || [],
        was = cb.classList.contains("is-open");
      all(".ws-ld.is-open", aside).forEach(function (o2) {
        o2.classList.remove("is-open");
      });
      if (was) {
        drawer.hidden = true;
        return;
      }
      cb.classList.add("is-open");
      drawer.style.setProperty("--vc", v.c || "");
      drawer.innerHTML =
        '<div class="ws-ldd-h"><span class="ws-ld-n">' + esc(v.kanji || "") + "</span><div><b>" + esc(v.land || "") + "</b><small>" + who.length + " " + (who.length === 1 ? "personaggio" : "personaggi") + ' &middot; <a href="/?f=' + esc(v.f || "") + '">vai alla terra</a></small></div><a href="#" class="ws-ld-x" aria-label="Chiudi">&times;</a></div>' +
        '<div class="ws-ldd-l">' +
        who
          .map(function (c) {
            return '<a href="' + esc((c.sheet && c.sheet.href) || "#") + '"><span class="ws-ldd-pic"' + bg(c.ritratto) + "></span><b>" + esc(c.nome) + "</b><small>" + esc(c.archetipo || c.ruolo || c.nick || "") + "</small></a>";
          })
          .join("") +
        "</div>";
      drawer.hidden = false;
    });
  }

  /* le terre: Approdo del Re apre il mosaico (cosi' anche i numeri seguono) */
  function crownFirst() {
    var li = one(".board>li.ws-realm .big_list>li#f65123232");
    if (li && li.parentNode.firstElementChild !== li) li.parentNode.insertBefore(li, li.parentNode.firstElementChild);
  }
  function boot(W) {
    if (FRAMED && html.classList.contains("ws-fr-corvi")) return;
    safe(crownFirst);
    safe(function () {
      rail(W);
    });
    safe(hero);
    safe(function () {
      cittadella(W);
    });
  }
  function run(W) {
    (W.after = W.after || []).push(function () {
      boot(W);
    });
    boot(W);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  if (d.readyState === "loading")
    d.addEventListener("DOMContentLoaded", function () {
      boot(window.WG);
    });
  [600, 1600, 3200].forEach(function (ms) {
    setTimeout(function () {
      boot(window.WG);
    }, ms);
  });
})();
