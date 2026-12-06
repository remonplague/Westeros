/* ===== WESTEROS - la sala: braci, neve o foglie secondo la stagione; sussurri; stendardi ===== */
(function () {
  var d = document;
  function ready(fn) {
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  /* particelle nella sala d'ingresso: la stagione la decide lo staff con data-season nel riquadro homepage */
  function particles() {
    var hall = d.querySelector(".ws-hall"),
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
      dpr = Math.min(window.devicePixelRatio || 1, 2),
      P = [],
      N = season === "inverno" ? 90 : season === "autunno" ? 34 : 60,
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
    function draw() {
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
          } else {
            var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
            g.addColorStop(0, "rgba(255,205,130," + a + ")");
            g.addColorStop(0.35, "rgba(255,140,50," + a * 0.6 + ")");
            g.addColorStop(1, "rgba(255,90,20,0)");
            ctx.fillStyle = g;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, L ? p.r : p.r * 4, 0, 6.283);
          ctx.fill();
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
