/* GABMIND: datos de la persona. Se guardan en su cuenta (db) y, como copia, en este navegador. */
var GM = (function () {
  var LS = "gabmind_v1_";
  var d = {}, decks = {}, db = null, uid = null, mode = "cargando", writing = {}, again = {}, listeners = [];
  var sampleP = null;

  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function lsGet(k) { try { var s = localStorage.getItem(LS + k); return s ? JSON.parse(s) : undefined; } catch (e) { return undefined; } }
  function lsSet(k, v) { try { if (v === undefined) localStorage.removeItem(LS + k); else localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
  function lsKeys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(LS) === 0) out.push(k.slice(LS.length)); } } catch (e) {} return out; }

  function ingest(k, v) { if (k.indexOf("deck_") === 0) decks[k.slice(5)] = v; else d[k] = v; }

  function loadLocal() { lsKeys().forEach(function (k) { var v = lsGet(k); if (v !== undefined) ingest(k, v); }); }

  function sbWrite(k) {
    var C = window.GMCLOUD;
    if (writing[k]) { again[k] = true; return; }
    writing[k] = true;
    var v = k.indexOf("deck_") === 0 ? decks[k.slice(5)] : d[k];
    var q = v === undefined ? C.sb.from("datos").delete().eq("user_id", C.user.id).eq("k", k)
      : C.sb.from("datos").upsert({ user_id: C.user.id, k: k, v: v, actualizado_en: new Date().toISOString() });
    q.then(function (r) { if (r.error) throw r.error; GM.lastSave = Date.now(); GM.saveError = ""; })
      .then(null, function (e) { GM.saveError = (e && e.message) || "error"; console.error("No se pudo guardar", k, e); })
      .then(function () { writing[k] = false; if (again[k]) { again[k] = false; sbWrite(k); } DC.refresh(); });
  }
  var sbPullFn = null, sbTs = {};
  function sbStart(finish) {
    var C = window.GMCLOUD;
    C.sb.from("datos").select("k,v,actualizado_en").then(function (r) {
      if (r.error) { console.error(r.error); finish("local"); return; }
      var rows = r.data || [];
      rows.forEach(function (row) { sbTs[row.k] = row.actualizado_en; });
      if (rows.length) {
        lsKeys().forEach(function (k) { lsSet(k, undefined); });
        d = {}; decks = {};
        rows.forEach(function (row) { ingest(row.k, row.v); lsSet(row.k, row.v); });
        mode = "nube";
      } else {
        mode = "nube";
        Object.keys(d).forEach(sbWrite); Object.keys(decks).forEach(function (k) { sbWrite("deck_" + k); });
      }
      finish("nube");
      /* cada minuto: primero se pregunta qué cambió (una lista cortita) y solo se baja eso, no todas las clases otra vez */
      sbPullFn = function () {
        return C.sb.from("datos").select("k,actualizado_en").then(function (m) {
          if (m.error || !m.data || !m.data.length) { GM.pullErr = m.error ? (m.error.message || "error") : ""; return; }
          var live = {}, need = [];
          m.data.forEach(function (row) { live[row.k] = 1; if (!row.actualizado_en || sbTs[row.k] !== row.actualizado_en) need.push(row.k); });
          var gone = Object.keys(d).filter(function (k) { return !live[k]; }).concat(Object.keys(decks).filter(function (k) { return !live["deck_" + k]; }).map(function (k) { return "deck_" + k; }));
          var get = need.length ? C.sb.from("datos").select("k,v,actualizado_en").in("k", need) : Promise.resolve({ data: [] });
          return Promise.resolve(get).then(function (r2) {
            if (r2.error) { GM.pullErr = r2.error.message || "error"; return; }
            GM.lastPull = Date.now(); GM.pullErr = "";
            var ch = [];
            (r2.data || []).forEach(function (row) {
              if (writing[row.k]) return; // lo que se está guardando ahora en este dispositivo se queda como está
              sbTs[row.k] = row.actualizado_en;
              var cur = row.k.indexOf("deck_") === 0 ? decks[row.k.slice(5)] : d[row.k];
              if (JSON.stringify(cur) !== JSON.stringify(row.v)) { ingest(row.k, row.v); ch.push(row.k); }
            });
            gone.forEach(function (k) { if (writing[k]) return; if (k.indexOf("deck_") === 0) delete decks[k.slice(5)]; else delete d[k]; delete sbTs[k]; ch.push(k); });
            if (!ch.length) return;
            ch.forEach(function (k) { lsSet(k, k.indexOf("deck_") === 0 ? decks[k.slice(5)] : d[k]); });
            DC.refresh();
          });
        });
      };
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") sbPullFn(); });
    }, function (e) { console.error(e); finish("local"); });
  }

  function writeDb(k) {
    if (mode === "nube" && window.GMCLOUD && window.GMCLOUD.user) return sbWrite(k);
    if (!db || mode !== "nube") return;
    if (writing[k]) { again[k] = true; return; }
    writing[k] = true;
    var v = k.indexOf("deck_") === 0 ? decks[k.slice(5)] : d[k];
    var ref = db.doc("data/users/" + uid + "/" + k);
    var p = v === undefined ? ref.delete() : ref.set(v);
    Promise.resolve(p).then(function () { GM.lastSave = Date.now(); GM.saveError = ""; }, function (e) { GM.saveError = (e && e.message) || "error"; console.error("No se pudo guardar", k, e); })
      .then(function () { writing[k] = false; if (again[k]) { again[k] = false; writeDb(k); } DC.refresh(); });
  }

  /* ---- Puente: la versión de Claude usa el Supabase de Gabi a través de su conector ---- */
  var SUPA = { project: "poaerysnwvfndcpuhgtz", user: "8d7cc97a-5c94-4175-ab9b-2c8a87a40a00", server: "Supabase" };
  var mcpOn = false, mcpBusy = {}, mcpAgain = {}, mcpPulling = false, mcpDirty = {}, mcpLast = {}, mcpTry = {}, mcpMeta = {}, mcpFails = 0, mcpGot = {};
  /* presentaciones grandes (cientos de diapositivas): se manda solo la parte que cambió, no todo el PDF otra vez */
  function fhash(x) { var t = JSON.stringify(x === undefined ? null : x), h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h * 16777619) >>> 0; } return t.length + ":" + h; }
  function fields(v) { var o = {}; if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).forEach(function (f) { o[f] = fhash(v[f]); }); return o; }
  function lit(str) { var tag; do { tag = "gm" + Math.random().toString(36).slice(2, 10); } while (str.indexOf("$" + tag + "$") >= 0); return "$" + tag + "$" + str + "$" + tag + "$"; }
  function mcpSql(q) {
    var call = window.claude.use("mcp").then(function (m) {
      if (!m) throw new Error("el conector de Supabase no está disponible en este dispositivo");
      return m.callTool(SUPA.server, "execute_sql", { project_id: SUPA.project, query: q });
    });
    var limite = new Promise(function (_, no) { setTimeout(function () { no(new Error("el conector de Supabase no respondió en 60 s")); }, 60000); });
    return Promise.race([call, limite]).then(function (res) {
      GM.supaPartes = (GM.supaPartes || 0) + 1; if (GM.supaLoading && window.DC) DC.refresh();
      var p = res && res.payload !== undefined ? res.payload : res, txt;
      if (typeof p === "string") txt = p;
      else if (p && typeof p.result === "string") txt = p.result;
      else if (p && Array.isArray(p.content)) txt = p.content.map(function (c) { return c.text || ""; }).join("");
      else if (Array.isArray(p)) return p;
      else txt = JSON.stringify(p);
      var m2 = /<untrusted-data-[^>]*>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(txt);
      var body = m2 ? m2[1] : txt;
      try { return JSON.parse(body); } catch (e) { var i = body.indexOf("["), j = body.lastIndexOf("]"); return i >= 0 && j > i ? JSON.parse(body.slice(i, j + 1)) : []; }
    });
  }
  /* textos grandes (clases de cientos de diapositivas): se guardan y se leen por partes */
  var PIEZA = 250000, LEER = 60000; // al leer, respuestas más pequeñas (el puente del conector no aguanta respuestas muy grandes)
  function pool(tasks, n) { var i = 0, out = []; function w() { if (i >= tasks.length) return Promise.resolve(); var k = i++; return tasks[k]().then(function (r) { out[k] = r; return w(); }); } var ws = []; for (var x = 0; x < Math.min(n, tasks.length); x++) ws.push(w()); return Promise.all(ws).then(function () { return out; }); }
  function U() { return "'" + SUPA.user + "'::uuid"; }
  function bigFields(v) { var out = []; if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).forEach(function (f) { if (Array.isArray(v[f]) && JSON.stringify(v[f]).length > PIEZA) out.push(f); }); return out; }
  function appendField(k, f, arr) {
    var chunks = [], cur = [], size = 0;
    arr.forEach(function (x) { var n = JSON.stringify(x).length + 1; if (cur.length && size + n > PIEZA) { chunks.push(cur); cur = []; size = 0; } cur.push(x); size += n; });
    if (cur.length) chunks.push(cur);
    return chunks.reduce(function (pr, c) {
      return pr.then(function () {
        return mcpSql("update public.datos set v = jsonb_set(v, array[" + lit(f) + "], coalesce(v->" + lit(f) + ", '[]'::jsonb) || " + lit(JSON.stringify(c)) + "::jsonb), actualizado_en = now() where user_id = " + U() + " and k = " + lit(k) + " returning k, actualizado_en::text ts;").then(function (rows) { if (Array.isArray(rows) && !rows.length) throw new Error("fila no encontrada"); stamp(k, rows); });
      });
    }, Promise.resolve());
  }
  function mcpWrite(k) {
    if (!mcpOn) return;
    if (mcpBusy[k]) { mcpAgain[k] = true; return; }
    mcpBusy[k] = true;
    var v = k.indexOf("deck_") === 0 ? decks[k.slice(5)] : d[k];
    var last = mcpLast[k], now = v && typeof v === "object" && !Array.isArray(v) ? fields(v) : null, q = null, grandes = [];
    if (v !== undefined && k.indexOf("deck_") === 0 && last && now) {
      var cambia = {}, quita = [];
      Object.keys(now).forEach(function (f) { if (now[f] !== last[f]) cambia[f] = v[f]; });
      Object.keys(last).forEach(function (f) { if (!(f in now)) quita.push(f); });
      if (!Object.keys(cambia).length && !quita.length) { mcpBusy[k] = false; if (mcpAgain[k]) { mcpAgain[k] = false; mcpWrite(k); } return; }
      Object.keys(cambia).forEach(function (f) { if (Array.isArray(cambia[f]) && JSON.stringify(cambia[f]).length > PIEZA) { grandes.push(f); cambia[f] = []; } });
      q = "update public.datos set v = (v || " + lit(JSON.stringify(cambia)) + "::jsonb)" + quita.map(function (f) { return " - " + lit(f); }).join("") + ", actualizado_en = now() where user_id = " + U() + " and k = " + lit(k) + " returning k, actualizado_en::text ts;";
    }
    if (!q && v !== undefined) {
      grandes = bigFields(v);
      var base = v; if (grandes.length) { base = {}; Object.keys(v).forEach(function (f) { base[f] = grandes.indexOf(f) >= 0 ? [] : v[f]; }); }
      q = "insert into public.datos (user_id, k, v, actualizado_en) values (" + U() + ", " + lit(k) + ", " + lit(JSON.stringify(base)) + "::jsonb, now()) on conflict (user_id, k) do update set v = excluded.v, actualizado_en = now() returning k, actualizado_en::text ts;";
    }
    if (!q) q = "delete from public.datos where user_id = " + U() + " and k = " + lit(k) + ";";
    mcpSql(q).then(function (rows) {
      if (/^update /.test(q) && Array.isArray(rows) && !rows.length) { mcpLast[k] = null; throw new Error("fila no encontrada"); }
      if (/^delete /.test(q)) delete mcpMeta[k]; else stamp(k, rows);
      return grandes.reduce(function (pr, f) { return pr.then(function () { return appendField(k, f, v[f]); }); }, Promise.resolve());
    }).then(function () {
      mcpLast[k] = now; mcpDirty[k] = false; mcpTry[k] = 0; GM.supaSave = Date.now(); GM.supaError = "";
      if (/^delete /.test(q)) CA.save(k, undefined); else if (mcpMeta[k]) CA.save(k, v, mcpMeta[k]);
    }, function (e) { mcpDirty[k] = true; if (grandes.length) mcpLast[k] = null; GM.supaError = (e && e.message) || "error"; console.error("Supabase", k, e); throw e; })
      .then(null, function () { mcpTry[k] = (mcpTry[k] || 0) + 1; if (mcpDirty[k] && !mcpAgain[k] && mcpTry[k] <= 6) setTimeout(function () { mcpWrite(k); }, 15000 * mcpTry[k]); })
      .then(function () { mcpBusy[k] = false; if (mcpAgain[k]) { mcpAgain[k] = false; mcpWrite(k); } });
  }
  function stamp(k, rows) { if (Array.isArray(rows) && rows[0] && rows[0].ts) mcpMeta[k] = rows[0].ts; }
  /* copia en este dispositivo de lo que ya se bajó de tu Supabase: al abrir la app solo se baja lo que cambió
     (antes se volvían a bajar todas las clases, varios MB en decenas de pedazos, cada vez que entrabas) */
  var CA = (function () {
    var idbP = null, known = {}, wait = {}, chain = {}, parts = {}, PART = 250000;
    function idb() {
      if (idbP) return idbP;
      idbP = new Promise(function (ok) {
        try {
          var rq = indexedDB.open("gabmind_supa_" + SUPA.user, 1);
          rq.onupgradeneeded = function () { rq.result.createObjectStore("kv"); };
          rq.onsuccess = function () { ok(rq.result); };
          rq.onerror = rq.onblocked = function () { ok(null); };
        } catch (e) { ok(null); }
        setTimeout(function () { ok(null); }, 4000);
      });
      return idbP;
    }
    function col() { return db && uid ? db.collection("data/users/" + uid + "/lists/supacache") : null; }
    function load() {
      return idb().then(function (x) {
        if (x) return new Promise(function (ok) {
          var out = {};
          try {
            var rq = x.transaction("kv", "readonly").objectStore("kv").getAll();
            rq.onsuccess = function () { (rq.result || []).forEach(function (e) { if (e && e.k && e.ts) { out[e.k] = e; known[e.k] = e.ts; } }); ok(out); };
            rq.onerror = function () { ok(out); };
          } catch (e) { ok(out); }
        });
        var c = col(); if (!c) return {};
        return c.get().then(function (snap) {
          var by = {}, out = {};
          snap.docs.forEach(function (s) { var p = s.data(); if (p && p.k) (by[p.k] = by[p.k] || []).push(p); });
          Object.keys(by).forEach(function (k) {
            var ps = by[k], top = ps.filter(function (p) { return p.i === 0; })[0]; parts[k] = ps.length;
            if (!top) return;
            var mine = ps.filter(function (p) { return p.ts === top.ts; }).sort(function (a, b) { return a.i - b.i; });
            if (mine.length !== top.n) return; // copia a medias: se ignora y se baja de nuevo
            try { out[k] = { k: k, ts: top.ts, v: JSON.parse(mine.map(function (p) { return p.s; }).join("")) }; known[k] = top.ts; } catch (e) {}
          });
          return out;
        });
      }).then(null, function () { return {}; });
    }
    function write(k, v, ts) {
      return idb().then(function (x) {
        if (x) return new Promise(function (ok) {
          try {
            var tx = x.transaction("kv", "readwrite"), st = tx.objectStore("kv");
            if (v === undefined) st.delete(k); else st.put({ k: k, ts: ts, v: v }, k);
            tx.oncomplete = tx.onerror = tx.onabort = function () { ok(); };
          } catch (e) { ok(); }
        });
        var c = col(); if (!c) return;
        var str = v === undefined ? "" : JSON.stringify(v), n = v === undefined ? 0 : Math.max(1, Math.ceil(str.length / PART)), old = parts[k] || 0, pr = Promise.resolve();
        for (var i = n - 1; i >= 0; i--) (function (i) { pr = pr.then(function () { return db.doc("data/users/" + uid + "/lists/supacache/" + k + "__" + i).set({ k: k, ts: ts, i: i, n: n, s: str.slice(i * PART, (i + 1) * PART) }); }); })(i);
        for (var j = n; j < old; j++) (function (j) { pr = pr.then(function () { return db.doc("data/users/" + uid + "/lists/supacache/" + k + "__" + j).delete(); }); })(j);
        return pr.then(function () { parts[k] = n; });
      }).then(null, function (e) { console.warn("copia local", k, e && e.message); });
    }
    function save(k, v, ts) {
      if (v !== undefined && (!ts || known[k] === ts)) return;
      known[k] = v === undefined ? null : ts;
      clearTimeout(wait[k]);
      wait[k] = setTimeout(function () { chain[k] = (chain[k] || Promise.resolve()).then(function () { return write(k, v, ts); }); }, 3000);
    }
    return { load: load, save: save };
  })();
  function one(rows, key) { var r = Array.isArray(rows) && rows[0] ? rows[0][key] : null; return typeof r === "string" ? JSON.parse(r) : r; }
  function readBig(k) {
    var K = lit(k);
    return mcpSql("select key, length(value::text) n, case when jsonb_typeof(value) = 'array' then jsonb_array_length(value) else -1 end c from public.datos, jsonb_each(v) where user_id = " + U() + " and k = " + K + ";").then(function (meta) {
      meta = meta.map(function (m) { return { key: m.key, n: +m.n, c: +m.c }; });
      var smallF = meta.filter(function (m) { return m.n <= LEER || m.c < 0; }), bigF = meta.filter(function (m) { return m.n > LEER && m.c >= 0; });
      var obj = {}, tasks = [], parts = {};
      /* campos pequeños: varios por consulta */
      var g = [], gs = 0, groups = [];
      smallF.forEach(function (m) { if (g.length && gs + m.n > LEER) { groups.push(g); g = []; gs = 0; } g.push(m.key); gs += m.n; });
      if (g.length) groups.push(g);
      groups.forEach(function (keys) { tasks.push(function () { return mcpSql("select jsonb_object_agg(key, value) o from public.datos, jsonb_each(v) where user_id = " + U() + " and k = " + K + " and key in (" + keys.map(lit).join(",") + ");").then(function (rows) { var o = one(rows, "o") || {}; keys.forEach(function (f) { if (!(f in o)) throw new Error("respuesta incompleta"); }); Object.keys(o).forEach(function (f) { obj[f] = o[f]; }); }); }); });
      /* listas grandes: por tramos */
      bigF.forEach(function (m) {
        var step = Math.max(1, Math.floor(m.c * LEER / m.n)); parts[m.key] = [];
        for (var a = 1, idx = 0; a <= m.c; a += step, idx++) (function (a, b, idx) {
          tasks.push(function () { return mcpSql("select jsonb_agg(e order by i) a from public.datos, jsonb_array_elements(v->" + lit(m.key) + ") with ordinality t(e, i) where user_id = " + U() + " and k = " + K + " and i between " + a + " and " + b + ";").then(function (rows) { var r = one(rows, "a") || []; if (r.length !== Math.min(b, m.c) - a + 1) throw new Error("respuesta incompleta"); parts[m.key][idx] = r; }); });
        })(a, a + step - 1, idx);
      });
      return pool(tasks, 3).then(function () { bigF.forEach(function (m) { obj[m.key] = [].concat.apply([], parts[m.key]); }); return obj; });
    });
  }
  /* solo se vuelve a leer lo que cambió en tu cuenta desde la última vez (así cada actualización es una consulta pequeña) */
  function mcpReadAll() {
    return mcpSql("select k, length(v::text) n, actualizado_en::text ts from public.datos where user_id = " + U() + ";").then(function (meta) {
      if (!Array.isArray(meta)) throw new Error("respuesta rara");
      var groups = [], cur = [], size = 0, big = [], rows = [], have = {};
      meta.forEach(function (m) {
        m.n = +m.n;
        var lk = m.k.indexOf("deck_") === 0 ? decks[m.k.slice(5)] : d[m.k];
        if (m.ts && mcpMeta[m.k] === m.ts && lk !== undefined) { rows.push({ k: m.k, v: lk, same: true }); return; }
        if (m.ts && mcpGot[m.k] && mcpGot[m.k].ts === m.ts) { rows.push({ k: m.k, v: mcpGot[m.k].v, t: m.ts }); return; } // ya traído en un intento anterior
        have[m.k] = m.ts;
        if (m.n > LEER) big.push(m.k); else { if (cur.length && size + m.n > LEER) { groups.push(cur); cur = []; size = 0; } cur.push(m.k); size += m.n; } });
      if (cur.length) groups.push(cur);
      var pr = groups.reduce(function (p, g) { return p.then(function () { return mcpSql("select k, v from public.datos where user_id = " + U() + " and k in (" + g.map(lit).join(",") + ");").then(function (r) { if (!Array.isArray(r)) throw new Error("respuesta rara"); r.forEach(function (x) { if (x && x.k && have[x.k]) mcpGot[x.k] = { ts: have[x.k], v: x.v }; }); rows = rows.concat(r); }); }); }, Promise.resolve());
      return big.reduce(function (p, k) { return p.then(function () { return readBig(k).then(function (v) { if (have[k]) mcpGot[k] = { ts: have[k], v: v }; rows.push({ k: k, v: v }); }); }); }, pr).then(function () {
        rows.forEach(function (r) { if (!r.same && have[r.k]) r.t = have[r.k]; });
        return rows;
      });
    });
  }
  function mcpPull(first) {
    if (mcpPulling) return; mcpPulling = true;
    return mcpReadAll().then(function (rows) {
      mcpPulling = false;
      if (!Array.isArray(rows)) throw new Error("respuesta rara");
      var wasOn = mcpOn; mcpOn = true; GM.supa = true; GM.lastPull = Date.now(); GM.pullErr = ""; GM.supaLoading = false; mcpFails = 0;
      rows.forEach(function (r) { if (r && r.t) { mcpMeta[r.k] = r.t; if (!mcpBusy[r.k] && !mcpDirty[r.k]) CA.save(r.k, typeof r.v === "string" ? JSON.parse(r.v) : r.v, r.t); } }); mcpGot = {};
      if (rows.length) {
        var nd = {}, nk = {};
        rows.forEach(function (r) { if (r && r.k) { var v = typeof r.v === "string" ? JSON.parse(r.v) : r.v; if (r.k.indexOf("deck_") === 0) nk[r.k.slice(5)] = v; else nd[r.k] = v; } });
        if (first) {
          // primera unión: lo de esta versión manda (aquí está tu historial); después, manda Supabase
          var firstMerge = !(d.supaSync && d.supaSync.unido);
          Object.keys(d).forEach(function (k) { if (!(k in nd) || firstMerge) { nd[k] = d[k]; setTimeout(function () { mcpWrite(k); }, 0); } });
          Object.keys(decks).forEach(function (k) { if (!(k in nk) || firstMerge) { nk[k] = decks[k]; setTimeout(function () { mcpWrite("deck_" + k); }, 0); } });
          if (firstMerge) { nd.supaSync = { unido: Date.now() }; setTimeout(function () { mcpWrite("supaSync"); }, 0); }
        }
        rows.forEach(function (r) { if (r && r.k && r.k.indexOf("deck_") === 0) { if (!mcpDirty[r.k] && !(r.same && mcpLast[r.k])) mcpLast[r.k] = fields(typeof r.v === "string" ? JSON.parse(r.v) : r.v); } });
        var busy = Object.keys(mcpBusy).filter(function (k) { return mcpBusy[k] || mcpDirty[k]; });
        busy.forEach(function (k) { if (k.indexOf("deck_") === 0) nk[k.slice(5)] = decks[k.slice(5)]; else nd[k] = d[k]; });
        /* se compara clave por clave y solo lo que de verdad cambió (antes se convertía todo a texto cada minuto) */
        function diff(a, b) { var out = []; Object.keys(a).forEach(function (k) { if (a[k] !== b[k] && JSON.stringify(a[k]) !== JSON.stringify(b[k])) out.push(k); }); Object.keys(b).forEach(function (k) { if (!(k in a)) out.push(k); }); return out; }
        var chD = diff(nd, d), chK = diff(nk, decks);
        if (chD.length || chK.length) {
          d = nd; decks = nk;
          chD.forEach(function (k) { if (k in d) { lsSet(k, d[k]); writeDb(k); } else lsSet(k, undefined); });
          chK.forEach(function (k) { if (k in decks) { lsSet("deck_" + k, decks[k]); writeDb("deck_" + k); } else lsSet("deck_" + k, undefined); });
          DC.refresh();
        }
      } else if (!wasOn) {
        if (!(d.supaSync && d.supaSync.unido)) { d.supaSync = { unido: Date.now() }; lsSet("supaSync", d.supaSync); writeDb("supaSync"); }
        Object.keys(d).forEach(mcpWrite); Object.keys(decks).forEach(function (k) { mcpWrite("deck_" + k); });
      }
    }).then(null, function (e) {
      mcpPulling = false; GM.pullErr = (e && e.message) || "sin conexión"; console.warn("Supabase no disponible aquí", e && e.message, e && e.stack);
      if (!mcpOn) { mcpFails++; if (mcpFails <= 6) setTimeout(function () { if (!mcpOn) mcpPull(true); }, 3000 * mcpFails); else GM.supaLoading = false; }
      DC.refresh();
    });
  }
  function mcpInit() {
    if (!window.claude || !window.claude.use || window.GMCLOUD) return;
    GM.supaLoading = true; DC.refresh();
    CA.load().then(function (c) {
      var shown = false;
      Object.keys(c).forEach(function (k) {
        var e = c[k]; mcpGot[k] = { ts: e.ts, v: e.v };
        if ((k.indexOf("deck_") === 0 ? decks[k.slice(5)] : d[k]) === undefined) { ingest(k, e.v); shown = true; } // tus clases aparecen al instante, sin esperar la descarga
      });
      if (shown) DC.refresh();
    }).then(null, function () {}).then(function () { mcpPull(true); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && mcpOn) mcpPull(false); });
  }

  /* traer lo último de tu cuenta: al volver a la app, cada minuto mientras está abierta, o con «Actualizar» */
  function pullNow() {
    if (sbPullFn) return Promise.resolve(sbPullFn());
    if (window.claude && window.claude.use && !window.GMCLOUD) return Promise.resolve(mcpPull(!mcpOn));
    return Promise.resolve();
  }
  setInterval(function () { if (document.visibilityState === "visible" && !mcpPulling) pullNow(); }, 60000);
  function put(k, v) { ingest(k, v); lsSet(k, v); writeDb(k); mcpWrite(k); DC.refresh(); listeners.forEach(function (f) { f(k); }); }

  function start(cb) {
    loadLocal();
    var done = false;
    function finish(m) { if (done) return; done = true; mode = m; cb(); setTimeout(mcpInit, 300); }
    var timer = setTimeout(function () { finish(Object.keys(d).length ? "local" : "local"); }, 10000);
    if (window.GMCLOUD && window.GMCLOUD.user) { clearTimeout(timer); sbStart(finish); return; }
    if (!window.claude || !window.claude.use) { clearTimeout(timer); finish("local"); return; }
    Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (r) {
      db = r[0]; var user = r[1];
      if (!db || !user) { clearTimeout(timer); finish("local"); return; }
      return user.id().then(function (id) {
        uid = id;
        if (!uid) { clearTimeout(timer); finish("local"); return; }
        var unsub = null;
        unsub = db.collection("data/users/" + uid).onSnapshot(function (snap) {
          if (snap.metadata && snap.metadata.fromCache && snap.empty) return; // esperar al servidor
          var fresh = {}, fdecks = {};
          snap.docs.forEach(function (s) { var v = clone(s.data()); if (s.id.indexOf("deck_") === 0) fdecks[s.id.slice(5)] = v; else fresh[s.id] = v; });
          var cloudHas = snap.docs.length > 0;
          if (cloudHas) {
            // la nube manda: reemplaza la copia local
            // (sin borrar lo que no esté ahí: las clases grandes viven en tu cuenta de Supabase y se traen enseguida)
            Object.keys(fresh).forEach(function (k) { d[k] = fresh[k]; lsSet(k, d[k]); });
            Object.keys(fdecks).forEach(function (k) { decks[k] = fdecks[k]; lsSet("deck_" + k, decks[k]); });
          }
          if (!(snap.metadata && snap.metadata.fromCache)) {
            clearTimeout(timer);
            if (unsub) { try { unsub(); } catch (e) {} } else setTimeout(function () { try { unsub && unsub(); } catch (e) {} }, 0);
            var wasDone = done;
            mode = "nube";
            if (!cloudHas) { // primera vez en la nube: sube lo que hubiera en este navegador
              Object.keys(d).forEach(writeDb); Object.keys(decks).forEach(function (k) { writeDb("deck_" + k); });
            }
            if (!wasDone) finish("nube"); else DC.refresh();
          }
        }, function (err) { console.error(err); clearTimeout(timer); finish("local"); });
      });
    }).catch(function (e) { console.error(e); clearTimeout(timer); finish("local"); });
  }

  function todayStr(dt) { dt = dt || new Date(); var m = dt.getMonth() + 1, dd = dt.getDate(); return dt.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd; }
  function uidGen() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var GM = {
    start: start, pull: pullNow,
    get mode() { return mode; },
    get: function (k, def) { var v = d[k]; return v === undefined ? clone(def) : v; },
    put: put,
    patch: function (k, def, fn) { var v = clone(d[k]); if (v === undefined || v === null) v = clone(def); var r = fn(v); put(k, r === undefined ? v : r); },
    decks: function () { return Object.keys(decks).map(function (k) { return decks[k]; }).filter(function (x) { return x && !x.eliminado; }).sort(function (a, b) { return (b.creado || 0) - (a.creado || 0); }); },
    deck: function (id) { var x = decks[id]; return x && !x.eliminado ? x : null; },
    putDeck: function (dk) { put("deck_" + dk.id, dk); },
    delDeck: function (id) { var x = decks[id]; if (!x) return; put("deck_" + id, { id: id, nombre: x.nombre, eliminado: Date.now() }); },
    today: todayStr, uid: uidGen, clone: clone,
    exportAll: function () { return { app: "GABMIND", v: 1, fecha: new Date().toISOString(), datos: clone(d), decks: clone(decks) }; },
    importAll: function (o) {
      if (!o || o.app !== "GABMIND" || typeof o.datos !== "object" || typeof o.decks !== "object") throw new Error("Ese archivo no es una copia de GABMIND.");
      Object.keys(o.datos).forEach(function (k) { if (/^[\w-]+$/.test(k)) put(k, o.datos[k]); });
      Object.keys(o.decks).forEach(function (k) { var dk = o.decks[k]; if (dk && dk.id && /^[\w-]+$/.test(dk.id)) put("deck_" + dk.id, dk); });
    },
    onChange: function (f) { listeners.push(f); },
    sample: function () { if (!sampleP) sampleP = (window.claude && window.claude.use) ? window.claude.use("sample") : Promise.resolve(null); return sampleP; },
    /* actividad del día: minutos, pomodoros, preguntas, aciertos, temas */
    log: function (ch) {
      var t = todayStr();
      GM.patch("stats", { dias: {} }, function (s) {
        s.dias = s.dias || {}; var x = s.dias[t] || (s.dias[t] = {});
        Object.keys(ch).forEach(function (k) { x[k] = (x[k] || 0) + ch[k]; });
      });
    },
    day: function (t) { var s = d.stats; return (s && s.dias && s.dias[t || todayStr()]) || {}; },
    /* neuronitas y XP para Mindi */
    earn: function (n, xp) {
      GM.patch("mindi", GM.mindiBase(), function (m) { m.coins = (m.coins || 0) + n; m.xp = (m.xp || 0) + (xp == null ? n : xp); m.ganado = (m.ganado || 0) + Math.max(0, n); });
    },
    mindiBase: function () {
      return { coins: 0, xp: 0, ganado: 0, sat: 80, energy: 80, joy: 70, t: Date.now(), sleeping: false, theme: "navidad",
        layout: { cama: "P1", librero: "P2", escritorio: "P3", tema: "R1", planta: "R2", puff: "F2", mesita: "F3" },
        owned: {}, wear: { head: "", face: "", neck: "", body: "", hands: "", bag: "" } };
    }
  };
  return GM;
})();
