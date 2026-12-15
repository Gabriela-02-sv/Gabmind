/* GABMIND · Importar preguntas desde archivo (Word, PDF o texto).
   La alternativa en NEGRITA es la correcta. No usa IA: lee el formato del archivo. */
var GMQ = (function () {
  function loadScript(src) { return new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error("No se pudo cargar " + src)); }; document.head.appendChild(s); }); }

  /* Una línea = texto + negrita por carácter */
  function L() { return { t: "", b: [], num: null }; }
  function add(line, txt, bold) { line.t += txt; for (var i = 0; i < txt.length; i++) line.b.push(!!bold); }

  /* ---------- Word (.docx) ---------- */
  function readDocx(file) {
    return (window.JSZip ? Promise.resolve() : loadScript("lib/jszip.min.js")).then(function () {
      return JSZip.loadAsync(file).catch(function () { throw new Error("No pude abrir el archivo. Puede estar dañado o protegido. Ábrelo en Word y guárdalo otra vez como .docx."); });
    }).then(function (zip) {
      var doc = zip.file("word/document.xml");
      if (!doc) throw new Error("Ese archivo no parece un documento de Word (.docx).");
      return Promise.all([doc.async("string"), zip.file("word/styles.xml") ? zip.file("word/styles.xml").async("string") : "", zip.file("word/numbering.xml") ? zip.file("word/numbering.xml").async("string") : ""]);
    }).then(function (r) {
      var P = new DOMParser(), W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
      var xml = P.parseFromString(r[0], "application/xml");
      function kids(el, name) { var out = []; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === name) out.push(c); return out; }
      function kid(el, name) { return el ? kids(el, name)[0] || null : null; }
      function attr(el, name) { return el ? (el.getAttributeNS(W, name) || el.getAttribute("w:" + name) || "") : ""; }
      function isOn(el) { if (!el) return null; var v = attr(el, "val"); return !(v === "0" || v === "false" || v === "none"); }
      // estilos en negrita (de párrafo y de carácter), con herencia
      var styleBold = {}, styleBase = {}, styleNum = {};
      if (r[1]) {
        var sx = P.parseFromString(r[1], "application/xml");
        Array.prototype.forEach.call(sx.getElementsByTagNameNS(W, "style"), function (s) {
          var id = attr(s, "styleId"), rpr = kid(s, "rPr"), b = isOn(kid(rpr, "b"));
          if (b !== null) styleBold[id] = b;
          var base = kid(s, "basedOn"); if (base) styleBase[id] = attr(base, "val");
          var snp = kid(kid(s, "pPr"), "numPr"); if (snp) styleNum[id] = { numId: attr(kid(snp, "numId"), "val"), ilvl: attr(kid(snp, "ilvl"), "val") || "0" };
        });
      }
      function sBold(id) { var seen = 0; while (id && seen++ < 10) { if (id in styleBold) return styleBold[id]; id = styleBase[id]; } return false; }
      // numeración automática: decimal = pregunta, letras = alternativa
      var numFmt = {};
      if (r[2]) {
        var nx = P.parseFromString(r[2], "application/xml"), abs = {};
        Array.prototype.forEach.call(nx.getElementsByTagNameNS(W, "abstractNum"), function (a) {
          var id = attr(a, "abstractNumId"), lv = {};
          kids(a, "lvl").forEach(function (l) { lv[attr(l, "ilvl")] = attr(kid(l, "numFmt"), "val"); });
          abs[id] = lv;
        });
        Array.prototype.forEach.call(nx.getElementsByTagNameNS(W, "num"), function (n) { numFmt[attr(n, "numId")] = abs[attr(kid(n, "abstractNumId"), "val")] || {}; });
      }
      var lines = [];
      var body = xml.getElementsByTagNameNS(W, "body")[0];
      Array.prototype.forEach.call(body ? body.getElementsByTagNameNS(W, "p") : [], function (p) {
        var ppr = kid(p, "pPr"), pStyle = attr(kid(ppr, "pStyle"), "val"), pBold = sBold(pStyle);
        var pRunBold = isOn(kid(kid(ppr, "rPr"), "b"));
        var numPr = kid(ppr, "numPr"), fmt = null, sn = null, sid = pStyle, hop = 0;
        while (sid && hop++ < 10 && !sn) { sn = styleNum[sid] || null; sid = styleBase[sid]; }
        if (numPr || sn) {
          var nid = numPr && kid(numPr, "numId") ? attr(kid(numPr, "numId"), "val") : (sn && sn.numId);
          var lvl = numPr && kid(numPr, "ilvl") ? attr(kid(numPr, "ilvl"), "val") : (sn ? sn.ilvl : "0");
          fmt = nid && nid !== "0" ? ((numFmt[nid] || {})[lvl || "0"] || "decimal") : null;
        }
        var line = L(); line.num = fmt; line.numId = fmt ? nid : null; line.ilvl = fmt ? parseInt(lvl || "0", 10) : 0;
        function walk(el) {
          for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
            if (c.localName === "r") {
              var rpr = kid(c, "rPr"), b = isOn(kid(rpr, "b"));
              if (b === null) { var rs = attr(kid(rpr, "rStyle"), "val"); b = rs && (rs in styleBold || styleBase[rs]) ? sBold(rs) : (/strong|negrita|bold/i.test(rs) ? true : pBold); }
              for (var t = c.firstElementChild; t; t = t.nextElementSibling) {
                if (t.localName === "t") add(line, t.textContent, b);
                else if (t.localName === "tab") add(line, " ", b);
                else if (t.localName === "br" || t.localName === "cr") { lines.push(line); line = L(); }
              }
            } else if (c.localName === "hyperlink" || c.localName === "ins" || c.localName === "smartTag" || c.localName === "sdt" || c.localName === "sdtContent" || c.localName === "fldSimple") walk(c);
          }
        }
        walk(p);
        lines.push(line);
      });
      return lines;
    });
  }

  /* ---------- PDF: negrita según el nombre de la fuente ---------- */
  function readPdfLines(file) {
    var ready = window.pdfjsLib ? Promise.resolve() : loadScript("lib/pdf.min.js").then(function () { pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdf.worker.min.js"; });
    return ready.then(function () { return file.arrayBuffer(); }).then(function (buf) { return pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise; }).then(function (pdf) {
      var lines = [], n = 0;
      function page() {
        if (++n > pdf.numPages) return lines;
        return pdf.getPage(n).then(function (pg) {
          return pg.getOperatorList().then(function () { return pg.getTextContent(); }).then(function (tc) {
            var boldOf = {};
            function isBold(fn) {
              if (fn in boldOf) return boldOf[fn];
              var name = "", st = tc.styles[fn] || {};
              try { var f = pg.commonObjs.get(fn); name = (f && (f.name || f.loadedName)) || ""; if (f && f.bold) name += " bold"; } catch (e) {}
              return (boldOf[fn] = /bold|black|heavy|semibold|demi|negrita|,b\b|-b\b|bd\b/i.test(name + " " + (st.fontFamily || "")));
            }
            var rows = [];
            tc.items.forEach(function (it) {
              if (it.str === undefined) return;
              var y = it.transform[5], x = it.transform[4], h = Math.abs(it.transform[3]) || 10, row = null;
              for (var i = rows.length - 1; i >= 0 && i >= rows.length - 4; i--) if (Math.abs(rows[i].y - y) < h * 0.5) { row = rows[i]; break; }
              if (!row) { row = { y: y, items: [] }; rows.push(row); }
              row.items.push({ x: x, w: it.width || 0, s: it.str, b: isBold(it.fontName) });
            });
            rows.sort(function (a, b) { return b.y - a.y; });
            rows.forEach(function (r) {
              r.items.sort(function (a, b) { return a.x - b.x; });
              var line = L(), lastEnd = null;
              r.items.forEach(function (it) {
                if (lastEnd !== null && it.x - lastEnd > 1.5 && !/\s$/.test(line.t) && !/^\s/.test(it.s)) add(line, " ", it.b);
                add(line, it.s, it.b); lastEnd = it.x + it.w;
              });
              lines.push(line);
            });
            pg.cleanup();
          });
        }).then(page);
      }
      return page();
    });
  }

  /* ---------- Texto / Markdown: **negrita** ---------- */
  function readText(file) {
    return file.text().then(function (txt) {
      return txt.replace(/\r/g, "").split("\n").map(function (raw) {
        var line = L(), bold = false, i = 0;
        while (i < raw.length) {
          if (raw.substr(i, 2) === "**" || raw.substr(i, 2) === "__") { bold = !bold; i += 2; continue; }
          add(line, raw[i], bold); i++;
        }
        return line;
      });
    });
  }

  /* ---------- De líneas a preguntas ---------- */
  var RX_Q = /^\s*(?:pregunta\s*(?:n[°º.]?\s*)?)?(\d{1,3})\s*(?:[\.\)\-:°º]+|\s-\s)\s*/i;
  var RX_A = /^\s*\(?([a-hA-H])\s*[\)\.\-:]\s+/;
  var RX_ANS = /^\s*(?:respuesta|rpta|clave|correcta)\s*(?:correcta)?\s*[:\-=]\s*\(?([a-hA-H])\)?(?:[\s\.\)]|$)/i;
  function slice(line, a, b) { return { t: line.t.slice(a, b), b: line.b.slice(a, b) }; }
  function trimSeg(seg) { var a = 0, b = seg.t.length; while (a < b && /\s/.test(seg.t[a])) a++; while (b > a && /\s/.test(seg.t[b - 1])) b--; return { t: seg.t.slice(a, b), b: seg.b.slice(a, b) }; }
  function boldRatio(seg) { var n = 0, k = 0; for (var i = 0; i < seg.t.length; i++) if (/[^\s\.\,\;\:\)\(\-]/.test(seg.t[i])) { n++; if (seg.b[i]) k++; } return n ? k / n : 0; }
  function concat(a, b) { if (!a.t) return b; return { t: a.t + " " + b.t, b: a.b.concat([false], b.b) }; }

  function parse(lines) {
    var qs = [], cur = null, autoQ = 0;
    function close() { if (cur) qs.push(cur); cur = null; }
    function newQ(seg, line) { close(); cur = { stem: seg, alts: [], ans: "", numId: line && line.numId, ilvl: line ? line.ilvl : 0 }; }
    function addAlt(letter, seg, markBold) { cur.alts.push({ l: letter.toLowerCase(), seg: seg, mark: markBold }); }
    function splitAlts(seg, startLetter) {
      // «a) uno b) dos c) tres» en una misma línea
      var out = [], re = /(^|\s)\(?([a-hA-H])\s*\)\s+/g, m, idx = [];
      while ((m = re.exec(seg.t))) idx.push({ at: m.index + m[1].length, end: m.index + m[0].length, l: m[2] });
      var expect = startLetter.charCodeAt(0) + 1, keep = [];
      idx.forEach(function (x) { if (x.at > 0 && x.l.toLowerCase().charCodeAt(0) === expect) { keep.push(x); expect++; } });
      if (!keep.length) return [{ l: startLetter, seg: seg }];
      var prev = 0, prevL = startLetter;
      keep.forEach(function (x) { out.push({ l: prevL, seg: slice(seg, prev, x.at) }); prev = x.end; prevL = x.l; });
      out.push({ l: prevL, seg: slice(seg, prev) });
      return out;
    }
    lines.forEach(function (line) {
      var txt = line.t;
      if (!txt.trim()) return;
      var m;
      if ((m = RX_ANS.exec(txt)) && cur) { cur.ans = m[1].toLowerCase(); return; }
      var asAlt = line.num && cur && !RX_Q.test(txt) && (/letter|roman/i.test(line.num) || (cur.numId != null && (line.numId !== cur.numId || line.ilvl > cur.ilvl)) || (cur.numId == null && cur.alts.length > 0));
      if (asAlt) { var lt = String.fromCharCode(97 + cur.alts.length); splitAlts(trimSeg(line), lt).forEach(function (x) { addAlt(x.l, trimSeg(x.seg), false); }); return; }
      if (line.num && !RX_A.test(txt) && !RX_Q.test(txt)) { autoQ++; newQ(trimSeg(line), line); return; }
      if ((m = RX_A.exec(txt)) && cur) {
        var markEnd = m[0].length, markBold = boldRatio(slice(line, 0, markEnd)) >= 0.99;
        splitAlts(slice(line, markEnd), m[1]).forEach(function (x, i) { addAlt(x.l, trimSeg(x.seg), i === 0 ? markBold : false); });
        return;
      }
      if ((m = RX_Q.exec(txt)) && !(cur && cur.alts.length === 0 && /^\s*\d+\s*[\.\)]\s*$/.test(txt))) { newQ(trimSeg(slice(line, m[0].length))); return; }
      var seg = trimSeg(line);
      if (!cur) { if (/[?¿:]\s*$/.test(seg.t)) newQ(seg); return; }
      if (cur.alts.length) {
        if (cur.alts.length >= 2 && /^[A-ZÁÉÍÓÚÑ¿¡0-9]/.test(seg.t) && /[?:]\s*$/.test(seg.t)) { newQ(seg); return; }
        var last = cur.alts[cur.alts.length - 1]; last.seg = concat(last.seg, seg); return;
      }
      cur.stem = concat(cur.stem, seg);
    });
    close();
    var items = [], bad = 0;
    qs.forEach(function (q) {
      var stem = q.stem.t.replace(/\s+/g, " ").trim();
      var alts = q.alts.filter(function (a) { return a.seg.t.trim(); });
      if (!stem || alts.length < 2) { bad++; return; }
      var seen = {}; alts = alts.filter(function (a) { if (seen[a.l]) return false; seen[a.l] = 1; return true; });
      var stemBold = boldRatio(q.stem) >= 0.6;
      var boldAlts = alts.filter(function (a) { return boldRatio(a.seg) >= 0.6 || (a.mark && boldRatio(a.seg) >= 0.3); });
      var markOnly = alts.filter(function (a) { return a.mark; });
      if (!boldAlts.length && markOnly.length === 1 && markOnly.length < alts.length) boldAlts = markOnly;
      var estado, clave = "";
      if (boldAlts.length === 1 && !(stemBold && boldAlts.length === alts.length)) { estado = "ok"; clave = boldAlts[0].l; }
      else if (boldAlts.length > 1) estado = "revisar";
      else if (q.ans && alts.some(function (a) { return a.l === q.ans; })) { estado = "ok"; clave = q.ans; }
      else estado = "pendiente";
      items.push({ p: stem, alts: alts.map(function (a) { return { l: a.l, t: a.seg.t.replace(/\s+/g, " ").trim() }; }), clave: clave, estado: estado });
    });
    return { items: items, bad: bad };
  }

  /* ---------- Duplicados: mismo contenido aunque cambien espacios, mayúsculas, tildes o puntuación ---------- */
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/^\s*(?:pregunta\s*)?\d{1,3}\s*[\.\)\-:°º]+\s*/, "").replace(/[^a-z0-9ñ]+/g, " ").trim(); }
  function words(s) { var o = {}; norm(s).split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
  function jac(a, b) { var ka = Object.keys(a), kb = Object.keys(b); if (!ka.length && !kb.length) return 1; var i = 0; ka.forEach(function (k) { if (b[k]) i++; }); return i / (ka.length + kb.length - i); }
  function sig(q) { var alts = (q.alts || []).map(function (a) { return norm(a.t); }).filter(Boolean); return { k: norm(q.p), w: words(q.p), a: alts, aw: words(alts.join(" ")) }; }
  function same(x, y) {
    var altsMatch = !x.a.length || !y.a.length || jac(x.aw, y.aw) >= 0.75;
    if (x.k && x.k === y.k) return altsMatch;
    return jac(x.w, y.w) >= 0.9 && Math.abs(Object.keys(x.w).length - Object.keys(y.w).length) <= 2 && (!x.a.length || !y.a.length || jac(x.aw, y.aw) >= 0.85);
  }

  function readAny(file) {
    var ext = (file.name.split(".").pop() || "").toLowerCase();
    if (ext === "docx") return readDocx(file);
    if (ext === "pdf") return readPdfLines(file);
    if (ext === "txt" || ext === "md") return readText(file);
    if (ext === "doc") return Promise.reject(new Error("Los .doc antiguos no se pueden leer. Ábrelo en Word y guárdalo como .docx."));
    return Promise.reject(new Error("Usa un archivo Word (.docx), PDF o texto (.txt)."));
  }

  /* Importa al banco existente (doc «propias»). Nunca modifica ni borra preguntas que ya tienes. */
  function importFile(file, existing) {
    return readAny(file).then(function (lines) {
      var res = parse(lines), base = existing.map(sig), added = [], dups = 0, pend = 0, rev = 0;
      var fuente = file.name.replace(/\.[^.]+$/, "");
      res.items.forEach(function (q) {
        var s = sig(q);
        if (base.some(function (b) { return same(s, b); })) { dups++; return; }
        base.push(s);
        if (q.estado === "pendiente") pend++; if (q.estado === "revisar") rev++;
        added.push({ id: GM.uid(), p: q.p, alts: q.alts, clave: q.clave, exp: "", tema: fuente, fuente: fuente, importado: true, estado: q.estado, creado: Date.now() });
      });
      if (added.length) GM.patch("propias", { items: [] }, function (d) { d.items = (d.items || []).concat(added); });
      return { archivo: file.name, encontradas: res.items.length + res.bad, nuevas: added.length, duplicadas: dups, fallidas: res.bad, pendientes: pend, revisar: rev };
    });
  }

  return { importFile: importFile, parse: parse, norm: norm, _readAny: readAny };
})();
