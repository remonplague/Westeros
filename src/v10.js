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
