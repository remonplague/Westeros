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
