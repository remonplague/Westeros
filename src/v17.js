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
