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
