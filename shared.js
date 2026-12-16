/* Lógica compartida de GABMIND: pomodoro único, repaso espaciado, Mindi, lectura de archivos, IA y logros. */
var GMX = (function () {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  var DAY = 86400000, MIN = 60000;

  /* ---------- Pomodoro (uno solo para toda la app; sigue corriendo aunque cierres la página) ---------- */
  var POMO0 = { work: 25, short: 5, long: 15, every: 4, phase: "work", running: false, endAt: 0, left: 1500, sessions: 0, day: "", sound: true };
  function pomo() { var p = GM.get("pomo", POMO0); if (p.day !== GM.today()) { p = GM.clone(p); p.sessions = 0; p.day = GM.today(); } return p; }
  function phaseLen(p, ph) { return (ph === "work" ? p.work : ph === "short" ? p.short : p.long) * 60; }
  function pomoLeft(p) { return p.running ? Math.max(0, Math.round((p.endAt - Date.now()) / 1000)) : p.left; }
  function beep() { try { var C = window.AudioContext || window.webkitAudioContext; var ctx = new C(); [0, .25, .5].forEach(function (t, k) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = [660, 880, 990][k]; g.gain.setValueAtTime(.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(.2, ctx.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + t + .22); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .25); }); } catch (e) {} }
  var pomoMsg = "";
  function pomoAdvance(p, viaSkip) {
    var msg;
    if (p.phase === "work") {
      p.sessions = (p.day === GM.today() ? p.sessions : 0) + 1; p.day = GM.today();
      var isLong = p.sessions % p.every === 0;
      if (!viaSkip) { GM.log({ min: p.work, pomos: 1 }); GM.earn(15, 20); }
      p.phase = isLong ? "long" : "short";
      msg = viaSkip ? "Sesión saltada (no suma minutos)." : (isLong ? "¡" + p.sessions + " sesiones! Te ganaste un descanso largo. +15 neuronitas." : "¡Sesión completada! +15 neuronitas para Mindi. Hora de descansar.");
    } else { p.phase = "work"; msg = "Descanso terminado. ¿Otra sesión?"; }
    p.running = false; p.left = phaseLen(p, p.phase); p.endAt = 0;
    pomoMsg = msg; return msg;
  }
  var P = {
    state: pomo, left: pomoLeft, len: phaseLen, clock: function (s) { return pad(Math.floor(s / 60)) + ":" + pad(s % 60); },
    msg: function () { return pomoMsg; }, clearMsg: function () { pomoMsg = ""; },
    toggle: function () { var p = pomo(); if (p.running) { p.left = pomoLeft(p); p.running = false; p.endAt = 0; } else { if (p.left <= 0) p.left = phaseLen(p, p.phase); p.running = true; p.endAt = Date.now() + p.left * 1000; pomoMsg = ""; } GM.put("pomo", p); },
    reset: function () { var p = pomo(); p.running = false; p.endAt = 0; p.left = phaseLen(p, p.phase); GM.put("pomo", p); },
    skip: function () { var p = pomo(); pomoAdvance(p, true); GM.put("pomo", p); },
    setPhase: function (ph) { var p = pomo(); if (p.running) return; p.phase = ph; p.left = phaseLen(p, ph); GM.put("pomo", p); },
    set: function (k, v) { var p = pomo(); p[k] = v; if (!p.running) p.left = phaseLen(p, p.phase); GM.put("pomo", p); },
    tick: function () { var p = GM.get("pomo", null); if (!p || !p.running) return null; if (Date.now() >= p.endAt) { p = GM.clone(p); var m = pomoAdvance(p, false); if (p.sound !== false) beep(); GM.put("pomo", p); return m; } return null; },
    working: function () { var p = GM.get("pomo", null); return !!(p && p.running && p.phase === "work"); }
  };

  /* ---------- Repaso espaciado ---------- */
  // Otra vez: 1 min · Difícil: 1 min · La sabía: 10 min (luego días) · Fácil: 4 días (o más)
  function srsAll() { return GM.get("srs", {}); }
  function card(id) { return srsAll()[id] || null; }
  function nextFor(c, k) {
    var ivl = c ? (c.ivl || 0) : 0;
    if (k === "again") return { ivl: 0, wait: MIN };
    if (k === "hard") return ivl < 1 ? { ivl: 0, wait: MIN } : { ivl: Math.max(1, Math.round(ivl * 1.2)), wait: Math.max(1, Math.round(ivl * 1.2)) * DAY };
    if (k === "good") return ivl < 1 ? { ivl: 1, wait: 10 * MIN } : { ivl: Math.round(ivl * 2.5), wait: Math.round(ivl * 2.5) * DAY };
    return { ivl: Math.max(4, Math.round(ivl * 3.5)), wait: Math.max(4, Math.round(ivl * 3.5)) * DAY };
  }
  function waitTxt(ms) { if (ms < 60 * MIN) return Math.round(ms / MIN) + " min"; if (ms < DAY) return Math.round(ms / 3600000) + " h"; var d = Math.round(ms / DAY); return d === 1 ? "1 día" : d + " días"; }
  var S = {
    all: srsAll, card: card, waitTxt: waitTxt,
    preview: function (id, k) { return waitTxt(nextFor(card(id), k).wait); },
    grade: function (id, k, meta) {
      var n = nextFor(card(id), k);
      GM.patch("srs", {}, function (all) {
        var c = all[id] || { n: 0, ok: 0, bad: 0 };
        c.n = (c.n || 0) + 1; c.ivl = n.ivl; c.due = Date.now() + n.wait; c.last = k; c.at = Date.now();
        if (k === "again" || k === "hard") { c.bad = (c.bad || 0) + 1; c.weak = true; } else { c.ok = (c.ok || 0) + 1; if (k === "easy" || (c.ivl || 0) >= 4) c.weak = false; }
        if (meta) { c.tema = meta.tema; c.deck = meta.deck; }
        all[id] = c;
      });
      GM.log({ preg: 1, ok: (k === "good" || k === "easy") ? 1 : 0 });
      var r = { again: 1, hard: 2, good: 3, easy: 4 }[k] || 1; GM.earn(r, r);
      return n;
    },
    fav: function (id) { GM.patch("srs", {}, function (all) { var c = all[id] || { n: 0, ok: 0, bad: 0 }; c.fav = !c.fav; c.favAt = Date.now(); all[id] = c; }); },
    isDue: function (id) { var c = card(id); return !!c && c.n > 0 && (c.due || 0) <= Date.now(); }
  };

  /* ---------- Preguntas de todas las presentaciones ---------- */
  function questions() {
    var out = [], fix = GM.get("claves", {}) || {};
    function lock(o) { var c = fix[o.id]; if (c && c.l && (o.alts || []).some(function (a) { return a.l === c.l; })) { o.clave = c.l; o.confirmada = true; var ka = o.alts.filter(function (a) { return a.l === c.l; })[0]; o.r = ka.l + ") " + ka.t; o.estado = "ok"; } return o; }
    GM.decks().forEach(function (dk) { (dk.preguntas || []).forEach(function (q) {
      if (q.info) return; // preguntas que inventaba la IA antes: ya no se usan
      var alts = q.alts || [], key = q.clave || "", ka = alts.filter(function (a) { return a.l === key; })[0];
      out.push(lock({ id: q.id, p: q.p, r: alts.length ? (ka ? ka.l + ") " + ka.t : "") : q.r, alts: alts, clave: key, exp: q.exp || "", diap: q.diap || 0, tema: q.tema || "General", deck: dk.id, deckName: dk.nombre }));
    }); });
    (GM.get("propias", { items: [] }).items || []).forEach(function (q) {
      var alts = q.alts || [], ka = alts.filter(function (x) { return x.l === q.clave; })[0];
      out.push(lock({ id: q.id, p: q.p, r: alts.length ? (ka ? ka.l + ") " + ka.t : "") : q.r, alts: alts, clave: q.clave || "", exp: q.exp || "", tema: q.tema || "Mis preguntas", deck: "", deckName: q.fuente || "Agregada por ti", mine: true, estado: q.estado || "", importado: !!q.importado }));
    });
    return out;
  }

  /* ---------- Mindi: el tiempo pasa aunque la página esté cerrada ---------- */
  function mindi() {
    var m = GM.clone(GM.get("mindi", GM.mindiBase()));
    var mins = Math.max(0, (Date.now() - (m.t || Date.now())) / MIN);
    if (mins > 0.5) {
      if (m.sleeping) { m.energy = clamp(m.energy + mins / 3); m.sat = clamp(m.sat - mins / 40); if (m.energy >= 100) m.sleeping = false; }
      else { m.sat = clamp(m.sat - mins / 15); m.energy = clamp(m.energy - mins / 40); }
      m.joy = clamp(m.joy - mins / (m.sat < 35 ? 12 : 30));
    }
    ["sat", "energy", "joy"].forEach(function (k) { m[k] = Math.round(m[k]); });
    return m;
  }
  function mindiSave(fn) { var m = mindi(); fn(m); m.t = Date.now(); GM.put("mindi", m); }

  /* ---------- Juegos: 30 minutos al día ---------- */
  var LIMIT = 1800;
  function gameSec() { var j = GM.get("juegos", {}); var v = j[GM.today()] || 0; try { v = Math.max(v, parseInt(localStorage.getItem("gm_juegos_" + GM.today()) || "0", 10) || 0); } catch (e) {} return v; }
  var gameUnsaved = 0;
  function gameAdd(s) {
    var v = gameSec() + s;
    try { localStorage.setItem("gm_juegos_" + GM.today(), String(v)); } catch (e) {}
    gameUnsaved += s;
    if (gameUnsaved >= 15 || v >= LIMIT) { gameUnsaved = 0; GM.patch("juegos", {}, function (j) { var t = GM.today(); Object.keys(j).forEach(function (k) { if (k < GM.today(new Date(Date.now() - 20 * DAY))) delete j[k]; }); j[t] = Math.max(j[t] || 0, v); }); }
    return v;
  }

  /* ---------- Leer archivos ---------- */
  function loadScript(src) { return new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error("No se pudo cargar " + src)); }; document.head.appendChild(s); }); }
  function xmlText(xml) {
    var doc = new DOMParser().parseFromString(xml, "application/xml"), paras = doc.getElementsByTagName("a:p"), out = [];
    for (var i = 0; i < paras.length; i++) { var ts = paras[i].getElementsByTagName("a:t"), line = ""; for (var j = 0; j < ts.length; j++) line += ts[j].textContent; line = line.replace(/\s+/g, " ").trim(); if (line) out.push(line); }
    return out.join("\n");
  }
  /* Respuesta correcta marcada con un recuadro rojo en la diapositiva */
  var MARK = "[Respuesta marcada con recuadro rojo: ";
  function isRed(r, g, b) { return r >= 170 && g <= 100 && b <= 100; }
  function hexRed(h) { h = String(h || ""); if (!/^[0-9a-f]{6}$/i.test(h)) return false; return isRed(parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)); }
  function pptxMarked(xml) {
    try {
      var doc = new DOMParser().parseFromString(xml, "application/xml"), sps = doc.getElementsByTagName("p:sp"), boxes = [], texts = [];
      function kid(el, name) { for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.tagName === name) return c; return null; }
      for (var i = 0; i < sps.length; i++) {
        var sp = sps[i], pr = kid(sp, "p:spPr"); if (!pr) continue;
        var xf = kid(pr, "a:xfrm"), off = xf && kid(xf, "a:off"), ext = xf && kid(xf, "a:ext"); if (!off || !ext) continue;
        var x = +off.getAttribute("x"), y = +off.getAttribute("y"), w = +ext.getAttribute("cx"), h = +ext.getAttribute("cy");
        var paras = [], tb = kid(sp, "p:txBody");
        if (tb) { var ps = tb.getElementsByTagName("a:p"); for (var j = 0; j < ps.length; j++) { var ts = ps[j].getElementsByTagName("a:t"), line = ""; for (var m = 0; m < ts.length; m++) line += ts[m].textContent; paras.push(line.replace(/\s+/g, " ").trim()); } }
        var ln = kid(pr, "a:ln"), red = false;
        if (ln && !kid(ln, "a:noFill")) { var sf = kid(ln, "a:solidFill"); if (sf) { var c1 = kid(sf, "a:srgbClr"), c2 = kid(sf, "a:prstClr"); red = (c1 && hexRed(c1.getAttribute("val"))) || (c2 && /^(red|darkRed)$/i.test(c2.getAttribute("val") || "")); } }
        var hasText = paras.some(function (t) { return t; });
        if (red && !hasText && w > 0 && h > 0) boxes.push({ x: x, y: y, w: w, h: h });
        else if (hasText) texts.push({ x: x, y: y, w: w, h: h, paras: paras });
      }
      var out = [];
      boxes.forEach(function (b) {
        var best = null, bestD = Infinity, cy = b.y + b.h / 2, inside = 0;
        texts.forEach(function (t) {
          if (t.x > b.x + b.w || t.x + t.w < b.x) return;
          var n = t.paras.length;
          t.paras.forEach(function (line, k) {
            if (!line) return;
            var ly = t.y + t.h * (k + 0.5) / n;
            if (ly < b.y - t.h / (2 * n) || ly > b.y + b.h + t.h / (2 * n)) return;
            inside++; var dd = Math.abs(ly - cy); if (dd < bestD) { bestD = dd; best = line; }
          });
        });
        if (best && inside <= 2 && out.indexOf(best) < 0) out.push(best); /* un marco grande (borde de la diapositiva) no cuenta */
      });
      return out;
    } catch (e) { return []; }
  }
  function pdfMarked(ops, lineYs) {
    try {
      var O = pdfjsLib.OPS, ctm = [1, 0, 0, 1, 0, 0], st = [], col = [0, 0, 0], bbox = null, boxes = [], out = [];
      function mul(a, b) { return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]; }
      function pt(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
      for (var i = 0; i < ops.fnArray.length; i++) {
        var f = ops.fnArray[i], a = ops.argsArray[i];
        if (f === O.save) st.push({ ctm: ctm, col: col });
        else if (f === O.restore) { var s0 = st.pop(); if (s0) { ctm = s0.ctm; col = s0.col; } }
        else if (f === O.transform) ctm = mul(ctm, a);
        else if (f === O.setStrokeRGBColor) col = [a[0], a[1], a[2]];
        else if (f === O.constructPath) { var mm = a && a[2]; if (mm && mm.length === 4) { var p1 = pt(ctm, mm[0], mm[2]), p2 = pt(ctm, mm[1], mm[3]); /* pdf.js: [minX, maxX, minY, maxY] */ bbox = [Math.min(p1[0], p2[0]), Math.min(p1[1], p2[1]), Math.max(p1[0], p2[0]), Math.max(p1[1], p2[1])]; } else bbox = null; }
        else if ((f === O.stroke || f === O.closeStroke || f === O.fillStroke || f === O.eoFillStroke || f === O.closeFillStroke || f === O.closeEOFillStroke) && bbox) {
          if (isRed(col[0], col[1], col[2]) && bbox[2] - bbox[0] > 20 && bbox[3] - bbox[1] > 6) boxes.push(bbox);
          bbox = null;
        }
      }
      boxes.forEach(function (b) {
        var best = null, bestD = Infinity, cy = (b[1] + b[3]) / 2, inside = 0;
        lineYs.forEach(function (L) { if (L.y < b[1] - 2 || L.y > b[3] + 2 || L.x > b[2] || L.x2 < b[0]) return; inside++; var dd = Math.abs(L.y - cy); if (dd < bestD) { bestD = dd; best = L.t; } });
        if (best && inside <= 2 && out.indexOf(best) < 0) out.push(best);
      });
      return out;
    } catch (e) { return []; }
  }
  function withMarks(t, marks) { return marks.length ? t + "\n" + marks.map(function (m) { return MARK + m + "]"; }).join("\n") : t; }
  /* Imágenes: se achican a JPEG (máx. 1568 px) antes de mandarlas a la IA */
  function shrink(blob) {
    if (!window.createImageBitmap) return Promise.resolve(blob);
    return createImageBitmap(blob).then(function (bm) {
      var k = Math.min(1, 1280 / Math.max(bm.width, bm.height)), w = Math.max(1, Math.round(bm.width * k)), h = Math.max(1, Math.round(bm.height * k));
      if (bm.width < 120 || bm.height < 60) return null; // íconos y viñetas
      var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d"); g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, w, h); g.drawImage(bm, 0, 0, w, h);
      return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, "image/jpeg", 0.85); });
    }).catch(function () { return null; });
  }
  var IMG_EXT = /\.(png|jpe?g|gif|webp|bmp)$/i;
  function readPptx(file, onStep) {
    return (window.JSZip ? Promise.resolve() : loadScript("lib/jszip.min.js")).then(function () { return JSZip.loadAsync(file).catch(function () { throw new Error("No pude abrir este archivo. Puede estar dañado o protegido con contraseña. Ábrelo en PowerPoint y guárdalo otra vez como .pptx, o expórtalo como PDF."); }); }).then(function (zip) {
      var names = Object.keys(zip.files).filter(function (n) { return /^ppt\/slides\/slide\d+\.xml$/.test(n); })
        .sort(function (a, b) { return parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10); });
      if (!names.length) throw new Error("No encontré diapositivas dentro del archivo.");
      return Promise.all(names.map(function (n, i) {
        var num = n.match(/\d+/)[0], notes = zip.file("ppt/notesSlides/notesSlide" + num + ".xml"), rels = zip.file("ppt/slides/_rels/slide" + num + ".xml.rels");
        return Promise.all([zip.file(n).async("string"), notes ? notes.async("string") : Promise.resolve(""), rels ? rels.async("string") : Promise.resolve("")]).then(function (r) {
          if (onStep) onStep(i + 1, names.length);
          var t = withMarks(xmlText(r[0]), pptxMarked(r[0])), nt = r[1] ? xmlText(r[1]).replace(/^\d+$/gm, "").trim() : "", media = [];
          // solo las imágenes que de verdad aparecen en la diapositiva (r:embed)
          var used = {}; (r[0].match(/r:embed="[^"]+"/g) || []).forEach(function (m) { used[m.slice(9, -1)] = true; });
          (r[2].match(/<Relationship [^>]*>/g) || []).forEach(function (rel) {
            var id = (rel.match(/Id="([^"]+)"/) || [])[1], tg = (rel.match(/Target="([^"]+)"/) || [])[1];
            if (!id || !tg || !used[id] || !IMG_EXT.test(tg) || /TargetMode="External"/.test(rel)) return;
            var path = tg.indexOf("../") === 0 ? "ppt/" + tg.slice(3) : (tg.charAt(0) === "/" ? tg.slice(1) : "ppt/slides/" + tg);
            if (media.indexOf(path) < 0) media.push(path);
          });
          return { text: nt ? t + "\n[Notas] " + nt : t, media: media };
        });
      })).then(function (all) {
        // una imagen repetida en muchas diapositivas es un logo o fondo de plantilla: no se lee
        var cnt = {}; all.forEach(function (s) { s.media.forEach(function (m) { cnt[m] = (cnt[m] || 0) + 1; }); });
        var slides = all.map(function (s) { return s.text; });
        slides.imgs = all.map(function (s) {
          return s.media.filter(function (m) { return !(cnt[m] >= 3 && cnt[m] >= all.length * 0.3); }).slice(0, 4).map(function (m) {
            return function () { var f = zip.file(m); if (!f) return Promise.resolve(null); return f.async("blob").then(function (b) { return b.size < 12000 ? null : shrink(b); }); };
          });
        });
        return slides;
      });
    });
  }
  function readPdf(file, onStep) {
    var ready = window.pdfjsLib ? Promise.resolve() : loadScript("lib/pdf.min.js");
    return ready.then(function () {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdf.worker.min.js";
      return file.arrayBuffer();
    }).then(function (buf) { return pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise; }).then(function (pdf) {
      var pages = [], imgs = [], n = pdf.numPages, i = 0;
      function render(num) {
        return function () {
          return pdf.getPage(num).then(function (pg) {
            var v1 = pg.getViewport({ scale: 1 }), k = Math.min(2, 1280 / Math.max(v1.width, v1.height)), vp = pg.getViewport({ scale: k });
            var c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
            var g = c.getContext("2d"); g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, c.width, c.height);
            return pg.render({ canvasContext: g, viewport: vp }).promise.then(function () { return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, "image/jpeg", 0.85); }); });
          }).catch(function () { return null; });
        };
      }
      function next() {
        i++; if (i > n) { pages.imgs = imgs; return Promise.resolve(pages); }
        var num = i;
        return pdf.getPage(num).then(function (pg) { return Promise.all([pg.getTextContent(), pg.getOperatorList().catch(function () { return null; })]); }).then(function (r) {
          var tc = r[0], ops = r[1], lines = [], last = null, line = "", lys = [], lx = 0, lx2 = 0;
          function flush() { if (line.trim()) { lines.push(line.trim()); lys.push({ y: last, x: lx, x2: lx2, t: line.replace(/[ \t]+/g, " ").trim() }); } line = ""; }
          tc.items.forEach(function (it) { var y = it.transform ? Math.round(it.transform[5]) : 0, x = it.transform ? it.transform[4] : 0; if (last !== null && Math.abs(y - last) > 2) flush(); if (!line) { lx = x; lx2 = x; } lx = Math.min(lx, x); lx2 = Math.max(lx2, x + (it.width || 0)); line += it.str + (it.hasEOL ? " " : ""); last = y; });
          flush();
          var txt = withMarks(lines.join("\n").replace(/[ \t]+/g, " "), ops && pdfjsLib.OPS ? pdfMarked(ops, lys) : []);
          var hasImg = false;
          if (ops && pdfjsLib.OPS) { var O = pdfjsLib.OPS; hasImg = ops.fnArray.some(function (f) { return f === O.paintImageXObject || f === O.paintJpegXObject || f === O.paintInlineImageXObject; }); }
          pages.push(txt);
          // página con foto o escaneada: se manda la página entera como imagen
          imgs.push(hasImg || txt.trim().length < 40 ? [render(num)] : []);
          if (onStep) onStep(num, n); return next();
        });
      }
      return next();
    });
  }
  /* Criterio: lo administrativo del curso (presentación del docente, temario, sílabo, objetivos de la clase…) no se estudia */
  var ADMIN_RX = /\btemario\b|\bs[íi]labo\b|sub-?[áa]rea|cronograma (del|de) (curso|clases?|m[óo]dulo)|\bbibliograf[íi]a\b|presentaci[óo]n del (curso|m[óo]dulo|docente|ponente|profesor)|\b(nombre|correo|grado|especialidad|cv|hoja de vida) del (docente|profesor|ponente)|\bm[óo]dulo\s+[ivx\d]+\b|objetivos? (del|de la) (curso|clase|sesi[óo]n|m[óo]dulo|presentaci[óo]n)|\(tema \d+(\.\d+)?\)|\bpunto \d+\.\d+ del\b|\btemas? \d+\.\d+\b|datos del curso|^\s*(docentes?|ponentes?|profesora?|lic\.|dra?\.)\s*:|ciclo (semestral|acad[ée]mico)|primeros puestos/i;
  function isAdmin(x) { return ADMIN_RX.test(String(x || "")); }
  /* Quita de una infografía lo administrativo del curso (lo que no se estudia) */
  /* recorta sin partir palabras: termina en la última oración completa o agrega «…» */
  function clip(v, n) {
    var t = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); n = n || 400;
    if (t.length <= n) return t;
    var c = t.slice(0, n), m = -1, re = /[.!?;)](?=\s|$)/g, x;
    while ((x = re.exec(c))) m = x.index + 1;
    if (m >= n * 0.55) return c.slice(0, m).trim();
    var sp = c.lastIndexOf(" "); return (sp > n * 0.5 ? c.slice(0, sp) : c).replace(/[\s,;:–—-]+$/, "") + "…";
  }
  /* textos guardados antes que quedaron cortados a media palabra: se quita el pedazo suelto */
  function fixCut(v, cap) {
    var t = String(v == null ? "" : v).trim();
    if (!t || t.length < cap - 3 || /[.!?)»"”…:]$/.test(t)) return t;
    var m = -1, re = /[.!?;)](?=\s)/g, x; while ((x = re.exec(t))) m = x.index + 1;
    if (m > 0) return t.slice(0, m).trim();
    var sp = t.lastIndexOf(" "); return (sp > 0 ? t.slice(0, sp) : t).replace(/[\s,;:–—-]+$/, "") + "…";
  }
  function infoCortada(info) {
    if (!info) return false;
    var c = 0; function k(v, cap) { if (v && fixCut(v, cap) !== String(v).trim()) c++; }
    k(info.subtitulo, 160); k(info.ojo, 300); k(info.truco, 300);
    (info.bloques || []).forEach(function (b) { k(b.texto, 500); (b.puntos || []).forEach(function (x) { k(x, 160); }); k(b.cifra_detalle, 120); });
    if (info.mnemo && info.mnemo.letras) info.mnemo.letras.forEach(function (l) { k(l.detalle, 220); });
    (info.repaso || []).forEach(function (q) { k(q.p, 200); k(q.r, 160); });
    return c > 0;
  }
  function cleanInfo(info) {
    if (!info) return info;
    info.subtitulo = fixCut(info.subtitulo, 160); info.ojo = fixCut(info.ojo, 300); info.truco = fixCut(info.truco, 300);
    (info.bloques || []).forEach(function (b) { b.texto = fixCut(b.texto, 500); b.puntos = (b.puntos || []).map(function (x) { return fixCut(x, 160); }); b.cifra_detalle = fixCut(b.cifra_detalle, 120); });
    if (info.mnemo && info.mnemo.letras) info.mnemo.letras.forEach(function (l) { l.detalle = fixCut(l.detalle, 220); });
    (info.repaso || []).forEach(function (q) { q.p = fixCut(q.p, 200); q.r = fixCut(q.r, 160); });
    if (isAdmin(info.subtitulo)) info.subtitulo = "";
    info.bloques = (info.bloques || []).filter(function (b) { return !isAdmin(b.titulo); }).map(function (b) {
      if (isAdmin(b.texto)) b.texto = "";
      b.puntos = (b.puntos || []).filter(function (x) { return !isAdmin(x); });
      if (isAdmin(b.cifra_detalle) || isAdmin(b.cifra)) { b.cifra = ""; b.cifra_detalle = ""; }
      return b;
    }).filter(function (b) { return b.texto || b.puntos.length || b.cifra; });
    if (info.mnemo && info.mnemo.letras) info.mnemo.letras = info.mnemo.letras.filter(function (l) { return !isAdmin(l.titulo) && !isAdmin(l.detalle); });
    if (isAdmin(info.ojo)) info.ojo = ""; if (isAdmin(info.truco)) info.truco = "";
    info.repaso = (info.repaso || []).filter(function (q) { return !isAdmin(q.p) && !isAdmin(q.r); });
    return info;
  }
  var ADMIN_RULE = "- CRITERIO: ignora por completo lo administrativo del curso, que NO se pregunta en el SERUMS: presentación del docente o ponente (nombre, grados, cargos, correo), temario, sílabo, áreas y sub-áreas del temario (ENCAPS/CINAP), objetivos de la clase o del curso, número o título del módulo, cronograma, normas de la clase, bibliografía, agradecimientos. Usa solo contenido que se estudia (definiciones, leyes, cifras, criterios, clasificaciones, casos).\n";
  function omitKey(dkId, field, k) { var d2 = GM.deck(dkId); if (!d2) return; d2 = GM.clone(d2); if ((d2[field] || []).indexOf(k) < 0) { d2[field] = (d2[field] || []).concat([k]); GM.putDeck(d2); } }
  /* Ultra resumen de un tema: lo mínimo que hay que saber, solo con lo que dicen las diapositivas */
  function makeSummary(dk, t) {
    var prompt = RULES + "\n\nTarea: escribe un ULTRA RESUMEN del tema «" + t.titulo + "» para repasar en 1 minuto antes del examen SERUMS.\n" +
      "Devuelve: {\"idea\":string,\"puntos\":[string],\"clave\":string,\"recuerda\":string}\n" +
      "- \"idea\": la idea central en UNA frase corta (máx. 25 palabras).\n" +
      "- \"puntos\": de 3 a 6 puntos, cada uno de máx. 18 palabras, telegráficos. Conserva cifras, leyes, criterios, clasificaciones y definiciones exactas del texto.\n" +
      "- \"clave\": lo más probable que pregunten en el examen sobre este tema (máx. 25 palabras).\n" +
      "- \"recuerda\": una regla o sigla para memorizar SOLO si sale directo del contenido; si no, \"\".\n" +
      "- Nada que no esté en las diapositivas.\n" + ADMIN_RULE + "- Si TODO el tema es administrativo (por ejemplo, solo la presentación del curso o el temario), devuelve exactamente {\"omitir\":true}.\n\nDiapositivas " + t.desde + " a " + t.hasta + " de «" + dk.nombre + "»:\n\n" + slidesBlock(dk, t.desde, t.hasta, true);
    if (!contentSlides(dk, t.desde, t.hasta)) return Promise.resolve({ omitir: true, key: sumKey(t) }); /* solo preguntas: no lleva resumen */
    return ask(prompt, { modelTier: "default" }).then(function (r) {
      function s(v, n) { return clip(v, Math.round(n * 1.6)); }
      if (r && r.omitir) return { omitir: true, key: sumKey(t) };
      if (!r || !r.idea) throw new Error("La IA no devolvió el resumen. Inténtalo de nuevo.");
      r.puntos = (r.puntos || []).filter(function (x) { return !isAdmin(x); });
      if (!r.puntos.length || isAdmin(r.idea)) return { omitir: true, key: sumKey(t) };
      if (isAdmin(r.clave)) r.clave = ""; if (isAdmin(r.recuerda)) r.recuerda = "";
      return { id: GM.uid(), titulo: t.titulo, desde: t.desde, hasta: t.hasta, idea: s(r.idea, 300), puntos: (r.puntos || []).slice(0, 6).map(function (x) { return s(x, 220); }).filter(Boolean), clave: s(r.clave, 300), recuerda: s(r.recuerda, 200), creado: Date.now() };
    });
  }
  /* Crea solos los ultra resúmenes de todas las presentaciones (organiza en temas si hace falta) */
  var resRun = false, resMsg = "", resFail = {};
  function sumKey(t) { return t.desde + "-" + t.hasta + "-" + t.titulo; }
  function autoSummaries() {
    if (resRun) return;
    var dk = GM.decks().filter(function (d) {
      if (d.enCola || resFail[d.id] || !(d.slides || []).some(function (x) { return (x || "").trim(); })) return false;
      if (!d.analisis) return true;
      var have = {}; (d.resumenes || []).forEach(function (x) { have[sumKey(x)] = true; }); (d.resDescartados || []).concat(d.resOmitidos || []).forEach(function (k) { have[k] = true; });
      return d.analisis.temas.some(function (t) { return !have[sumKey(t)] && !isAdmin(t.titulo); });
    })[0];
    if (!dk) { if (resMsg) { resMsg = ""; if (window.DC) DC.refresh(); } autoFlash(); return; }
    resRun = true;
    function msg(m) { resMsg = m; if (window.DC) DC.refresh(); }
    var start = dk.analisis ? Promise.resolve(dk.analisis) : (msg("Organizando «" + dk.nombre + "» en temas…"), analyze(dk).then(function (an) { var d2 = GM.deck(dk.id); if (!d2) throw new Error("x"); d2 = GM.clone(d2); if (!d2.analisis) { d2.analisis = an; GM.putDeck(d2); } return d2.analisis; }));
    start.then(function (an) {
      var have = {}; (GM.deck(dk.id).resumenes || []).forEach(function (x) { have[sumKey(x)] = true; }); (GM.deck(dk.id).resDescartados || []).concat(GM.deck(dk.id).resOmitidos || []).forEach(function (k) { have[k] = true; });
      var todo = an.temas.filter(function (t) { return !have[sumKey(t)] && !isAdmin(t.titulo); }), i = 0, done = 0, stop = false;
      msg("Creando los ultra resúmenes de «" + dk.nombre + "»: 0 de " + todo.length + "…");
      function worker() {
        if (stop || i >= todo.length) return Promise.resolve();
        var t = todo[i++];
        return makeSummary(GM.deck(dk.id), t).then(function (r) {
          if (r.omitir) { omitKey(dk.id, "resOmitidos", r.key); return; }
          var d2 = GM.deck(dk.id); if (!d2) { stop = true; return; } d2 = GM.clone(d2);
          d2.resumenes = (d2.resumenes || []).filter(function (x) { return sumKey(x) !== sumKey(r); }).concat([r]); GM.putDeck(d2);
          done++; msg("Creando los ultra resúmenes de «" + dk.nombre + "»: " + done + " de " + todo.length + "…");
        }, function (e) { if (e && (e.code === "not_granted" || e.code === "no_ai" || e.code === "rate_limited")) stop = true; }).then(worker);
      }
      return Promise.all([worker(), worker(), worker()]).then(function () { if (done < todo.length) resFail[dk.id] = true; if (done) GM.earn(2 * done, 2 * done); });
    }).catch(function () { resFail[dk.id] = true; }).then(function () { resRun = false; resMsg = ""; if (window.DC) DC.refresh(); autoSummaries(); });
  }
  /* Flash cards: un dato preciso por tarjeta, solo de las diapositivas */
  function makeFlash(dk, t) {
    var prompt = RULES + "\n\nTarea: crea FLASH CARDS del tema «" + t.titulo + "» para memorizar para el examen SERUMS.\n" +
      "Devuelve: {\"cards\":[{\"f\":string,\"b\":string}]}\n" +
      "- Entre 4 y 10 tarjetas, según cuánto contenido haya. Cada tarjeta trata UN solo dato preciso (una definición, cifra, ley, criterio, clasificación, fármaco/dosis, signo).\n" +
      "- \"f\" (frente): pregunta o término corto y concreto, máx. 14 palabras. Nada de preguntas vagas como «¿Qué es importante de…?».\n" +
      "- \"b\" (reverso): respuesta concisa, máx. 22 palabras, con el dato exacto del texto.\n" +
      "- Sin tarjetas repetidas. Nada que no esté en las diapositivas.\n" + ADMIN_RULE + "- Si TODO el tema es administrativo, devuelve {\"cards\":[]}.\n\nDiapositivas " + t.desde + " a " + t.hasta + " de «" + dk.nombre + "»:\n\n" + slidesBlock(dk, t.desde, t.hasta);
    return ask(prompt, { modelTier: "default" }).then(function (r) {
      var cards = (r && r.cards || []).filter(function (c) { return c && c.f && c.b && !isAdmin(c.f) && !isAdmin(c.b); }).slice(0, 10).map(function (c) { return { id: GM.uid(), tema: sumKey(t), titulo: t.titulo, f: clip(c.f, 320), b: clip(c.b, 480) }; });
      return cards; /* vacío = tema administrativo, no se crean tarjetas */
    });
  }
  var flRun = false, flMsg = "", flFail = {};
  function autoFlash() {
    if (flRun || resRun) return;
    var dk = GM.decks().filter(function (d) {
      if (d.enCola || flFail[d.id] || !d.analisis || d.fuenteEliminada || !(d.slides || []).length) return false;
      var have = {}; (d.flash || []).forEach(function (c) { have[c.tema] = true; }); (d.flDescartados || []).concat(d.flOmitidos || []).forEach(function (k) { have[k] = true; });
      return d.analisis.temas.some(function (t) { return !have[sumKey(t)]; });
    })[0];
    if (!dk) { if (flMsg) { flMsg = ""; if (window.DC) DC.refresh(); } return; }
    flRun = true;
    function msg(m) { flMsg = m; if (window.DC) DC.refresh(); }
    var have = {}; (dk.flash || []).forEach(function (c) { have[c.tema] = true; }); (dk.flDescartados || []).concat(dk.flOmitidos || []).forEach(function (k) { have[k] = true; });
    var todo = dk.analisis.temas.filter(function (t) { return !have[sumKey(t)]; }), i = 0, done = 0, stop = false;
    msg("Creando flash cards de «" + dk.nombre + "»: 0 de " + todo.length + " temas…");
    function worker() {
      if (stop || i >= todo.length) return Promise.resolve();
      var t = todo[i++];
      return makeFlash(GM.deck(dk.id), t).then(function (cards) {
        if (!cards.length) { omitKey(dk.id, "flOmitidos", sumKey(t)); done++; return; }
        var d2 = GM.deck(dk.id); if (!d2) { stop = true; return; } d2 = GM.clone(d2);
        d2.flash = (d2.flash || []).filter(function (c) { return c.tema !== sumKey(t); }).concat(cards); GM.putDeck(d2);
        done++; msg("Creando flash cards de «" + dk.nombre + "»: " + done + " de " + todo.length + " temas…");
      }, function (e) { if (e && (e.code === "not_granted" || e.code === "no_ai" || e.code === "rate_limited")) stop = true; }).then(worker);
    }
    Promise.all([worker(), worker(), worker()]).then(function () { if (done < todo.length) flFail[dk.id] = true; }).catch(function () { flFail[dk.id] = true; })
      .then(function () { flRun = false; flMsg = ""; if (window.DC) DC.refresh(); autoFlash(); });
  }
  /* Busca SOLO las preguntas con alternativas que ya están en las diapositivas (no crea preguntas) */
  function extractQuestions(dk, onStep) {
    var groups = [], cur = [], size = 0;
    dk.slides.forEach(function (t, i) { t = (t || "").trim(); if (!t) return; var line = "[Diapositiva " + (i + 1) + "]\n" + t; if (size + line.length > 24000 && cur.length) { groups.push(cur); cur = []; size = 0; } cur.push(line); size += line.length; });
    if (cur.length) groups.push(cur);
    var found = [], seen = {}, idx = 0, done = 0, err = null;
    function norm(x) { return String(x).toLowerCase().replace(/[^a-záéíóúñü0-9]/g, ""); }
    /* Verificación: la pregunta tiene que estar escrita en la diapositiva (o sus vecinas). Si no, se descarta. */
    function wordsOf(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]+/g, " ").split(" ").filter(function (w) { return w.length >= 3; }); }
    function inSlides(q, alts) {
      var n = parseInt(q.diap, 10) || 0, txt = "";
      if (n > 0) for (var i = Math.max(1, n - 1); i <= Math.min(dk.slides.length, n + 1); i++) txt += " " + (dk.slides[i - 1] || "");
      else txt = dk.slides.join(" ");
      var have = {}; wordsOf(txt).forEach(function (w) { have[w] = 1; });
      function cover(str) { var ws = wordsOf(str); if (!ws.length) return 1; return ws.filter(function (w) { return have[w]; }).length / ws.length; }
      if (cover(q.p) < 0.8) return false;
      var altCov = alts.map(function (a) { return cover(a.t); });
      return altCov.filter(function (c) { return c >= 0.7; }).length >= Math.ceil(alts.length * 0.75);
    }
    /* Si la diapositiva trae una alternativa con recuadro rojo, esa es la clave (sin adivinar) */
    function markedAlt(q, alts) {
      var n = parseInt(q.diap, 10) || 0, txt = "";
      if (n > 0) for (var i = Math.max(1, n - 1); i <= Math.min(dk.slides.length, n + 1); i++) txt += "\n" + (dk.slides[i - 1] || "");
      var marks = [], re = /\[Respuesta marcada con recuadro rojo: ([^\]\n]+)\]/g, m; while ((m = re.exec(txt))) marks.push(m[1]);
      if (!marks.length) return "";
      function strip(x) { return wordsOf(String(x).replace(/^\s*([a-h]|\d)\s*[.)\-:]\s*/i, "")).join(" "); }
      var hit = [];
      alts.forEach(function (a) { var at = strip(a.t); if (!at) return; marks.forEach(function (mm) { var mt = strip(mm); if (mt && (mt === at || (at.length > 6 && mt.indexOf(at) >= 0) || (mt.length > 6 && at.indexOf(mt) >= 0))) if (hit.indexOf(a.l) < 0) hit.push(a.l); }); });
      return hit.length === 1 ? hit[0] : "";
    }
    function one(g) {
      var prompt = "Eres el asistente de GABMIND (examen SERUMS, Perú). Abajo está el texto de unas diapositivas de clase (las líneas [Texto de imagen] vienen de fotos de la diapositiva).\n" +
        "Tarea: COPIA las preguntas de opción múltiple que YA ESTÁN escritas en estas diapositivas, con sus alternativas.\n" +
        "Reglas estrictas:\n- NO crees, inventes, completes ni reformules preguntas. Si una diapositiva no trae una pregunta con alternativas, no devuelvas nada de ella.\n" +
        "- Copia el enunciado y cada alternativa tal cual (puedes corregir solo espacios o saltos de línea rotos).\n" +
        "- Solo preguntas con 2 o más alternativas (a, b, c, d, e o 1, 2, 3…). Usa letras minúsculas a, b, c… en el orden en que aparecen.\n" +
        "- \"clave\": la letra correcta SOLO si la diapositiva la indica (por ejemplo «Rpta: c», «Respuesta: B», «Clave: d», una alternativa marcada o señalada como correcta). Una línea «[Respuesta marcada con recuadro rojo: …]» significa que en la diapositiva esa alternativa está dentro de un rectángulo rojo: ESA es la correcta. Si no se indica, deja \"\". No la deduzcas.\n" +
        "- \"explicacion\": solo si la diapositiva trae una explicación o sustento de la respuesta; si no, \"\".\n" +
        "- \"tema\": 1 a 4 palabras del tema de la pregunta.\n" +
        "Responde SOLO JSON: {\"preguntas\":[{\"diap\":number,\"p\":string,\"alts\":[{\"l\":string,\"t\":string}],\"clave\":string,\"explicacion\":string,\"tema\":string}]}. Si no hay ninguna, {\"preguntas\":[]}.\n\n" + g.join("\n\n");
      return ask(prompt, { modelTier: "default" }).then(function (r) {
        (r && r.preguntas || []).forEach(function (q) {
          if (!q || !q.p || !q.alts || q.alts.length < 2) return;
          var alts = q.alts.slice(0, 8).map(function (a, i) { return { l: "abcdefgh".charAt(i), t: String(a && a.t != null ? a.t : a).slice(0, 400) }; }).filter(function (a) { return a.t.trim(); });
          if (alts.length < 2) return;
          if (!inSlides(q, alts) || isAdmin(q.p)) return;
          var k = norm(q.p) + "|" + alts.map(function (a) { return norm(a.t); }).join("|"); if (seen[k]) return; seen[k] = true;
          var origL = q.alts.map(function (a) { return String(a && a.l || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }), cl = String(q.clave || "").toLowerCase().replace(/[^a-z0-9]/g, ""), pos = origL.indexOf(cl);
          if (pos < 0 && /^[a-h]$/.test(cl)) pos = "abcdefgh".indexOf(cl);
          var mk = markedAlt(q, alts); if (mk) pos = "abcdefgh".indexOf(mk);
          found.push({ id: GM.uid(), diap: parseInt(q.diap, 10) || 0, p: String(q.p).slice(0, 1200), alts: alts, clave: pos >= 0 && pos < alts.length ? alts[pos].l : "", exp: String(q.explicacion || "").slice(0, 800), tema: String(q.tema || "General").slice(0, 60) });
        });
      });
    }
    function worker() { if (err || idx >= groups.length) return Promise.resolve(); var g = groups[idx++]; return one(g).catch(function (e) { err = e; }).then(function () { done++; if (onStep) onStep(done, groups.length); return worker(); }); }
    if (!groups.length) return Promise.resolve([]);
    if (onStep) onStep(0, groups.length);
    var first = groups[idx++];
    return one(first).catch(function (e) { err = e; }).then(function () { done++; if (onStep) onStep(done, groups.length); if (!err) return Promise.all([worker(), worker(), worker()]); }).then(function () {
      if (err && !found.length) throw err;
      found.sort(function (a, b) { return a.diap - b.diap; });
      return found;
    });
  }
  /* Lee con IA el texto de las imágenes de cada diapositiva y decide si sirve para estudiar */
  function readImages(slides, onStep) {
    var imgs = slides.imgs || [], todo = [];
    imgs.forEach(function (list, k) { if (list && list.length) todo.push(k); });
    var out = [];
    if (!todo.length) return Promise.resolve({ slides: slides.slice(), imagenes: out, fallo: "" });
    var copy = slides.slice(), idx = 0, fallo = "", pendFinal = [];
    return GM.sample().then(function (sample) {
      if (!sample) { fallo = "no_ai"; return; }
      return (sample.limits ? sample.limits().catch(function () { return {}; }) : Promise.resolve({})).then(function (lim) {
        if (lim && lim.images === false) { fallo = "no_img"; return; }
        var done = 0;
        function one(k, intento) {
          return Promise.all(imgs[k].map(function (f) { return f(); })).then(function (blobs) {
            blobs = blobs.filter(Boolean);
            if (!blobs.length) return;
            var prompt = "Eres el asistente de estudio de GABMIND (examen SERUMS, Perú). Te paso " + (blobs.length === 1 ? "una imagen" : blobs.length + " imágenes") + " de la diapositiva " + (k + 1) + " de una clase.\n" +
              "Texto que ya tiene la diapositiva (puede estar vacío):\n«" + String(copy[k] || "").slice(0, 1500) + "»\n\n" +
              "1) Transcribe TODO el texto legible de las imágenes, tal cual, en orden de lectura (si es una tabla, fila por fila con « | »; si es un esquema, cada recuadro en una línea con flechas «→»). No inventes ni completes lo que no se lee. Si una alternativa está encerrada en un rectángulo o recuadro rojo, agrega al final una línea así: «[Respuesta marcada con recuadro rojo: <texto de esa alternativa>]».\n" +
              "2) Decide si ese contenido sirve para estudiar (definiciones, datos, cifras, leyes, clasificaciones, tablas, esquemas) o si es decorativo (foto sin texto, logo, portada, imagen ilustrativa).\n" +
              "Responde SOLO JSON: {\"texto\":string,\"tipo\":\"texto\"|\"tabla\"|\"esquema\"|\"foto\"|\"logo\"|\"decorativa\",\"importante\":boolean,\"motivo\":string (máx. 15 palabras)}";
            return sample.json(prompt, { images: blobs, modelTier: "quick" }).then(function (r) {
              var t = String((r && r.texto) || "").trim().slice(0, 4000), imp = !!(r && r.importante) && t.length > 0;
              out.push({ n: k + 1, texto: t, tipo: String((r && r.tipo) || "").slice(0, 20), importante: imp, motivo: String((r && r.motivo) || "").slice(0, 160) });
              if (imp) copy[k] = (copy[k] ? copy[k] + "\n" : "") + "[Texto de imagen] " + t;
            }).catch(function (e) {
              if (e && e.code === "rate_limited" && intento < 2) return new Promise(function (ok) { setTimeout(ok, 4000 * (intento + 1)); }).then(function () { return one(k, intento + 1); });
              if (e && (e.code === "not_granted" || e.code === "rate_limited")) { fallo = e.code; failed.push(k + 1); return; }
              out.push({ n: k + 1, texto: "", tipo: "", importante: false, motivo: "No se pudo leer esta imagen.", error: true });
            });
          }).then(function () { done++; if (onStep) onStep(done, todo.length); });
        }
        var failed = [];
        // 4 diapositivas a la vez; la primera sola para que el permiso de la IA se pida una sola vez
        function worker() { if (fallo || idx >= todo.length) return Promise.resolve(); var k = todo[idx++]; return one(k, 0).then(worker); }
        if (onStep) onStep(0, todo.length);
        var first = todo[idx++];
        return one(first, 0).then(function () { if (fallo) return; return Promise.all([worker(), worker(), worker(), worker()]); }).then(function () {
          if (fallo) failed = failed.concat(todo.slice(idx).map(function (k) { return k + 1; }));
          pendFinal = failed.sort(function (a, b) { return a - b; });
        });
      });
    }).catch(function () { fallo = fallo || "no_ai"; }).then(function () {
      out.sort(function (a, b) { return a.n - b.n; });
      if (fallo && !pendFinal.length) pendFinal = todo.slice(Math.max(0, idx - 1)).map(function (k) { return k + 1; });
      return { slides: copy, imagenes: out, fallo: fallo, pendientes: fallo ? pendFinal : [] };
    });
  }
  function readFile(file, onStep) {
    var name = file.name || "archivo", ext = (name.split(".").pop() || "").toLowerCase();
    if (ext === "pptx") return readPptx(file, onStep);
    if (ext === "pdf") return readPdf(file, onStep);
    if (ext === "txt" || ext === "md") return file.text().then(function (t) { return t.split(/\n\s*\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean); });
    if (ext === "ppt") return Promise.reject(new Error("Los archivos .ppt antiguos no se pueden leer en el navegador. Ábrelo en PowerPoint y guárdalo como .pptx o como PDF, y súbelo de nuevo."));
    return Promise.reject(new Error("Formato no admitido. Sube un PPTX o un PDF."));
  }

  /* ---------- IA ---------- */
  /* Diapositivas que son preguntas de examen: van al banco, no a infografías ni ultra resúmenes */
  function qSlides(dk) {
    var set = {};
    (dk.preguntas || []).forEach(function (q) { var n = parseInt(q.diap, 10); if (n > 0) set[n] = true; });
    (dk.slides || []).forEach(function (t, i) {
      t = String(t || "");
      var alts = (t.match(/^\s*\(?[a-eA-E]\s*[.)\-:]\s+\S/gm) || []).length;
      if (t.indexOf(MARK) >= 0 || (alts >= 2 && /[?¿]/.test(t))) set[i + 1] = true;
    });
    return set;
  }
  function contentSlides(dk, from, to) {
    var q = qSlides(dk), n = 0;
    for (var i = from; i <= to && i <= (dk.slides || []).length; i++) if (!q[i] && String(dk.slides[i - 1] || "").trim()) n++;
    return n;
  }
  function slidesBlock(dk, from, to, sinPreguntas) {
    var out = [], total = 0, q = sinPreguntas ? qSlides(dk) : {};
    for (var i = from; i <= to && i <= dk.slides.length; i++) { if (q[i]) continue; var t = (dk.slides[i - 1] || "").trim(); if (!t) continue; var line = "[Diapositiva " + i + "]\n" + t; total += line.length; if (total > 60000) break; out.push(line); }
    return out.join("\n\n");
  }
  function ask(prompt, opts) {
    return GM.sample().then(function (sample) {
      if (!sample) { var e = new Error("La inteligencia artificial no está disponible aquí. Abre GABMIND desde su link de Claude para usarla."); e.code = "no_ai"; throw e; }
      return sample.json(prompt, Object.assign({ modelTier: "default" }, opts || {}));
    }).catch(function (e) {
      if (e && e.code === "not_granted") { var x = new Error("No diste permiso para usar la IA. Vuelve a tocar el botón y acepta el permiso."); x.code = e.code; throw x; }
      if (e && e.code === "rate_limited") { var y = new Error("La IA está ocupada. Espera un minuto y vuelve a intentarlo."); y.code = e.code; throw y; }
      throw e;
    });
  }
  var RULES = "Eres el asistente de estudio de GABMIND, una app para preparar el examen SERUMS (Perú). Trabajas SOLO con el texto de las diapositivas que te paso: no inventes datos, cifras, fechas ni leyes que no estén en ese texto. Si algo no está claro en el texto, no lo agregues. Escribe en español de Perú, claro y breve. Responde ÚNICAMENTE con JSON válido, sin texto antes ni después.";
  function analyze(dk) {
    var empty = []; dk.slides.forEach(function (t, i) { if (!(t || "").trim()) empty.push(i + 1); });
    var prompt = RULES + "\n\nTarea: organiza esta presentación en temas principales para hacer hojas de estudio A4. Cada tema agrupa diapositivas consecutivas.\nDevuelve: {\"temas\":[{\"titulo\":string,\"subtemas\":[string],\"desde\":number,\"hasta\":number}],\"advertencias\":[string]}.\n- Entre 1 y 12 temas, en el orden de la presentación, cubriendo todas las diapositivas con texto.\n- 2 a 6 subtemas cortos por tema.\n- En advertencias, menciona solo problemas reales (por ejemplo: texto cortado, diapositivas que parecen tablas o imágenes sin texto).\n\nPresentación: " + dk.nombre + " (" + dk.slides.length + " diapositivas)\n\n" + slidesBlock(dk, 1, dk.slides.length);
    return ask(prompt).then(function (r) {
      var temas = (r && r.temas || []).filter(function (t) { return t && t.titulo; }).map(function (t) {
        var a = Math.max(1, parseInt(t.desde, 10) || 1), b = Math.min(dk.slides.length, parseInt(t.hasta, 10) || a);
        return { titulo: String(t.titulo).slice(0, 120), subtemas: (t.subtemas || []).map(function (s) { return String(s).slice(0, 80); }).slice(0, 8), desde: a, hasta: Math.max(a, b) };
      });
      if (!temas.length) throw new Error("La IA no encontró temas en esta presentación. Revisa que tenga texto.");
      var adv = (r.advertencias || []).map(String).slice(0, 5);
      if (empty.length) adv.unshift("Las diapositivas " + empty.join(", ") + " no tienen texto ni imágenes con texto. GABMIND no puede usarlas.");
      var deco = (dk.imagenes || []).filter(function (x) { return !x.importante && !x.error; }).map(function (x) { return x.n; });
      if (deco.length) adv.push("Imágenes que no aportan para estudiar (fotos o decoración), no se usaron: diapositiva" + (deco.length > 1 ? "s " : " ") + deco.join(", ") + ".");
      return { temas: temas, advertencias: adv, at: Date.now() };
    });
  }
  function makeSheet(dk, temas, n, total) {
    var from = temas[0].desde, to = temas[temas.length - 1].hasta;
    var titulos = temas.map(function (t) { return t.titulo + (t.subtemas.length ? " (" + t.subtemas.join("; ") + ")" : ""); }).join(" | ");
    var prompt = RULES + "\n\nTarea: crea UNA hoja de estudio A4 (infografía para repasar) sobre: " + titulos + ".\nIMPORTANTE: cada texto debe ser una idea COMPLETA y con sentido, que termine en punto; nunca dejes frases a medias. Sé breve: \"texto\" máx. 60 palabras, cada punto máx. 20 palabras, \"ojo\" y \"truco\" máx. 35 palabras.\nElige el estilo con criterio:\n- \"mnemo\": si el contenido es una secuencia o lista que se debe recitar en orden (pasos, criterios, siglas). Incluye una palabra o sigla mnemotécnica cuyas letras salgan del contenido.\n- \"apuntes\": si es teoría larga o conceptual.\n- \"ilustrado\": si hay conceptos, fechas, cifras y clasificaciones.\nDevuelve: {\"estilo\":\"ilustrado|mnemo|apuntes\",\"titulo\":string,\"subtitulo\":string,\"area\":string,\"bloques\":[{\"titulo\":string,\"texto\":string,\"puntos\":[string],\"cifra\":string,\"cifra_detalle\":string}],\"mnemo\":{\"palabra\":string,\"letras\":[{\"letra\":string,\"titulo\":string,\"detalle\":string}]} o null,\"ojo\":string,\"truco\":string,\"repaso\":[{\"p\":string,\"r\":string}]}\nReglas:\n- 3 a 6 bloques; \"cifra\" solo si hay un número, año o dato clave en el texto (si no, cadena vacía).\n- \"ojo\": lo más preguntable para el examen. \"truco\": una forma de recordar, sin inventar datos.\n- \"repaso\": 3 preguntas cortas con su respuesta corta.\n- Todo debe poder comprobarse en las diapositivas.\n" + ADMIN_RULE + "- Si el título de la hoja menciona la presentación o el temario del curso, no lo pongas: titula solo con el contenido.\n\nDiapositivas " + from + " a " + to + " de «" + dk.nombre + "» (hoja " + n + " de " + total + "):\n\n" + slidesBlock(dk, from, to, true);
    return ask(prompt, { modelTier: "default" }).then(function (r) {
      if (!r || !r.titulo) throw new Error("La IA no devolvió la hoja. Inténtalo de nuevo.");
      var est = ["ilustrado", "mnemo", "apuntes"].indexOf(r.estilo) >= 0 ? r.estilo : "ilustrado";
      function s(v, n) { return clip(v, Math.round((n || 400) * 1.6)); }
      var info = {
        id: GM.uid(), estilo: est, titulo: s(r.titulo, 120), subtitulo: s(r.subtitulo, 160), area: s(r.area, 60), desde: from, hasta: to, creado: Date.now(),
        bloques: (r.bloques || []).slice(0, 6).map(function (b) { return { titulo: s(b.titulo, 80), texto: s(b.texto, 500), puntos: (b.puntos || []).slice(0, 7).map(function (x) { return s(x, 160); }), cifra: s(b.cifra, 24), cifra_detalle: s(b.cifra_detalle, 120) }; }),
        mnemo: r.mnemo && r.mnemo.letras && r.mnemo.letras.length ? { palabra: s(r.mnemo.palabra, 20), letras: r.mnemo.letras.slice(0, 9).map(function (l) { return { letra: s(l.letra, 3), titulo: s(l.titulo, 60), detalle: s(l.detalle, 220) }; }) } : null,
        ojo: s(r.ojo, 300), truco: s(r.truco, 300),
        repaso: (r.repaso || []).slice(0, 4).map(function (q) { return { p: s(q.p, 200), r: s(q.r, 160) }; })
      };
      return { info: cleanInfo(info), preguntas: [] };
    });
  }
  function makeMap(dk, from, to, titulo, sinPreguntas) {
    var prompt = RULES + "\n\nTarea: crea un mapa mental de las diapositivas indicadas.\nDevuelve: {\"centro\":string,\"ramas\":[{\"titulo\":string,\"hijos\":[string]}]}\n- 3 a 6 ramas, 2 a 5 hijos cortos por rama (máximo 8 palabras cada uno).\n" + ADMIN_RULE + "\n" + (titulo ? "Tema: " + titulo + "\n" : "") + "Diapositivas " + from + " a " + to + " de «" + dk.nombre + "»:\n\n" + slidesBlock(dk, from, to, !!sinPreguntas);
    return ask(prompt).then(function (r) {
      if (!r || !r.centro || !r.ramas) throw new Error("La IA no devolvió el mapa. Inténtalo de nuevo.");
      return { centro: clip(r.centro, 90), ramas: r.ramas.filter(function (b) { return !isAdmin(b.titulo); }).slice(0, 6).map(function (b) { return { titulo: clip(b.titulo, 90), hijos: (b.hijos || []).filter(function (h) { return !isAdmin(h); }).slice(0, 5).map(function (h) { return clip(h, 110); }) }; }) };
    });
  }

  /* ---------- Logros ---------- */
  function streak() {
    var s = GM.get("stats", { dias: {} }).dias || {}, n = 0, d = new Date();
    var studied = function (t) { var x = s[t]; return x && ((x.min || 0) > 0 || (x.preg || 0) > 0); };
    if (!studied(GM.today(d))) d = new Date(d.getTime() - DAY);
    while (studied(GM.today(d))) { n++; d = new Date(d.getTime() - DAY); }
    return n;
  }
  function totals() {
    var s = GM.get("stats", { dias: {} }).dias || {}, t = { min: 0, pomos: 0, preg: 0, ok: 0, dias: 0 };
    Object.keys(s).forEach(function (k) { var x = s[k]; t.min += x.min || 0; t.pomos += x.pomos || 0; t.preg += x.preg || 0; t.ok += x.ok || 0; if ((x.min || 0) > 0 || (x.preg || 0) > 0) t.dias++; });
    var decks = GM.decks(); t.ppts = decks.length; t.infos = 0; t.mapas = 0; decks.forEach(function (d) { t.infos += (d.infos || []).length; t.mapas += (d.mapas || []).length; });
    t.mapas += (GM.get("mapas", { items: [] }).items || []).length;
    t.tareas = (GM.get("tareas", { items: [] }).items || []).filter(function (x) { return x.done; }).length;
    t.racha = streak(); t.mindi = GM.get("mindi", GM.mindiBase());
    return t;
  }

  /* Eliminar solo el archivo de origen: se borra el texto de las diapositivas, se conservan los materiales */
  function dropSource(id) {
    var d = GM.deck(id); if (!d || d.fuenteEliminada) return false;
    d = GM.clone(d);
    d.fuenteEliminada = { fecha: Date.now(), diapositivas: (d.slides || []).length, imagenes: (d.imagenes || []).length };
    d.slides = []; d.imagenes = []; d.imgPend = []; d.pregBuscadas = true;
    GM.putDeck(d); return true;
  }
  /* Categoría automática por nombre: «Investigación 1», «Investigación 2»… → «Investigación» */
  function categoria(nombre) {
    var n = String(nombre || "").trim(), m = /^(.*?\D)[\s_.\-#]*(?:(?:n[°º]|nro\.?|no\.)\s*)?(\d+)\s*$/i.exec(n);
    var base = m && m[1].replace(/[\s_.\-#]+$/, "").trim(), num = m ? parseInt(m[2], 10) : null;
    if (!base || base.length < 2) { base = n; num = null; }
    var key = base.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
    return { nombre: base, key: key, num: num };
  }


  /* =====================================================================
     Procesar y generar todo: cola guardada en tu cuenta (GM «procesos»).
     Sigue mientras GABMIND esté abierta en cualquier sección; si la cierras,
     continúa sola desde la etapa en que quedó cuando vuelves a abrirla.
     Solo la lectura de los PDF necesita los archivos, así que esa etapa
     tiene que terminar con la app abierta.
     ===================================================================== */
  var ETAPAS = [
    ["recibido", "PDF recibido"], ["lectura", "Lectura y extracción de contenido"], ["analisis", "Análisis de diapositivas"],
    ["banco", "Banco de preguntas (las de tus diapositivas)"], ["resumenes", "Generación de ultra resúmenes"], ["infografias", "Generación de infografías"],
    ["flash", "Creación de flash cards"], ["mapas", "Generación de mapas mentales"], ["repaso", "Material de repaso"], ["publicacion", "Publicación de todos los recursos"]
  ];
  var TAB = "t" + Math.random().toString(36).slice(2, 10), jRun = false, jLive = {}, jHb = null;
  /* cada clase se procesa SOLO en el dispositivo (navegador) donde se subió: así dos pantallas abiertas no se pisan */
  var DEV = (function () { try { var d = localStorage.getItem("gabmind-dispositivo"); if (!d) { d = "d" + Math.random().toString(36).slice(2, 12); localStorage.setItem("gabmind-dispositivo", d); } return d; } catch (e) { return TAB; } })();
  var MAPCOL = ["#C8283C", "#3D78C2", "#B8860B", "#0E8F6A", "#7A4FA0"];
  function jobs() { return (GM.get("procesos", { items: [] }).items || []); }
  function job(id) { return jobs().filter(function (j) { return j.id === id; })[0] || null; }
  function patchJob(id, fn) { GM.patch("procesos", { items: [] }, function (d) { (d.items || []).forEach(function (j) { if (j.id === id) fn(j); }); }); }
  function stage(id, k, e, m) { jLive[id] = e === "proceso" ? (m || "") : ""; patchJob(id, function (j) { j.etapas[k] = { e: e, m: m || "", at: Date.now() }; }); if (window.DC) DC.refresh(); }
  function live(id, m) { jLive[id] = m; if (window.DC) DC.refresh(); }
  function aviso(o) { GM.patch("avisos", { items: [] }, function (d) { d.items = (d.items || []).concat([Object.assign({ id: GM.uid(), at: Date.now(), leido: false }, o)]).slice(-30); }); }
  function newJob(nombre, archivos) {
    var et = {}; ETAPAS.forEach(function (x) { et[x[0]] = { e: "pendiente", m: "" }; });
    et.recibido = { e: "ok", m: archivos.length + (archivos.length === 1 ? " PDF recibido: " : " PDF recibidos, en este orden: ") + archivos.map(function (a) { return "«" + a + "»"; }).join(", "), at: Date.now() };
    var j = { id: GM.uid(), nombre: nombre, archivos: archivos, creado: Date.now(), estado: "activo", etapas: et, deckId: "", lock: { tab: TAB, at: Date.now() }, dev: DEV };
    GM.patch("procesos", { items: [] }, function (d) { d.items = (d.items || []).concat([j]).slice(-40); });
    return j.id;
  }
  /* la IA a veces está ocupada: se reintenta con calma antes de dar error */
  function retry(fn, n) {
    n = n == null ? 3 : n;
    return fn().catch(function (e) {
      if (n <= 0 || (e && (e.code === "not_granted" || e.code === "no_ai"))) throw e;
      var wait = e && e.code === "rate_limited" ? 25000 : 4000;
      return new Promise(function (ok) { setTimeout(ok, wait); }).then(function () { return retry(fn, n - 1); });
    });
  }
  function pool(items, k, fn) {
    var i = 0, fails = 0, fatal = null;
    function w() { if (fatal || i >= items.length) return Promise.resolve(); var it = items[i++]; return retry(function () { return fn(it); }).catch(function (e) { fails++; if (e && (e.code === "not_granted" || e.code === "no_ai")) fatal = e; }).then(w); }
    var ws = []; for (var x = 0; x < k; x++) ws.push(w());
    return Promise.all(ws).then(function () { if (fatal) throw fatal; return fails; });
  }
  /* PDF largos: el análisis se hace por partes (por archivo y por tamaño) y luego se une */
  function analyzeBig(dk) {
    var parts = [], cur = null, size = 0, partes = dk.partes || [{ desde: 1, hasta: dk.slides.length }];
    partes.forEach(function (p) {
      cur = { a: p.desde, b: p.desde - 1 }; size = 0;
      for (var i = p.desde; i <= p.hasta; i++) {
        var L = String(dk.slides[i - 1] || "").length;
        if (cur.b >= cur.a && (size + L > 40000 || cur.b - cur.a + 1 >= 45)) { parts.push(cur); cur = { a: i, b: i - 1 }; size = 0; }
        cur.b = i; size += L;
      }
      if (cur.b >= cur.a) parts.push(cur);
    });
    var temas = [], adv = [];
    return parts.reduce(function (pr, pt) {
      return pr.then(function () {
        var sub = { nombre: dk.nombre, slides: dk.slides.slice(pt.a - 1, pt.b), imagenes: (dk.imagenes || []).filter(function (x) { return x.n >= pt.a && x.n <= pt.b; }).map(function (x) { return Object.assign({}, x, { n: x.n - pt.a + 1 }); }) };
        return retry(function () { return analyze(sub); }).then(function (an) {
          an.temas.forEach(function (t) { temas.push({ titulo: t.titulo, subtemas: t.subtemas, desde: t.desde + pt.a - 1, hasta: t.hasta + pt.a - 1 }); });
          an.advertencias.forEach(function (a) { if (adv.indexOf(a) < 0) adv.push(a); });
        });
      });
    }, Promise.resolve()).then(function () {
      /* continuidad: si un tema sigue en la parte siguiente con el mismo título, se une */
      var out = [];
      temas.forEach(function (t) { var last = out[out.length - 1]; if (last && tnorm(last.titulo) === tnorm(t.titulo) && t.desde <= last.hasta + 1) { last.hasta = Math.max(last.hasta, t.hasta); t.subtemas.forEach(function (x) { if (last.subtemas.indexOf(x) < 0) last.subtemas.push(x); }); } else out.push(t); });
      return { temas: out, advertencias: adv.slice(0, 8), at: Date.now() };
    });
  }
  function tnorm(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function studyTemas(dk) {
    var ts = (dk.analisis ? dk.analisis.temas : []).filter(function (t) { return !isAdmin(t.titulo) && contentSlides(dk, t.desde, t.hasta) > 0; });
    return ts;
  }
  /* hojas muy resumidas: ~15 diapositivas de contenido por hoja, juntando temas vecinos */
  function sheetPlan(dk) {
    var ts = studyTemas(dk); if (!ts.length) return [];
    var n = 0; ts.forEach(function (t) { n += contentSlides(dk, t.desde, t.hasta); });
    var pages = Math.max(1, Math.min(20, ts.length, Math.ceil(n / 15))), groups = [];
    for (var g = 0; g < pages; g++) groups.push([]);
    ts.forEach(function (t, i) { groups[Math.floor(i * pages / ts.length)].push(sumKey(t)); });
    return groups.filter(function (g) { return g.length; });
  }
  function temasOf(dk, keys) { var all = dk.analisis ? dk.analisis.temas : []; return keys.map(function (k) { return all.filter(function (t) { return sumKey(t) === k; })[0]; }).filter(Boolean); }
  function mapNode(t, kids, c) { return { id: "n" + Math.random().toString(36).slice(2, 9), text: t, kids: kids || [], color: c || "" }; }
  function makeRepaso(dk, temas) {
    var from = temas[0].desde, to = temas[temas.length - 1].hasta;
    var prompt = RULES + "\n\nTarea: arma MATERIAL DE REPASO para el examen SERUMS de los temas: " + temas.map(function (t) { return t.titulo; }).join(" | ") + ".\n" +
      "Devuelve: {\"fundamentales\":[string],\"memorizar\":[{\"dato\":string,\"valor\":string}],\"alta\":[string],\"complemento\":string}\n" +
      "- \"fundamentales\": 3 a 8 conceptos base, cada uno en una línea (máx. 25 palabras).\n" +
      "- \"memorizar\": 3 a 10 datos exactos para memorizar (cifras, plazos, leyes, artículos, clasificaciones, siglas), tal como aparecen.\n" +
      "- \"alta\": 2 a 6 puntos de ALTA importancia para el examen.\n" +
      "- \"complemento\": una aclaración breve que ayude a entender, SOLO si hace falta; puede ir más allá de las diapositivas pero NO debe contradecirlas. Si no hace falta, \"\".\n" +
      "- Todo lo demás debe salir de las diapositivas, sin inventar.\n" + ADMIN_RULE + "\nDiapositivas " + from + " a " + to + " de «" + dk.nombre + "»:\n\n" + slidesBlock(dk, from, to, true);
    return ask(prompt, { modelTier: "default" }).then(function (r) {
      function s(v, n) { return clip(v, Math.round(n * 1.6)); }
      if (!r) throw new Error("La IA no devolvió el material de repaso.");
      var o = { id: GM.uid(), titulo: temas.map(function (t) { return t.titulo; }).join(" · ").slice(0, 160), desde: from, hasta: to, creado: Date.now(),
        fundamentales: (r.fundamentales || []).map(function (x) { return s(x, 240); }).filter(function (x) { return x && !isAdmin(x); }).slice(0, 8),
        memorizar: (r.memorizar || []).map(function (x) { return { dato: s(x && x.dato, 140), valor: s(x && x.valor, 220) }; }).filter(function (x) { return x.dato && x.valor && !isAdmin(x.dato + " " + x.valor); }).slice(0, 10),
        alta: (r.alta || []).map(function (x) { return s(x, 240); }).filter(function (x) { return x && !isAdmin(x); }).slice(0, 6),
        complemento: isAdmin(r.complemento) ? "" : s(r.complemento, 500) };
      if (!o.fundamentales.length && !o.memorizar.length && !o.alta.length) throw new Error("El material de repaso salió vacío.");
      return o;
    });
  }
  function putDeckFn(id, fn) { var d2 = GM.deck(id); if (!d2) return null; d2 = GM.clone(d2); fn(d2); GM.putDeck(d2); return d2; }
  var STAGE_FN = {
    analisis: function (j, dk) {
      if (dk.analisis && dk.analisis.temas && dk.analisis.temas.length) return Promise.resolve(dk.analisis.temas.length + " temas encontrados.");
      live(j.id, "Organizando las diapositivas en temas…");
      return analyzeBig(dk).then(function (an) { putDeckFn(dk.id, function (d) { d.analisis = an; }); return an.temas.length + (an.temas.length === 1 ? " tema: " : " temas: ") + an.temas.map(function (t) { return t.titulo; }).slice(0, 6).join(" · ") + (an.temas.length > 6 ? "…" : ""); });
    },
    banco: function (j, dk) {
      live(j.id, "Buscando las preguntas con alternativas de tus diapositivas…");
      return retry(function () { return extractQuestions(GM.deck(dk.id), function (a, b) { if (b > 1) live(j.id, "Buscando preguntas: parte " + a + " de " + b + "…"); }); }).then(function (qs) {
        putDeckFn(dk.id, function (d) { d.preguntas = qs; d.pregBuscadas = true; });
        var ck = qs.filter(function (q) { return q.clave; }).length;
        return qs.length ? qs.length + (qs.length === 1 ? " pregunta" : " preguntas") + " de tus diapositivas (" + ck + " con su respuesta del recuadro rojo)." : "Tus diapositivas no traen preguntas con alternativas.";
      });
    },
    resumenes: function (j, dk) {
      var d = GM.deck(dk.id), have = {}; (d.resumenes || []).forEach(function (x) { have[sumKey(x)] = 1; }); (d.resDescartados || []).concat(d.resOmitidos || []).forEach(function (k) { have[k] = 1; });
      var todo = (d.analisis.temas || []).filter(function (t) { return !have[sumKey(t)] && !isAdmin(t.titulo); }), done = 0;
      live(j.id, "Ultra resúmenes: 0 de " + todo.length + "…");
      return pool(todo, 3, function (t) {
        return makeSummary(GM.deck(dk.id), t).then(function (r) {
          if (r.omitir) omitKey(dk.id, "resOmitidos", r.key);
          else putDeckFn(dk.id, function (x) { x.resumenes = (x.resumenes || []).filter(function (y) { return sumKey(y) !== sumKey(r); }).concat([r]); });
          done++; live(j.id, "Ultra resúmenes: " + done + " de " + todo.length + "…");
        });
      }).then(function (fails) { var n = (GM.deck(dk.id).resumenes || []).length; if (fails) throw new Error(fails + (fails === 1 ? " tema quedó" : " temas quedaron") + " sin ultra resumen (la IA no respondió)."); return n + (n === 1 ? " ultra resumen listo." : " ultra resúmenes listos."); });
    },
    infografias: function (j, dk) {
      var plan = j.infoPlan || sheetPlan(GM.deck(dk.id)); if (!j.infoPlan) patchJob(j.id, function (x) { x.infoPlan = plan; });
      if (!plan.length) return Promise.resolve("No hay temas de contenido para infografías (solo preguntas o datos del curso).");
      var hechas = (GM.deck(dk.id).infos || []).filter(function (x) { return x.proceso === j.id; }).map(function (x) { return x.grupo; }), todo = plan.map(function (g, i) { return i; }).filter(function (i) { return hechas.indexOf(i) < 0; }), done = plan.length - todo.length;
      live(j.id, "Infografías: " + done + " de " + plan.length + "…");
      return pool(todo, 2, function (i) {
        var ts = temasOf(GM.deck(dk.id), plan[i]); if (!ts.length) return Promise.resolve();
        return makeSheet(GM.deck(dk.id), ts, i + 1, plan.length).then(function (r) {
          r.info.grupo = i; r.info.proceso = j.id;
          putDeckFn(dk.id, function (x) { x.infos = (x.infos || []).filter(function (y) { return !(y.proceso === j.id && y.grupo === i); }).concat([r.info]); x.infos.sort(function (a, b) { return (a.desde || 0) - (b.desde || 0); }); });
          patchJob(j.id, function (x) { x.infoHechas = (x.infoHechas || []).concat([i]); });
          done++; live(j.id, "Infografías: " + done + " de " + plan.length + "…");
        });
      }).then(function (fails) { if (fails) throw new Error(fails + " de " + plan.length + (plan.length === 1 ? " infografía" : " infografías") + " no se pudieron crear."); return plan.length + (plan.length === 1 ? " infografía A4 lista." : " infografías A4 listas (juntando temas vecinos)."); });
    },
    flash: function (j, dk) {
      var d = GM.deck(dk.id), have = {}; (d.flash || []).forEach(function (c) { have[c.tema] = 1; }); (d.flDescartados || []).concat(d.flOmitidos || []).forEach(function (k) { have[k] = 1; });
      var todo = studyTemas(d).filter(function (t) { return !have[sumKey(t)]; }), done = 0;
      live(j.id, "Flash cards: 0 de " + todo.length + " temas…");
      return pool(todo, 3, function (t) {
        return makeFlash(GM.deck(dk.id), t).then(function (cards) {
          if (!cards.length) omitKey(dk.id, "flOmitidos", sumKey(t));
          else putDeckFn(dk.id, function (x) { x.flash = (x.flash || []).filter(function (c) { return c.tema !== sumKey(t); }).concat(cards); });
          done++; live(j.id, "Flash cards: " + done + " de " + todo.length + " temas…");
        });
      }).then(function (fails) { var n = (GM.deck(dk.id).flash || []).length; if (fails) throw new Error(fails + (fails === 1 ? " tema quedó" : " temas quedaron") + " sin flash cards."); return n + " flash cards listas."; });
    },
    mapas: function (j, dk) {
      var plan = (job(j.id) || {}).infoPlan || sheetPlan(GM.deck(dk.id));
      if (!plan.length) return Promise.resolve("No hay temas de contenido para mapas mentales.");
      var hechos = (GM.get("mapas", { items: [] }).items || []).filter(function (m) { return m.proceso === j.id; }).map(function (m) { return m.grupo; }), todo = plan.map(function (g, i) { return i; }).filter(function (i) { return hechos.indexOf(i) < 0; }), done = plan.length - todo.length;
      live(j.id, "Mapas mentales: " + done + " de " + plan.length + "…");
      return pool(todo, 2, function (i) {
        var ts = temasOf(GM.deck(dk.id), plan[i]); if (!ts.length) return Promise.resolve();
        var from = ts[0].desde, to = ts[ts.length - 1].hasta;
        return makeMap(GM.deck(dk.id), from, to, ts.map(function (t) { return t.titulo; }).join(" · "), true).then(function (r) {
          var m = { id: GM.uid(), title: r.centro, subject: dk.nombre, root: mapNode(r.centro, r.ramas.map(function (b, k) { return mapNode(b.titulo, b.hijos.map(function (h) { return mapNode(h); }), MAPCOL[k % MAPCOL.length]); })), src: "Generado de «" + dk.nombre + "» · diapositivas " + from + "–" + to, t: Date.now(), deckId: dk.id, proceso: j.id, grupo: i };
          GM.patch("mapas", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return !(x.proceso === j.id && x.grupo === i); }).concat([m]); });
          patchJob(j.id, function (x) { x.mapHechos = (x.mapHechos || []).concat([i]); });
          done++; live(j.id, "Mapas mentales: " + done + " de " + plan.length + "…");
        });
      }).then(function (fails) { if (fails) throw new Error(fails + " de " + plan.length + " mapas mentales no se pudieron crear."); return plan.length + (plan.length === 1 ? " mapa mental listo." : " mapas mentales listos."); });
    },
    repaso: function (j, dk) {
      var plan = (job(j.id) || {}).infoPlan || sheetPlan(GM.deck(dk.id));
      if (!plan.length) return Promise.resolve("No hay temas de contenido para repasar.");
      var hechos = (GM.deck(dk.id).repaso || []).map(function (x) { return x.grupo; }), todo = plan.map(function (g, i) { return i; }).filter(function (i) { return hechos.indexOf(i) < 0; }), done = plan.length - todo.length;
      live(j.id, "Material de repaso: " + done + " de " + plan.length + "…");
      return pool(todo, 2, function (i) {
        var ts = temasOf(GM.deck(dk.id), plan[i]); if (!ts.length) return Promise.resolve();
        return makeRepaso(GM.deck(dk.id), ts).then(function (o) {
          o.grupo = i;
          putDeckFn(dk.id, function (x) { x.repaso = (x.repaso || []).filter(function (y) { return y.grupo !== i; }).concat([o]); x.repaso.sort(function (a, b) { return a.desde - b.desde; }); });
          patchJob(j.id, function (x) { x.repHechos = (x.repHechos || []).concat([i]); });
          done++; live(j.id, "Material de repaso: " + done + " de " + plan.length + "…");
        });
      }).then(function (fails) { if (fails) throw new Error(fails + " de " + plan.length + " bloques de repaso no se pudieron crear."); return plan.length + (plan.length === 1 ? " bloque de repaso listo (en Ultra resumen)." : " bloques de repaso listos (en Ultra resumen)."); });
    }
  };
  var ORDEN = ["analisis", "banco", "resumenes", "infografias", "flash", "mapas", "repaso"];
  function finishJob(id) {
    var j = job(id), dk = j && GM.deck(j.deckId); if (!j) return;
    var F = faltan(j, dk);
    Object.keys(F).forEach(function (k) { if (j.etapas[k] && j.etapas[k].e === "ok") { stage(id, k, "error", "Quedó pendiente: " + F[k] + "."); } });
    j = job(id);
    var malas = ORDEN.filter(function (k) { return j.etapas[k].e !== "ok"; });
    if (!dk) malas = ["lectura"];
    if (dk) putDeckFn(dk.id, function (d) { delete d.enCola; });
    if (malas.length) {
      var lista = malas.map(function (k) { var e = ETAPAS.filter(function (x) { return x[0] === k; })[0]; return (e ? e[1] : k) + (j.etapas[k] && j.etapas[k].m ? ": " + String(j.etapas[k].m).replace(/[.\s]+$/, "") : ""); });
      stage(id, "publicacion", "error", "Quedó pendiente: " + lista.join(" · "));
      patchJob(id, function (x) { x.estado = "error"; x.fin = Date.now(); x.lock = null; });
      aviso({ jobId: id, tipo: "error", titulo: "«" + j.nombre + "»: el proceso no terminó completo", texto: "Quedó pendiente: " + lista.join(" · ") + ". Entra al panel y toca «Reintentar lo pendiente»." });
    } else {
      var d = GM.deck(j.deckId), nM = (GM.get("mapas", { items: [] }).items || []).filter(function (m) { return m.proceso === id; }).length;
      var res = "Publicado: " + (d.resumenes || []).length + " ultra resúmenes, " + (d.infos || []).length + " infografías, " + (d.flash || []).length + " flash cards, " + (d.preguntas || []).length + " preguntas en el banco, " + nM + " mapas mentales y " + (d.repaso || []).length + " bloques de repaso.";
      stage(id, "publicacion", "ok", res);
      patchJob(id, function (x) { x.estado = "listo"; x.fin = Date.now(); x.lock = null; });
      aviso({ jobId: id, tipo: "ok", titulo: "¡Tu material de estudio está listo! 🎉", texto: "Se procesaron tus diapositivas de «" + j.nombre + "» y todos tus recursos de estudio ya están disponibles. ¡Es momento de aprender! " + res });
      try { GM.earn(20, 20); } catch (e) {}
    }
    jLive[id] = "";
  }
  function owned(j) {
    if (j.dev && j.dev !== DEV) return Date.now() - ((j.lock && j.lock.at) || 0) > 180000;
    if (!j.dev) return !!(j.lock && j.lock.tab === TAB);
    return !j.lock || j.lock.tab === TAB || Date.now() - (j.lock.at || 0) > 90000;
  }
  /* lo que REALMENTE falta, mirando lo guardado (no lo que dice la etapa) */
  function faltan(j, dk) {
    var out = {}; if (!dk || !dk.analisis) return out;
    var plan = j.infoPlan || [];
    var rd = {}; (dk.resumenes || []).forEach(function (x) { rd[sumKey(x)] = 1; }); (dk.resDescartados || []).concat(dk.resOmitidos || []).forEach(function (k) { rd[k] = 1; });
    var r = (dk.analisis.temas || []).filter(function (t) { return !rd[sumKey(t)] && !isAdmin(t.titulo); }).length; if (r) out.resumenes = r + (r === 1 ? " tema sin ultra resumen" : " temas sin ultra resumen");
    var fd = {}; (dk.flash || []).forEach(function (c) { fd[c.tema] = 1; }); (dk.flDescartados || []).concat(dk.flOmitidos || []).forEach(function (k) { fd[k] = 1; });
    var f = studyTemas(dk).filter(function (t) { return !fd[sumKey(t)]; }).length; if (f) out.flash = f + (f === 1 ? " tema sin flash cards" : " temas sin flash cards");
    if (plan.length) {
      var ig = {}; (dk.infos || []).forEach(function (x) { if (x.proceso === j.id) ig[x.grupo] = 1; });
      var mg = {}; (GM.get("mapas", { items: [] }).items || []).forEach(function (m) { if (m.proceso === j.id) mg[m.grupo] = 1; });
      var pg = {}; (dk.repaso || []).forEach(function (x) { pg[x.grupo] = 1; });
      var a = 0, b = 0, c = 0; plan.forEach(function (g, i) { if (!ig[i]) a++; if (!mg[i]) b++; if (!pg[i]) c++; });
      if (a) out.infografias = a + " de " + plan.length + " infografías sin crear";
      if (b) out.mapas = b + " de " + plan.length + " mapas mentales sin crear";
      if (c) out.repaso = c + " de " + plan.length + " bloques de repaso sin crear";
    }
    return out;
  }
  function runJobs() {
    if (jRun || !GM.get("perfil", {}).creado) return;
    /* sin IA aquí (versión de GitHub): no toma procesos; los sigue el link de Claude */
    if (!(window.claude && window.claude.use) || window.GMCLOUD) return;
    /* esperar a que llegue todo de tu cuenta (las clases grandes tardan): nunca trabajar con una copia a medias */
    if (!GM.supa || GM.supaLoading) { setTimeout(runJobs, 4000); return; }
    /* lectura interrumpida (se cerró la app con los PDF a medio leer): no se puede seguir sin los archivos */
    jobs().forEach(function (j) { if (j.estado === "activo" && !j.deckId && j.etapas.lectura.e !== "ok" && j.dev === DEV && owned(j) && !(j.lock && j.lock.tab === TAB)) {
      stage(j.id, "lectura", "error", "Se cerró GABMIND mientras se leían los PDF, y sin los archivos no puedo seguir. Vuelve a subirlos.");
      patchJob(j.id, function (x) { x.estado = "error"; x.fin = Date.now(); x.lock = null; });
      aviso({ jobId: j.id, tipo: "error", titulo: "«" + j.nombre + "»: la lectura de los PDF no terminó", texto: "Se cerró GABMIND antes de terminar de leer los PDF. Vuelve a subirlos con «Procesar y generar todo»." });
    } });
    var j = jobs().filter(function (x) { return x.estado === "activo" && x.deckId && x.etapas.lectura.e === "ok" && owned(x); })[0];
    if (!j) return;
    if (!GM.deck(j.deckId)) return; // todavía no llegó a este dispositivo: se espera, no se marca error
    jRun = true;
    patchJob(j.id, function (x) { x.lock = { tab: TAB, at: Date.now() }; x.dev = DEV; });
    clearInterval(jHb); jHb = setInterval(function () { patchJob(j.id, function (x) { if (x.lock && x.lock.tab === TAB) x.lock.at = Date.now(); }); }, 30000);
    var fatal = null;
    ORDEN.reduce(function (pr, k) {
      return pr.then(function () {
        var cur = job(j.id); if (!cur || cur.estado !== "activo") throw new Error("stop");
        var falta = faltan(cur, GM.deck(j.deckId))[k];
        if (cur.etapas[k].e === "ok" && !falta) return;
        if (fatal) { stage(j.id, k, "error", "No se pudo hacer: " + fatal); return; }
        if (k !== "analisis" && cur.etapas.analisis.e !== "ok") { stage(j.id, k, "error", "Falta el análisis de las diapositivas."); return; }
        stage(j.id, k, "proceso", "");
        return STAGE_FN[k](job(j.id), GM.deck(j.deckId)).then(function (m) {
          var f2 = faltan(job(j.id), GM.deck(j.deckId))[k];
          if (f2) stage(j.id, k, "error", "Quedó pendiente: " + f2 + ".");
          else stage(j.id, k, "ok", m);
        }, function (e) {
          var msg = (e && e.message) || "Error desconocido.";
          if (e && (e.code === "not_granted" || e.code === "no_ai")) fatal = msg;
          stage(j.id, k, "error", msg);
        });
      });
    }, Promise.resolve()).then(function () { finishJob(j.id); }, function () {}).then(function () { jRun = false; clearInterval(jHb); if (window.DC) DC.refresh(); setTimeout(runJobs, 500); });
  }
  /* subir: los PDF de una clase, en orden → una sola unidad */
  function startPdfs(files, nombreManual) {
    files = Array.prototype.slice.call(files || []).filter(function (f) { return /\.pdf$/i.test(f.name) || f.type === "application/pdf"; });
    if (!files.length) return Promise.reject(new Error("Elige archivos PDF."));
    /* todos los PDF elegidos juntos son UNA clase: se unen en el orden en que los subiste */
    var cs = files.map(function (f) { return categoria(f.name.replace(/\.pdf$/i, "")); });
    var mismo = cs.every(function (c) { return c.key === cs[0].key; });
    var nombre = String(nombreManual || "").trim() || (files.length === 1 ? files[0].name.replace(/\.pdf$/i, "") : (mismo ? cs[0].nombre : files[0].name.replace(/\.pdf$/i, "")));
    var units = [{ nombre: nombre, files: files }];
    units.forEach(function (u) { u.jobId = newJob(u.nombre, u.files.map(function (f) { return f.name; })); });
    /* lectura: necesita los archivos, se hace ahora mismo, en orden */
    return units.reduce(function (pr, u) {
      return pr.then(function () {
        var slides = [], imagenes = [], pend = [], partes = [], fallo = "";
        stage(u.jobId, "lectura", "proceso", "");
        var hbR = setInterval(function () { patchJob(u.jobId, function (x) { x.lock = { tab: TAB, at: Date.now() }; x.dev = DEV; }); }, 30000);
        return u.files.reduce(function (p2, f, fi) {
          return p2.then(function () {
            if (f.size > 80 * 1024 * 1024) throw new Error("«" + f.name + "» pesa más de 80 MB.");
            live(u.jobId, "Leyendo «" + f.name + "» (" + (fi + 1) + " de " + u.files.length + ")…");
            return readFile(f, function (a, b) { live(u.jobId, "Leyendo «" + f.name + "»: página " + a + " de " + b + "…"); }).then(function (sl) {
              return readImages(sl, function (a, b) { live(u.jobId, "Leyendo las imágenes de «" + f.name + "»: " + a + " de " + b + "…"); });
            }).then(function (res) {
              var off = slides.length;
              partes.push({ nombre: f.name, desde: off + 1, hasta: off + res.slides.length });
              res.slides.forEach(function (t) { slides.push(String(t || "").slice(0, 8000)); });
              (res.imagenes || []).forEach(function (x) { imagenes.push(Object.assign({}, x, { n: x.n + off })); });
              (res.pendientes || []).forEach(function (n) { pend.push(n + off); });
              if (res.fallo) fallo = res.fallo;
            });
          });
        }, Promise.resolve()).then(function () {
          if (!slides.some(function (t) { return (t || "").trim(); })) throw new Error("No encontré texto en estos PDF" + (fallo ? " y la IA no pudo leer sus imágenes." : "."));
          if ((job(u.jobId) || {}).estado === "cancelado") return;
          var dk = { id: GM.uid(), nombre: u.nombre, tipo: "PDF", creado: Date.now(), slides: slides, imagenes: imagenes, imgPend: pend, infos: [], preguntas: [], mapas: [], analisis: null, partes: partes, enCola: u.jobId, pregBuscadas: true, proceso: u.jobId };
          GM.putDeck(dk);
          patchJob(u.jobId, function (x) { x.deckId = dk.id; });
          var leidas = imagenes.filter(function (x) { return !x.error; }).length;
          var m = slides.length + " diapositivas leídas de " + u.files.length + " PDF" + (leidas ? ", incluidas " + leidas + " con imágenes" : "") + ".";
          if (pend.length) m += " Ojo: " + pend.length + " diapositivas con imágenes no se pudieron leer (la IA " + (fallo === "rate_limited" ? "estaba ocupada" : "no estaba disponible") + ").";
          stage(u.jobId, "lectura", "ok", m);
        }).catch(function (e) {
          stage(u.jobId, "lectura", "error", (e && e.message) || "No se pudieron leer los PDF.");
          patchJob(u.jobId, function (x) { x.estado = "error"; x.fin = Date.now(); x.lock = null; });
          aviso({ jobId: u.jobId, tipo: "error", titulo: "«" + u.nombre + "»: no se pudieron leer los PDF", texto: (e && e.message) || "No se pudieron leer los PDF." });
        }).then(function () { clearInterval(hbR); setTimeout(runJobs, 100); });
      });
    }, Promise.resolve()).then(function () { return units.map(function (u) { return u.jobId; }); });
  }
  function retryJob(id) {
    var j0 = job(id), F = j0 ? faltan(j0, GM.deck(j0.deckId)) : {};
    patchJob(id, function (x) { x.estado = "activo"; x.fin = 0; x.lock = null; x.dev = DEV; Object.keys(F).forEach(function (k) { x.etapas[k] = { e: "pendiente", m: "" }; }); ORDEN.concat(["publicacion"]).forEach(function (k) { if (x.etapas[k].e !== "ok") x.etapas[k] = { e: "pendiente", m: "" }; }); });
    var j = job(id); if (j && j.deckId) putDeckFn(j.deckId, function (d) { d.enCola = id; });
    setTimeout(runJobs, 50);
  }
  /* avisos al celular y la tablet (Web Push): solo en la versión de GitHub con sesión iniciada */
  var VAPID = "BGa9oTSP6ICG1qaRcSvz0szzP63DrKPGV9jw386W372lpeMPeswHk_9TzdcPxAZ0enFE854ERbEuqKorfFCdndc";
  function b64u(t) { var p = "=".repeat((4 - t.length % 4) % 4), r = atob((t + p).replace(/-/g, "+").replace(/_/g, "/")), o = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; }
  function esIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); }
  function instalada() { try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } }
  function dispositivo() { var u = navigator.userAgent; return /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? "iPad" : /iPhone/.test(u) ? "iPhone" : /Android/.test(u) ? (/Mobile/.test(u) ? "Celular Android" : "Tablet Android") : /Windows/.test(u) ? "PC Windows" : /Mac/.test(u) ? "Mac" : "Otro"; }
  var PUSH = {
    /* "claude" (link de Claude), "sin" (navegador sin soporte), "instalar" (iPhone/iPad: falta agregar a inicio), "bloqueado", "off", "on" */
    estado: function () {
      if (!(window.GMCLOUD && window.GMCLOUD.user)) return Promise.resolve("claude");
      if (!("serviceWorker" in navigator)) return Promise.resolve("sin");
      if (!("PushManager" in window) || !window.Notification) return Promise.resolve(esIOS() && !instalada() ? "instalar" : "sin");
      if (Notification.permission === "denied") return Promise.resolve("bloqueado");
      return navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) { return sub && Notification.permission === "granted" ? "on" : "off"; }, function () { return "off"; });
    },
    activar: function () {
      return Notification.requestPermission().then(function (perm) {
        if (perm !== "granted") throw new Error(perm === "denied" ? "Bloqueaste las notificaciones. Actívalas en los ajustes del navegador para GABMIND." : "No diste permiso para las notificaciones.");
        return navigator.serviceWorker.ready;
      }).then(function (reg) {
        return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID) }); });
      }).then(function (sub) {
        var j = sub.toJSON();
        return window.GMCLOUD.sb.from("push_subs").upsert({ endpoint: j.endpoint, sub: j, dispositivo: dispositivo() }, { onConflict: "endpoint" }).then(function (r) { if (r.error) throw new Error("No se pudo guardar este dispositivo: " + r.error.message); return "on"; });
      });
    },
    desactivar: function () {
      return navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (!sub) return "off";
        var ep = sub.endpoint;
        return sub.unsubscribe().then(function () { return window.GMCLOUD.sb.from("push_subs").delete().eq("endpoint", ep); }).then(function () { return "off"; });
      });
    },
    prueba: function () {
      return navigator.serviceWorker.ready.then(function (reg) { return reg.showNotification("GABMIND", { body: "Así te llegarán los avisos cuando tu material esté listo.", icon: "icon-192.png", badge: "icon-192.png", tag: "gm-prueba" }); });
    },
    ios: esIOS, instalada: instalada
  };
  var J = {
    ETAPAS: ETAPAS, push: PUSH, faltan: function (j) { return faltan(j, j && GM.deck(j.deckId)); }, aqui: function (j) { return j.dev ? j.dev === DEV : !!(j.lock && j.lock.tab === TAB); },
    esteDisp: function (j) { return !!(j && j.dev === DEV); },
    traer: function (id) { patchJob(id, function (x) { x.dev = DEV; x.lock = null; }); setTimeout(runJobs, 50); }, jobs: jobs, job: job, start: startPdfs, run: runJobs, retry: retryJob, running: function () { return jRun; },
    live: function (id) { return jLive[id] || ""; }, mine: function (j) { return !!(j && j.lock && j.lock.tab === TAB); },
    pausar: function (id) { patchJob(id, function (x) { if (x.estado === "activo") { x.estado = "pausado"; x.lock = null; } }); jLive[id] = ""; if (window.DC) DC.refresh(); },
    continuar: function (id) { patchJob(id, function (x) { if (x.estado === "pausado") { x.estado = "activo"; x.lock = null; ORDEN.forEach(function (k) { if (x.etapas[k].e === "proceso") x.etapas[k] = { e: "pendiente", m: "" }; }); } }); setTimeout(runJobs, 50); },
    cancelar: function (id) { var j = job(id); patchJob(id, function (x) { x.estado = "cancelado"; x.fin = Date.now(); x.lock = null; ORDEN.concat(["lectura", "publicacion"]).forEach(function (k) { if (x.etapas[k] && x.etapas[k].e !== "ok") x.etapas[k] = { e: "pendiente", m: "Cancelado por ti." }; }); }); if (j && j.deckId) putDeckFn(j.deckId, function (d) { delete d.enCola; }); jLive[id] = ""; if (window.DC) DC.refresh(); },
    quitar: function (id) { GM.patch("procesos", { items: [] }, function (d) { d.items = (d.items || []).filter(function (j) { return j.id !== id || j.estado === "activo"; }); }); },
    avisos: function () { return GM.get("avisos", { items: [] }).items || []; },
    leer: function (id) { GM.patch("avisos", { items: [] }, function (d) { (d.items || []).forEach(function (a) { if (!id || a.id === id) a.leido = true; }); }); }
  };

  return { J: J, dropSource: dropSource, categoria: categoria, P: P, S: S, questions: questions, mindi: mindi, mindiSave: mindiSave, clamp: clamp, pad: pad, LIMIT: LIMIT, gameSec: gameSec, gameAdd: gameAdd,
    readFile: readFile, readImages: readImages, extractQuestions: extractQuestions, makeSummary: makeSummary, autoSummaries: autoSummaries, resStatus: function () { return { run: resRun, msg: resMsg }; }, makeFlash: makeFlash, autoFlash: autoFlash, flashStatus: function () {   return { run: flRun, msg: flMsg }; }, sumKey: sumKey, qSlides: qSlides, contentSlides: contentSlides, isAdmin: isAdmin, cleanInfo: cleanInfo, infoCortada: infoCortada, omitKey: omitKey, analyze: analyze, makeSheet: makeSheet, makeMap: makeMap, totals: totals, streak: streak, DAY: DAY };
})();
