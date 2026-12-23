// Píldoras en vídeo: galería + reproductor propio (YouTube, lista «Pildoras Workout designer»)
(function () {
  // Para añadir o cambiar vídeos, edita solo esta lista (id = el valor v= del enlace de YouTube).
  // es = vídeo en castellano · en = vídeo en inglés (id = el valor v= del enlace de YouTube)
  var V = [
    { es: ["mkEJi63rN7U", "0:59", "Tramos"],       en: ["jlrhtt6rHE0", "0:59", "Segments"] },
    { es: ["CdtyVnouHtQ", "0:50", "Presentación"], en: ["NqOHhu4H1jU", "0:50", "Introduction"] },
    { es: ["pRvxsNOT6no", "0:43", "Diseñar"],      en: ["K-8Y6kr6qtg", "0:43", "Design"] },
    { es: ["kZddvqcMkJs", "0:51", "Importar"],     en: ["0L49kUlivjM", "0:51", "Import"] },
    { es: ["lMgpYSUOtLE", "0:55", "Planes"],       en: ["AsAYKXzJjUM", "0:56", "Training plans"] },
    { es: ["389stuCAKFM", "0:42", "Multideporte"], en: ["h__rSsbS2d8", "0:42", "Multisport"] },
    { es: ["pLaBaS0K9XQ", "0:40", "Progresión"],   en: ["5m6RkHybPes", "0:40", "Progress"] }
  ];
  var EN = document.documentElement.lang === "en";
  V = V.map(function (v) { var x = EN ? v.en : v.es; return { id: x[0], d: x[1], t: x[2] }; });
  var T = EN ? { pill: "Pill", prev: "Previous video", next: "Next video", close: "Close", more: "More videos", play: "Play" }
             : { pill: "Píldora", prev: "Vídeo anterior", next: "Vídeo siguiente", close: "Cerrar", more: "Más vídeos", play: "Reproducir" };
  var title = function (i) { return T.pill + " " + (i + 1) + " · " + V[i].t; };
  var thumb = function (i) { return "https://i.ytimg.com/vi/" + V[i].id + "/hqdefault.jpg"; };
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var card = function (i, cls) {
    return '<button class="' + cls + '" data-i="' + i + '" aria-label="' + T.play + ": " + title(i) + '">' +
      '<span class="pth"><img loading="lazy" src="' + thumb(i) + '" alt=""><span class="ppl">' + PLAY + '</span><span class="pdu">' + V[i].d + "</span></span>" +
      '<span class="pti">' + title(i) + "</span></button>";
  };

  var grid = document.getElementById("pild");
  if (!grid) return;
  grid.innerHTML = V.map(function (_, i) { return card(i, "pcard"); }).join("");

  var ov = document.createElement("div");
  ov.className = "pvo"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
  ov.innerHTML =
    '<button class="pvx" aria-label="' + T.close + '">✕</button>' +
    '<div class="pvm"><button class="pva pvp" aria-label="' + T.prev + '"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<div class="pvc"><div class="pvf"></div><div class="pvt"></div></div>' +
    '<button class="pva pvn" aria-label="' + T.next + '"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>' +
    '<div class="pvr"><div class="pvh">' + T.more + '</div><div class="pvl"></div></div>';
  document.body.appendChild(ov);
  var frame = ov.querySelector(".pvf"), ttl = ov.querySelector(".pvt"), list = ov.querySelector(".pvl");
  var cur = -1, last = null;

  function show(i) {
    cur = (i + V.length) % V.length;
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + V[cur].id +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="' + title(cur) +
      '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    ttl.textContent = title(cur);
    list.innerHTML = V.map(function (_, k) { return k === cur ? "" : card(k, "pmini"); }).join("");
  }
  function open(i) {
    last = document.activeElement; show(i); ov.hidden = false;
    document.documentElement.classList.add("pv-on");
    requestAnimationFrame(function () { ov.classList.add("on"); ov.querySelector(".pvx").focus(); });
  }
  function close() {
    ov.classList.remove("on"); document.documentElement.classList.remove("pv-on");
    frame.innerHTML = ""; cur = -1;
    setTimeout(function () { ov.hidden = true; }, 200);
    if (last && last.focus) last.focus();
  }
  grid.addEventListener("click", function (e) { var b = e.target.closest(".pcard"); if (b) open(+b.dataset.i); });
  list.addEventListener("click", function (e) { var b = e.target.closest(".pmini"); if (b) show(+b.dataset.i); });
  ov.querySelector(".pvp").onclick = function () { show(cur - 1); };
  ov.querySelector(".pvn").onclick = function () { show(cur + 1); };
  ov.querySelector(".pvx").onclick = close;
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  document.addEventListener("keydown", function (e) {
    if (cur < 0) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
    else if (e.key === "Escape") close();
  });
  // Si el foco se queda dentro del vídeo, las flechas las recibe YouTube: lo devolvemos al reproductor
  window.addEventListener("blur", function () {
    if (cur >= 0) setTimeout(function () { if (document.activeElement && document.activeElement.tagName === "IFRAME") { window.focus(); ov.querySelector(".pvx").focus({ preventScroll: true }); } }, 0);
  });
})();
