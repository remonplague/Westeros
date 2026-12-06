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
  /* sistema di gioco: le 19 abilita' di A Song of Ice and Fire Roleplaying (grado da 1 a 7, 2 di base) */
  var STATS = [
    ["agilita", "Agilità"],
    ["animali", "Animali"],
    ["atletica", "Atletica"],
    ["percezione", "Percezione"],
    ["astuzia", "Astuzia"],
    ["inganno", "Inganno"],
    ["resistenza", "Resistenza"],
    ["combattimento", "Combattimento"],
    ["guarigione", "Guarigione"],
    ["lingue", "Lingue"],
    ["conoscenza", "Conoscenza"],
    ["tiro", "Tiro"],
    ["persuasione", "Persuasione"],
    ["status", "Status"],
    ["furtivita", "Furtività"],
    ["sopravvivenza", "Sopravvivenza"],
    ["ladrocinio", "Ladrocinio"],
    ["guerra", "Arte della guerra"],
    ["volonta", "Volontà"],
  ];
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
  /* grado di un'abilita': il primo numero del campo; 2 se manca (il grado base del manuale) */
  function rank(c, k) {
    var n = snum((c || {})[k]);
    return isNaN(n) ? 2 : Math.max(1, Math.min(7, n));
  }
  /* specialita' scritte tra parentesi: "Agilita': 4 (Schivare 1B, Rapidita' 2B)" */
  function specs(c, k) {
    var m = String((c || {})[k] || "").match(/\(([^)]*)\)/);
    return m ? m[1].trim() : "";
  }
  function hasSystem(c) {
    c = c || {};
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
  /* statistiche derivate (manuale, cap. 3) */
  function derived(c) {
    var arm = snum((c || {}).armatura);
    return {
      salute: 3 * rank(c, "resistenza"),
      compostezza: 3 * rank(c, "volonta"),
      difesa: rank(c, "agilita") + rank(c, "atletica") + rank(c, "percezione") - (isNaN(arm) ? 0 : Math.abs(arm)),
      intrigo: rank(c, "percezione") + rank(c, "astuzia") + rank(c, "status"),
      destino: snum((c || {}).destino),
    };
  }
  function radar() {
    return "";
  }
  /* le quattro statistiche derivate (e il Destino) accanto ai post e nel pannello */
  function statTiles(c, compact) {
    if (!hasSystem(c)) return "";
    var D = derived(c),
      T = [
        ["Salute", D.salute, "3 × Resistenza"],
        ["Compostezza", D.compostezza, "3 × Volontà"],
        ["Difesa", D.difesa, "Agilità + Atletica + Percezione"],
        ["Intrigo", D.intrigo, "Percezione + Astuzia + Status"],
      ];
    if (!isNaN(D.destino)) T.push(["Destino", D.destino, "Punti destino"]);
    return (
      '<div class="ws-derived' +
      (compact ? " is-compact" : "") +
      '">' +
      T.map(function (t) {
        return '<span title="' + t[2] + '"><b>' + t[1] + "</b><small>" + t[0] + "</small></span>";
      }).join("") +
      "</div>"
    );
  }
  /* tutte le abilita': gradi da 1 a 7 come tacche, specialita' sotto */
  function abilities(c) {
    if (!hasSystem(c)) return "";
    return (
      '<div class="ws-abil">' +
      STATS.map(function (s) {
        var r = rank(c, s[0]),
          sp = specs(c, s[0]),
          pips = "";
        for (var i = 1; i <= 7; i++) pips += "<i" + (i <= r ? ' class="on"' : "") + "></i>";
        return (
          '<div class="ws-ab' +
          (r >= 4 ? " is-high" : r <= 1 ? " is-low" : "") +
          '"><span class="ws-ab-n">' +
          s[1] +
          '</span><span class="ws-ab-p" aria-label="grado ' +
          r +
          '">' +
          pips +
          "</span><b>" +
          r +
          "</b>" +
          (sp ? '<small class="ws-ab-s">' + sp.replace(/[<>&"]/g, "") + "</small>" : "") +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function principles() {
    return null;
  }
  function balVal() {
    return NaN;
  }
  function balance() {
    return "";
  }
  function growth() {
    return "";
  }
