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
  function sbStart(finish) {
    var C = window.GMCLOUD;
    C.sb.from("datos").select("k,v").then(function (r) {
      if (r.error) { console.error(r.error); finish("local"); return; }
      var rows = r.data || [];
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

  function put(k, v) { ingest(k, v); lsSet(k, v); writeDb(k); DC.refresh(); listeners.forEach(function (f) { f(k); }); }

  function start(cb) {
    loadLocal();
    var done = false;
    function finish(m) { if (done) return; done = true; mode = m; cb(); }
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
            lsKeys().forEach(function (k) { lsSet(k, undefined); });
            d = fresh; decks = fdecks;
            Object.keys(d).forEach(function (k) { lsSet(k, d[k]); });
            Object.keys(decks).forEach(function (k) { lsSet("deck_" + k, decks[k]); });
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
    start: start,
    get mode() { return mode; },
    get: function (k, def) { var v = d[k]; return v === undefined ? clone(def) : v; },
    put: put,
    patch: function (k, def, fn) { var v = clone(d[k]); if (v === undefined || v === null) v = clone(def); var r = fn(v); put(k, r === undefined ? v : r); },
    decks: function () { return Object.keys(decks).map(function (k) { return decks[k]; }).filter(Boolean).sort(function (a, b) { return (b.creado || 0) - (a.creado || 0); }); },
    deck: function (id) { return decks[id] || null; },
    putDeck: function (dk) { put("deck_" + dk.id, dk); },
    delDeck: function (id) { delete decks[id]; lsSet("deck_" + id, undefined); writeDb("deck_" + id); DC.refresh(); },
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
