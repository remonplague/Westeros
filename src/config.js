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
/* concept art di Kieran Belshaw (Game of Thrones, House of the Dragon) da ArtStation: segnaposto, con credito */
function wsArt(p) {
  return "https://cdn" + p.charAt(0) + ".artstation.com/p/assets/images/images/" + p.slice(2);
}
/* versione media per i quadri delle sezioni (la fascia in cima alla sezione torna alla grande) */
function wsArtM(p) {
  return wsArt(p).replace("/large/", "/medium/");
}
function wsPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=60&auto=format&fit=crop&sat=-25" : "";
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
  banners: [
    wsArt("b~091/914/377/large/kieran-belshaw-dragonstone-extnew-02-v001copy.webp"),
    wsArt("b~018/093/209/large/kieran-belshaw-redkeepgate-danysview-v014copy.jpg"),
    wsArt("a~070/657/512/large/kieran-belshaw-stormsendside-v001.jpg"),
    wsArt("b~017/890/533/large/kieran-belshaw-kl-troopsentering-v002copy.jpg"),
    wsArt("b~017/762/511/large/kieran-belshaw-winterfell-maincourtyard-v005.jpg"),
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
  gameLayout: "indice",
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
    ["Illustrazioni", "Concept art di Kieran Belshaw per Game of Thrones e House of the Dragon (ArtStation), usate come segnaposto"],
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
    f65112848: { acc: "#C39A52", img: wsArtM("a~057/078/748/large/kieran-belshaw-smallcouncil-001-1.jpg"), quote: "Prima di giurare, si leggono le leggi del regno." },
    f65112849: { acc: "#C39A52", img: wsArtM("a~007/061/180/large/kieran-belshaw-inn-at-the-crossrox-intdoorview-v002.jpg"), quote: "Ogni viaggiatore dice il proprio nome al cancello." },
    f65112850: { acc: "#B85A3C", img: wsArtM("a~064/893/958/large/kieran-belshaw-grandseptdoorview-v004.jpg"), quote: "I bandi della corte, inchiodati alla porta del salone." },
    f65112851: { acc: "#9A8A74", img: wsArtM("b~003/002/639/large/kieran-belshaw-dothraki-daenerys-shipsideprows-v007.jpg"), quote: "Stendardi amici, giunti da altre terre." },
    f65112852: { acc: "#C39A52", img: wsArtM("b~002/913/923/large/kieran-belshaw-bearisland-hall-v005.jpg"), quote: "Registrati e sigillati dai maestri della Cittadella." },
    f65112853: { acc: "#C39A52", img: wsArtM("a~002/858/736/large/kieran-belshaw-cersei-chamber-v011.jpg"), quote: "Inchiostro ancora fresco, in attesa di ceralacca." },
    f65112854: { acc: "#B03A2E", img: wsArtM("b~018/093/209/large/kieran-belshaw-redkeepgate-danysview-v014copy.jpg"), quote: "Ogni stemma racconta una guerra, ogni motto una promessa." },
    f65112855: { acc: "#C39A52", img: wsArtM("a~002/858/878/large/kieran-belshaw-poison-room-v007.jpg"), quote: "Un volto da prestare a un nome nuovo." },
    f65112856: { acc: "#B85A3C", img: wsArtM("a~017/574/292/large/kieran-belshaw-winterfell-castle-aryapov-v004.jpg"), quote: "Il sangue chiama il sangue, e i debiti chiamano i debitori." },
    f65112857: { acc: "#A3B1B8", img: wsArtM("b~017/762/511/large/kieran-belshaw-winterfell-maincourtyard-v005.jpg"), quote: "Nel Nord la neve cancella le orme, non i torti." },
    f65112858: { acc: "#5E8C80", img: wsArtM("b~002/859/177/large/kieran-belshaw-pyke-ropebridge-v011a.jpg"), quote: "Ciò che il mare prende, il ferro lo riscatta." },
    f65123229: { acc: "#4A86A8", img: wsArtM("b~002/913/933/large/kieran-belshaw-riverrun-drawbridgetower-v011a.jpg"), quote: "Ogni guado ha visto passare un esercito." },
    f65123230: { acc: "#8EB2E0", img: wsArtM("b~000/725/423/large/kieran-belshaw-inn-at-the-vale-v004bweb.jpg"), quote: "Alti come le vette, e altrettanto freddi." },
    f65123231: { acc: "#D4A72C", img: wsArtM("b~017/835/469/large/kieran-belshaw-kingslandinggate-lannisterbanners-v003acopy.jpg"), quote: "L’oro scorre nelle colline come il sangue nelle vene." },
    f65123232: { acc: "#B03A2E", img: wsArtM("b~017/890/533/large/kieran-belshaw-kl-troopsentering-v002copy.jpg"), quote: "Mille torri, mille orecchie, un solo trono." },
    f65123233: { acc: "#7AA255", img: wsArtM("b~002/957/567/large/kieran-belshaw-citadel-library-interior-v009-spiralstaircase.jpg"), quote: "Anche la rosa più dolce nasconde le spine." },
    f65123234: { acc: "#8A7BB8", img: wsArtM("a~070/657/512/large/kieran-belshaw-stormsendside-v001.jpg"), quote: "Qui le tempeste hanno un nome, e un rancore." },
    f65123235: { acc: "#D9783A", img: wsArtM("b~091/925/685/large/kieran-belshaw-harboursketch-01-v002.webp"), quote: "Il sole non perdona, e Dorne nemmeno." },
    f65123236: { acc: "#CFE3EA", img: wsArtM("a~002/913/960/large/kieran-belshaw-thegift-wildlingcamp-v005.jpg"), quote: "Oltre il ghiaccio, la notte è più lunga." },
    f65123237: { acc: "#B0619A", img: wsArtM("b~000/725/419/large/kieran-belshaw-meereen-slums-v004web.jpg"), quote: "Ogni porto ha un prezzo, ogni prezzo un porto." },
    f65123238: { acc: "#9A8A74", img: wsArtM("b~091/928/627/large/kieran-belshaw-01.webp"), quote: "Ali scure, parole scure." },
    f65123239: { acc: "#B85A3C", img: wsArtM("a~002/914/006/large/kieran-belshaw-battle-of-bastards-bodypiles-v005.jpg"), quote: "Quando i lord muovono le armate, i regni tremano." },
    f65123240: { acc: "#8A7BB8", img: wsArtM("b~007/060/885/large/kieran-belshaw-black-cell-v010.jpg"), quote: "Gli uccellini cantano a chi sa ascoltare." },
    f65123241: { acc: "#B49866", img: wsPhoto("1652862730477-782a6dcb2385"), quote: "Vino caldo, fuoco acceso, nessuna spada sul tavolo." },
    f65123242: { acc: "#B49866", img: wsPhoto("1586165368502-1bad197a6461"), quote: "Ogni gioco è un piccolo trono." },
    f65123243: { acc: "#9A8A74", img: wsArtM("b~018/171/229/large/kieran-belshaw-throneroom-destroyed-v008copy.jpg"), quote: "Storie concluse, custodite dai maestri." },
  },
};
