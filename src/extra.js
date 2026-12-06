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
