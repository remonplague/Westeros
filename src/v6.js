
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
