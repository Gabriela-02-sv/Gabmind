DC.def("Ambiente","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Ambiente de estudio</h2>\n  <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Elige uno o mezcla varios sonidos. Sigue sonando mientras usas el Pomodoro.</p>\n\n  <div style=\"margin-top: 16px; padding: 14px 18px; border-radius: 18px; background: #1E3250; color: #FFFFFF; display: flex; flex-wrap: wrap; gap: 14px; align-items: center\">\n    <template sc-if=\"{{playing}}\"><span class=\"am-eq\" aria-hidden=\"true\" style=\"display: inline-flex; align-items: flex-end; height: 16px\"><span></span><span style=\"animation-delay: .2s\"></span><span style=\"animation-delay: .4s\"></span></span></template>\n    <div style=\"flex: 1 1 220px; font-size: 14px\"><span style=\"opacity: .75\">Ahora suena:</span> <b>{{nowTxt}}</b></div>\n    <label style=\"display: flex; align-items: center; gap: 8px; font-size: 13px; flex: 0 1 220px\">Volumen general<input class=\"am-range\" type=\"range\" min=\"0\" max=\"100\" value=\"{{master}}\" onInput=\"{{setMaster}}\" style=\"accent-color: #FFFFFF\"></label>\n    <button type=\"button\" onClick=\"{{stopAll}}\" style=\"border: 0; border-radius: 12px; padding: 9px 14px; background: rgba(255,255,255,.14); color: #FFFFFF; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Pausar todo</button>\n    <button type=\"button\" onClick=\"{{restore}}\" style=\"border: 0; border-radius: 12px; padding: 9px 14px; background: #FFFFFF; color: #1E3250; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">{{restoreTxt}}</button>\n  </div>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; margin-top: 14px\">\n    <template sc-for=\"{{cards}}\" as=\"c\">\n      <div class=\"am-card {{c.cls}}\">\n        <div style=\"display: flex; align-items: center; gap: 12px\">\n          <button type=\"button\" class=\"am-play\" onClick=\"{{c.toggle}}\" aria-label=\"{{c.aria}}\" style=\"background: {{c.btnBg}}; color: {{c.btnFg}}\">\n            <template sc-if=\"{{c.on}}\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"3\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\" fill=\"currentColor\"></rect><rect x=\"9.5\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\" fill=\"currentColor\"></rect></svg></template>\n            <template sc-if=\"{{c.off}}\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M4 2.5v11l9-5.5z\" fill=\"currentColor\"></path></svg></template>\n          </button>\n          <div style=\"min-width: 0\">\n            <div style=\"font-weight: 600; color: #1E3250\">{{c.name}}</div>\n            <div style=\"font-size: 12px; color: #5A6478\">{{c.desc}}</div>\n          </div>\n          <svg style=\"margin-left: auto; flex-shrink: 0\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#4F7CAC\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"{{c.icon}}\"></path></svg>\n        </div>\n        <label style=\"display: flex; align-items: center; gap: 8px; font-size: 12px; color: #5A6478\">Volumen<input class=\"am-range\" type=\"range\" min=\"0\" max=\"100\" value=\"{{c.vol}}\" onInput=\"{{c.setVol}}\" aria-label=\"Volumen de {{c.name}}\"></label>\n      </div>\n    </template>\n  </div>\n  <p style=\"margin: 12px 2px 0; font-size: 12px; color: #5A6478\">Los sonidos se generan en tu navegador, sin descargas. GABMIND recuerda tus vol\u00famenes y tu \u00faltima mezcla.</p>\n</div>\n","\nbody{margin:0}\n.am-card{border-radius:18px;padding:16px;border:1px solid #E3E8F0;background:#FFFFFF;display:flex;flex-direction:column;gap:10px;transition:border-color .2s,box-shadow .2s,background .2s}\n.am-card.is-on{border-color:#4F7CAC;background:#F3F7FC;box-shadow:0 6px 18px rgba(30,50,80,.10)}\n.am-play{width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;flex-shrink:0}\n.am-range{width:100%;accent-color:#1E3250}\n.am-eq span{display:inline-block;width:3px;margin-right:2px;background:#4F7CAC;border-radius:2px;animation:am-eq 1s ease-in-out infinite}\n@keyframes am-eq{0%,100%{height:4px}50%{height:14px}}\n@media (prefers-reduced-motion:reduce){.am-eq span{animation:none;height:8px}}\n",function(DCLogic){

var SOUNDS = [
  { id: "lluvia", name: "Lluvia", desc: "Constante y suave", icon: "M7 15a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8a3.5 3.5 0 0 1 .5 7H7zM8 18l-1 2M12 18l-1 2M16 18l-1 2" },
  { id: "ventana", name: "Lluvia en la ventana", desc: "Gotas sobre el vidrio", icon: "M4 3h16v18H4zM12 3v18M4 12h16M8 6v2M16 14v2M9 15v1" },
  { id: "naturaleza", name: "Naturaleza", desc: "Viento entre plantas", icon: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l8-8" },
  { id: "bosque", name: "Bosque y pájaros", desc: "Cantos a lo lejos", icon: "M4 14c3 0 5-2 6-5a4 4 0 0 1 8 0l3 1-3 1c0 5-4 8-9 8-3 0-5-2-5-5zM15 8h.01" },
  { id: "olas", name: "Olas del mar", desc: "Ir y venir del agua", icon: "M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0" },
  { id: "cafe", name: "Cafetería", desc: "Murmullo y tazas", icon: "M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3" },
  { id: "biblio", name: "Biblioteca", desc: "Silencio con páginas", icon: "M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15-3.5 1z" },
  { id: "instr", name: "Música instrumental", desc: "Acordes tranquilos", icon: "M9 18V6l11-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z" },
  { id: "piano", name: "Piano relajante", desc: "Notas suaves", icon: "M3 5h18v14H3zM8 5v9M13 5v9M18 5v9M6 14h4M11 14h4M16 14h3" }
];
function noiseBuf(ctx, kind) {
  var len = ctx.sampleRate * 2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0), last = 0;
  for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
  return b;
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { on: {}, vol: { lluvia: 60, ventana: 50, naturaleza: 50, bosque: 45, olas: 60, cafe: 45, biblio: 40, instr: 45, piano: 50 }, master: 70, last: null }; this._s = {}; var sv = GM.get("ambiente", null); if (sv) { this.state.vol = Object.assign(this.state.vol, sv.vol || {}); this.state.master = sv.master == null ? 70 : sv.master; this.state.last = sv.last || null; } this._saved = JSON.stringify(sv || {}); }
  componentWillUnmount() { var self = this; Object.keys(this._s).forEach(function (k) { self.stop(k); }); try { this._ctx && this._ctx.close(); } catch (e) {} }
  ctx() { if (!this._ctx) { var C = window.AudioContext || window.webkitAudioContext; this._ctx = new C(); this._out = this._ctx.createGain(); this._out.gain.value = this.state.master / 100; this._out.connect(this._ctx.destination); } if (this._ctx.state === "suspended") this._ctx.resume(); return this._ctx; }
  src(ctx, kind, dest, type, freq, q) { var s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, kind); s.loop = true; var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (q) f.Q.value = q; s.connect(f); f.connect(dest); s.start(); return s; }
  blip(ctx, dest, freq, dur, vol, type, glide) { var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.type = type || "sine"; o.frequency.setValueAtTime(freq, t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05); }
  burst(ctx, dest, freq, dur, vol) { var s = ctx.createBufferSource(); s.buffer = this._nb || (this._nb = noiseBuf(ctx, "white")); var f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 3; var g = ctx.createGain(), t = ctx.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + 0.05); }
  start(id) {
    var self = this, ctx = this.ctx(), g = ctx.createGain(); g.gain.value = this.state.vol[id] / 100; g.connect(this._out);
    var rec = { g: g, srcs: [], timers: [] };
    function every(ms, fn, jitter) { var run = function () { fn(); rec.timers.push(setTimeout(run, ms + Math.random() * (jitter || 0))); }; rec.timers.push(setTimeout(run, Math.random() * ms)); }
    if (id === "lluvia") { rec.srcs.push(this.src(ctx, "white", g, "lowpass", 1400)); rec.srcs.push(this.src(ctx, "brown", g, "lowpass", 400)); }
    if (id === "ventana") { var lg = ctx.createGain(); lg.gain.value = 0.35; lg.connect(g); rec.srcs.push(this.src(ctx, "white", lg, "lowpass", 900)); every(140, function () { self.burst(ctx, g, 2500 + Math.random() * 2500, 0.06, 0.25); }, 260); }
    if (id === "naturaleza") { var wg = ctx.createGain(); wg.gain.value = 0.8; wg.connect(g); rec.srcs.push(this.src(ctx, "brown", wg, "lowpass", 600)); var l = ctx.createOscillator(), lgn = ctx.createGain(); l.frequency.value = 0.08; lgn.gain.value = 0.4; l.connect(lgn); lgn.connect(wg.gain); l.start(); rec.srcs.push(l); every(3000, function () { self.blip(ctx, g, 2200 + Math.random() * 800, 0.18, 0.05, "sine", 3200); }, 4000); }
    if (id === "bosque") { var bg2 = ctx.createGain(); bg2.gain.value = 0.25; bg2.connect(g); rec.srcs.push(this.src(ctx, "brown", bg2, "lowpass", 500)); every(700, function () { var f = 2600 + Math.random() * 1600; self.blip(ctx, g, f, 0.12, 0.08, "sine", f * 1.4); if (Math.random() < 0.6) setTimeout(function () { self.blip(ctx, g, f * 1.1, 0.1, 0.06, "sine", f * 0.9); }, 140); }, 1400); }
    if (id === "olas") { var og = ctx.createGain(); og.gain.value = 0.5; og.connect(g); rec.srcs.push(this.src(ctx, "white", og, "lowpass", 700)); var lo = ctx.createOscillator(), lo2 = ctx.createGain(); lo.frequency.value = 0.11; lo2.gain.value = 0.45; lo.connect(lo2); lo2.connect(og.gain); lo.start(); rec.srcs.push(lo); }
    if (id === "cafe") { rec.srcs.push(this.src(ctx, "brown", g, "bandpass", 500, 0.7)); every(2200, function () { self.blip(ctx, g, 2400 + Math.random() * 1200, 0.25, 0.04, "triangle"); }, 3000); }
    if (id === "biblio") { var pg = ctx.createGain(); pg.gain.value = 0.25; pg.connect(g); rec.srcs.push(this.src(ctx, "brown", pg, "lowpass", 300)); every(6000, function () { self.burst(ctx, g, 3000, 0.35, 0.12); }, 6000); }
    if (id === "instr") { var chords = [[220, 277.2, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [196, 246.9, 329.6]], ci = 0; every(4000, function () { chords[ci % 4].forEach(function (f) { self.blip(ctx, g, f, 3.8, 0.07, "triangle"); }); ci++; }, 0); }
    if (id === "piano") { var notes = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3]; every(520, function () { if (Math.random() < 0.8) self.blip(ctx, g, notes[Math.floor(Math.random() * notes.length)], 1.6, 0.09, "sine"); }, 400); }
    this._s[id] = rec;
  }
  stop(id) { var r = this._s[id]; if (!r) return; r.timers.forEach(clearTimeout); r.srcs.forEach(function (s) { try { s.stop(); } catch (e) {} }); try { r.g.disconnect(); } catch (e) {} delete this._s[id]; }
  renderVals() {
    var self = this, st = this.state;
    var snap = JSON.stringify({ vol: st.vol, master: st.master, last: st.last }); if (snap !== this._saved) { this._saved = snap; clearTimeout(this._sv); this._sv = setTimeout(function () { GM.put("ambiente", JSON.parse(snap)); }, 800); }
    var active = SOUNDS.filter(function (s) { return st.on[s.id]; });
    return {
      playing: active.length > 0,
      nowTxt: active.length ? active.map(function (s) { return s.name; }).join(" + ") : "Nada por ahora",
      master: st.master,
      setMaster: function (e) { var v = +e.target.value; self.setState({ master: v }); if (self._out) self._out.gain.value = v / 100; },
      stopAll: function () { Object.keys(self._s).forEach(function (k) { self.stop(k); }); self.setState({ on: {}, last: Object.keys(self.state.on).filter(function (k) { return self.state.on[k]; }) }); },
      restoreTxt: st.last && st.last.length ? "Volver a mi última mezcla" : "Mezcla sugerida: lluvia + piano",
      restore: function () { var ids = self.state.last && self.state.last.length ? self.state.last : ["lluvia", "piano"]; var on = Object.assign({}, self.state.on); ids.forEach(function (k) { if (!on[k]) { self.start(k); on[k] = true; } }); self.setState({ on: on }); },
      cards: SOUNDS.map(function (s) {
        var on = !!st.on[s.id];
        return { name: s.name, desc: s.desc, icon: s.icon, on: on, off: !on, cls: on ? "is-on" : "", btnBg: on ? "#1E3250" : "#E6EEF7", btnFg: on ? "#FFFFFF" : "#1E3250", aria: (on ? "Pausar " : "Reproducir ") + s.name, vol: st.vol[s.id],
          toggle: function () { var o = Object.assign({}, self.state.on); if (o[s.id]) { self.stop(s.id); delete o[s.id]; } else { self.start(s.id); o[s.id] = true; } self.setState({ on: o, last: Object.keys(o) }); },
          setVol: function (e) { var v = +e.target.value, vol = Object.assign({}, self.state.vol); vol[s.id] = v; self.setState({ vol: vol }); if (self._s[s.id]) self._s[s.id].g.gain.value = v / 100; } };
      })
    };
  }
}

;return Component;});
DC.def("Banqueo","\n\n<div class=\"bq-wrap\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Banqueo\">\n  <div class=\"bq-in\">\n\n    <template sc-if=\"{{isStart}}\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px\">\n        <button type=\"button\" class=\"bq-ghost\" onClick=\"{{close}}\">\u2190 Volver al banco</button>\n      </div>\n      <h1 style=\"margin: 18px 0 0; font-weight: 400; font-size: 38px; color: #2E1A22\">Empezar a banquear</h1>\n      <p style=\"margin: 6px 0 0; font-size: 16px; color: #6E5560\">Una pregunta a la vez. Elige tu alternativa y te digo al toque si acertaste. Las que falles vuelven m\u00e1s adelante, intercaladas, hasta que las domines.</p>\n      <div class=\"bq-card\">\n        <div style=\"font-size: 15px; color: #6E5560\">\u00bfDe qu\u00e9 presentaci\u00f3n quieres banquear?</div>\n        <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px\">\n          <template sc-for=\"{{srcChips}}\" as=\"c\"><button type=\"button\" class=\"bq-chip {{c.cls}}\" onClick=\"{{c.pick}}\">{{c.label}}</button></template>\n        </div>\n        <div style=\"margin-top: 18px; display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap\">\n          <span style=\"font-size: 44px; color: #7A1F3D; line-height: 1\">{{nPool}}</span>\n          <span style=\"font-size: 16px; color: #6E5560\">{{poolTxt}}</span>\n        </div>\n        <template sc-if=\"{{hasSkip}}\"><div style=\"margin-top: 10px; padding: 10px 12px; border-radius: 12px; background: #FFF6E5; color: #6B4A10; font-size: 14px\">{{skipTxt}}</div></template>\n        <button type=\"button\" class=\"bq-main\" onClick=\"{{begin}}\" disabled=\"{{cantStart}}\" style=\"margin-top: 18px; width: 100%\">\u25b6 Empezar a banquear</button>\n      </div>\n      <template sc-if=\"{{hasLast}}\"><div style=\"margin-top: 14px; font-size: 14px; color: #6E5560; text-align: center\">{{lastTxt}}</div></template>\n    </template>\n\n    <template sc-if=\"{{isPlay}}\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap\">\n        <div style=\"display: flex; align-items: center; gap: 14px; flex-wrap: wrap\">\n          <span style=\"font-size: 20px; color: #5C1530\">Pregunta {{num}}</span>\n          <span aria-label=\"Tiempo\" style=\"display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; background: #FFFFFF; border: 1px solid #EADBD6; font-size: 15px; color: #2E1A22; font-variant-numeric: tabular-nums\">\u23f1 {{clock}}</span>\n        </div>\n        <button type=\"button\" class=\"bq-end\" onClick=\"{{finish}}\">Terminar el banqueo</button>\n      </div>\n      <div style=\"margin-top: 14px\">\n        <div class=\"bq-bar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"{{nUnique}}\" aria-valuenow=\"{{nDom}}\" aria-label=\"Preguntas dominadas\"><div style=\"width: {{domPct}}\"></div></div>\n        <div style=\"display: flex; justify-content: space-between; margin-top: 6px; font-size: 14px; color: #6E5560; gap: 8px; flex-wrap: wrap\">\n          <span>Dominadas {{nDom}} de {{nUnique}}</span>\n          <span>\u2713 {{nOk}} \u00b7 \u2717 {{nBad}} \u00b7 Por repasar {{nRepaso}}</span>\n        </div>\n      </div>\n      <div class=\"bq-card\" key=\"{{cardKey}}\">\n        <div style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: center\">\n          <template sc-if=\"{{isRetry}}\"><span style=\"font-size: 13px; padding: 4px 10px; border-radius: 999px; background: #FFF1D6; color: #8A5A00\">\u21bb Otra vez: la fallaste antes</span></template>\n        </div>\n        <div style=\"margin-top: 14px; font-size: 20px; line-height: 1.45; white-space: pre-line\">{{q.p}}</div>\n        <div style=\"display: flex; flex-direction: column; gap: 10px; margin-top: 18px\">\n          <template sc-for=\"{{alts}}\" as=\"a\">\n            <button type=\"button\" class=\"bq-alt {{a.cls}}\" onClick=\"{{a.pick}}\" disabled=\"{{answered}}\" aria-label=\"{{a.aria}}\"><span class=\"bq-let\">{{a.L}}</span><span style=\"flex: 1; padding-top: 4px\">{{a.t}}</span><span style=\"padding-top: 4px; font-size: 18px\">{{a.icon}}</span></button>\n          </template>\n        </div>\n        <template sc-if=\"{{answered}}\">\n          <div class=\"bq-fb\" role=\"status\" style=\"background: {{fbBg}}; color: {{fbColor}}\">\n            <div style=\"font-size: 18px; font-weight: 700\">{{fbTitle}}</div>\n            <template sc-if=\"{{fbHasSub}}\"><div style=\"margin-top: 4px; font-size: 15px\">{{fbSub}}</div></template>\n            <template sc-if=\"{{hasExp}}\"><div style=\"margin-top: 8px; font-size: 15px; color: #4A3540\">{{q.exp}}</div></template>\n          </div>\n          <button type=\"button\" class=\"bq-main\" onClick=\"{{next}}\" style=\"margin-top: 16px; width: 100%\">{{nextLabel}}</button>\n        </template>\n        <template sc-if=\"{{notAnswered}}\"><div style=\"margin-top: 14px; font-size: 13px; color: #8A7480; text-align: center\">Toca una alternativa. Una vez elegida, no se puede cambiar.</div></template>\n      </div>\n    </template>\n\n    <template sc-if=\"{{isEnd}}\">\n      <div style=\"text-align: center; margin-top: 10px\">\n        <div style=\"font-size: 15px; color: #8A7480; letter-spacing: .08em; text-transform: uppercase\">Resumen del banqueo</div>\n        <h1 style=\"margin: 6px 0 0; font-weight: 400; font-size: 34px; color: #2E1A22\">{{endTitle}}</h1>\n        <p style=\"margin: 6px auto 0; max-width: 540px; font-size: 16px; color: #6E5560\">{{endSub}}</p>\n      </div>\n      <div class=\"bq-card\" style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 26px\">\n        <svg width=\"150\" height=\"150\" viewBox=\"0 0 150 150\" role=\"img\" aria-label=\"{{pctAria}}\">\n          <circle cx=\"75\" cy=\"75\" r=\"60\" fill=\"none\" stroke=\"#F3E6E9\" stroke-width=\"16\"></circle>\n          <circle cx=\"75\" cy=\"75\" r=\"60\" fill=\"none\" stroke=\"#2F8A5F\" stroke-width=\"16\" stroke-linecap=\"round\" stroke-dasharray=\"{{dash}}\" transform=\"rotate(-90 75 75)\"></circle>\n          <text x=\"75\" y=\"74\" text-anchor=\"middle\" font-family=\"Times New Roman, Times, serif\" font-size=\"34\" fill=\"#2E1A22\">{{pctTxt}}</text>\n          <text x=\"75\" y=\"98\" text-anchor=\"middle\" font-family=\"Times New Roman, Times, serif\" font-size=\"13\" fill=\"#6E5560\">de aciertos</text>\n        </svg>\n        <div style=\"flex: 1 1 260px; min-width: 0\">\n          <div style=\"display: flex; justify-content: space-between; font-size: 15px\"><span>Correctas</span><span style=\"color: #2F8A5F\">{{nOk}}</span></div>\n          <div class=\"bq-bar\" style=\"margin-top: 6px\"><div style=\"width: {{okPct}}; background: #2F8A5F\"></div></div>\n          <div style=\"display: flex; justify-content: space-between; font-size: 15px; margin-top: 12px\"><span>Incorrectas</span><span style=\"color: #B0283F\">{{nBad}}</span></div>\n          <div class=\"bq-bar\" style=\"margin-top: 6px\"><div style=\"width: {{badPct}}; background: #B0283F\"></div></div>\n          <div style=\"display: flex; justify-content: space-between; font-size: 15px; margin-top: 12px\"><span>Dominadas</span><span style=\"color: #7A1F3D\">{{nDom}} de {{nUnique}}</span></div>\n          <div class=\"bq-bar\" style=\"margin-top: 6px\"><div style=\"width: {{domPct}}\"></div></div>\n        </div>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 10px; margin-top: 14px\">\n        <template sc-for=\"{{tiles}}\" as=\"t\">\n          <div class=\"bq-tile\"><div style=\"font-size: 13px; color: #6E5560\">{{t.label}}</div><div style=\"font-size: 30px; color: {{t.color}}; margin-top: 2px\">{{t.value}}</div><div style=\"font-size: 12px; color: #8A7480\">{{t.note}}</div></div>\n        </template>\n      </div>\n      <template sc-if=\"{{hasPend}}\">\n        <div class=\"bq-card\">\n          <div style=\"font-size: 19px; color: #5C1530\">Te falt\u00f3 dominar</div>\n          <div style=\"display: flex; flex-direction: column; gap: 10px; margin-top: 10px\">\n            <template sc-for=\"{{pendList}}\" as=\"x\">\n              <div style=\"padding: 12px 14px; border-radius: 14px; background: #FBF6F4; border: 1px solid #EFE2DF\">\n                <div style=\"font-size: 15px\">{{x.p}}</div>\n                <div style=\"margin-top: 6px; font-size: 14px; color: #2F8A5F\">\u2713 {{x.r}}</div>\n                <div style=\"margin-top: 2px; font-size: 12px; color: #8A7480\">{{x.note}}</div>\n              </div>\n            </template>\n          </div>\n        </div>\n      </template>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px\">\n        <template sc-if=\"{{hasPend}}\"><button type=\"button\" class=\"bq-main\" onClick=\"{{againPend}}\" style=\"flex: 1 1 220px\">\u21bb Banquear solo las pendientes</button></template>\n        <button type=\"button\" class=\"bq-ghost\" onClick=\"{{again}}\" style=\"flex: 1 1 180px\">Nuevo banqueo</button>\n        <button type=\"button\" class=\"bq-ghost\" onClick=\"{{close}}\" style=\"flex: 1 1 180px\">Volver al banco</button>\n      </div>\n    </template>\n\n  </div>\n</div>\n","\nbody{margin:0}\n.bq-wrap{position:fixed;inset:0;z-index:60;background:#FBF6F4;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:'Times New Roman', Times, serif;color:#2E1A22}\n.bq-in{max-width:760px;margin:0 auto;padding:18px 16px 40px;box-sizing:border-box}\n.bq-chip{border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:999px;padding:8px 14px;font:500 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px}\n.bq-chip.is-on{background:#7A1F3D;color:#FFFFFF;border-color:#7A1F3D}\n.bq-main{border:0;border-radius:16px;padding:14px 22px;background:#7A1F3D;color:#FFFFFF;font:600 17px 'Times New Roman', Times, serif;cursor:pointer;min-height:54px;box-shadow:0 8px 20px rgba(122,31,61,.22);transition:transform .12s ease}\n.bq-main:hover{transform:translateY(-1px)}\n.bq-main:disabled{opacity:.5;cursor:default;transform:none}\n.bq-ghost{border:1.5px solid #E3CFC9;border-radius:14px;padding:10px 16px;background:#FFFFFF;color:#7A1F3D;font:600 15px 'Times New Roman', Times, serif;cursor:pointer;min-height:46px}\n.bq-end{border:1.5px solid #E7C9CF;border-radius:999px;padding:8px 14px;background:#FFFFFF;color:#B0283F;font:600 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:42px}\n.bq-card{margin-top:16px;padding:24px 22px;border-radius:24px;background:#FFFFFF;border:1px solid #EADBD6;box-shadow:0 12px 30px rgba(122,31,61,.08);animation:bqIn .28s ease}\n.bq-alt{display:flex;align-items:flex-start;gap:12px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:2px solid #E6D3CE;background:#FFFFFF;color:#2E1A22;font:17px/1.4 'Times New Roman', Times, serif;cursor:pointer;min-height:58px;box-sizing:border-box;transition:border-color .2s ease,background .2s ease,transform .12s ease}\n.bq-alt:hover{border-color:#C9A3AD;transform:translateY(-1px)}\n.bq-alt:disabled{cursor:default;transform:none}\n.bq-let{flex:0 0 32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#F3E6E9;color:#7A1F3D;font-weight:700;font-size:15px;transition:background .2s ease,color .2s ease}\n.bq-alt.is-ok{border-color:#2F8A5F;background:#EAF6EF;animation:bqPop .35s ease}\n.bq-alt.is-ok .bq-let{background:#2F8A5F;color:#FFFFFF}\n.bq-alt.is-bad{border-color:#B0283F;background:#FBEAEC;animation:bqShake .4s ease}\n.bq-alt.is-bad .bq-let{background:#B0283F;color:#FFFFFF}\n.bq-alt.is-dim{opacity:.55}\n.bq-bar{height:10px;border-radius:999px;background:#EFE2DF;overflow:hidden}\n.bq-bar > div{height:100%;border-radius:999px;background:linear-gradient(90deg,#7A1F3D,#C8283C);transition:width .4s ease}\n.bq-tile{padding:14px 16px;border-radius:18px;background:#FFFFFF;border:1px solid #EADBD6}\n.bq-fb{margin-top:16px;padding:14px 16px;border-radius:16px;animation:bqIn .25s ease}\n@keyframes bqIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\n@keyframes bqPop{0%{transform:scale(1)}45%{transform:scale(1.025)}100%{transform:scale(1)}}\n@keyframes bqShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}\n@media (prefers-reduced-motion:reduce){.bq-card,.bq-fb,.bq-alt.is-ok,.bq-alt.is-bad{animation:none}.bq-bar > div{transition:none}}\n@media (max-width:560px){.bq-in{padding:12px 12px 32px}.bq-card{padding:18px 16px}.bq-alt{font-size:16px}}\n",function(DCLogic){

function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function hms(ms) { var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (x < 10 ? "0" : "") + x; }
function largo(ms) { var s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? h + " h " + m + " min" : (m ? m + " min " + x + " s" : x + " s"); }
function ready(q) { return (q.alts || []).length >= 2 && q.clave && q.alts.some(function (a) { return a.l === q.clave; }); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { screen: "start", src: "all", queue: [], picked: "", attempts: [], dom: {}, failed: {}, retry: {}, ids: [], t0: 0, t1: 0, now: Date.now(), seq: 0 }; this._qs = {}; }
  componentDidMount() {
    var self = this;
    this._i = setInterval(function () { if (self.state.screen === "play") self.setState({ now: Date.now() }); }, 1000);
    this._k = function (e) {
      if (self.state.screen !== "play" || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return;
      if (self.state.picked && (e.key === "Enter" || e.key === "ArrowRight")) { e.preventDefault(); self.next(); return; }
      var k = String(e.key || "").toLowerCase();
      if (!self.state.picked && /^[a-h]$/.test(k)) { var q = self.cur(); if (q && q.alts.some(function (a) { return a.l === k; })) self.answer(k); }
      else if (!self.state.picked && /^[1-8]$/.test(k)) { var q2 = self.cur(), a2 = q2 && q2.alts[+k - 1]; if (a2) self.answer(a2.l); }
    };
    window.addEventListener("keydown", this._k);
    try { this._ov = document.body.style.overflow; document.body.style.overflow = "hidden"; } catch (e) {}
  }
  componentWillUnmount() { clearInterval(this._i); window.removeEventListener("keydown", this._k); try { document.body.style.overflow = this._ov || ""; } catch (e) {} }
  pool(src) { return GMX.questions().filter(ready).filter(function (q) { return src === "all" || (q.deck || "mine") === src; }); }
  cur() { var id = this.state.queue[0]; return id ? this._qs[id] : null; }
  start(qs) {
    var map = {}; qs.forEach(function (q) { map[q.id] = q; }); this._qs = map;
    var ids = shuffled(qs.map(function (q) { return q.id; }));
    var now = Date.now();
    this.setState({ screen: "play", queue: ids, ids: ids.slice(), picked: "", attempts: [], dom: {}, failed: {}, retry: {}, t0: now, t1: 0, now: now, seq: this.state.seq + 1 });
    try { var w = document.querySelector(".bq-wrap"); if (w) w.scrollTop = 0; } catch (e) {}
  }
  answer(l) {
    var st = this.state, q = this.cur(); if (!q || st.picked) return;
    var ok = l === q.clave, dom = Object.assign({}, st.dom), failed = Object.assign({}, st.failed);
    if (ok) dom[q.id] = true; else failed[q.id] = (failed[q.id] || 0) + 1;
    this.setState({ picked: l, attempts: st.attempts.concat([{ id: q.id, ok: ok, l: l, at: Date.now() }]), dom: dom, failed: failed });
    try { GM.log({ preg: 1, ok: ok ? 1 : 0 }); } catch (e) {}
  }
  next() {
    var st = this.state, q = this.cur(); if (!q || !st.picked) return;
    var rest = st.queue.slice(1), retry = Object.assign({}, st.retry);
    if (st.picked !== q.clave) {
      /* la fallada vuelve más adelante, intercalada: nunca justo después si hay otras */
      var gap = 3 + Math.floor(Math.random() * 3), pos = Math.min(rest.length, gap);
      rest.splice(pos, 0, q.id); retry[q.id] = true;
    }
    if (!rest.length) { this.setState({ queue: [], picked: "", retry: retry }); this.finish(); return; }
    this.setState({ queue: rest, picked: "", retry: retry, seq: st.seq + 1 });
    try { var w = document.querySelector(".bq-wrap"); if (w) w.scrollTop = 0; } catch (e) {}
  }
  finish() {
    var st = this.state, t1 = Date.now();
    if (st.screen !== "play") return;
    var ok = st.attempts.filter(function (a) { return a.ok; }).length, total = st.attempts.length, nDom = Object.keys(st.dom).length;
    try { if (total) GM.patch("banqueos", { items: [] }, function (d) { d.items = (d.items || []).concat([{ fecha: t1, ms: t1 - st.t0, total: total, ok: ok, bad: total - ok, unicas: st.ids.length, dominadas: nDom }]).slice(-50); }); } catch (e) {}
    this.setState({ screen: "end", t1: t1 });
    try { var w = document.querySelector(".bq-wrap"); if (w) w.scrollTop = 0; } catch (e) {}
  }
  renderVals() {
    var self = this, st = this.state, close = function () { if (self.props.onClose) self.props.onClose(); };
    if (st.screen === "start") {
      var all = GMX.questions(), withAlts = all.filter(function (q) { return (q.alts || []).length >= 2; }), okQ = all.filter(ready);
      var groups = {}, order = [];
      okQ.forEach(function (q) { var k = q.deck || "mine"; if (!groups[k]) { groups[k] = { n: 0, name: q.deck ? q.deckName : "Mis preguntas" }; order.push(k); } groups[k].n++; });
      var src = groups[st.src] ? st.src : "all", pool = src === "all" ? okQ : okQ.filter(function (q) { return (q.deck || "mine") === src; });
      var noKey = withAlts.length - okQ.length, sinAlt = all.length - withAlts.length;
      var skip = [];
      if (noKey > 0) skip.push(noKey + (noKey === 1 ? " pregunta aún no tiene" : " preguntas aún no tienen") + " su respuesta correcta marcada; márcala en el banco con «✓ Marcar respuesta correcta» para que entre al banqueo.");
      if (sinAlt > 0) skip.push(sinAlt + (sinAlt === 1 ? " pregunta no trae" : " preguntas no traen") + " alternativas en tu material, así que no entra.");
      var hist = (GM.get("banqueos", { items: [] }).items || []), last = hist[hist.length - 1];
      return {
        isStart: true, isPlay: false, isEnd: false, close: close,
        srcChips: [{ label: "Todas (" + okQ.length + ")", cls: src === "all" ? "is-on" : "", pick: function () { self.setState({ src: "all" }); } }].concat(order.map(function (k) { return { label: groups[k].name + " (" + groups[k].n + ")", cls: src === k ? "is-on" : "", pick: function () { self.setState({ src: k }); } }; })),
        nPool: pool.length, poolTxt: pool.length === 1 ? "pregunta lista para banquear" : "preguntas listas para banquear",
        hasSkip: skip.length > 0, skipTxt: skip.join(" "), cantStart: !pool.length,
        begin: function () { if (pool.length) self.start(pool); },
        hasLast: !!last, lastTxt: last ? "Tu último banqueo: " + last.ok + " de " + last.total + " correctas (" + Math.round(100 * last.ok / Math.max(1, last.total)) + "%) · dominaste " + last.dominadas + " de " + last.unicas + "." : ""
      };
    }
    var total = st.attempts.length, nOk = st.attempts.filter(function (a) { return a.ok; }).length, nBad = total - nOk;
    var nUnique = st.ids.length, nDom = Object.keys(st.dom).length;
    var pendFailed = Object.keys(st.failed).filter(function (id) { return !st.dom[id]; });
    var domPct = (nUnique ? Math.round(100 * nDom / nUnique) : 0) + "%";
    if (st.screen === "play") {
      var q = this.cur() || { p: "", alts: [], tema: "", deckName: "", exp: "", clave: "" }, picked = st.picked;
      return {
        isStart: false, isPlay: true, isEnd: false, close: close,
        num: total + (picked ? 0 : 1), clock: hms(st.now - st.t0), finish: function () { self.finish(); },
        nUnique: nUnique, nDom: nDom, domPct: domPct, nOk: nOk, nBad: nBad, nRepaso: pendFailed.length,
        cardKey: "c" + st.seq, q: q, isRetry: !!st.retry[q.id],
        answered: !!picked, notAnswered: !picked,
        alts: q.alts.map(function (a) {
          var cls = "", icon = "";
          if (picked) {
            if (a.l === q.clave) { cls = "is-ok"; icon = "✓"; }
            else if (a.l === picked) { cls = "is-bad"; icon = "✗"; }
            else cls = "is-dim";
          }
          return { L: a.l.toUpperCase(), t: a.t, cls: cls, icon: icon, aria: a.l.toUpperCase() + ". " + a.t + (picked && a.l === q.clave ? " (correcta)" : (picked && a.l === picked ? " (tu respuesta, incorrecta)" : "")), pick: function () { self.answer(a.l); } };
        }),
        fbBg: picked === q.clave ? "#EAF6EF" : "#FBEAEC", fbColor: picked === q.clave ? "#1F6B47" : "#8E1F33",
        fbTitle: picked ? (picked === q.clave ? "¡Correcto! 🎉" : "Incorrecto") : "",
        fbHasSub: !!picked && picked !== q.clave,
        fbSub: picked && picked !== q.clave ? "La correcta es la " + q.clave.toUpperCase() + ". Esta pregunta volverá más adelante para que la practiques." : "",
        hasExp: !!picked && !!q.exp,
        next: function () { self.next(); },
        nextLabel: st.queue.length > 1 || (picked && picked !== q.clave) ? "Siguiente pregunta →" : "Ver mi resumen →"
      };
    }
    var ms = (st.t1 || Date.now()) - st.t0, pct = total ? Math.round(100 * nOk / total) : 0, C = 2 * Math.PI * 60;
    var answeredIds = {}; st.attempts.forEach(function (a) { answeredIds[a.id] = true; });
    var notReached = st.ids.filter(function (id) { return !answeredIds[id]; }).length, pend = nUnique - nDom;
    var allDone = pend === 0;
    var endSub = allDone ? "Dominaste todas las preguntas de esta sesión." : "Terminaste antes de dominar todas: te " + (pend === 1 ? "queda 1 pregunta pendiente" : "quedan " + pend + " preguntas pendientes") + (pendFailed.length ? " (" + pendFailed.length + (pendFailed.length === 1 ? " fallada" : " falladas") + (notReached ? ", " + notReached + " sin responder" : "") + ")" : (notReached ? " (" + notReached + " sin responder)" : "")) + ".";
    return {
      isStart: false, isPlay: false, isEnd: true, close: close,
      endTitle: allDone ? "¡Banqueo completado! 🎉" : (total ? "¡Buen trabajo!" : "Sesión terminada"), endSub: endSub,
      pctTxt: pct + "%", pctAria: pct + "% de aciertos", dash: (C * pct / 100).toFixed(1) + " " + C.toFixed(1),
      nOk: nOk, nBad: nBad, nDom: nDom, nUnique: nUnique, domPct: domPct,
      okPct: (total ? Math.round(100 * nOk / total) : 0) + "%", badPct: (total ? Math.round(100 * nBad / total) : 0) + "%",
      tiles: [
        { label: "Total de preguntas respondidas", value: total, note: "incluye las que volviste a responder", color: "#2E1A22" },
        { label: "Tiempo empleado", value: largo(ms), note: total ? "≈ " + largo(ms / total) + " por respuesta" : "", color: "#1E3250" },
        { label: "Correctas", value: nOk, note: pct + "% de aciertos", color: "#2F8A5F" },
        { label: "Incorrectas", value: nBad, note: total ? (100 - pct) + "% de tus respuestas" : "", color: "#B0283F" },
        { label: "Preguntas dominadas", value: nDom, note: "de " + nUnique + " preguntas distintas", color: "#7A1F3D" },
        { label: "Preguntas pendientes", value: pend, note: pend ? "aún sin dominar" : "¡ninguna!", color: pend ? "#B26A00" : "#2F8A5F" }
      ],
      hasPend: pendFailed.length > 0,
      pendList: pendFailed.map(function (id) { var q = self._qs[id]; if (!q) return null; var ka = q.alts.filter(function (a) { return a.l === q.clave; })[0]; var n = st.failed[id]; return { p: q.p, r: ka ? ka.l.toUpperCase() + ") " + ka.t : "", note: "La fallaste " + n + (n === 1 ? " vez" : " veces") }; }).filter(Boolean),
      againPend: function () { var qs = pendFailed.map(function (id) { return self._qs[id]; }).filter(Boolean); if (qs.length) self.start(qs); },
      again: function () { self.setState({ screen: "start" }); }
    };
  }
}

;return Component;});
DC.def("Bienvenida","\n\n<div style=\"min-height: 100vh; display: flex; flex-wrap: wrap; font-family: 'Times New Roman', Times, serif; color: #2E1A22; background: #FFFFFF\">\n  <div style=\"flex: 1 1 340px; background: radial-gradient(ellipse at 50% 35%, #2C4468 0%, #1E3250 50%, #15121C 100%); color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; padding: 40px 24px; text-align: center\">\n    <div style=\"width: min(240px, 60vw); aspect-ratio: 1\"><dc-import name=\"Mindi\" mood=\"{{mood}}\" fluid=\"{{ true }}\" hint-size=\"240px,240px\"></dc-import></div>\n    <div style=\"font-size: 30px; line-height: 1.1\">Hola, soy <span style=\"color: #F2C14E\">Mindi</span></div>\n    <p style=\"margin: 0; max-width: 360px; font-size: 17px; line-height: 1.5; color: #D6DEEA\">Voy a acompa\u00f1arte mientras preparas tu SERUMS. Cuando estudias, ganas neuronitas para cuidarme y vestirme.</p>\n  </div>\n  <div style=\"flex: 2 1 420px; padding: clamp(24px, 6vw, 72px); display: flex; flex-direction: column; justify-content: center; max-width: 760px\">\n    <div style=\"display: flex; align-items: center; gap: 12px\">\n      <svg width=\"44\" height=\"44\" viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"46\" height=\"46\" rx=\"14\" fill=\"#7A1F3D\"></rect><path d=\"M31.8 16.2A11 11 0 1 0 35 26H28\" stroke=\"#F6ECE8\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><circle cx=\"20\" cy=\"24\" r=\"2.2\" fill=\"#F6ECE8\"></circle><circle cx=\"25\" cy=\"20\" r=\"2.2\" fill=\"#F6ECE8\"></circle><path d=\"M20 24l5-4\" stroke=\"#F6ECE8\" stroke-width=\"1.6\"></path></svg>\n      <span style=\"font-size: 26px; font-weight: 600; letter-spacing: .04em; color: #7A1F3D\">GABMIND</span>\n      <span style=\"margin-left: auto; font-size: 14px; color: #6E5560\">Paso {{n}} de 3</span>\n    </div>\n    <div style=\"height: 6px; background: #EFE1DC; border-radius: 99px; margin-top: 14px\"><div style=\"height: 6px; width: {{prog}}; background: #7A1F3D; border-radius: 99px; transition: width .3s\"></div></div>\n\n    <template sc-if=\"{{s1}}\">\n      <h1 style=\"margin: 30px 0 0; font-weight: 400; font-size: clamp(32px, 5vw, 46px); line-height: 1.08\">\u00bfC\u00f3mo te llamo?</h1>\n      <p style=\"margin: 10px 0 0; font-size: 17px; color: #6E5560\">As\u00ed te saludamos Mindi y yo cada vez que entres.</p>\n      <label style=\"display: block; margin-top: 22px\"><span style=\"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)\">Tu nombre</span>\n        <input class=\"bv-in\" value=\"{{nombre}}\" onInput=\"{{setNombre}}\" placeholder=\"Tu nombre\" maxlength=\"40\" autocomplete=\"given-name\">\n      </label>\n      <div style=\"display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap\"><button type=\"button\" class=\"bv-btn\" onClick=\"{{next}}\">Continuar</button></div>\n    </template>\n\n    <template sc-if=\"{{s2}}\">\n      <h1 style=\"margin: 30px 0 0; font-weight: 400; font-size: clamp(32px, 5vw, 46px); line-height: 1.08\">\u00bfCu\u00e1ndo es tu examen?</h1>\n      <p style=\"margin: 10px 0 0; font-size: 17px; color: #6E5560\">Lo uso para contarte los d\u00edas que faltan. Si todav\u00eda no sabes, d\u00e9jalo en blanco y lo pones luego.</p>\n      <label style=\"display: block; margin-top: 22px; font-size: 15px; color: #6E5560\">Fecha del examen\n        <input class=\"bv-in\" type=\"date\" value=\"{{examen}}\" onChange=\"{{setExamen}}\" style=\"margin-top: 6px\">\n      </label>\n      <div style=\"display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap\"><button type=\"button\" class=\"bv-ghost\" onClick=\"{{back}}\">Atr\u00e1s</button><button type=\"button\" class=\"bv-btn\" onClick=\"{{next}}\">{{next2Label}}</button></div>\n    </template>\n\n    <template sc-if=\"{{s3}}\">\n      <h1 style=\"margin: 30px 0 0; font-weight: 400; font-size: clamp(30px, 4.6vw, 42px); line-height: 1.08\">\u00bfCu\u00e1nto tiempo puedes estudiar cada d\u00eda?</h1>\n      <p style=\"margin: 10px 0 0; font-size: 17px; color: #6E5560\">Aproximado y sin horas fijas. Marca los d\u00edas que trabajas y tus d\u00edas libres. Puedes cambiarlo cuando quieras en el Planificador.</p>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin-top: 18px\">\n        <template sc-for=\"{{days}}\" as=\"d\">\n          <div style=\"border: 1px solid #E6D3CE; border-radius: 16px; padding: 12px; background: #FBF7F5\">\n            <div style=\"font-weight: 600; color: #5C1530\">{{d.name}}</div>\n            <div style=\"display: flex; align-items: center; justify-content: space-between; margin-top: 8px\">\n              <button type=\"button\" class=\"bv-step\" onClick=\"{{d.less}}\" aria-label=\"Menos tiempo el {{d.name}}\">\u2212</button>\n              <span style=\"font-size: 16px\">{{d.h}}</span>\n              <button type=\"button\" class=\"bv-step\" onClick=\"{{d.more}}\" aria-label=\"M\u00e1s tiempo el {{d.name}}\">+</button>\n            </div>\n            <div style=\"display: flex; gap: 6px; margin-top: 8px\">\n              <button type=\"button\" onClick=\"{{d.toggleWork}}\" aria-pressed=\"{{d.workOn}}\" style=\"flex: 1; min-height: 36px; border-radius: 10px; border: 1px dashed {{d.wBd}}; background: {{d.wBg}}; color: {{d.wFg}}; font: 500 13px 'Times New Roman', Times, serif; cursor: pointer\">Trabajo</button>\n              <button type=\"button\" onClick=\"{{d.toggleFree}}\" aria-pressed=\"{{d.freeOn}}\" style=\"flex: 1; min-height: 36px; border-radius: 10px; border: 0; background: {{d.fBg}}; color: {{d.fFg}}; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Libre</button>\n            </div>\n          </div>\n        </template>\n      </div>\n      <div style=\"margin-top: 12px; font-size: 15px; color: #6E5560\">{{total}}</div>\n      <div style=\"display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap\"><button type=\"button\" class=\"bv-ghost\" onClick=\"{{back}}\">Atr\u00e1s</button><button type=\"button\" class=\"bv-btn\" onClick=\"{{finish}}\">Empezar a usar GABMIND</button></div>\n    </template>\n    <template sc-if=\"{{hasErr}}\"><p role=\"alert\" style=\"margin: 14px 0 0; color: #9B2C4A; font-size: 15px\">{{err}}</p></template>\n  </div>\n</div>\n","\n.bv-in{width:100%;min-height:52px;border:1.5px solid #E3CFC9;border-radius:14px;padding:12px 16px;font:18px 'Times New Roman',Times,serif;color:#2E1A22;background:#FFFFFF;box-sizing:border-box}\n.bv-in:focus{outline:3px solid #D9A3B3;outline-offset:1px}\n.bv-btn{min-height:52px;padding:12px 28px;border-radius:999px;border:0;background:#7A1F3D;color:#FFFFFF;font:600 17px 'Times New Roman',Times,serif;letter-spacing:.04em;cursor:pointer}\n.bv-btn:focus-visible,.bv-ghost:focus-visible,.bv-step:focus-visible{outline:3px solid #1E3250;outline-offset:2px}\n.bv-ghost{min-height:52px;padding:12px 22px;border-radius:999px;border:1.5px solid #B5707E;background:#FFFFFF;color:#7A1F3D;font:600 16px 'Times New Roman',Times,serif;cursor:pointer}\n.bv-step{width:44px;height:44px;border-radius:999px;border:0;background:#F8F1EE;color:#7A1F3D;font-size:22px;cursor:pointer}\n",function(DCLogic){

var DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
function hTxt(h) { if (!h) return "0 h"; var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return (hh ? hh + " h" : "") + (mm ? (hh ? " " : "") + mm + " min" : ""); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { n: 1, nombre: "", examen: "", hours: [0, 0, 0, 0, 0, 0, 0], work: [false, false, false, false, false, false, false], free: [false, false, false, false, false, false, false], err: "" }; }
  renderVals() {
    var self = this, st = this.state;
    function arr(k, i, v) { var a = self.state[k].slice(); a[i] = v; var o = {}; o[k] = a; return o; }
    var total = st.hours.reduce(function (a, b) { return a + b; }, 0);
    return {
      n: st.n, prog: Math.round(st.n / 3 * 100) + "%", s1: st.n === 1, s2: st.n === 2, s3: st.n === 3, mood: st.n === 3 ? "feliz" : "feliz",
      nombre: st.nombre, setNombre: function (e) { self.setState({ nombre: e.target.value, err: "" }); },
      examen: st.examen, setExamen: function (e) { self.setState({ examen: e.target.value }); },
      next2Label: st.examen ? "Continuar" : "Todavía no sé, continuar",
      next: function () { if (self.state.n === 1 && !self.state.nombre.trim()) { self.setState({ err: "Escribe tu nombre para continuar." }); return; } self.setState({ n: self.state.n + 1, err: "" }); },
      back: function () { self.setState({ n: Math.max(1, self.state.n - 1), err: "" }); },
      days: DAYS.map(function (name, i) {
        var w = st.work[i], f = st.free[i];
        return { name: name, h: f ? "Libre" : hTxt(st.hours[i]), workOn: w ? "true" : "false", freeOn: f ? "true" : "false",
          wBd: w ? "#C8283C" : "#D6CBC8", wBg: w ? "#FBECEE" : "#FFFFFF", wFg: w ? "#9B1D2F" : "#6E5560",
          fBg: f ? "#1E3250" : "#EFE6E3", fFg: f ? "#FFFFFF" : "#1E3250",
          less: function () { var o = arr("hours", i, Math.max(0, self.state.hours[i] - 0.5)); self.setState(o); },
          more: function () { var o = arr("hours", i, Math.min(12, self.state.hours[i] + 0.5)); Object.assign(o, arr("free", i, false)); self.setState(o); },
          toggleWork: function () { self.setState(arr("work", i, !self.state.work[i])); },
          toggleFree: function () { var nf = !self.state.free[i], o = arr("free", i, nf); if (nf) Object.assign(o, arr("hours", i, 0)); self.setState(o); } };
      }),
      total: "En total: " + hTxt(total) + " por semana. Los días libres no cuentan como falta.",
      hasErr: !!st.err, err: st.err,
      finish: function () {
        var s = self.state;
        GM.put("plan", { period: "p1", periods: { p1: { label: "Mi horario", work: s.work, hours: s.hours, free: s.free, prev: s.hours.map(function (h) { return h || 2; }) } }, acts: [] });
        GM.patch("mindi", GM.mindiBase(), function (m) { m.coins = (m.coins || 0) + 30; m.t = Date.now(); });
        GM.put("perfil", { nombre: s.nombre.trim().slice(0, 40), examen: s.examen || "", creado: Date.now() });
      }
    };
  }
}

;return Component;});
DC.def("Calendario","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px\">\n    <div>\n      <div style=\"font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #4F7CAC; font-weight: 600\">Mi estudio</div>\n      <h1 style=\"margin: 4px 0 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px; color: #1E3250\">Calendario</h1>\n    </div>\n    <div style=\"display: flex\"><button type=\"button\" class=\"cl-seg {{logCls}}\" onClick=\"{{toLog}}\">Mis logros</button><button type=\"button\" class=\"cl-seg {{planCls}}\" onClick=\"{{toPlan}}\">Planificaci\u00f3n</button></div>\n  </div>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 14px; margin-top: 18px; align-items: start\">\n    <section class=\"cl-card\" style=\"grid-column: span 2; min-width: min(100%, 620px)\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap\">\n        <div style=\"display: flex; align-items: center; gap: 10px\">\n          <button type=\"button\" class=\"cl-nav\" onClick=\"{{prev}}\" aria-label=\"Mes anterior\">\u2039</button>\n          <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #1E3250; min-width: 190px; text-align: center\">{{monthName}}</div>\n          <button type=\"button\" class=\"cl-nav\" onClick=\"{{next}}\" aria-label=\"Mes siguiente\">\u203a</button>\n        </div>\n        <template sc-if=\"{{isLog}}\">\n          <div style=\"display: flex; align-items: center; gap: 6px; font-size: 12px; color: #5A6478\">Menos\n            <template sc-for=\"{{scale}}\" as=\"s\"><span style=\"width: 16px; height: 16px; border-radius: 4px; background: {{s.bg}}; border: 1px solid #E3E8F0\"></span></template>M\u00e1s</div>\n        </template>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 14px; font-size: 12px; color: #5A6478; text-align: center\">\n        <span>Lun</span><span>Mar</span><span>Mi\u00e9</span><span>Jue</span><span>Vie</span><span>S\u00e1b</span><span>Dom</span>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 6px\">\n        <template sc-for=\"{{cells}}\" as=\"c\">\n          <button type=\"button\" class=\"cl-day {{c.cls}}\" onClick=\"{{c.pick}}\" style=\"background: {{c.bg}}; color: {{c.fg}}\">\n            <span style=\"font-size: 13px; font-weight: 600\">{{c.n}}</span>\n            <template sc-if=\"{{c.rest}}\"><span style=\"font-size: 11px; color: #4F7CAC\">\u263e descanso</span></template>\n            <span style=\"display: flex; flex-wrap: wrap; gap: 3px\"><template sc-for=\"{{c.icons}}\" as=\"i\"><span class=\"cl-ic\" style=\"background: {{i.c}}\" title=\"{{i.t}}\">{{i.l}}</span></template></span>\n            <template sc-for=\"{{c.plans}}\" as=\"p\"><span class=\"cl-pl\" style=\"border-left-color: {{p.c}}\">{{p.t}}</span></template>\n          </button>\n        </template>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 14px; margin-top: 14px; font-size: 12px; color: #5A6478\">\n        <template sc-for=\"{{legend}}\" as=\"l\"><span style=\"display: inline-flex; align-items: center; gap: 6px\"><span class=\"cl-ic\" style=\"background: {{l.c}}\">{{l.l}}</span>{{l.t}}</span></template>\n      </div>\n    </section>\n\n    <aside style=\"display: flex; flex-direction: column; gap: 14px\">\n      <section class=\"cl-card\">\n        <div style=\"font-size: 12px; color: #5A6478\">D\u00eda seleccionado</div>\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 22px; color: #1E3250; margin-top: 2px\">{{sel.title}}</div>\n        <template sc-if=\"{{sel.isRest}}\">\n          <div style=\"margin-top: 10px; padding: 12px; border-radius: 12px; background: #EEF3FA; color: #1E3250; font-size: 13px\">D\u00eda de descanso. Descansar tambi\u00e9n es parte del plan: no cuenta como falta y no rompe tu racha.</div>\n        </template>\n        <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 10px\">\n          <template sc-for=\"{{sel.items}}\" as=\"it\">\n            <div style=\"display: flex; gap: 10px; align-items: center; font-size: 13px\"><span class=\"cl-ic\" style=\"background: {{it.c}}; width: 24px; height: 24px; font-size: 12px\">{{it.l}}</span><span>{{it.t}}</span></div>\n          </template>\n        </div>\n      </section>\n      <section class=\"cl-card\">\n        <div style=\"font-weight: 600; color: #1E3250\">{{monthName}} en resumen</div>\n        <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px\">\n          <template sc-for=\"{{sum}}\" as=\"s\">\n            <div style=\"padding: 10px; border-radius: 12px; background: #F6F8FB\"><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #1E3250\">{{s.v}}</div><div style=\"font-size: 12px; color: #5A6478\">{{s.t}}</div></div>\n          </template>\n        </div>\n        <div style=\"margin-top: 12px; font-size: 12px; color: #5A6478; line-height: 1.5\">El calendario solo celebra lo que hiciste. Los d\u00edas sin estudio no se marcan en rojo ni restan puntos.</div>\n      </section>\n    </aside>\n  </div>\n</div>\n","\nbody{margin:0}\n.cl-card{background:#FFFFFF;border:1px solid #E3E8F0;border-radius:20px;padding:18px 20px;min-width:0}\n.cl-seg{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;padding:8px 14px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer}\n.cl-seg:first-child{border-radius:12px 0 0 12px}.cl-seg:last-child{border-radius:0 12px 12px 0;border-left:0}\n.cl-seg.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.cl-nav{width:34px;height:34px;border-radius:10px;border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;font-size:18px;cursor:pointer}\n.cl-day{position:relative;border-radius:12px;min-height:84px;padding:7px 8px;border:2px solid transparent;cursor:pointer;text-align:left;font:inherit;display:flex;flex-direction:column;gap:4px}\n.cl-day:hover{border-color:#4F7CAC}\n.cl-day.is-sel{border-color:#7A1F3D}\n.cl-day.is-today{box-shadow:inset 0 0 0 2px #B8860B}\n.cl-day.is-out{opacity:.35}\n.cl-ic{box-shadow:0 0 0 1px rgba(255,255,255,.7);display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:5px;font-size:10px;font-weight:700;color:#FFFFFF}\n.cl-pl{font-size:11px;line-height:1.25;padding:3px 6px;border-radius:6px;background:#F2F5FA;color:#1E3250;border-left:3px solid #4F7CAC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n@media (max-width:700px){.cl-day{min-height:56px;padding:4px}.cl-pl{display:none}}\n",function(DCLogic){

var MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
var IC = { p: { c: "#7A1F3D", l: "P", t: "Pomodoros" }, q: { c: "#3D78C2", l: "?", t: "Preguntas repasadas" }, t: { c: "#0E8F6A", l: "T", t: "Actividades del plan" }, s: { c: "#1E3250", l: "S", t: "Simulacro" } };
var PAL = ["#C8283C", "#3D78C2", "#B8860B", "#0E8F6A", "#7A4FA0", "#1E3250"];
function colorOf(k) { var h = 0; k = String(k || ""); for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0; return PAL[Math.abs(h) % PAL.length]; }
function key(y, m, d) { return y + "-" + (m < 9 ? "0" : "") + (m + 1) + "-" + (d < 10 ? "0" : "") + d; }
function hm(min) { min = Math.round(min); var h = Math.floor(min / 60), r = min % 60; return h ? h + " h" + (r ? " " + r + " min" : "") : r + " min"; }
class Component extends DCLogic {
  constructor(props) { super(props); var n = new Date(); this.state = { mode: "log", y: n.getFullYear(), m: n.getMonth(), sel: n.getDate() }; }
  renderVals() {
    var self = this, st = this.state, y = st.y, m = st.m, today = GM.today();
    var dias = GM.get("stats", { dias: {} }).dias || {}, plan = GM.get("plan", null);
    var per = plan && plan.periods ? (plan.periods[plan.period] || plan.periods[Object.keys(plan.periods)[0]]) : null;
    var since = GM.today(new Date((GM.get("perfil", {}).creado) || Date.now())), acts = plan ? plan.acts || [] : [], sims = GM.get("simulacros", { items: [] }).items || [];
    function info(d) {
      var k = key(y, m, d), x = dias[k] || {}, dow = (new Date(y, m, d).getDay() + 6) % 7;
      return { k: k, min: x.min || 0, pomos: x.pomos || 0, preg: x.preg || 0, temas: (x.temas || []).length || (typeof x.temas === "number" ? x.temas : 0),
        sims: sims.filter(function (s) { return s.fecha === k; }), acts: acts.filter(function (a) { return a.date === k; }),
        libre: !!(per && per.free && per.free[dow]) && k >= since, future: k > today };
    }
    var first = (new Date(y, m, 1).getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
    var LV = ["#FFFFFF", "#E6EDF6", "#BCCDE3", "#6F93C0", "#1E3250"];
    var cells = [], tot = { min: 0, days: 0, p: 0, q: 0, s: 0 };
    for (var i = 0; i < first; i++) cells.push({ n: "", cls: "is-out", bg: "transparent", fg: "#1E3250", icons: [], plans: [], rest: false, pick: function () {} });
    for (var d = 1; d <= nd; d++) {
      (function (d) {
        var x = info(d), isLog = st.mode === "log", studied = x.min > 0 || x.preg > 0, lvl = 0, icons = [], plans = [];
        if (studied) { lvl = x.min >= 120 ? 4 : x.min >= 60 ? 3 : x.min >= 25 ? 2 : 1; tot.days++; }
        tot.min += x.min; tot.p += x.pomos; tot.q += x.preg; tot.s += x.sims.length;
        if (isLog) { if (x.pomos) icons.push(IC.p); if (x.preg) icons.push(IC.q); if (x.temas) icons.push(IC.t); if (x.sims.length) icons.push(IC.s); }
        else plans = x.acts.slice(0, 3).map(function (a) { return { t: a.title, c: a.status === 2 ? "#8A93A6" : colorOf(a.subject || a.title) }; });
        cells.push({ n: d, cls: (st.sel === d ? "is-sel" : "") + (x.k === today ? " is-today" : ""), bg: isLog ? LV[lvl] : "#FBFCFE", fg: isLog && lvl === 4 ? "#FFFFFF" : "#1E3250",
          icons: icons.slice(0, 3), plans: plans, rest: x.libre && !studied && !x.future && isLog, pick: function () { self.setState({ sel: d }); } });
      })(d);
    }
    var sel = Math.min(st.sel, nd), sx = info(sel), items = [];
    if (st.mode === "plan") sx.acts.forEach(function (a) { items.push({ c: colorOf(a.subject || a.title), l: a.status === 2 ? "✓" : "•", t: a.title + (a.dur ? " · " + a.dur + " h" : "") }); });
    if (sx.min) items.push({ c: IC.p.c, l: "P", t: sx.pomos + (sx.pomos === 1 ? " pomodoro" : " pomodoros") + " · " + hm(sx.min) + " de foco" });
    if (sx.preg) items.push({ c: IC.q.c, l: "?", t: sx.preg + (sx.preg === 1 ? " pregunta repasada" : " preguntas repasadas") });
    if (sx.temas) items.push({ c: IC.t.c, l: "T", t: sx.temas + (sx.temas === 1 ? " actividad del plan completada" : " actividades del plan completadas") });
    sx.sims.forEach(function (s) { items.push({ c: IC.s.c, l: "S", t: s.nombre + ": " + s.nota }); });
    if (!items.length) items.push({ c: "#B9C3D3", l: "·", t: sx.future ? (st.mode === "plan" ? "Nada planificado para este día" : "Este día aún no llega") : (sx.libre ? "Día libre: descansar también es avanzar" : "Sin actividad registrada este día") });
    return {
      isLog: st.mode === "log", logCls: st.mode === "log" ? "is-on" : "", planCls: st.mode === "plan" ? "is-on" : "",
      toLog: function () { self.setState({ mode: "log" }); }, toPlan: function () { self.setState({ mode: "plan" }); },
      monthName: MONTHS[m] + " " + y,
      prev: function () { var nm = m - 1, ny = y; if (nm < 0) { nm = 11; ny--; } self.setState({ m: nm, y: ny, sel: 1 }); },
      next: function () { var nm = m + 1, ny = y; if (nm > 11) { nm = 0; ny++; } self.setState({ m: nm, y: ny, sel: 1 }); },
      scale: LV.map(function (c) { return { bg: c }; }), cells: cells,
      legend: st.mode === "log" ? [IC.p, IC.q, IC.t, IC.s] : [{ c: "#8A93A6", l: "", t: "Gris = ya completada" }],
      sel: { title: sel + " de " + MONTHS[m].toLowerCase(), isRest: sx.libre && !sx.min && !sx.preg, items: items },
      sum: [{ v: tot.days, t: "días con estudio" }, { v: hm(tot.min), t: "de foco" }, { v: tot.q, t: "preguntas" }, { v: tot.s, t: "simulacros" }]
    };
  }
}


;return Component;});
DC.def("Flash","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #2E1A22\">\n  <h1 style=\"margin: 0; font-weight: 400; font-size: 40px\">Flash cards</h1>\n  <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Un dato preciso por tarjeta. Mira el frente, piensa la respuesta y toca la tarjeta para voltearla. Se crean solas por cada tema de tus presentaciones.</p>\n\n  <template sc-if=\"{{hasBusy}}\"><div style=\"margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: #F8F1EE; color: #5C1530; font-size: 14px\">{{busyMsg}}</div></template>\n\n  <template sc-if=\"{{noDecks}}\">\n    <div style=\"margin-top: 20px; padding: 32px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">A\u00fan no tienes presentaciones. Sube una en \u00abPPTs\u00bb y aqu\u00ed aparecer\u00e1n sus flash cards.</div>\n  </template>\n\n  <template sc-if=\"{{hasDecks}}\">\n    <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px\">\n      <template sc-for=\"{{deckChips}}\" as=\"d\"><button type=\"button\" class=\"fc-chip {{d.cls}}\" onClick=\"{{d.pick}}\">{{d.label}}</button></template>\n    </div>\n    <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px\">\n      <template sc-for=\"{{temaChips}}\" as=\"t\"><button type=\"button\" class=\"fc-chip fc-sm {{t.cls}}\" onClick=\"{{t.pick}}\">{{t.label}}</button></template>\n      <template sc-if=\"{{temasMore}}\"><button type=\"button\" onClick=\"{{toggleTemas}}\" style=\"border: 0; background: transparent; color: #7A1F3D; font: 600 14px 'Times New Roman', Times, serif; cursor: pointer; min-height: 34px; padding: 0 8px; text-decoration: underline\">{{temasMoreLabel}}</button></template>\n    </div>\n    <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; align-items: center\">\n      <template sc-for=\"{{modes}}\" as=\"m\"><button type=\"button\" class=\"fc-chip fc-sm {{m.cls}}\" onClick=\"{{m.pick}}\">{{m.label}}</button></template>\n      <button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{shuffle}}\">Mezclar</button>\n    </div>\n\n    <template sc-if=\"{{noCards}}\">\n      <div style=\"margin-top: 20px; padding: 28px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">{{emptyMsg}}</div>\n    </template>\n\n    <template sc-if=\"{{hasCard}}\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; max-width: 620px; margin: 18px auto 0; font-size: 14px; color: #6E5560\">\n        <span>Tarjeta {{pos}} de {{total}}</span>\n        <span>{{statTxt}}</span>\n      </div>\n      <div style=\"max-width: 620px; height: 6px; margin: 6px auto 0; background: #F1E4E0; border-radius: 3px\"><div style=\"height: 6px; width: {{pct}}; background: #7A1F3D; border-radius: 3px\"></div></div>\n      <div class=\"fc-stage\">\n        <button type=\"button\" class=\"fc-card {{flipCls}}\" onClick=\"{{flip}}\" aria-label=\"{{aria}}\">\n          <span class=\"fc-face fc-front\">\n            <span style=\"font-size: 12px; letter-spacing: .08em; color: #8A5566\">{{card.titulo}}</span>\n            <span style=\"margin-top: 14px; font-size: clamp(20px, 3.4vw, 28px); line-height: 1.3\">{{card.f}}</span>\n            <span style=\"margin-top: 18px; font-size: 13px; color: #8A5566\">Toca para ver la respuesta</span>\n          </span>\n          <span class=\"fc-face fc-back\">\n            <span style=\"font-size: 12px; letter-spacing: .08em; color: #F2C9D3\">Respuesta</span>\n            <span style=\"margin-top: 14px; font-size: clamp(18px, 3vw, 24px); line-height: 1.4\">{{card.b}}</span>\n          </span>\n        </button>\n      </div>\n      <div style=\"display: flex; gap: 10px; flex-wrap: wrap; max-width: 620px; margin: 16px auto 0\">\n        <button type=\"button\" class=\"fc-btn\" onClick=\"{{bad}}\" style=\"background: #FBE3E6; color: #9B1D2F\">\u2717 No la sab\u00eda</button>\n        <button type=\"button\" class=\"fc-btn\" onClick=\"{{good}}\" style=\"background: #E3F2EA; color: #1F6B47\">\u2713 La sab\u00eda</button>\n      </div>\n      <div style=\"display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 10px\">\n        <button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{prev}}\" aria-label=\"Tarjeta anterior\">\u2190 Anterior</button>\n        <button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{next}}\" aria-label=\"Tarjeta siguiente\">Siguiente \u2192</button>\n        <template sc-if=\"{{notAsk}}\"><button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{ask}}\" aria-label=\"Eliminar esta tarjeta\" style=\"color: #9B2C4A\">Eliminar tarjeta</button></template>\n      </div>\n      <template sc-if=\"{{asking}}\">\n        <div role=\"alert\" style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: center; max-width: 620px; margin: 10px auto 0; padding: 10px 12px; border-radius: 12px; background: #FBECEE; color: #5C1530; font-size: 14px\">\n          <span>\u00bfEliminar solo esta flash card? Las dem\u00e1s y tus otros materiales no se tocan.</span>\n          <button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{delCard}}\" style=\"background: #9B2C4A; color: #FFFFFF; border-color: #9B2C4A\">S\u00ed, eliminar</button>\n          <button type=\"button\" class=\"fc-chip fc-sm\" onClick=\"{{cancelDel}}\">No</button>\n        </div>\n      </template>\n    </template>\n\n    <template sc-if=\"{{isDone}}\">\n      <div style=\"margin: 20px auto 0; max-width: 620px; padding: 26px; border-radius: 22px; background: #1E3250; color: #FFFFFF; text-align: center\">\n        <div style=\"font-size: 26px\">\u00a1Terminaste esta ronda!</div>\n        <div style=\"margin-top: 6px; font-size: 16px; color: #C9D6EA\">{{doneTxt}}</div>\n        <div style=\"display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 16px\">\n          <template sc-if=\"{{hasMissed}}\"><button type=\"button\" class=\"fc-chip\" onClick=\"{{redoMissed}}\">Repasar las que fall\u00e9</button></template>\n          <button type=\"button\" class=\"fc-chip\" onClick=\"{{restart}}\">Empezar de nuevo</button>\n        </div>\n      </div>\n    </template>\n  </template>\n</div>\n","\nbody{margin:0}\n.fc-chip{border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:999px;padding:8px 14px;font:500 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px}\n.fc-chip.is-on{background:#7A1F3D;color:#FFFFFF;border-color:#7A1F3D}\n.fc-sm{padding:6px 12px;min-height:34px;font-size:13px}\n.fc-stage{perspective:1400px;margin-top:16px}\n.fc-card{position:relative;width:100%;max-width:620px;margin:0 auto;aspect-ratio:3/2;min-height:240px;border:0;padding:0;background:transparent;cursor:pointer;transform-style:preserve-3d;transition:transform .45s ease;display:block}\n.fc-card.is-flip{transform:rotateY(180deg)}\n.fc-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:22px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:28px;box-sizing:border-box;text-align:center;font-family:'Times New Roman', Times, serif}\n.fc-front{background:#FFFFFF;border:1.5px solid #E6D3CE;color:#2E1A22;box-shadow:0 10px 26px rgba(122,31,61,.10)}\n.fc-back{background:#7A1F3D;color:#FFFFFF;transform:rotateY(180deg);box-shadow:0 10px 26px rgba(122,31,61,.25)}\n.fc-btn{border:0;border-radius:14px;padding:12px 18px;font:600 15px 'Times New Roman', Times, serif;cursor:pointer;min-height:48px;flex:1 1 160px}\n@media (prefers-reduced-motion:reduce){.fc-card{transition:none}}\n",function(DCLogic){

function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: "", tema: "all", mode: "all", order: null, i: 0, flip: false, round: {}, only: null }; }
  componentDidMount() { var self = this; this._k = function (e) { if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === "ArrowRight") self.move(1); else if (e.key === "ArrowLeft") self.move(-1); else if (e.key === " ") { e.preventDefault(); self.setState({ flip: !self.state.flip }); } }; window.addEventListener("keydown", this._k); }
  componentWillUnmount() { window.removeEventListener("keydown", this._k); }
  reset(extra) { this.setState(Object.assign({ order: null, i: 0, flip: false, round: {}, only: null }, extra || {})); }
  move(d) { var n = this._n || 0; if (!n) return; var i = Math.max(0, Math.min(n, this.state.i + d)); this.setState({ i: i, flip: false }); }
  grade(c, ok) {
    GM.patch("flashstat", {}, function (all) { var x = all[c.id] || { ok: 0, bad: 0 }; if (ok) x.ok++; else x.bad++; x.last = ok ? 1 : 0; x.at = Date.now(); all[c.id] = x; });
    GM.log({ preg: 1, ok: ok ? 1 : 0 }); if (ok) GM.earn(1, 1);
    var r = Object.assign({}, this.state.round); r[c.id] = ok ? 1 : 0;
    this.setState({ round: r, i: this.state.i + 1, flip: false });
  }
  delCard(dkId, c) {
    var d2 = GM.deck(dkId); if (!d2) return; d2 = GM.clone(d2);
    var before = (d2.flash || []).length; d2.flash = (d2.flash || []).filter(function (x) { return x.id !== c.id; });
    if (d2.flash.length === before) return;
    if (!d2.flash.some(function (x) { return x.tema === c.tema; }) && (d2.flDescartados || []).indexOf(c.tema) < 0) d2.flDescartados = (d2.flDescartados || []).concat([c.tema]);
    GM.putDeck(d2);
    GM.patch("flashstat", {}, function (all) { delete all[c.id]; });
    this.setState({ delAsk: "", flip: false });
  }
  renderVals() {
    var v = this.renderVals0(), st = this.state, all = v.temaChipsAll || [];
    v.temasMore = all.length > 2;
    v.temaChips = st.temasAll || all.length <= 2 ? all : all.filter(function (c, i) { return i === 0 || c.cls === "is-on"; });
    v.temasMoreLabel = st.temasAll ? "Mostrar menos ▴" : "Mostrar más (" + (all.length - 1) + " temas) ▾";
    return v;
  }
  renderVals0() {
    var self = this, st = this.state, decks = GM.decks(), stat = GM.get("flashstat", {});
    var auto = GMX.flashStatus(), res = GMX.resStatus();
    var dk = decks.filter(function (d) { return d.id === st.sel; })[0] || decks[0];
    var all = dk ? (dk.flash || []) : [], temas = dk && dk.analisis ? dk.analisis.temas : [];
    var pool = all.filter(function (c) { return st.tema === "all" || c.tema === st.tema; });
    if (st.mode === "weak") pool = pool.filter(function (c) { var x = stat[c.id]; return !x || x.last !== 1; });
    if (st.only) pool = pool.filter(function (c) { return st.only[c.id]; });
    var byId = {}; pool.forEach(function (c) { byId[c.id] = c; });
    var order = st.order ? st.order.filter(function (id) { return byId[id]; }) : pool.map(function (c) { return c.id; });
    pool.forEach(function (c) { if (order.indexOf(c.id) < 0) order.push(c.id); });
    this._n = order.length;
    var i = Math.min(st.i, order.length), card = order[i] ? byId[order[i]] : null;
    var okN = 0, badN = 0; Object.keys(st.round).forEach(function (k) { if (st.round[k]) okN++; else badN++; });
    var emptyMsg = !all.length ? (auto.run || res.run ? "Estoy creando las flash cards de esta presentación… aparecen aquí en un momento." : "Esta presentación aún no tiene flash cards. Se crean solas después de su ultra resumen.") : (st.mode === "weak" ? "¡No te queda ninguna pendiente en esta selección! 🎉" : "No hay tarjetas en este tema.");
    return {
      noDecks: !decks.length, hasDecks: decks.length > 0, hasBusy: !!(auto.msg || res.msg), busyMsg: auto.msg || res.msg,
      deckChips: decks.map(function (d) { var n = (d.flash || []).length; return { label: d.nombre + (n ? " · " + n : ""), cls: dk && d.id === dk.id ? "is-on" : "", pick: function () { self.reset({ sel: d.id, tema: "all" }); } }; }),
      temaChipsAll: all.length ? [{ label: "Todos los temas (" + all.length + ")", cls: st.tema === "all" ? "is-on" : "", pick: function () { self.reset({ tema: "all" }); } }].concat(temas.map(function (t) { var k = GMX.sumKey(t), n = all.filter(function (c) { return c.tema === k; }).length; return n ? { label: t.titulo + " (" + n + ")", cls: st.tema === k ? "is-on" : "", pick: function () { self.reset({ tema: k }); } } : null; }).filter(Boolean)) : [],
      temaChips: null, temasMore: false, temasMoreLabel: "", toggleTemas: function () { self.setState({ temasAll: !self.state.temasAll }); },
      modes: [["all", "Todas"], ["weak", "Solo las que no sé"]].map(function (m) { return { label: m[1], cls: st.mode === m[0] ? "is-on" : "", pick: function () { self.reset({ mode: m[0] }); } }; }),
      shuffle: function () { self.setState({ order: shuffled(order), i: 0, flip: false, round: {} }); },
      noCards: !order.length, emptyMsg: emptyMsg,
      hasCard: !!card, isDone: order.length > 0 && !card,
      card: card || { f: "", b: "", titulo: "" }, pos: Math.min(i + 1, order.length), total: order.length, pct: (order.length ? Math.round(100 * i / order.length) : 0) + "%",
      statTxt: okN + badN ? "✓ " + okN + " · ✗ " + badN : "",
      flipCls: st.flip ? "is-flip" : "", aria: st.flip ? "Respuesta: " + (card ? card.b : "") : "Pregunta: " + (card ? card.f : "") + ". Toca para voltear.",
      flip: function () { self.setState({ flip: !self.state.flip }); },
      good: function () { if (card) self.grade(card, true); }, bad: function () { if (card) self.grade(card, false); },
      prev: function () { self.move(-1); }, next: function () { self.move(1); },
      asking: !!card && st.delAsk === card.id, notAsk: !card || st.delAsk !== card.id,
      ask: function () { if (card) self.setState({ delAsk: card.id }); }, cancelDel: function () { self.setState({ delAsk: "" }); },
      delCard: function () { if (card && dk) self.delCard(dk.id, card); },
      doneTxt: "Sabías " + okN + " de " + (okN + badN) + (badN ? (badN === 1 ? ". Te falta 1 por afianzar." : ". Te faltan " + badN + " por afianzar.") : ". ¡Perfecto!"),
      hasMissed: badN > 0,
      redoMissed: function () { var only = {}; Object.keys(st.round).forEach(function (k) { if (!st.round[k]) only[k] = true; }); self.setState({ only: only, order: null, i: 0, flip: false, round: {} }); },
      restart: function () { self.reset(); }
    };
  }
}

;return Component;});
DC.def("Food","\n\n<div style=\"width: {{px}}; height: {{pxh}}; display: flex; align-items: center; justify-content: center; position: relative\">\n  <span aria-hidden=\"true\" style=\"position: absolute; left: 8%; right: 8%; bottom: 2%; height: 16%; border-radius: 50%; background: rgba(30,50,80,.16)\"></span>\n  <img src=\"{{src}}\" alt=\"{{alt}}\" style=\"position: relative; width: 94%; max-height: 100%; object-fit: contain; image-rendering: pixelated; image-rendering: crisp-edges; display: block\">\n</div>\n","\nbody{margin:0}\n",function(DCLogic){

var PX = {"f_cama": "px/f_cama.png", "f_escritorio": "px/f_escritorio.png", "f_librero": "px/f_librero.png", "f_mesita": "px/f_mesita.png", "f_planta": "px/f_planta.png", "f_puff": "px/f_puff.png", "f_tema_acogedor": "px/f_tema_acogedor.png", "f_tema_halloween": "px/f_tema_halloween.png", "f_tema_navidad": "px/f_tema_navidad.png", "f_tema_primavera": "px/f_tema_primavera.png", "f_tema_study": "px/f_tema_study.png", "f_tema_verano": "px/f_tema_verano.png", "food_aji": "px/food_aji.png", "food_anticuchos": "px/food_anticuchos.png", "food_arrozleche": "px/food_arrozleche.png", "food_arrozpollo": "px/food_arrozpollo.png", "food_brasa": "px/food_brasa.png", "food_causa": "px/food_causa.png", "food_ceviche": "px/food_ceviche.png", "food_chicha": "px/food_chicha.png", "food_emoliente": "px/food_emoliente.png", "food_huancaina": "px/food_huancaina.png", "food_lomo": "px/food_lomo.png", "food_mazamorra": "px/food_mazamorra.png", "food_picarones": "px/food_picarones.png", "m_comiendo": "px/m_comiendo.png", "m_dormida": "px/m_dormida.png", "m_feliz": "px/m_feliz.png", "m_parpadeo": "px/m_parpadeo.png", "m_paso": "px/m_paso.png", "m_paso2": "px/m_paso2.png", "m_ropa_bufanda": "px/m_ropa_bufanda.png", "m_ropa_cartera": "px/m_ropa_cartera.png", "m_ropa_casaca": "px/m_ropa_casaca.png", "m_ropa_chompa": "px/m_ropa_chompa.png", "m_ropa_gorro": "px/m_ropa_gorro.png", "m_ropa_graduacion": "px/m_ropa_graduacion.png", "m_ropa_guantes": "px/m_ropa_guantes.png", "m_ropa_lentes": "px/m_ropa_lentes.png", "m_ropa_lentesSol": "px/m_ropa_lentesSol.png", "m_ropa_mochila": "px/m_ropa_mochila.png", "m_ropa_uniforme": "px/m_ropa_uniforme.png", "m_triste": "px/m_triste.png", "shell_acogedor_dia": "px/shell_acogedor_dia.png", "shell_acogedor_noche": "px/shell_acogedor_noche.png", "shell_halloween_dia": "px/shell_halloween_dia.png", "shell_halloween_noche": "px/shell_halloween_noche.png", "shell_navidad_dia": "px/shell_navidad_dia.png", "shell_navidad_noche": "px/shell_navidad_noche.png", "shell_primavera_dia": "px/shell_primavera_dia.png", "shell_primavera_noche": "px/shell_primavera_noche.png", "shell_study_dia": "px/shell_study_dia.png", "shell_study_noche": "px/shell_study_noche.png", "shell_verano_dia": "px/shell_verano_dia.png", "shell_verano_noche": "px/shell_verano_noche.png"};
function pxu(n) { return PX[n] || ""; }
var IMG = {
  ceviche: ["Ceviche"],
  lomo: ["Lomo saltado"],
  aji: ["Ají de gallina"],
  arrozpollo: ["Arroz con pollo"],
  brasa: ["Pollo a la brasa"],
  huancaina: ["Papa a la huancaína"],
  causa: ["Causa limeña"],
  picarones: ["Picarones"],
  anticuchos: ["Anticuchos"],
  arrozleche: ["Arroz con leche"],
  mazamorra: ["Mazamorra morada"],
  chicha: ["Chicha morada"],
  emoliente: ["Emoliente"]
};
class Component extends DCLogic {
  renderVals() {
    var d = IMG[this.props.dish] ? this.props.dish : "ceviche";
    var size = this.props.size || 100;
    return { src: pxu("food_" + d), alt: IMG[d][0] + " en pixel art", px: size + "px", pxh: Math.round(size * 0.75) + "px", radius: Math.round(size / 9) + "px" };
  }
}

;return Component;});
DC.def("GBloques","\n\n<div style=\"width: 100%; max-width: 560px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div tabIndex=\"0\" onKeyDown=\"{{onKey}}\" aria-label=\"Tablero de Bloques. Usa las flechas del teclado o los botones.\" style=\"display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; outline: none\">\n    <div style=\"position: relative; width: min(100%, 260px); aspect-ratio: 10 / 18; padding: 6px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #3A1525; box-shadow: inset 0 0 0 2px #1E3250\">\n      <div style=\"display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 2px; width: 100%; height: 100%\">\n        <template sc-for=\"{{cells}}\" as=\"c\">\n          <div style=\"border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: {{c.bg}}; box-shadow: {{c.sh}}\"></div>\n        </template>\n      </div>\n      <template sc-if=\"{{showOverlay}}\">\n        <div style=\"position: absolute; inset: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: rgba(46,26,34,.72); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: #FFFFFF; text-align: center; padding: 16px\">\n          <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{overlayTitle}}</div>\n          <div style=\"font-size: 13px; opacity: .9\">{{overlayText}}</div>\n          <button type=\"button\" onClick=\"{{start}}\" style=\"min-height: 46px; padding: 10px 24px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{startLabel}}</button>\n        </div>\n      </template>\n    </div>\n    <div style=\"display: flex; flex-direction: column; gap: 10px; min-width: 150px\">\n      <div style=\"padding: 12px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #F2F4F8; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 12px; color: #5A6478\">Puntos</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{score}}</div></div>\n      <div style=\"padding: 12px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #F2F4F8; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 12px; color: #5A6478\">L\u00edneas</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{lines}}</div></div>\n      <div style=\"padding: 12px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #F2F4F8; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\n        <div style=\"font-size: 12px; color: #5A6478; margin-bottom: 6px\">Siguiente</div>\n        <div style=\"display: grid; grid-template-columns: repeat(4, 16px); gap: 2px\">\n          <template sc-for=\"{{nextCells}}\" as=\"n\"><div style=\"width: 16px; height: 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: {{n.bg}}; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"></div></template>\n        </div>\n      </div>\n      <button type=\"button\" onClick=\"{{pause}}\" style=\"min-height: 44px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{pauseLabel}}</button>\n    </div>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 14px\">\n    <button type=\"button\" onClick=\"{{left}}\" aria-label=\"Mover a la izquierda\" style=\"min-height: 54px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2190</button>\n    <button type=\"button\" onClick=\"{{rotate}}\" aria-label=\"Girar\" style=\"min-height: 54px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u21bb</button>\n    <button type=\"button\" onClick=\"{{right}}\" aria-label=\"Mover a la derecha\" style=\"min-height: 54px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2192</button>\n    <button type=\"button\" onClick=\"{{down}}\" aria-label=\"Bajar\" style=\"min-height: 54px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2193</button>\n    <button type=\"button\" onClick=\"{{drop}}\" aria-label=\"Soltar\" style=\"min-height: 54px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Soltar</button>\n  </div>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var W = 10, H = 18;
var SHAPES = [
  { m: [[1, 1, 1, 1]], c: "#4F7CAC" },
  { m: [[1, 1], [1, 1]], c: "#F2C14E" },
  { m: [[0, 1, 0], [1, 1, 1]], c: "#8B1E3F" },
  { m: [[0, 1, 1], [1, 1, 0]], c: "#7FB685" },
  { m: [[1, 1, 0], [0, 1, 1]], c: "#E8862E" },
  { m: [[1, 0, 0], [1, 1, 1]], c: "#6F8FC9" },
  { m: [[0, 0, 1], [1, 1, 1]], c: "#9DB4D3" }
];
function emptyBoard() { var b = []; for (var r = 0; r < H; r++) { var row = []; for (var c = 0; c < W; c++) row.push(0); b.push(row); } return b; }
function rot(m) { var R = m[0].length, C = m.length, o = []; for (var r = 0; r < R; r++) { o.push([]); for (var c = 0; c < C; c++) o[r].push(m[C - 1 - c][r]); } return o; }
function newPiece(k) { var s = SHAPES[k]; return { m: s.m, c: s.c, r: 0, x: Math.floor((W - s.m[0].length) / 2) }; }
function fits(b, p) {
  for (var r = 0; r < p.m.length; r++) for (var c = 0; c < p.m[r].length; c++) if (p.m[r][c]) {
    var y = p.r + r, x = p.x + c;
    if (x < 0 || x >= W || y >= H) return false;
    if (y >= 0 && b[y][x]) return false;
  }
  return true;
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { board: emptyBoard(), piece: null, next: Math.floor(Math.random() * 7), score: 0, lines: 0, running: false, over: false }; }
  componentWillUnmount() { clearInterval(this._iv); }
  loop() { var self = this; clearInterval(this._iv); this._iv = setInterval(function () { self.step(); }, Math.max(180, 560 - self.state.lines * 15)); }
  step() { if (this.state.running) this.move(0, 1, true); }
  lock(b, p) {
    var nb = b.map(function (row) { return row.slice(); });
    for (var r = 0; r < p.m.length; r++) for (var c = 0; c < p.m[r].length; c++) if (p.m[r][c] && p.r + r >= 0) nb[p.r + r][p.x + c] = p.c;
    var kept = nb.filter(function (row) { return row.some(function (v) { return !v; }); });
    var cleared = H - kept.length;
    while (kept.length < H) { var e = []; for (var i = 0; i < W; i++) e.push(0); kept.unshift(e); }
    var np = newPiece(this.state.next), nx = Math.floor(Math.random() * 7);
    var st = { board: kept, piece: np, next: nx, score: this.state.score + 10 + [0, 100, 300, 500, 800][cleared], lines: this.state.lines + cleared };
    if (!fits(kept, np)) { st.running = false; st.over = true; clearInterval(this._iv); }
    this.setState(st);
    if (cleared && this.props.onWin) this.props.onWin(cleared * 3, cleared === 1 ? "¡Línea completa!" : "¡" + cleared + " líneas!");
    if (cleared && st.lines % 10 < cleared) this.loop();
  }
  move(dx, dy, auto) {
    var st = this.state; if (!st.running || !st.piece) return false;
    var p = Object.assign({}, st.piece, { x: st.piece.x + dx, r: st.piece.r + dy });
    if (fits(st.board, p)) { this.setState({ piece: p }); return true; }
    if (dy) this.lock(st.board, st.piece);
    return false;
  }
  renderVals() {
    var self = this, st = this.state;
    var grid = st.board.map(function (row) { return row.slice(); });
    if (st.piece) { var p = st.piece; for (var r = 0; r < p.m.length; r++) for (var c = 0; c < p.m[r].length; c++) if (p.m[r][c] && p.r + r >= 0) grid[p.r + r][p.x + c] = p.c; }
    var cells = [];
    grid.forEach(function (row) { row.forEach(function (v) { cells.push({ bg: v || "#4A1D31", sh: v ? "inset 0 -3px 0 rgba(0,0,0,.18), inset 0 2px 0 rgba(255,255,255,.35)" : "none" }); }); });
    var nm = SHAPES[st.next].m, nextCells = [];
    for (var r2 = 0; r2 < 4; r2++) for (var c2 = 0; c2 < 4; c2++) nextCells.push({ bg: (nm[r2] && nm[r2][c2]) ? SHAPES[st.next].c : "transparent" });
    var act = function (fn) { return function () { fn(); }; };
    return {
      cells: cells, nextCells: nextCells, score: st.score, lines: st.lines,
      showOverlay: !st.running,
      overlayTitle: st.over ? "Fin del juego" : (st.piece ? "En pausa" : "Bloques"),
      overlayText: st.over ? ("Hiciste " + st.score + " puntos y " + st.lines + " líneas.") : "Completa filas para ganar neuronitas.",
      startLabel: st.over || !st.piece ? "Empezar" : "Continuar",
      pauseLabel: st.running ? "Pausa" : "Jugar",
      start: function () {
        if (st.over || !st.piece) self.setState({ board: emptyBoard(), piece: newPiece(Math.floor(Math.random() * 7)), score: 0, lines: 0, over: false, running: true });
        else self.setState({ running: true });
        self.loop();
      },
      pause: function () { if (!self.state.piece || self.state.over) return; self.setState({ running: !self.state.running }); },
      left: act(function () { self.move(-1, 0); }), right: act(function () { self.move(1, 0); }), down: act(function () { self.move(0, 1); }),
      rotate: function () {
        var s = self.state; if (!s.running || !s.piece) return;
        var p2 = Object.assign({}, s.piece, { m: rot(s.piece.m) });
        var kicks = [0, -1, 1, -2, 2];
        for (var i = 0; i < kicks.length; i++) { var q = Object.assign({}, p2, { x: p2.x + kicks[i] }); if (fits(s.board, q)) { self.setState({ piece: q }); return; } }
      },
      drop: function () {
        var s = self.state; if (!s.running || !s.piece) return;
        var p3 = Object.assign({}, s.piece);
        while (fits(s.board, Object.assign({}, p3, { r: p3.r + 1 }))) p3.r += 1;
        self.lock(s.board, p3);
      },
      onKey: function (e) {
        var k = e.key, s = self.state;
        if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " "].indexOf(k) === -1) return;
        e.preventDefault();
        if (k === "ArrowLeft") self.move(-1, 0);
        else if (k === "ArrowRight") self.move(1, 0);
        else if (k === "ArrowDown") self.move(0, 1);
        else if (k === "ArrowUp") self.renderVals().rotate();
        else if (k === " ") self.renderVals().drop();
      }
    };
  }
}

;return Component;});
DC.def("GBurbujas","\n\n<div style=\"width: 100%; max-width: 420px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px\">\n    <span style=\"font-size: 14px; color: #5A6478\">Puntos: <strong style=\"color: #7A1F3D\">{{score}}</strong> \u00b7 Bajan en {{untilDrop}} tiros</span>\n    <button type=\"button\" onClick=\"{{reset}}\" style=\"min-height: 40px; padding: 8px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Reiniciar</button>\n  </div>\n  <div style=\"position: relative; width: 100%; aspect-ratio: {{ratio}}; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); overflow: hidden; background: linear-gradient(180deg, #F2F4F8 0%, #E6EDF6 100%); box-shadow: inset 0 0 0 2px #D5DCE8, 0 12px 30px rgba(122,31,61,.14); touch-action: none\">\n    <div style=\"position: absolute; left: 0; right: 0; top: {{dangerTop}}; border-top: 2px dashed #8FA7C8\"></div>\n    <template sc-for=\"{{bubbles}}\" as=\"b\">\n      <div style=\"position: absolute; left: {{b.l}}; top: {{b.t}}; width: {{bw}}; height: {{bh}}; border-radius: 50%; background: {{b.bg}}; box-shadow: inset 0 -3px 6px rgba(0,0,0,.18)\"></div>\n    </template>\n    <div style=\"position: absolute; left: {{aimL}}; top: {{aimT}}; width: 34%; height: 0; border-top: 3px dotted #4F7CAC; transform-origin: 0 0; transform: rotate({{aimDeg}}); opacity: .8\"></div>\n    <template sc-if=\"{{flying}}\">\n      <div style=\"position: absolute; left: {{shot.l}}; top: {{shot.t}}; width: {{bw}}; height: {{bh}}; border-radius: 50%; background: {{shot.bg}}\"></div>\n    </template>\n    <div style=\"position: absolute; left: {{cur.l}}; top: {{cur.t}}; width: {{bw}}; height: {{bh}}; border-radius: 50%; background: {{cur.bg}}; box-shadow: 0 0 0 3px #FFFFFF, 0 4px 10px rgba(92,21,48,.25)\"></div>\n    <div style=\"position: absolute; left: {{nxt.l}}; top: {{nxt.t}}; width: 8%; aspect-ratio: 1; border-radius: 50%; background: {{nxt.bg}}; opacity: .9\"></div>\n    <button type=\"button\" onPointerMove=\"{{onAim}}\" onClick=\"{{onShoot}}\" aria-label=\"Apunta y toca para lanzar la burbuja\" style=\"position: absolute; inset: 0; border: 0; background: transparent; cursor: crosshair; padding: 0\"></button>\n    <template sc-if=\"{{showEnd}}\">\n      <div style=\"position: absolute; inset: 0; background: rgba(253,244,246,.9); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; padding: 16px\">\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{endTitle}}</div>\n        <div style=\"font-size: 14px; color: #5A6478\">Hiciste {{score}} puntos.</div>\n        <button type=\"button\" onClick=\"{{reset}}\" style=\"min-height: 46px; padding: 10px 24px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Jugar otra vez</button>\n      </div>\n    </template>\n  </div>\n  <p style=\"margin: 10px 0 0; font-size: 13px; color: #5A6478; text-align: center\">Apunta y toca. Junta 3 o m\u00e1s burbujas del mismo color para reventarlas.</p>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var COLS = 8, ROWS = 13, RH = 0.866;
var SY = 0.5 + ROWS * RH + 0.4, H = SY + 0.75, SX = COLS / 2;
var COLORS = ["#8B1E3F", "#C8283C", "#F2C14E", "#7FC4A4", "#7FA6E0"];
function bubbleBg(c) { return "radial-gradient(circle at 34% 30%, #FFFFFF 0 9%, " + c + " 42%, " + c + " 70%, rgba(0,0,0,.25) 100%)"; }
function cellsIn(r) { return r % 2 ? COLS - 1 : COLS; }
function pos(r, c) { return { x: 0.5 + c + (r % 2 ? 0.5 : 0), y: 0.5 + r * RH }; }
function emptyGrid() { var g = []; for (var r = 0; r < ROWS; r++) { var row = []; for (var c = 0; c < cellsIn(r); c++) row.push(null); g.push(row); } return g; }
function randColor(n) { return COLORS[Math.floor(Math.random() * (n || COLORS.length))]; }
function fresh() { var g = emptyGrid(); for (var r = 0; r < 5; r++) for (var c = 0; c < cellsIn(r); c++) g[r][c] = randColor(); return { g: g, cur: randColor(), next: randColor(), score: 0, shots: 0, shot: null, aim: -Math.PI / 2, over: false, won: false }; }
function neighbors(r, c) {
  var o = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
  return o.map(function (d) { return [r + d[0], c + d[1]]; }).filter(function (p) { return p[0] >= 0 && p[0] < ROWS && p[1] >= 0 && p[1] < cellsIn(p[0]); });
}
function present(g) { var s = {}; g.forEach(function (row) { row.forEach(function (v) { if (v) s[v] = 1; }); }); var k = Object.keys(s); return k.length ? k : COLORS; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = fresh(); }
  componentWillUnmount() { clearInterval(this._iv); }
  land(sx, sy, color) {
    var st = this.state, g = st.g.map(function (row) { return row.slice(); });
    var best = null, bd = 1e9;
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < cellsIn(r); c++) {
      if (g[r][c]) continue;
      var attached = r === 0 || neighbors(r, c).some(function (p) { return g[p[0]][p[1]]; });
      if (!attached) continue;
      var p = pos(r, c), d = (p.x - sx) * (p.x - sx) + (p.y - sy) * (p.y - sy);
      if (d < bd) { bd = d; best = [r, c]; }
    }
    if (!best) return;
    g[best[0]][best[1]] = color;
    var seen = {}, stack = [best], group = [];
    while (stack.length) { var q = stack.pop(), key = q[0] + "," + q[1]; if (seen[key]) continue; seen[key] = 1; if (g[q[0]][q[1]] !== color) continue; group.push(q); neighbors(q[0], q[1]).forEach(function (n) { stack.push(n); }); }
    var gain = 0;
    if (group.length >= 3) {
      group.forEach(function (q) { g[q[0]][q[1]] = null; }); gain += group.length * 10;
      var keep = {}, st2 = [];
      for (var c2 = 0; c2 < COLS; c2++) if (g[0][c2]) st2.push([0, c2]);
      while (st2.length) { var t = st2.pop(), k2 = t[0] + "," + t[1]; if (keep[k2] || !g[t[0]][t[1]]) continue; keep[k2] = 1; neighbors(t[0], t[1]).forEach(function (n) { st2.push(n); }); }
      for (var r3 = 0; r3 < ROWS; r3++) for (var c3 = 0; c3 < cellsIn(r3); c3++) if (g[r3][c3] && !keep[r3 + "," + c3]) { g[r3][c3] = null; gain += 20; }
    }
    var shots = st.shots + 1;
    if (shots % 10 === 0) {
      var ng = emptyGrid();
      for (var r4 = 0; r4 < ROWS - 2; r4++) ng[r4 + 2] = g[r4];
      for (var r5 = 0; r5 < 2; r5++) for (var c5 = 0; c5 < cellsIn(r5); c5++) ng[r5][c5] = randColor();
      g = ng;
    }
    var empty = g.every(function (row) { return row.every(function (v) { return !v; }); });
    var over = !empty && g[ROWS - 1].some(function (v) { return v; });
    var pres = present(g);
    var nextCur = pres.indexOf(st.next) !== -1 ? st.next : pres[Math.floor(Math.random() * pres.length)];
    this.setState({ g: g, score: st.score + gain, shots: shots, shot: null, cur: nextCur, next: pres[Math.floor(Math.random() * pres.length)], over: over, won: empty });
    if (empty && this.props.onWin) this.props.onWin(30, "¡Tablero limpio!");
    if (over && st.score + gain >= 300 && this.props.onWin) this.props.onWin(Math.min(20, Math.floor((st.score + gain) / 100)), "¡Buena partida de Burbujas!");
  }
  fly() {
    var self = this;
    clearInterval(this._iv);
    this._iv = setInterval(function () {
      var s = self.state.shot; if (!s) { clearInterval(self._iv); return; }
      var x = s.x, y = s.y, vx = s.vx, vy = s.vy, g = self.state.g;
      for (var k = 0; k < 4; k++) {
        x += vx * 0.1; y += vy * 0.1;
        if (x < 0.5) { x = 1 - x; vx = -vx; } if (x > COLS - 0.5) { x = 2 * (COLS - 0.5) - x; vx = -vx; }
        var hit = y <= 0.5;
        for (var r = 0; r < ROWS && !hit; r++) for (var c = 0; c < cellsIn(r); c++) if (g[r][c]) { var p = pos(r, c); if ((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) < 0.78) { hit = true; break; } }
        if (hit) { clearInterval(self._iv); self.land(x, y, s.color); return; }
      }
      self.setState({ shot: { x: x, y: y, vx: vx, vy: vy, color: s.color } });
    }, 16);
  }
  angleFrom(e) {
    var r = e.currentTarget.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width * COLS, py = (e.clientY - r.top) / r.height * H;
    var a = Math.atan2(py - SY, px - SX);
    return Math.max(-Math.PI + 0.18, Math.min(-0.18, a));
  }
  renderVals() {
    var self = this, st = this.state;
    var bw = (100 / COLS) + "%", bh = (100 / H) + "%";
    var place = function (x, y) { return { l: ((x - 0.5) / COLS * 100) + "%", t: ((y - 0.5) / H * 100) + "%" }; };
    var bubbles = [];
    st.g.forEach(function (row, r) { row.forEach(function (v, c) { if (v) { var p = pos(r, c), q = place(p.x, p.y); bubbles.push({ l: q.l, t: q.t, bg: bubbleBg(v) }); } }); });
    var cp = place(SX, SY), np = place(SX + 2.3, SY + 0.15);
    var shot = st.shot ? Object.assign(place(st.shot.x, st.shot.y), { bg: bubbleBg(st.shot.color) }) : { l: "0", t: "0", bg: "transparent" };
    return {
      ratio: COLS + " / " + H.toFixed(3), bw: bw, bh: bh, bubbles: bubbles, score: st.score, untilDrop: 10 - (st.shots % 10),
      dangerTop: ((0.5 + (ROWS - 1) * RH - 0.5) / H * 100) + "%",
      cur: { l: cp.l, t: cp.t, bg: bubbleBg(st.cur) }, nxt: { l: np.l, t: np.t, bg: bubbleBg(st.next) },
      aimL: (SX / COLS * 100) + "%", aimT: (SY / H * 100) + "%", aimDeg: (st.aim * 180 / Math.PI) + "deg",
      flying: !!st.shot, shot: shot, showEnd: st.over || st.won, endTitle: st.won ? "¡Tablero limpio!" : "Las burbujas llegaron abajo",
      onAim: function (e) { if (!self.state.shot) self.setState({ aim: self.angleFrom(e) }); },
      onShoot: function (e) {
        var s = self.state; if (s.shot || s.over || s.won) return;
        var a = self.angleFrom(e);
        self.setState({ aim: a, shot: { x: SX, y: SY, vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6, color: s.cur } });
        self.fly();
      },
      reset: function () { clearInterval(self._iv); self.setState(fresh()); }
    };
  }
}

;return Component;});
DC.def("GFusion","\n\n<div style=\"width: 100%; max-width: 440px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; gap: 10px; align-items: stretch; margin-bottom: 12px\">\n    <div style=\"flex: 1; padding: 10px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #7A1F3D; color: #FFFFFF; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 11px; letter-spacing: .1em; text-transform: uppercase; opacity: .8\">Puntos</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{score}}</div></div>\n    <div style=\"flex: 1; padding: 10px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E6EDF6; color: #1E3250; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 11px; letter-spacing: .1em; text-transform: uppercase; opacity: .8\">Mejor ficha</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{best}}</div></div>\n    <button type=\"button\" onClick=\"{{reset}}\" style=\"padding: 0 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Reiniciar</button>\n  </div>\n  <div tabIndex=\"0\" onKeyDown=\"{{onKey}}\" onPointerDown=\"{{onDown}}\" onPointerUp=\"{{onUp}}\" aria-label=\"Tablero de Fusi\u00f3n: desliza o usa las flechas para unir n\u00fameros iguales\" style=\"position: relative; touch-action: none; outline: none; padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #1E3250; box-shadow: 0 12px 30px rgba(92,21,48,.25)\">\n    <div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px\">\n      <template sc-for=\"{{tiles}}\" as=\"t\">\n        <div style=\"aspect-ratio: 1; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #2C4468; display: grid; place-items: center; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\n          <template sc-if=\"{{t.has}}\">\n            <div class=\"{{t.cls}}\" style=\"width: 100%; height: 100%; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); display: grid; place-items: center; background: {{t.bg}}; color: {{t.fg}}; font-family: 'Times New Roman', Times, serif; font-weight: 600; font-size: {{t.fs}}; box-shadow: inset 0 -4px 0 rgba(0,0,0,.12), inset 0 3px 0 rgba(255,255,255,.35)\">{{t.v}}</div>\n          </template>\n        </div>\n      </template>\n    </div>\n    <template sc-if=\"{{over}}\">\n      <div style=\"position: absolute; inset: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: rgba(253,244,246,.88); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px\">\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">Sin movimientos</div>\n        <button type=\"button\" onClick=\"{{reset}}\" style=\"min-height: 46px; padding: 10px 24px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Jugar otra vez</button>\n      </div>\n    </template>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 12px\">\n    <button type=\"button\" onClick=\"{{goLeft}}\" aria-label=\"Izquierda\" style=\"min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2190</button>\n    <button type=\"button\" onClick=\"{{goUp}}\" aria-label=\"Arriba\" style=\"min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2191</button>\n    <button type=\"button\" onClick=\"{{goDown}}\" aria-label=\"Abajo\" style=\"min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2193</button>\n    <button type=\"button\" onClick=\"{{goRight}}\" aria-label=\"Derecha\" style=\"min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #E6EDF6; color: #1E3250; font-size: 20px; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u2192</button>\n  </div>\n  <p style=\"margin: 10px 0 0; font-size: 13px; color: #5A6478; text-align: center\">Desliza sobre el tablero o usa las flechas. Une fichas iguales: desde 128 ganas neuronitas.</p>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var COLORS = { 2: ["#F2F4F8", "#7A1F3D"], 4: ["#E6EDF6", "#7A1F3D"], 8: ["#9DB4D3", "#1E3250"], 16: ["#6F93C0", "#FFFFFF"], 32: ["#3D6699", "#FFFFFF"], 64: ["#4F7CAC", "#FFFFFF"], 128: ["#2C4468", "#FFFFFF"], 256: ["#1E3250", "#FFFFFF"], 512: ["#7A1F3D", "#FFE08A"], 1024: ["#1E3250", "#FFE08A"], 2048: ["#F2C14E", "#1E3250"] };
function spawn(g) {
  var empty = []; g.forEach(function (v, i) { if (!v) empty.push(i); });
  if (!empty.length) return -1;
  var i = empty[Math.floor(Math.random() * empty.length)];
  g[i] = Math.random() < 0.9 ? 2 : 4; return i;
}
function fresh() { var g = []; for (var i = 0; i < 16; i++) g.push(0); var a = spawn(g), b = spawn(g); return { g: g, score: 0, best: 2, isNew: [a, b], over: false, rewarded: 64 }; }
function slide(line) {
  var a = line.filter(function (v) { return v; }), out = [], gain = 0;
  for (var i = 0; i < a.length; i++) { if (a[i] === a[i + 1]) { out.push(a[i] * 2); gain += a[i] * 2; i++; } else out.push(a[i]); }
  while (out.length < 4) out.push(0);
  return { line: out, gain: gain };
}
function canMove(g) {
  for (var i = 0; i < 16; i++) { if (!g[i]) return true; var r = Math.floor(i / 4), c = i % 4; if (c < 3 && g[i] === g[i + 1]) return true; if (r < 3 && g[i] === g[i + 4]) return true; }
  return false;
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = fresh(); }
  move(dir) {
    var st = this.state; if (st.over) return;
    var g = st.g.slice(), gain = 0, moved = false;
    for (var k = 0; k < 4; k++) {
      var idx = [];
      for (var j = 0; j < 4; j++) {
        if (dir === "L") idx.push(k * 4 + j); else if (dir === "R") idx.push(k * 4 + 3 - j);
        else if (dir === "U") idx.push(j * 4 + k); else idx.push((3 - j) * 4 + k);
      }
      var res = slide(idx.map(function (i) { return g[i]; }));
      idx.forEach(function (i, n) { if (g[i] !== res.line[n]) moved = true; g[i] = res.line[n]; });
      gain += res.gain;
    }
    if (!moved) return;
    var ni = spawn(g), best = Math.max.apply(null, g);
    var rewarded = st.rewarded;
    if (best > rewarded && best >= 128) { rewarded = best; if (this.props.onWin) this.props.onWin(best >= 2048 ? 50 : Math.round(best / 32), "¡Llegaste a " + best + "!"); }
    this.setState({ g: g, score: st.score + gain, best: best, isNew: [ni], over: !canMove(g), rewarded: rewarded });
  }
  renderVals() {
    var self = this, st = this.state;
    var tiles = st.g.map(function (v, i) {
      var col = COLORS[v] || ["#3E0E20", "#FFE08A"];
      return { has: !!v, v: v, bg: col[0], fg: col[1], fs: v >= 1024 ? "clamp(16px, 5vw, 24px)" : (v >= 128 ? "clamp(20px, 6vw, 30px)" : "clamp(22px, 7vw, 36px)"), cls: st.isNew.indexOf(i) !== -1 ? "gm-pop" : "" };
    });
    return {
      tiles: tiles, score: st.score, best: st.best, over: st.over,
      reset: function () { self.setState(fresh()); },
      goLeft: function () { self.move("L"); }, goRight: function () { self.move("R"); }, goUp: function () { self.move("U"); }, goDown: function () { self.move("D"); },
      onKey: function (e) { var m = { ArrowLeft: "L", ArrowRight: "R", ArrowUp: "U", ArrowDown: "D" }[e.key]; if (m) { e.preventDefault(); self.move(m); } },
      onDown: function (e) { self._p = { x: e.clientX, y: e.clientY }; },
      onUp: function (e) {
        if (!self._p) return; var dx = e.clientX - self._p.x, dy = e.clientY - self._p.y; self._p = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        self.move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "R" : "L") : (dy > 0 ? "D" : "U"));
      }
    };
  }
}

;return Component;});
DC.def("GMemoria","\n\n<div style=\"width: 100%; max-width: 520px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap\">\n    <span style=\"font-size: 14px; color: #5A6478\">Movimientos: <strong style=\"color: #7A1F3D\">{{moves}}</strong> \u00b7 Parejas: <strong style=\"color: #7A1F3D\">{{found}}/8</strong></span>\n    <button type=\"button\" onClick=\"{{reset}}\" style=\"min-height: 40px; padding: 8px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Barajar</button>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px\">\n    <template sc-for=\"{{cards}}\" as=\"k\">\n      <button type=\"button\" onClick=\"{{k.flip}}\" aria-label=\"{{k.label}}\" style=\"aspect-ratio: 3 / 4; border: 0; padding: 0; background: transparent; cursor: pointer; perspective: 600px\">\n        <div style=\"position: relative; width: 100%; height: 100%; transition: transform .45s ease; transform-style: preserve-3d; transform: rotateY({{k.deg}})\">\n          <div style=\"position: absolute; inset: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); backface-visibility: hidden; background: linear-gradient(145deg, #8B1E3F, #1E3250); box-shadow: 0 6px 14px rgba(92,21,48,.25); display: grid; place-items: center\">\n            <svg width=\"44%\" viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\"><path d=\"M31.8 16.2A11 11 0 1 0 35 26H28\" stroke=\"#E6EDF6\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><path d=\"M17.5 27.5 20.5 21.5 24 25.5 27.5 21.5\" stroke=\"#9DB4D3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n          </div>\n          <div style=\"position: absolute; inset: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); backface-visibility: hidden; transform: rotateY(180deg); background: {{k.face}}; border: 2px solid {{k.ring}}; display: grid; place-items: center; box-shadow: 0 6px 14px rgba(92,21,48,.15)\">\n            <svg width=\"60%\" viewBox=\"0 0 48 48\" aria-hidden=\"true\">\n              <template sc-if=\"{{k.isHeart}}\"><path d=\"M24 41C10 31 5 24 5 17a9 9 0 0 1 19-4 9 9 0 0 1 19 4c0 7-5 14-19 24z\" fill=\"#C0392B\"></path><path d=\"M12 15a5 5 0 0 1 6-3\" stroke=\"#E8A3AC\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"></path></template>\n              <template sc-if=\"{{k.isPill}}\"><g transform=\"rotate(-35 24 24)\"><rect x=\"6\" y=\"17\" width=\"36\" height=\"14\" rx=\"7\" fill=\"#7A1F3D\"></rect><path d=\"M13 17h11v14H13a7 7 0 0 1 0-14z\" fill=\"#9DB4D3\"></path><rect x=\"10\" y=\"20\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#FFFFFF\" opacity=\".6\"></rect></g></template>\n              <template sc-if=\"{{k.isEsteto}}\"><path d=\"M14 6v12a10 10 0 0 0 20 0V6\" fill=\"none\" stroke=\"#3F5F86\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M24 28v6a8 8 0 0 0 16 0v-4\" fill=\"none\" stroke=\"#3F5F86\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><circle cx=\"40\" cy=\"27\" r=\"5\" fill=\"#C9D6E5\" stroke=\"#3F5F86\" stroke-width=\"3\"></circle></template>\n              <template sc-if=\"{{k.isBook}}\"><path d=\"M4 10c7-3 13-3 20 2v28c-7-5-13-5-20-2z\" fill=\"#7A1F3D\"></path><path d=\"M44 10c-7-3-13-3-20 2v28c7-5 13-5 20-2z\" fill=\"#8B1E3F\"></path><path d=\"M8 16c5-1 9-1 12 1M8 22c5-1 9-1 12 1\" stroke=\"#E6EDF6\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path></template>\n              <template sc-if=\"{{k.isBrain}}\"><path d=\"M20 8a7 7 0 0 0-7 6 7 7 0 0 0-5 11 7 7 0 0 0 5 11 7 7 0 0 0 7 4zM28 8a7 7 0 0 1 7 6 7 7 0 0 1 5 11 7 7 0 0 1-5 11 7 7 0 0 1-7 4z\" fill=\"#9DB4D3\" stroke=\"#4F7CAC\" stroke-width=\"2\"></path><path d=\"M20 8v32M28 8v32M14 20h6M28 26h6\" stroke=\"#4F7CAC\" stroke-width=\"2\" stroke-linecap=\"round\"></path></template>\n              <template sc-if=\"{{k.isTooth}}\"><path d=\"M10 12c0-6 8-7 14-4 6-3 14-2 14 4 0 8-3 12-4 20-1 7-6 9-7 2l-3-8-3 8c-1 7-6 5-7-2-1-8-4-12-4-20z\" fill=\"#FFFFFF\" stroke=\"#9E8A92\" stroke-width=\"2\"></path></template>\n              <template sc-if=\"{{k.isApple}}\"><path d=\"M24 14c-8-5-18 0-17 11 1 10 8 18 13 17 2 0 3-1 4-1s2 1 4 1c5 1 12-7 13-17 1-11-9-16-17-11z\" fill=\"#C0392B\"></path><path d=\"M24 14c0-5 2-8 5-10\" stroke=\"#5E3A1E\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M26 9c4-4 9-3 10-2-3 4-7 4-10 2z\" fill=\"#5E9E48\"></path></template>\n              <template sc-if=\"{{k.isStar}}\"><path d=\"m24 4 6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z\" fill=\"#F2C14E\" stroke=\"#D9A21E\" stroke-width=\"2\" stroke-linejoin=\"round\"></path></template>\n            </svg>\n          </div>\n        </div>\n      </button>\n    </template>\n  </div>\n  <template sc-if=\"{{won}}\">\n    <div style=\"margin-top: 14px; padding: 14px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E4F2E6; color: #2F6B3A; font-weight: 600; text-align: center; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u00a1Encontraste todas las parejas en {{moves}} movimientos!</div>\n  </template>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var KINDS = ["heart", "pill", "esteto", "book", "brain", "tooth", "apple", "star"];
var NAMES = { heart: "corazón", pill: "pastilla", esteto: "estetoscopio", book: "libro", brain: "cerebro", tooth: "diente", apple: "manzana", star: "estrella" };
function deal() {
  var d = KINDS.concat(KINDS);
  for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = d[i]; d[i] = d[j]; d[j] = t; }
  return { deck: d, open: [], done: {}, moves: 0, won: false };
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = deal(); }
  componentWillUnmount() { clearTimeout(this._t); }
  renderVals() {
    var self = this, st = this.state;
    var found = Object.keys(st.done).length / 2;
    var cards = st.deck.map(function (kind, i) {
      var up = st.open.indexOf(i) !== -1 || st.done[i];
      return { deg: up ? "180deg" : "0deg", label: up ? NAMES[kind] : "Carta tapada",
        face: st.done[i] ? "#F2F4F8" : "#FFFFFF", ring: st.done[i] ? "#BFDFC4" : "#D5DCE8",
        isHeart: kind === "heart", isPill: kind === "pill", isEsteto: kind === "esteto", isBook: kind === "book",
        isBrain: kind === "brain", isTooth: kind === "tooth", isApple: kind === "apple", isStar: kind === "star",
        flip: function () {
          var s = self.state;
          if (s.done[i] || s.open.indexOf(i) !== -1 || s.open.length >= 2) return;
          var open = s.open.concat([i]);
          if (open.length < 2) { self.setState({ open: open }); return; }
          var moves = s.moves + 1;
          if (s.deck[open[0]] === s.deck[open[1]]) {
            var done = Object.assign({}, s.done); done[open[0]] = true; done[open[1]] = true;
            var won = Object.keys(done).length === 16;
            self.setState({ open: [], done: done, moves: moves, won: won });
            if (won && self.props.onWin) self.props.onWin(20, "¡Memoria completada!");
          } else {
            self.setState({ open: open, moves: moves });
            self._t = setTimeout(function () { self.setState({ open: [] }); }, 850);
          }
        } };
    });
    return { cards: cards, moves: st.moves, found: found, won: st.won, reset: function () { self.setState(deal()); } };
  }
}

;return Component;});
DC.def("GPalabra","\n\n<div tabIndex=\"0\" onKeyDown=\"{{onKey}}\" aria-label=\"Adivina la palabra: escribe con el teclado o toca las letras\" style=\"width: 100%; max-width: 460px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C; outline: none\">\n  <p style=\"margin: 0 0 12px; font-size: 13px; color: #5A6478; text-align: center\">Palabra de 5 letras relacionada con salud y estudio. Tienes 6 intentos.</p>\n  <div style=\"display: grid; grid-template-rows: repeat(6, auto); gap: 6px; max-width: 320px; margin: 0 auto\">\n    <template sc-for=\"{{rows}}\" as=\"r\">\n      <div style=\"display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px\">\n        <template sc-for=\"{{r.cells}}\" as=\"c\">\n          <div style=\"aspect-ratio: 1; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); display: grid; place-items: center; font-family: 'Times New Roman', Times, serif; font-weight: 600; font-size: clamp(20px, 6vw, 28px); background: {{c.bg}}; color: {{c.fg}}; border: 2px solid {{c.bd}}; transition: background .3s ease; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{c.ch}}</div>\n        </template>\n      </div>\n    </template>\n  </div>\n  <div aria-live=\"polite\" style=\"min-height: 26px; margin: 10px 0; text-align: center; font-weight: 600; color: #7A1F3D\">{{msg}}</div>\n  <div style=\"display: flex; flex-direction: column; gap: 6px\">\n    <template sc-for=\"{{kb}}\" as=\"row\">\n      <div style=\"display: flex; gap: 4px; justify-content: center\">\n        <template sc-for=\"{{row.keys}}\" as=\"k\">\n          <button type=\"button\" onClick=\"{{k.press}}\" aria-label=\"{{k.aria}}\" style=\"flex: {{k.flex}}; min-width: 0; height: 50px; border: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: {{k.bg}}; color: {{k.fg}}; font-weight: 600; font-size: {{k.fs}}; cursor: pointer; padding: 0; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{k.label}}</button>\n        </template>\n      </div>\n    </template>\n  </div>\n  <template sc-if=\"{{done}}\">\n    <button type=\"button\" onClick=\"{{again}}\" style=\"width: 100%; margin-top: 12px; min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Otra palabra</button>\n  </template>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var WORDS = ["SALUD", "DOSIS", "PULSO", "VIRUS", "SUERO", "SIGNO", "HUESO", "MUSLO", "VENAS", "DIETA", "CALMA", "LOGRO", "METAS", "NOTAS", "MENTE", "CLASE", "LIBRO", "SUEÑO", "TOMAR", "RITMO", "FIBRA", "CURAR", "SANAR", "GRASA", "LECHE", "SODIO", "CALOR", "TEMAS"];
var ROWS_KB = ["QWERTYUIOP", "ASDFGHJKLÑ", ">ZXCVBNM<"];
function pick() { return WORDS[Math.floor(Math.random() * WORDS.length)]; }
function score(guess, ans) {
  var res = [0, 0, 0, 0, 0], left = {};
  for (var i = 0; i < 5; i++) { if (guess[i] === ans[i]) res[i] = 2; else left[ans[i]] = (left[ans[i]] || 0) + 1; }
  for (var j = 0; j < 5; j++) if (res[j] !== 2 && left[guess[j]]) { res[j] = 1; left[guess[j]]--; }
  return res;
}
var BG = ["#D5D9E2", "#6F93C0", "#7A1F3D"], FG = ["#FFFFFF", "#FFFFFF", "#FFFFFF"];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { ans: pick(), guesses: [], cur: "", msg: "", done: false }; }
  type(ch) {
    var s = this.state; if (s.done) return;
    if (ch === "<") { this.setState({ cur: s.cur.slice(0, -1), msg: "" }); return; }
    if (ch === ">") {
      if (s.cur.length < 5) { this.setState({ msg: "Faltan letras" }); return; }
      var g = s.guesses.concat([s.cur]), win = s.cur === s.ans, lose = !win && g.length >= 6;
      this.setState({ guesses: g, cur: "", done: win || lose, msg: win ? ["¡Genial!", "¡Excelente!", "¡Muy bien!", "¡Bien!", "¡Uf, justo!", "¡Por poco!"][g.length - 1] : (lose ? "La palabra era " + s.ans : "") });
      if (win && this.props.onWin) this.props.onWin(Math.max(5, 20 - (g.length - 1) * 3), "¡Adivinaste " + s.ans + "!");
      return;
    }
    if (s.cur.length < 5) this.setState({ cur: s.cur + ch, msg: "" });
  }
  renderVals() {
    var self = this, st = this.state, keyState = {};
    var rows = [];
    for (var r = 0; r < 6; r++) {
      var cells = [];
      if (r < st.guesses.length) {
        var g = st.guesses[r], sc = score(g, st.ans);
        for (var i = 0; i < 5; i++) { cells.push({ ch: g[i], bg: BG[sc[i]], fg: FG[sc[i]], bd: BG[sc[i]] }); keyState[g[i]] = Math.max(keyState[g[i]] === undefined ? -1 : keyState[g[i]], sc[i]); }
      } else if (r === st.guesses.length && !st.done) {
        for (var j = 0; j < 5; j++) cells.push({ ch: st.cur[j] || "", bg: "#FFFFFF", fg: "#15121C", bd: st.cur[j] ? "#4F7CAC" : "#C9D3E2" });
      } else { for (var k = 0; k < 5; k++) cells.push({ ch: "", bg: "#FFFFFF", fg: "#15121C", bd: "#D5DCE8" }); }
      rows.push({ cells: cells });
    }
    var kb = ROWS_KB.map(function (row) {
      return { keys: row.split("").map(function (ch) {
        var ks = keyState[ch], special = ch === ">" || ch === "<";
        return { label: ch === ">" ? "Enviar" : (ch === "<" ? "⌫" : ch), aria: ch === ">" ? "Enviar" : (ch === "<" ? "Borrar" : ch),
          flex: special ? "1.6" : "1", fs: ch === ">" ? "12px" : "16px",
          bg: ks === undefined ? (special ? "#9DB4D3" : "#E6EDF6") : BG[ks], fg: ks === undefined ? "#1E3250" : "#FFFFFF",
          press: function () { self.type(ch); } };
      }) };
    });
    return { rows: rows, kb: kb, msg: st.msg, done: st.done,
      again: function () { self.setState({ ans: pick(), guesses: [], cur: "", msg: "", done: false }); },
      onKey: function (e) {
        var k = e.key;
        if (k === "Enter") { e.preventDefault(); self.type(">"); }
        else if (k === "Backspace") { e.preventDefault(); self.type("<"); }
        else if (/^[a-zA-ZñÑ]$/.test(k)) { e.preventDefault(); self.type(k.toUpperCase()); }
      } };
  }
}

;return Component;});
DC.def("GPuzzle","\n\n<div style=\"width: 100%; max-width: 420px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap\">\n    <span style=\"font-size: 14px; color: #5A6478\">Movimientos: <strong style=\"color: #7A1F3D\">{{moves}}</strong></span>\n    <span style=\"display: flex; gap: 8px\">\n      <button type=\"button\" onClick=\"{{toggleNums}}\" style=\"min-height: 40px; padding: 8px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{numsLabel}}</button>\n      <button type=\"button\" onClick=\"{{shuffle}}\" style=\"min-height: 40px; padding: 8px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Mezclar</button>\n    </span>\n  </div>\n  <div style=\"position: relative; width: 306px; height: 306px; margin: 0 auto; padding: 3px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #1E3250; box-shadow: 0 12px 30px rgba(92,21,48,.25)\">\n    <template sc-for=\"{{tiles}}\" as=\"t\">\n      <button type=\"button\" onClick=\"{{t.move}}\" aria-label=\"Pieza {{t.n}}\" style=\"position: absolute; left: {{t.x}}; top: {{t.y}}; width: 98px; height: 98px; padding: 0; border: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); overflow: hidden; cursor: pointer; transition: left .18s ease, top .18s ease; box-shadow: inset 0 0 0 2px rgba(255,255,255,.5)\">\n        <div style=\"position: absolute; left: {{t.ox}}; top: {{t.oy}}; width: 300px; height: 300px; background: radial-gradient(circle at 50% 40%, #FFFFFF 0, #E6EDF6 45%, #9DB4D3 100%)\">\n          <svg width=\"300\" height=\"300\" viewBox=\"0 0 300 300\" aria-hidden=\"true\" style=\"position: absolute; inset: 0\"><path d=\"M40 60l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1zM250 50l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1zM255 240c-9-6-13-11-13-15a6 6 0 0 1 13-3 6 6 0 0 1 13 3c0 4-4 9-13 15zM45 245c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12z\" fill=\"#4F7CAC\" opacity=\".7\"></path></svg>\n          <div style=\"position: absolute; left: 25px; top: 20px\">\n            <dc-import name=\"Mindi\" mood=\"feliz\" head=\"graduacion\" face=\"\" neck=\"\" body=\"uniforme\" size=\"{{ 250 }}\" hint-size=\"250px,250px\"></dc-import>\n          </div>\n        </div>\n        <template sc-if=\"{{showNums}}\">\n          <span style=\"position: absolute; right: 6px; top: 4px; font-size: 13px; font-weight: 700; color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,.5)\">{{t.n}}</span>\n        </template>\n      </button>\n    </template>\n    <template sc-if=\"{{won}}\">\n      <div class=\"gm-pop\" style=\"position: absolute; inset: 3px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); overflow: hidden; background: radial-gradient(circle at 50% 40%, #FFFFFF 0, #E6EDF6 45%, #9DB4D3 100%); box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\n        <div style=\"position: absolute; left: 25px; top: 20px\"><dc-import name=\"Mindi\" mood=\"feliz\" head=\"graduacion\" face=\"\" neck=\"\" body=\"uniforme\" size=\"{{ 250 }}\" hint-size=\"250px,250px\"></dc-import></div>\n        <div style=\"position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-family: 'Times New Roman', Times, serif; font-size: 22px; color: #7A1F3D\">\u00a1Completado en {{moves}} movimientos!</div>\n      </div>\n    </template>\n  </div>\n  <p style=\"margin: 12px 0 0; font-size: 13px; color: #5A6478; text-align: center\">Toca una pieza junto al espacio vac\u00edo para moverla y arma a Mindi.</p>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

function neighborsOf(i) { var r = Math.floor(i / 3), c = i % 3, o = []; if (r > 0) o.push(i - 3); if (r < 2) o.push(i + 3); if (c > 0) o.push(i - 1); if (c < 2) o.push(i + 1); return o; }
function mixed() {
  var b = [0, 1, 2, 3, 4, 5, 6, 7, 8], blank = 8, prev = -1;
  for (var k = 0; k < 120; k++) { var opts = neighborsOf(blank).filter(function (x) { return x !== prev; }); var m = opts[Math.floor(Math.random() * opts.length)]; b[blank] = b[m]; b[m] = 8; prev = blank; blank = m; }
  if (b.every(function (v, i) { return v === i; })) return mixed();
  return b;
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { b: mixed(), moves: 0, won: false, nums: false }; }
  renderVals() {
    var self = this, st = this.state, tiles = [];
    st.b.forEach(function (piece, pos) {
      if (piece === 8) return;
      tiles.push({ n: piece + 1, x: (pos % 3) * 100 + 3 + "px", y: Math.floor(pos / 3) * 100 + 3 + "px",
        ox: -(piece % 3) * 100 + "px", oy: -Math.floor(piece / 3) * 100 + "px",
        move: function () {
          var s = self.state; if (s.won) return;
          var p = s.b.indexOf(piece), blank = s.b.indexOf(8);
          if (neighborsOf(p).indexOf(blank) === -1) return;
          var b = s.b.slice(); b[blank] = piece; b[p] = 8;
          var won = b.every(function (v, i) { return v === i; });
          self.setState({ b: b, moves: s.moves + 1, won: won });
          if (won && self.props.onWin) self.props.onWin(20, "¡Rompecabezas armado!");
        } });
    });
    tiles.sort(function (a, b) { return a.n - b.n; });
    return { tiles: tiles, moves: st.moves, won: st.won, showNums: st.nums, numsLabel: st.nums ? "Ocultar números" : "Ver números",
      toggleNums: function () { self.setState({ nums: !self.state.nums }); },
      shuffle: function () { self.setState({ b: mixed(), moves: 0, won: false }); } };
  }
}

;return Component;});
DC.def("GSopa","\n\n<div style=\"width: 100%; max-width: 560px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap\">\n    <span style=\"font-size: 14px; color: #5A6478\">Toca la primera y la \u00faltima letra de cada palabra.</span>\n    <button type=\"button\" onClick=\"{{reset}}\" style=\"min-height: 40px; padding: 8px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Nueva sopa</button>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px; padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #FFFFFF; border: 1.5px solid #D5DCE8; box-shadow: 0 10px 26px rgba(122,31,61,.10)\">\n    <template sc-for=\"{{cells}}\" as=\"c\">\n      <button type=\"button\" onClick=\"{{c.pick}}\" aria-label=\"Letra {{c.ch}}\" style=\"aspect-ratio: 1; border: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: {{c.bg}}; color: {{c.fg}}; font-weight: 600; font-size: clamp(13px, 3.6vw, 19px); cursor: pointer; padding: 0; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{c.ch}}</button>\n    </template>\n  </div>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px\">\n    <template sc-for=\"{{words}}\" as=\"w\">\n      <span style=\"padding: 6px 12px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); font-size: 13px; font-weight: 600; letter-spacing: .06em; background: {{w.bg}}; color: {{w.fg}}; text-decoration: {{w.td}}; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{w.w}}</span>\n    </template>\n  </div>\n  <template sc-if=\"{{won}}\">\n    <div style=\"margin-top: 14px; padding: 14px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E4F2E6; color: #2F6B3A; font-weight: 600; text-align: center; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u00a1Encontraste todas las palabras!</div>\n  </template>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var N = 10;
var POOL = ["SALUD", "VACUNA", "PULSO", "DOSIS", "SERUMS", "ANEMIA", "TRIAJE", "VIRUS", "SUERO", "RIESGO", "CENSO", "TASA", "BROTE", "HIGIENE"];
var DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [1, -1]];
var ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function build() {
  for (var attempt = 0; attempt < 30; attempt++) {
    var pool = POOL.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 8);
    var g = []; for (var i = 0; i < N * N; i++) g.push("");
    var placed = [], ok = true;
    pool.forEach(function (w) {
      if (!ok) return;
      for (var t = 0; t < 200; t++) {
        var d = DIRS[Math.floor(Math.random() * DIRS.length)], r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        var er = r + d[0] * (w.length - 1), ec = c + d[1] * (w.length - 1);
        if (er < 0 || er >= N || ec < 0 || ec >= N) continue;
        var fit = true;
        for (var k = 0; k < w.length; k++) { var ch = g[(r + d[0] * k) * N + c + d[1] * k]; if (ch && ch !== w[k]) { fit = false; break; } }
        if (!fit) continue;
        var cells = [];
        for (var k2 = 0; k2 < w.length; k2++) { var idx = (r + d[0] * k2) * N + c + d[1] * k2; g[idx] = w[k2]; cells.push(idx); }
        placed.push({ w: w, cells: cells }); return;
      }
      ok = false;
    });
    if (!ok) continue;
    g = g.map(function (ch) { return ch || ABC[Math.floor(Math.random() * ABC.length)]; });
    return { g: g, placed: placed, found: {}, start: -1 };
  }
}
function line(a, b) {
  var ar = Math.floor(a / N), ac = a % N, br = Math.floor(b / N), bc = b % N;
  var dr = br - ar, dc = bc - ac, len = Math.max(Math.abs(dr), Math.abs(dc));
  if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
  var sr = dr === 0 ? 0 : dr / Math.abs(dr), sc = dc === 0 ? 0 : dc / Math.abs(dc), out = [];
  for (var k = 0; k <= len; k++) out.push((ar + sr * k) * N + ac + sc * k);
  return out;
}
var HL = ["#9DB4D3", "#F6D58A", "#BFDFC4", "#CDE0F5", "#C9CED8", "#F8C9A8", "#D8E8B0", "#F2C9CE"];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = build(); }
  renderVals() {
    var self = this, st = this.state;
    var colorOf = {};
    st.placed.forEach(function (p, i) { if (st.found[p.w]) p.cells.forEach(function (c) { colorOf[c] = HL[i % HL.length]; }); });
    var cells = st.g.map(function (ch, i) {
      var sel = i === st.start;
      return { ch: ch, bg: sel ? "#7A1F3D" : (colorOf[i] || "#F2F4F8"), fg: sel ? "#FFFFFF" : (colorOf[i] ? "#1E3250" : "#3A2530"),
        pick: function () {
          var s = self.state;
          if (s.start < 0) { self.setState({ start: i }); return; }
          var cellsSel = line(s.start, i);
          if (cellsSel) {
            var txt = cellsSel.map(function (k) { return s.g[k]; }).join(""), rev = txt.split("").reverse().join("");
            var hit = null;
            s.placed.forEach(function (p) { if (!s.found[p.w] && (p.w === txt || p.w === rev) && cellsSel.length === p.cells.length) hit = p.w; });
            if (hit) {
              var f = Object.assign({}, s.found); f[hit] = true;
              var won = Object.keys(f).length === s.placed.length;
              self.setState({ found: f, start: -1 });
              if (won && self.props.onWin) self.props.onWin(25, "¡Sopa de letras completa!");
              return;
            }
          }
          self.setState({ start: i === s.start ? -1 : i });
        } };
    });
    var words = st.placed.map(function (p, i) { var f = !!st.found[p.w]; return { w: p.w, bg: f ? HL[i % HL.length] : "#FFFFFF", fg: f ? "#1E3250" : "#5A6478", td: f ? "line-through" : "none" }; });
    return { cells: cells, words: words, won: Object.keys(st.found).length === st.placed.length, reset: function () { self.setState(build()); } };
  }
}

;return Component;});
DC.def("GSudoku","\n\n<div style=\"width: 100%; max-width: 520px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap\">\n    <span style=\"font-size: 14px; color: #5A6478\">Errores: <strong style=\"color: #9B2C4A\">{{mistakes}}</strong> \u00b7 Faltan: <strong style=\"color: #7A1F3D\">{{left}}</strong></span>\n    <button type=\"button\" onClick=\"{{newGame}}\" style=\"min-height: 40px; padding: 8px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Nuevo sudoku</button>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); width: 100%; aspect-ratio: 1; border: 3px solid #1E3250; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); overflow: hidden; background: #FFFFFF; box-shadow: 0 10px 28px rgba(122,31,61,.14)\">\n    <template sc-for=\"{{cells}}\" as=\"c\">\n      <button type=\"button\" onClick=\"{{c.pick}}\" aria-label=\"Fila {{c.row}}, columna {{c.col}}: {{c.label}}\" style=\"border: 0; border-right: {{c.br}}; border-bottom: {{c.bb}}; background: {{c.bg}}; color: {{c.fg}}; font-weight: {{c.fw}}; font-size: clamp(16px, 4.6vw, 24px); font-family: 'Times New Roman', Times, serif; cursor: pointer; padding: 0\">{{c.v}}</button>\n    </template>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 14px\">\n    <template sc-for=\"{{pad}}\" as=\"p\">\n      <button type=\"button\" onClick=\"{{p.press}}\" style=\"min-height: 52px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: {{p.bg}}; color: {{p.fg}}; font-family: 'Times New Roman', Times, serif; font-size: 22px; cursor: pointer; box-shadow: 0 3px 0 rgba(92,21,48,.15)\">{{p.label}}</button>\n    </template>\n  </div>\n  <template sc-if=\"{{won}}\">\n    <div style=\"margin-top: 14px; padding: 14px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E4F2E6; color: #2F6B3A; font-weight: 600; text-align: center; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u00a1Sudoku resuelto! Ganaste 30 neuronitas.</div>\n  </template>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var BASE_P = "530070000600195000098000060800060003400803001700020006060000280000419005000080079";
var BASE_S = "534678912672195348198342567859761423426853791713924856961537284287419635345286179";
function makeGame() {
  var d = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (var i = 8; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = d[i]; d[i] = d[j]; d[j] = t; }
  var map = function (ch) { return ch === "0" ? 0 : d[+ch - 1]; };
  var sol = BASE_S.split("").map(map), puz = BASE_P.split("").map(map);
  return { sol: sol, given: puz.map(function (v) { return v !== 0; }), vals: puz, sel: -1, mistakes: 0, won: false };
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = makeGame(); }
  renderVals() {
    var self = this, st = this.state;
    var selV = st.sel >= 0 ? st.vals[st.sel] : 0;
    var sr = Math.floor(st.sel / 9), sc = st.sel % 9;
    var cells = st.vals.map(function (v, i) {
      var r = Math.floor(i / 9), c = i % 9;
      var wrong = v && v !== st.sol[i];
      var related = st.sel >= 0 && (r === sr || c === sc || (Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3)));
      var bg = i === st.sel ? "#9DB4D3" : (selV && v === selV ? "#E6EDF6" : (related ? "#F2F4F8" : "#FFFFFF"));
      return { v: v || "", label: v ? String(v) : "vacía", row: r + 1, col: c + 1, bg: bg,
        fg: wrong ? "#C0392B" : (st.given[i] ? "#15121C" : "#7A1F3D"), fw: st.given[i] ? "600" : "400",
        br: c === 8 ? "0" : (c % 3 === 2 ? "2px solid #1E3250" : "1px solid #C9D3E2"),
        bb: r === 8 ? "0" : (r % 3 === 2 ? "2px solid #1E3250" : "1px solid #C9D3E2"),
        pick: function () { self.setState({ sel: i }); } };
    });
    var put = function (n) {
      var s = self.state; if (s.sel < 0 || s.given[s.sel] || s.won) return;
      var vals = s.vals.slice(); vals[s.sel] = n;
      var mistakes = s.mistakes + (n && n !== s.sol[s.sel] ? 1 : 0);
      var won = vals.every(function (v, k) { return v === s.sol[k]; });
      self.setState({ vals: vals, mistakes: mistakes, won: won });
      if (won && self.props.onWin) self.props.onWin(30, "¡Sudoku resuelto!");
    };
    var pad = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return { label: n, bg: "#F2F4F8", fg: "#7A1F3D", press: function () { put(n); } }; });
    pad.push({ label: "⌫", bg: "#7A1F3D", fg: "#FFFFFF", press: function () { put(0); } });
    return { cells: cells, pad: pad, mistakes: st.mistakes, won: st.won,
      left: st.vals.filter(function (v, k) { return v !== st.sol[k]; }).length,
      newGame: function () { self.setState(makeGame()); } };
  }
}

;return Component;});
DC.def("GTresRaya","\n\n<div style=\"width: 100%; max-width: 420px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; text-align: center\">\n    <div style=\"padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #7A1F3D; color: #FFFFFF; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 12px; opacity: .85\">T\u00fa \u2665</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{wins}}</div></div>\n    <div style=\"padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #F2F4F8; color: #1E3250; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 12px\">Empates</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{draws}}</div></div>\n    <div style=\"padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E6EDF6; color: #1E3250; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\"><div style=\"font-size: 12px\">Mindi \u2605</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px\">{{losses}}</div></div>\n  </div>\n  <div style=\"padding: 12px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #FFFFFF; border: 1.5px solid #D5DCE8; text-align: center; font-weight: 600; color: #1E3250; margin-bottom: 12px; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">{{status}}</div>\n  <div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; padding: 10px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E6EDF6; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\n    <template sc-for=\"{{cells}}\" as=\"c\">\n      <button type=\"button\" onClick=\"{{c.play}}\" aria-label=\"{{c.label}}\" style=\"aspect-ratio: 1; border: 0; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: {{c.bg}}; cursor: pointer; display: grid; place-items: center; box-shadow: 0 4px 0 rgba(92,21,48,.12)\">\n        <template sc-if=\"{{c.isX}}\"><svg class=\"gm-pop\" width=\"58%\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21c-7-5-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13z\" fill=\"#7A1F3D\"></path><path d=\"M6 7a2.5 2.5 0 0 1 3-1.5\" stroke=\"#9DB4D3\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\"></path></svg></template>\n        <template sc-if=\"{{c.isO}}\"><svg class=\"gm-pop\" width=\"58%\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 2 3 6.5 7 1-5 4.8 1.2 7L12 18l-6.2 3.3 1.2-7-5-4.8 7-1z\" fill=\"#F2C14E\" stroke=\"#D9A21E\" stroke-width=\"1.2\" stroke-linejoin=\"round\"></path></svg></template>\n      </button>\n    </template>\n  </div>\n  <button type=\"button\" onClick=\"{{again}}\" style=\"width: 100%; margin-top: 12px; min-height: 50px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Nueva partida</button>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function winner(b) { for (var i = 0; i < LINES.length; i++) { var l = LINES[i]; if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { p: b[l[0]], line: l }; } return null; }
function findMove(b, p) { for (var i = 0; i < LINES.length; i++) { var l = LINES[i], v = l.map(function (k) { return b[k]; }); if (v.filter(function (x) { return x === p; }).length === 2 && v.indexOf("") !== -1) return l[v.indexOf("")]; } return -1; }
function mindiMove(b) {
  var m = findMove(b, "O"); if (m >= 0) return m;
  m = findMove(b, "X"); if (m >= 0 && Math.random() < 0.85) return m;
  if (!b[4]) return 4;
  var free = []; b.forEach(function (v, i) { if (!v) free.push(i); });
  var corners = free.filter(function (i) { return [0, 2, 6, 8].indexOf(i) !== -1; });
  var pool = corners.length && Math.random() < 0.7 ? corners : free;
  return pool[Math.floor(Math.random() * pool.length)];
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { b: ["", "", "", "", "", "", "", "", ""], turn: "X", done: null, wins: 0, draws: 0, losses: 0 }; }
  componentWillUnmount() { clearTimeout(this._t); }
  finish(b) {
    var w = winner(b), full = b.every(function (v) { return v; });
    if (w) { var st = { b: b, done: w }; if (w.p === "X") { st.wins = this.state.wins + 1; if (this.props.onWin) this.props.onWin(10, "¡Le ganaste a Mindi!"); } else st.losses = this.state.losses + 1; this.setState(st); return true; }
    if (full) { this.setState({ b: b, done: { p: "", line: [] }, draws: this.state.draws + 1 }); if (this.props.onWin) this.props.onWin(3, "Empate con Mindi"); return true; }
    return false;
  }
  renderVals() {
    var self = this, st = this.state;
    var winLine = st.done ? st.done.line : [];
    var cells = st.b.map(function (v, i) {
      return { isX: v === "X", isO: v === "O", bg: winLine.indexOf(i) !== -1 ? "#FFF4D6" : "#FFFFFF", label: v === "X" ? "Tu corazón" : (v === "O" ? "Estrella de Mindi" : "Casilla libre"),
        play: function () {
          var s = self.state; if (s.done || s.turn !== "X" || s.b[i]) return;
          var b = s.b.slice(); b[i] = "X";
          if (self.finish(b)) return;
          self.setState({ b: b, turn: "O" });
          self._t = setTimeout(function () { var b2 = self.state.b.slice(); b2[mindiMove(b2)] = "O"; if (!self.finish(b2)) self.setState({ b: b2, turn: "X" }); else self.setState({ turn: "X" }); }, 550);
        } };
    });
    var status = st.done ? (st.done.p === "X" ? "¡Ganaste! Mindi te aplaude." : (st.done.p === "O" ? "Ganó Mindi. ¡La revancha!" : "¡Empate!")) : (st.turn === "X" ? "Tu turno: coloca un corazón" : "Mindi está pensando…");
    return { cells: cells, status: status, wins: st.wins, draws: st.draws, losses: st.losses,
      again: function () { clearTimeout(self._t); self.setState({ b: ["", "", "", "", "", "", "", "", ""], turn: "X", done: null }); } };
  }
}

;return Component;});
DC.def("GTubos","\n\n<div style=\"width: 100%; max-width: 560px; margin: 0 auto; font-family: 'Times New Roman', Times, serif; color: #15121C\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap\">\n    <span style=\"font-size: 14px; color: #5A6478\">Nivel <strong style=\"color: #7A1F3D\">{{level}}</strong> \u00b7 Movimientos: <strong style=\"color: #7A1F3D\">{{moves}}</strong></span>\n    <span style=\"display: flex; gap: 8px\">\n      <button type=\"button\" onClick=\"{{undo}}\" style=\"min-height: 40px; padding: 8px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Deshacer</button>\n      <button type=\"button\" onClick=\"{{restart}}\" style=\"min-height: 40px; padding: 8px 14px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 1.5px solid #C9D3E2; background: #FFFFFF; color: #1E3250; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Reiniciar</button>\n    </span>\n  </div>\n  <div style=\"display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(10px, 3vw, 22px); padding: 28px 12px 18px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: linear-gradient(180deg, #FFFFFF, #F2F4F8); border: 1.5px solid #D5DCE8; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\n    <template sc-for=\"{{tubes}}\" as=\"t\">\n      <button type=\"button\" onClick=\"{{t.tap}}\" aria-label=\"{{t.label}}\" style=\"width: 52px; height: 190px; padding: 0; border: 0; background: transparent; cursor: pointer; transform: translateY({{t.lift}}); transition: transform .2s ease\">\n        <div style=\"width: 100%; height: 100%; border: 3px solid {{t.ring}}; border-top: 0; border-radius: 0 0 26px 26px; background: rgba(255,255,255,.65); display: flex; flex-direction: column-reverse; overflow: hidden; box-shadow: inset 6px 0 0 rgba(255,255,255,.7), 0 6px 14px rgba(92,21,48,.12)\">\n          <template sc-for=\"{{t.segs}}\" as=\"s\">\n            <div style=\"height: 25%; background: {{s.c}}; box-shadow: inset 0 3px 0 rgba(255,255,255,.25)\"></div>\n          </template>\n        </div>\n      </button>\n    </template>\n  </div>\n  <template sc-if=\"{{won}}\">\n    <div style=\"margin-top: 14px; padding: 14px 16px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); background: #E4F2E6; color: #2F6B3A; font-weight: 600; text-align: center; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: center; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">\u00a1Nivel completado!\n      <button type=\"button\" onClick=\"{{nextLevel}}\" style=\"min-height: 42px; padding: 8px 18px; border-radius: 0; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); border: 0; background: #2F6B3A; color: #FFFFFF; font-weight: 600; cursor: pointer; box-shadow: inset -3px -3px 0 rgba(0,0,0,.20), inset 3px 3px 0 rgba(255,255,255,.22)\">Siguiente nivel</button>\n    </div>\n  </template>\n  <p style=\"margin: 10px 0 0; font-size: 13px; color: #5A6478; text-align: center\">Toca un tubo y luego otro para pasar el color. Solo puedes verter sobre el mismo color o en un tubo vac\u00edo.</p>\n</div>\n","\nbody{margin:0}\nbutton{font-family:'Times New Roman',Times,serif !important;letter-spacing:.02em}\n",function(DCLogic){

var CAP = 4;
var PALETTE = ["#7A1F3D", "#C8283C", "#F2C14E", "#7FC4A4", "#7FA6E0", "#C9A0E0"];
function key(ts) { return ts.map(function (t) { return t.join(""); }).sort().join("|"); }
function canPour(ts, a, b) { var A = ts[a], B = ts[b]; if (a === b || !A.length || B.length >= CAP) return false; return !B.length || B[B.length - 1] === A[A.length - 1]; }
function pour(ts, a, b) {
  var n = ts.map(function (t) { return t.slice(); }), A = n[a], B = n[b], top = A[A.length - 1];
  while (A.length && A[A.length - 1] === top && B.length < CAP) B.push(A.pop());
  return n;
}
function solved(ts) { return ts.every(function (t) { return !t.length || (t.length === CAP && t.every(function (v) { return v === t[0]; })); }); }
function solvable(ts) {
  var seen = {}, stack = [ts], n = 0;
  while (stack.length && n < 30000) {
    var cur = stack.pop(); n++;
    if (solved(cur)) return true;
    var k = key(cur); if (seen[k]) continue; seen[k] = 1;
    for (var a = 0; a < cur.length; a++) for (var b = 0; b < cur.length; b++) if (canPour(cur, a, b)) stack.push(pour(cur, a, b));
  }
  return false;
}
function makeLevel(level) {
  var colors = Math.min(6, 2 + level);
  for (var tries = 0; tries < 60; tries++) {
    var segs = [];
    for (var c = 0; c < colors; c++) for (var k = 0; k < CAP; k++) segs.push(c);
    for (var i = segs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = segs[i]; segs[i] = segs[j]; segs[j] = t; }
    var ts = [];
    for (var c2 = 0; c2 < colors; c2++) ts.push(segs.slice(c2 * CAP, c2 * CAP + CAP));
    ts.push([]); ts.push([]);
    if (!solved(ts) && solvable(ts)) return ts;
  }
  return ts;
}
class Component extends DCLogic {
  constructor(props) { super(props); var ts = makeLevel(1); this.state = { level: 1, start: ts, ts: ts, sel: -1, moves: 0, hist: [], won: false }; }
  renderVals() {
    var self = this, st = this.state;
    var tubes = st.ts.map(function (t, i) {
      return { segs: t.map(function (v) { return { c: PALETTE[v] }; }), lift: st.sel === i ? "-16px" : "0", ring: st.sel === i ? "#7A1F3D" : "#B9C3D3",
        label: "Tubo " + (i + 1) + (t.length ? (" con " + t.length + " capas") : " vacío"),
        tap: function () {
          var s = self.state; if (s.won) return;
          if (s.sel < 0) { if (s.ts[i].length) self.setState({ sel: i }); return; }
          if (s.sel === i) { self.setState({ sel: -1 }); return; }
          if (!canPour(s.ts, s.sel, i)) { self.setState({ sel: s.ts[i].length ? i : -1 }); return; }
          var n = pour(s.ts, s.sel, i), won = solved(n);
          self.setState({ ts: n, sel: -1, moves: s.moves + 1, hist: s.hist.concat([s.ts]), won: won });
          if (won && self.props.onWin) self.props.onWin(10 + s.level * 5, "¡Nivel " + s.level + " completado!");
        } };
    });
    return { tubes: tubes, level: st.level, moves: st.moves, won: st.won,
      undo: function () { var s = self.state; if (!s.hist.length || s.won) return; self.setState({ ts: s.hist[s.hist.length - 1], hist: s.hist.slice(0, -1), moves: s.moves + 1, sel: -1 }); },
      restart: function () { self.setState({ ts: self.state.start, sel: -1, moves: 0, hist: [], won: false }); },
      nextLevel: function () { var l = self.state.level + 1, ts = makeLevel(l); self.setState({ level: l, start: ts, ts: ts, sel: -1, moves: 0, hist: [], won: false }); } };
  }
}

;return Component;});
DC.def("Herramientas","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <template sc-if=\"{{isHub}}\">\n    <div style=\"font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #4F7CAC; font-weight: 600\">Mi estudio</div>\n    <h1 style=\"margin: 4px 0 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px; color: #1E3250\">Herramientas de estudio</h1>\n    <p style=\"margin: 6px 0 0; font-size: 15px; color: #5A6478\">Todo lo que te ayuda a organizarte y repasar, en un solo lugar. Cada herramienta se conecta con tus PPT, infograf\u00edas y preguntas.</p>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; margin-top: 22px\">\n      <template sc-for=\"{{tiles}}\" as=\"t\">\n        <button type=\"button\" class=\"hz-tile\" onClick=\"{{t.open}}\">\n          <span aria-hidden=\"true\" style=\"position: absolute; right: -18px; top: -18px; width: 86px; height: 86px; border-radius: 50%; background: {{t.soft}}\"></span>\n          <span style=\"position: relative; width: 48px; height: 48px; border-radius: 14px; background: {{t.color}}; display: grid; place-items: center; box-shadow: 0 6px 14px {{t.shadow}}\">\n            <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"{{t.icon}}\"></path></svg>\n          </span>\n          <span style=\"font-weight: 600; font-size: 17px; color: #1E3250\">{{t.name}}</span>\n          <span style=\"font-size: 13px; color: #5A6478; line-height: 1.45\">{{t.desc}}</span>\n          <span style=\"margin-top: auto; font-size: 12px; color: {{t.badgeC}}; font-weight: 600\">{{t.badge}}</span>\n        </button>\n      </template>\n    </div>\n  </template>\n  <template sc-if=\"{{isTool}}\">\n    <div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 18px\">\n      <button type=\"button\" class=\"hz-back\" onClick=\"{{back}}\">\u2190 Herramientas</button>\n      <span style=\"width: 1px; height: 22px; background: #E3E8F0; margin: 0 4px\"></span>\n      <template sc-for=\"{{quick}}\" as=\"q\"><button type=\"button\" class=\"hz-mini {{q.cls}}\" onClick=\"{{q.open}}\">{{q.name}}</button></template>\n    </div>\n    <template sc-if=\"{{t.mapas}}\"><dc-import name=\"MapaMental\" on-nav=\"{{onNav}}\" hint-size=\"100%,900px\"></dc-import></template>\n    <template sc-if=\"{{t.plan}}\"><dc-import name=\"Planificador\" hint-size=\"100%,1000px\"></dc-import></template>\n    <template sc-if=\"{{t.repaso}}\"><dc-import name=\"Repaso\" hint-size=\"100%,900px\"></dc-import></template>\n    <template sc-if=\"{{t.pomo}}\"><dc-import name=\"Pomodoro\" hint-size=\"100%,620px\"></dc-import></template>\n    <template sc-if=\"{{t.ambiente}}\"><dc-import name=\"Ambiente\" hint-size=\"100%,640px\"></dc-import></template>\n    <template sc-if=\"{{t.marcadores}}\"><dc-import name=\"Marcadores\" on-nav=\"{{onNav}}\" hint-size=\"100%,760px\"></dc-import></template>\n    <template sc-if=\"{{t.pendientes}}\"><dc-import name=\"Pendientes\" hint-size=\"100%,820px\"></dc-import></template>\n  </template>\n</div>\n","\nbody{margin:0}\n.hz-tile{position:relative;text-align:left;border:1px solid #E3E8F0;background:#FFFFFF;border-radius:20px;padding:18px;cursor:pointer;display:flex;flex-direction:column;gap:10px;min-height:168px;font:inherit;color:inherit;transition:transform .15s,box-shadow .15s,border-color .15s;overflow:hidden}\n.hz-tile:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(30,50,80,.12);border-color:#C9D3E2}\n.hz-tile:focus-visible{outline:3px solid #4F7CAC;outline-offset:2px}\n.hz-back{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:8px 14px;font:600 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:36px}\n.hz-mini{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:6px 11px;font:500 12px 'Times New Roman', Times, serif;cursor:pointer}\n.hz-mini.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n",function(DCLogic){

var TOOLS = [
  { id: "mapas", name: "Mapas mentales", desc: "Convierte un tema largo en ramas claras. Créalos a mano o desde tus PPT.", color: "#C8283C", soft: "#FBECEE", shadow: "rgba(200,40,60,.3)", icon: "M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 5l4.5 4.5M19 5l-4.5 4.5M5 19l4.5-4.5M19 19l-4.5-4.5" },
  { id: "plan", name: "Planificador de estudio", desc: "Reparte el temario por semanas según el tiempo que tengas cada día.", color: "#1E3250", soft: "#E6EEF7", shadow: "rgba(30,50,80,.3)", icon: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M8 14h3M13 14h3M8 17h3" },
  { id: "repaso", name: "Repaso inteligente", desc: "Tus preguntas falladas vuelven en el momento justo hasta dominarlas.", color: "#7A1F3D", soft: "#F6E7EC", shadow: "rgba(122,31,61,.3)", icon: "M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6M12 8v4l2.5 2" },
  { id: "pomo", name: "Temporizador Pomodoro", desc: "Sesiones de 25 + 5 minutos, o los tiempos que prefieras.", color: "#4F7CAC", soft: "#E6EEF7", shadow: "rgba(79,124,172,.3)", icon: "M12 13m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 13V9.5M9 3h6M12 3v3" },
  { id: "ambiente", name: "Ambiente de estudio", desc: "Lluvia, café, biblioteca, piano… solos o mezclados.", color: "#2C4468", soft: "#E8EDF5", shadow: "rgba(44,68,104,.3)", icon: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z" },
  { id: "marcadores", name: "Marcadores", desc: "Tus PPT, diapositivas, preguntas y mapas favoritos, a un toque.", color: "#9B1D2F", soft: "#FBECEE", shadow: "rgba(155,29,47,.3)", icon: "M6 3h12v18l-6-4-6 4z" },
  { id: "pendientes", name: "Lista de pendientes", desc: "Todo lo que tienes que hacer, con prioridad y fecha.", color: "#3D78C2", soft: "#E6EEF7", shadow: "rgba(61,120,194,.3)", icon: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" }
];
class Component extends DCLogic {
  renderVals() {
    var self = this, tool = this.props.tool || "";
    var qs = GMX.questions(), srs = GM.get("srs", {}), now = Date.now();
    var due = 0, fav = 0; Object.keys(srs).forEach(function (k) { var c = srs[k]; if (c.n > 0 && (c.due || 0) <= now) due++; if (c.fav) fav++; });
    fav += (GM.get("marcadores", { items: [] }).items || []).length;
    var tareas = (GM.get("tareas", { items: [] }).items || []).filter(function (t) { return !t.done; }).length;
    var plan = GM.get("plan", null), hoy = plan ? (plan.acts || []).filter(function (a) { return a.date === GM.today() && a.status !== 2; }).length : 0;
    var mapas = (GM.get("mapas", { items: [] }).items || []).length;
    var P = GMX.P, run = P.working();
    var badges = {
      repaso: due ? due + (due === 1 ? " pregunta para hoy" : " preguntas para hoy") : (qs.length ? "Al día" : "Aún sin preguntas"),
      marcadores: fav ? fav + (fav === 1 ? " guardado" : " guardados") : "Aún vacío",
      pendientes: tareas ? tareas + (tareas === 1 ? " pendiente" : " pendientes") : "Sin pendientes",
      plan: !plan ? "Arma tu plan" : (hoy ? "Hoy: " + hoy + (hoy === 1 ? " actividad" : " actividades") : "Nada para hoy"),
      pomo: run ? "En marcha · " + P.clock(P.left(P.state())) : "Listo para empezar",
      mapas: mapas ? mapas + (mapas === 1 ? " mapa guardado" : " mapas guardados") : "Aún sin mapas",
      ambiente: "9 sonidos"
    };
    function open(id) { return function () { if (self.props.onTool) self.props.onTool(id); window.scrollTo(0, 0); }; }
    var t = {}; TOOLS.forEach(function (x) { t[x.id] = tool === x.id; });
    return {
      isHub: !tool, isTool: !!tool, t: t,
      tiles: TOOLS.map(function (x) { return { name: x.name, desc: x.desc, color: x.color, soft: x.soft, shadow: x.shadow, icon: x.icon, badge: badges[x.id], badgeC: x.id === "repaso" && due ? "#C8283C" : "#4F7CAC", open: open(x.id) }; }),
      quick: TOOLS.map(function (x) { return { name: x.name, cls: tool === x.id ? "is-on" : "", open: open(x.id) }; }),
      back: open(""),
      onNav: function (v) { if (/^tool:/.test(v)) { if (self.props.onTool) self.props.onTool(v.slice(5)); return; } if (self.props.onNav) self.props.onNav(v); }
    };
  }
}

;return Component;});
DC.def("Infografia","\n\n<div class=\"ig\" style=\"width: 100%; container-type: inline-size\">\n\n<template sc-if=\"{{empty}}\">\n<div style=\"padding: 40px; text-align: center; color: #6E5560\">No hay contenido para mostrar.</div>\n</template>\n\n<!-- ESTILO 1: ILUSTRADO -->\n<template sc-if=\"{{isIlustrado}}\">\n<article style=\"width: 100%; aspect-ratio: 210 / 297; position: relative; box-sizing: border-box; padding: 4.5cqw 5cqw; background: linear-gradient(180deg, #FBF4FF 0%, #FFF5F8 55%, #F3F8FF 100%); font-family: 'Times New Roman', Times, serif; color: #2F2544; font-size: 2cqw; line-height: 1.32; display: flex; flex-direction: column; gap: 1.8cqw\">\n  <svg aria-hidden=\"true\" viewBox=\"0 0 100 100\" style=\"position: absolute; left: 3cqw; top: 3cqw; width: 9cqw\"><path d=\"M50 88C18 66 6 50 6 34a20 20 0 0 1 44-8 20 20 0 0 1 44 8c0 16-12 32-44 54z\" fill=\"#F7A8C4\"></path><path d=\"M14 50h18l6-12 8 26 7-18 5 8h28\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n  <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" style=\"position: absolute; right: 6cqw; top: 4cqw; width: 4cqw\"><path d=\"m12 2 2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z\" fill=\"#C9B6F2\"></path></svg>\n  <header style=\"text-align: center; padding: 0 11cqw\">\n    <div style=\"font-family: Caveat, cursive; font-size: 2.8cqw; color: #8E6CC9\">{{area}}</div>\n    <h1 style=\"margin: 0; font-size: 5.8cqw; font-weight: 700; line-height: 1.05; color: #5B3FA0\">{{titulo}}</h1>\n    <template sc-if=\"{{hasSub}}\"><div style=\"display: inline-block; margin-top: 1.2cqw; padding: .6cqw 3cqw; border-radius: 99cqw; background: #FFE3EE; color: #B0284F; font-weight: 600; font-size: 2.1cqw\">{{subtitulo}}</div></template>\n  </header>\n  <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2cqw\">\n    <template sc-for=\"{{bloques}}\" as=\"b\">\n      <section style=\"grid-column: {{b.span}}; border-radius: 2.4cqw; background: #FFFFFF; border: .35cqw solid {{b.bd}}; padding: 2cqw 2.4cqw; box-shadow: 0 .6cqw 0 {{b.sh}}\">\n        <h2 style=\"margin: 0 0 1cqw; display: inline-flex; align-items: center; gap: 1cqw; padding: .4cqw 2cqw .4cqw .6cqw; border-radius: 99cqw; background: {{b.soft}}; color: {{b.fg}}; font-size: 2.6cqw\"><span style=\"width: 3.4cqw; height: 3.4cqw; border-radius: 50%; background: {{b.main}}; color: #FFFFFF; display: inline-grid; place-items: center; font-size: 1.9cqw\">{{b.n}}</span>{{b.titulo}}</h2>\n        <template sc-if=\"{{b.hasCifra}}\"><div style=\"display: flex; align-items: baseline; gap: 1.2cqw; margin-bottom: .6cqw\"><span style=\"font-size: 6.4cqw; font-weight: 700; color: #D2405A; line-height: 1\">{{b.cifra}}</span><span style=\"font-size: 1.9cqw\">{{b.cifraDet}}</span></div></template>\n        <template sc-if=\"{{b.hasTexto}}\"><p style=\"margin: 0\">{{b.texto}}</p></template>\n        <template sc-if=\"{{b.hasPuntos}}\">\n          <ul style=\"margin: .8cqw 0 0; padding: 0; list-style: none; display: grid; gap: .6cqw\">\n            <template sc-for=\"{{b.puntos}}\" as=\"pt\"><li style=\"display: flex; gap: 1cqw; align-items: flex-start\"><span style=\"width: 2.2cqw; height: 2.2cqw; margin-top: .3cqw; border-radius: .6cqw; background: {{b.main}}; color: #FFF; display: inline-grid; place-items: center; font-size: 1.5cqw; flex-shrink: 0\">\u2713</span><span>{{pt.t}}</span></li></template>\n          </ul>\n        </template>\n      </section>\n    </template>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 2cqw\">\n    <template sc-if=\"{{hasOjo}}\">\n    <section style=\"border-radius: 2.4cqw; background: #FFF7E8; padding: 2cqw; transform: rotate(1deg); box-shadow: 0 .8cqw 1.6cqw rgba(140,100,40,.18); position: relative\">\n      <div style=\"position: absolute; left: 40%; top: -1.2cqw; width: 8cqw; height: 2.4cqw; background: rgba(247,168,196,.7); transform: rotate(-4deg)\"></div>\n      <div style=\"font-family: Caveat, cursive; font-size: 3.1cqw; color: #B0284F; font-weight: 700\">\u00a1Ojo, examen!</div>\n      <div style=\"font-family: 'Patrick Hand', cursive; font-size: 2.15cqw; line-height: 1.3\">{{ojo}}</div>\n    </section>\n    </template>\n    <template sc-if=\"{{hasTruco}}\">\n    <section style=\"border-radius: 2.4cqw; background: #FFFFFF; border: .35cqw dashed #C9B6F2; padding: 2cqw\">\n      <div style=\"font-family: Caveat, cursive; font-size: 3.1cqw; color: #5B3FA0; font-weight: 700\">Truco para recordar</div>\n      <div style=\"font-size: 2cqw\">{{truco}}</div>\n    </section>\n    </template>\n  </div>\n  <template sc-if=\"{{hasRepaso}}\">\n  <section style=\"border-radius: 2.4cqw; background: #5B3FA0; color: #FFFFFF; padding: 2cqw 2.4cqw\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 2cqw; flex-wrap: wrap\"><h2 style=\"margin: 0; font-size: 2.7cqw\">Repasa en 1 minuto</h2><span style=\"font-family: Caveat, cursive; font-size: 2.4cqw; color: #FFD3E2\">tapa las respuestas y responde \u270d</span></div>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(22cqw, 1fr)); gap: 1.4cqw; margin-top: 1.2cqw\">\n      <template sc-for=\"{{repaso}}\" as=\"r\"><div style=\"border-radius: 1.6cqw; background: rgba(255,255,255,.14); padding: 1.2cqw 1.4cqw; font-size: 1.8cqw\">{{r.p}}<div style=\"margin-top: .6cqw; color: #FFD3E2; font-weight: 600\">{{r.r}}</div></div></template>\n    </div>\n  </section>\n  </template>\n  <footer style=\"margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 2cqw; font-size: 1.6cqw; color: #8E7BB0; border-top: .25cqw dashed #D9CCF2; padding-top: 1.2cqw\"><span>\u2661 GABMIND \u00b7 {{fuente}}</span><span style=\"font-family: Caveat, cursive; font-size: 2.5cqw; color: #D2405A\">Peque\u00f1os repasos, grandes logros</span></footer>\n</article>\n</template>\n\n<!-- ESTILO 2: MNEMOTECNIA -->\n<template sc-if=\"{{isMnemo}}\">\n<article style=\"width: 100%; aspect-ratio: 210 / 297; position: relative; box-sizing: border-box; padding: 4.5cqw 5cqw; background: #FFFDF9; font-family: 'Times New Roman', Times, serif; color: #1F2A44; font-size: 2.07cqw; line-height: 1.35; display: flex; flex-direction: column; gap: 1.6cqw\">\n  <header style=\"text-align: center; padding: 0 6cqw\">\n    <h1 style=\"margin: 0; font-size: {{bigSize}}; font-weight: 700; letter-spacing: .06em; color: #1E3250; line-height: 1\">{{big}}</h1>\n    <div style=\"display: inline-block; margin-top: 1cqw; padding: .6cqw 2.6cqw; border-radius: 99cqw; background: #FFE3EE; color: #B0284F; font-weight: 600; font-size: 2.3cqw\">\u2665 {{titulo}} \u2665</div>\n    <template sc-if=\"{{hasSub}}\"><p style=\"margin: 1.4cqw auto 0; padding: 1.2cqw 2cqw; border: .3cqw dashed #C7CFE0; border-radius: 1.6cqw; font-size: 1.95cqw; max-width: 70cqw\">{{subtitulo}}</p></template>\n  </header>\n  <div style=\"display: flex; flex-direction: column; gap: 1.3cqw; flex: 1\">\n    <template sc-for=\"{{letters}}\" as=\"l\">\n      <div style=\"flex: 1; display: grid; grid-template-columns: 12cqw 1fr; gap: 1.6cqw; align-items: stretch\">\n        <div style=\"border-radius: 1.8cqw; background: {{l.soft}}; border: .35cqw dashed {{l.main}}; display: grid; place-items: center; font-size: {{l.ks}}; font-weight: 700; color: #1E3250; line-height: 1; min-height: 10cqw\">{{l.k}}</div>\n        <div style=\"border-radius: 1.8cqw; background: {{l.soft}}; padding: 1.2cqw 1.8cqw; display: flex; flex-direction: column; justify-content: center\">\n          <div style=\"font-weight: 700; font-size: 2.5cqw; color: {{l.main}}; text-transform: uppercase; letter-spacing: .02em\">{{l.title}}</div>\n          <div style=\"font-size: 1.95cqw; margin-top: .4cqw\">{{l.desc}}</div>\n        </div>\n      </div>\n    </template>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 1.6cqw\">\n    <template sc-if=\"{{hasOjo}}\"><div style=\"border-radius: 1.8cqw; border: .3cqw dashed #B9A9E3; padding: 1.2cqw 1.6cqw; font-size: 1.9cqw; background: #FBF8FF\"><b>\u00a1Ojo, examen!</b> {{ojo}}</div></template>\n    <template sc-if=\"{{hasTruco}}\"><div style=\"border-radius: 1.8cqw; border: .3cqw dashed #F2B8C8; padding: 1.2cqw 1.6cqw; font-size: 1.9cqw; background: #FFF7FA\"><b>Truco:</b> {{truco}}</div></template>\n  </div>\n  <template sc-if=\"{{hasRepaso}}\">\n  <section style=\"border-radius: 1.8cqw; background: #1E3250; color: #FFFFFF; padding: 1.6cqw 2cqw\">\n    <div style=\"font-weight: 700; font-size: 2.4cqw\">Autoeval\u00faate</div>\n    <div style=\"display: grid; gap: .6cqw; margin-top: .6cqw; font-size: 1.9cqw\"><template sc-for=\"{{repaso}}\" as=\"r\"><div>\u2610 {{r.p}} <span style=\"color: #FFD3E2\">\u2192 {{r.r}}</span></div></template></div>\n  </section>\n  </template>\n  <footer style=\"display: flex; justify-content: space-between; font-size: 1.7cqw; color: #7A86A0\"><span>GABMIND \u00b7 {{fuente}}</span><span>{{area}}</span></footer>\n</article>\n</template>\n\n<!-- ESTILO 3: APUNTES A MANO -->\n<template sc-if=\"{{isApuntes}}\">\n<article style=\"width: 100%; aspect-ratio: 210 / 297; position: relative; box-sizing: border-box; padding: 4.5cqw 5cqw; background-color: #FFFFFF; background-image: linear-gradient(#E8ECF2 1px, transparent 1px), linear-gradient(90deg, #E8ECF2 1px, transparent 1px); background-size: 2.4cqw 2.4cqw; font-family: 'Patrick Hand', cursive; color: #1F1A1C; font-size: 2.4cqw; line-height: 1.3; display: flex; flex-direction: column; gap: 1.8cqw\">\n  <header style=\"text-align: center\">\n    <h1 style=\"margin: 0; font-family: Caveat, cursive; font-weight: 700; font-size: 8cqw; line-height: .95; color: #B0283F; text-shadow: .3cqw .3cqw 0 #F6C9D2\">{{titulo}}</h1>\n    <template sc-if=\"{{hasSub}}\"><div style=\"margin-top: .8cqw; font-size: 2.3cqw; color: #5A4A50\">{{subtitulo}}</div></template>\n  </header>\n  <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.4cqw 3cqw\">\n    <template sc-for=\"{{bloques}}\" as=\"b\">\n      <section style=\"grid-column: {{b.span}}; border-left: .5cqw solid {{b.ink}}; padding-left: 1.8cqw\">\n        <h2 style=\"margin: 0; font-family: Caveat, cursive; font-size: 4cqw; color: {{b.ink}}\">{{b.n}}. {{b.titulo}}</h2>\n        <template sc-if=\"{{b.hasCifra}}\"><div style=\"display: inline-block; margin: .4cqw 0; padding: .3cqw 1.4cqw; border: .3cqw solid #B0283F; border-radius: 1cqw; color: #B0283F\">{{b.cifra}} \u00b7 {{b.cifraDet}}</div></template>\n        <template sc-if=\"{{b.hasTexto}}\"><p style=\"margin: .4cqw 0 0\">{{b.texto}}</p></template>\n        <template sc-if=\"{{b.hasPuntos}}\"><ul style=\"margin: .6cqw 0 0; padding-left: 2.4cqw\"><template sc-for=\"{{b.puntos}}\" as=\"pt\"><li>{{pt.t}}</li></template></ul></template>\n      </section>\n    </template>\n  </div>\n  <template sc-if=\"{{hasTruco}}\">\n  <section style=\"display: flex; align-items: center; gap: 1.6cqw; padding: 1.4cqw 1.8cqw; border-radius: 2cqw; background: #FFF4D6; border: .3cqw dashed #C98A00\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 64 64\" style=\"width: 8cqw; flex-shrink: 0\"><circle cx=\"32\" cy=\"34\" r=\"22\" fill=\"#E84A6A\"></circle><circle cx=\"25\" cy=\"30\" r=\"4\" fill=\"#1F1A1C\"></circle><circle cx=\"39\" cy=\"30\" r=\"4\" fill=\"#1F1A1C\"></circle><path d=\"M24 42q8 6 16 0\" stroke=\"#1F1A1C\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path></svg>\n    <div><b style=\"color: #B0283F\">Truco para recordar:</b> {{truco}}</div>\n  </section>\n  </template>\n  <template sc-if=\"{{hasOjo}}\"><div style=\"padding: 1.2cqw 1.8cqw; border: .35cqw solid #1E3250; border-radius: 2cqw; background: #FFFFFF; transform: rotate(-.8deg)\"><span style=\"font-family: Caveat, cursive; font-size: 3.4cqw; color: #1E3250\">\u00a1Ojo, examen! </span>{{ojo}}</div></template>\n  <template sc-if=\"{{hasRepaso}}\">\n  <section style=\"border: .35cqw dashed #1E3250; border-radius: 2cqw; padding: 1.6cqw 2cqw; background: rgba(255,255,255,.85)\">\n    <h2 style=\"margin: 0; font-family: Caveat, cursive; font-size: 4cqw; color: #1E3250\">\u270e Autoeval\u00faate</h2>\n    <div style=\"display: grid; gap: .8cqw; margin-top: .6cqw; font-size: 2.2cqw\"><template sc-for=\"{{repaso}}\" as=\"r\"><div>\u2610 {{r.p}} <span style=\"color: #B0283F\">\u2192 {{r.r}}</span></div></template></div>\n  </section>\n  </template>\n  <div style=\"margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 2cqw\">\n    <span style=\"font-size: 2cqw; color: #6A5A60\">GABMIND \u00b7 {{fuente}}</span>\n    <span style=\"font-family: Caveat, cursive; font-size: 3.4cqw; color: #B0283F\">{{animo}}</span>\n  </div>\n</article>\n</template>\n</div>\n","\n.ig mark{background:#FFE3EE;color:inherit;padding:0 .4cqw;border-radius:.6cqw}\n",function(DCLogic){

var COL = [
  { main: "#8E6CC9", soft: "#EFE7FF", fg: "#5B3FA0", bd: "#E7DDFB", sh: "#EDE5FD", ink: "#B0283F" },
  { main: "#5B8FD6", soft: "#E3F1FF", fg: "#2D5C9C", bd: "#CFE7FF", sh: "#E1F0FF", ink: "#1E3250" },
  { main: "#4FAF78", soft: "#E5F7EC", fg: "#2E7A4C", bd: "#CDEFD9", sh: "#E2F6EA", ink: "#B0283F" },
  { main: "#E09A1A", soft: "#FFF4D9", fg: "#9A6A00", bd: "#F9DE9C", sh: "#FBEBC4", ink: "#1E3250" },
  { main: "#D2405A", soft: "#FFE3EE", fg: "#B0284F", bd: "#F7C9D8", sh: "#FBDCE6", ink: "#B0283F" },
  { main: "#1F8A8A", soft: "#DDF4F2", fg: "#17696A", bd: "#BFE7E3", sh: "#D3EFEC", ink: "#1E3250" }
];
class Component extends DCLogic {
  renderVals() {
    var e = this.props.estilo || "ilustrado", d = this.props.data;
    if (d && window.GMX && GMX.cleanInfo && window.GM) d = GMX.cleanInfo(GM.clone(d)); /* sin datos administrativos del curso */
    if (!d) return { empty: true };
    var bl = (d.bloques || []).map(function (b, i) {
      var c = COL[i % COL.length], long = (b.texto || "").length + (b.puntos || []).join(" ").length > 260;
      return { n: i + 1, titulo: b.titulo, texto: b.texto, hasTexto: !!b.texto, puntos: (b.puntos || []).map(function (t) { return { t: t }; }), hasPuntos: (b.puntos || []).length > 0,
        cifra: b.cifra, cifraDet: b.cifra_detalle, hasCifra: !!b.cifra, span: long ? "1 / -1" : "auto", main: c.main, soft: c.soft, fg: c.fg, bd: c.bd, sh: c.sh, ink: c.ink };
    });
    // si queda un bloque solo al final de la cuadrícula, que ocupe todo el ancho
    var col = 0; bl.forEach(function (b, i) { if (b.span !== "auto") { col = 0; return; } col++; if (i === bl.length - 1 && col % 2 === 1) b.span = "1 / -1"; });
    var mn = d.mnemo, letters;
    if (mn && mn.letras && mn.letras.length) letters = mn.letras.map(function (l, i) { var c = COL[i % COL.length]; return { k: l.letra, ks: l.letra.length > 1 ? "6cqw" : "9cqw", title: l.titulo, desc: l.detalle, main: c.main, soft: c.soft }; });
    else letters = (d.bloques || []).map(function (b, i) { var c = COL[i % COL.length]; return { k: String(i + 1), ks: "9cqw", title: b.titulo, desc: b.texto || (b.puntos || []).join(" · "), main: c.main, soft: c.soft }; });
    var big = mn && mn.palabra ? mn.palabra.split("").join(" ") : d.titulo;
    var fuente = "Diapositivas " + d.desde + "–" + d.hasta;
    var animos = ["¡Tú puedes! ♥", "Un tema a la vez ♥", "¡Vamos que sí! ♥"];
    return {
      empty: false, isIlustrado: e === "ilustrado", isMnemo: e === "mnemo", isApuntes: e === "apuntes",
      titulo: d.titulo, subtitulo: d.subtitulo, hasSub: !!d.subtitulo, area: d.area || "SERUMS", bloques: bl, letters: letters,
      big: big, bigSize: big.length > 14 ? "6cqw" : (big.length > 9 ? "8cqw" : "10cqw"),
      ojo: d.ojo, hasOjo: !!d.ojo, truco: d.truco, hasTruco: !!d.truco, repaso: d.repaso || [], hasRepaso: (d.repaso || []).length > 0,
      fuente: fuente, animo: animos[(d.titulo || "").length % animos.length]
    };
  }
}

;return Component;});
DC.def("Logros","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px\">\n    <div>\n      <div style=\"font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #4F7CAC; font-weight: 600\">Mi estudio</div>\n      <h1 style=\"margin: 4px 0 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px; color: #1E3250\">Logros y medallas</h1>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 14px; padding: 10px 16px; border-radius: 16px; background: #1E3250; color: #FFFFFF\">\n      <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 28px\">{{got}}<span style=\"font-size: 16px; opacity: .7\"> / {{all}}</span></div>\n      <div style=\"font-size: 12px; line-height: 1.4; opacity: .85\">medallas<br>desbloqueadas</div>\n      <div style=\"width: 110px; height: 8px; border-radius: 4px; background: rgba(255,255,255,.2)\"><div style=\"height: 100%; width: {{gotPct}}; border-radius: 4px; background: #D4A23A\"></div></div>\n    </div>\n  </div>\n\n  <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px\">\n    <template sc-for=\"{{filters}}\" as=\"f\"><button type=\"button\" class=\"lg-chip {{f.cls}}\" onClick=\"{{f.on}}\">{{f.t}}</button></template>\n  </div>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; margin-top: 14px\">\n    <template sc-for=\"{{medals}}\" as=\"md\">\n      <button type=\"button\" class=\"lg-card {{md.cls}}\" onClick=\"{{md.pick}}\">\n        <svg class=\"lg-medal\" viewBox=\"0 0 120 130\" width=\"104\" height=\"112\" aria-hidden=\"true\">\n          <path d=\"M42 4 L56 46 L44 50 L30 10 Z\" fill=\"{{md.rib1}}\"></path><path d=\"M78 4 L64 46 L76 50 L90 10 Z\" fill=\"{{md.rib2}}\"></path>\n          <path d=\"M42 4 L49 25 L37 29 L30 10Z\" fill=\"rgba(0,0,0,.18)\"></path>\n          <path d=\"{{md.shape}}\" fill=\"{{md.rim}}\"></path>\n          <path d=\"{{md.inner}}\" fill=\"{{md.face}}\"></path>\n          <clipPath id=\"{{md.cid}}\"><path d=\"{{md.inner}}\"></path></clipPath>\n          <g clip-path=\"url(#{{md.cid}})\"><rect class=\"lg-shine\" x=\"20\" y=\"30\" width=\"14\" height=\"110\" fill=\"rgba(255,255,255,.28)\"></rect></g>\n          <path d=\"{{md.icon}}\" fill=\"none\" stroke=\"{{md.ink}}\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(36 59)\"></path>\n        </svg>\n        <div style=\"font-weight: 600; color: #1E3250; font-size: 14px\">{{md.name}}</div>\n        <div style=\"font-size: 12px; color: #5A6478; line-height: 1.35; min-height: 32px\">{{md.desc}}</div>\n        <template sc-if=\"{{md.unlocked}}\"><div style=\"font-size: 11px; color: #8A6408; font-weight: 600\">Desbloqueada \u00b7 {{md.date}}</div></template>\n        <template sc-if=\"{{md.locked}}\">\n          <div style=\"width: 100%\"><div style=\"height: 6px; border-radius: 3px; background: #EEF1F6\"><div style=\"height: 100%; width: {{md.pct}}; border-radius: 3px; background: #4F7CAC\"></div></div><div style=\"font-size: 11px; color: #5A6478; margin-top: 4px\">{{md.prog}}</div></div>\n        </template>\n      </button>\n    </template>\n  </div>\n\n  <template sc-if=\"{{hasSel}}\">\n    <div onClick=\"{{close}}\" style=\"position: fixed; inset: 0; background: rgba(21,18,28,.55); display: flex; align-items: center; justify-content: center; z-index: 30; padding: 16px\">\n      <div style=\"background: radial-gradient(circle at 50% 0%, #2A4468 0%, #1E3250 55%, #15121C 100%); color: #FFFFFF; border-radius: 26px; padding: 28px; width: min(100%, 380px); text-align: center\">\n        <svg viewBox=\"0 0 120 130\" width=\"170\" height=\"184\" style=\"{{sel.style}}\">\n          <path d=\"M42 4 L56 46 L44 50 L30 10 Z\" fill=\"{{sel.rib1}}\"></path><path d=\"M78 4 L64 46 L76 50 L90 10 Z\" fill=\"{{sel.rib2}}\"></path>\n          <path d=\"{{sel.shape}}\" fill=\"{{sel.rim}}\"></path><path d=\"{{sel.inner}}\" fill=\"{{sel.face}}\"></path>\n          <path d=\"{{sel.icon}}\" fill=\"none\" stroke=\"{{sel.ink}}\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(36 59)\"></path>\n        </svg>\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; margin-top: 6px\">{{sel.name}}</div>\n        <div style=\"font-size: 13px; opacity: .8; margin-top: 4px\">{{sel.tier}}</div>\n        <div style=\"font-size: 14px; margin-top: 12px; line-height: 1.5\">{{sel.desc}}</div>\n        <div style=\"margin-top: 12px; padding: 10px; border-radius: 12px; background: rgba(255,255,255,.08); font-size: 13px\">C\u00f3mo se consigue: {{sel.cond}}</div>\n        <div style=\"margin-top: 10px; font-size: 13px; color: #E8C26A\">{{sel.status}}</div>\n        <button type=\"button\" onClick=\"{{close}}\" style=\"margin-top: 16px; border: 0; border-radius: 12px; padding: 10px 18px; background: #FFFFFF; color: #1E3250; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Cerrar</button>\n      </div>\n    </div>\n  </template>\n</div>\n","\nbody{margin:0}\n.lg-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:6px 12px;font:500 12px 'Times New Roman', Times, serif;cursor:pointer}\n.lg-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.lg-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:18px 14px 16px;border-radius:20px;background:#FFFFFF;border:1px solid #E3E8F0;cursor:pointer;font:inherit;color:inherit;transition:transform .15s,box-shadow .15s}\n.lg-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(30,50,80,.12)}\n.lg-card.is-locked .lg-medal{filter:grayscale(1) opacity(.45)}\n.lg-card.is-new{border-color:#B8860B;box-shadow:0 0 0 3px rgba(184,134,11,.18)}\n@keyframes lg-shine{0%{transform:translateX(-120%) rotate(20deg)}60%,100%{transform:translateX(220%) rotate(20deg)}}\n.lg-shine{animation:lg-shine 3.2s ease-in-out infinite}\n",function(DCLogic){

function poly(n, r, rot) { var p = []; for (var i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; p.push((60 + r * Math.cos(a)).toFixed(1) + " " + (82 + r * Math.sin(a)).toFixed(1)); } return "M" + p.join(" L") + " Z"; }
function star(r1, r2) { var p = []; for (var i = 0; i < 16; i++) { var r = i % 2 ? r2 : r1, a = -Math.PI / 2 + i * Math.PI / 8; p.push((60 + r * Math.cos(a)).toFixed(1) + " " + (82 + r * Math.sin(a)).toFixed(1)); } return "M" + p.join(" L") + " Z"; }
function circ(r) { return "M" + (60 - r) + " 82 a" + r + " " + r + " 0 1 0 " + (2 * r) + " 0 a" + r + " " + r + " 0 1 0 " + (-2 * r) + " 0 Z"; }
function shield(s) { return "M60 " + (82 - 44 * s) + " L" + (60 + 40 * s) + " " + (82 - 30 * s) + " L" + (60 + 36 * s) + " " + (82 + 16 * s) + " Q60 " + (82 + 46 * s) + " 60 " + (82 + 46 * s) + " Q60 " + (82 + 46 * s) + " " + (60 - 36 * s) + " " + (82 + 16 * s) + " L" + (60 - 40 * s) + " " + (82 - 30 * s) + " Z"; }
var SHAPES = { hex: [poly(6, 42, -Math.PI / 2), poly(6, 34, -Math.PI / 2)], circ: [star(44, 39), circ(33)], oct: [poly(8, 42, Math.PI / 8), poly(8, 34, Math.PI / 8)], shield: [shield(1), shield(0.8)], star: [star(46, 38), circ(30)] };
var TIER = { bronce: { rim: "#9C5A2E", face: "#C98A55", ink: "#FFF3E6", n: "Bronce" }, plata: { rim: "#5E7690", face: "#B9C8D8", ink: "#1E3250", n: "Plata" }, oro: { rim: "#9C7212", face: "#E0B24A", ink: "#4A1C24", n: "Oro" }, vino: { rim: "#4A1C24", face: "#8B1E3F", ink: "#FFFFFF", n: "Especial" }, marino: { rim: "#15121C", face: "#1E3250", ink: "#E8C26A", n: "Especial" } };
var ICON = {
  flame: "M24 4 C30 14 40 18 40 30 A16 16 0 0 1 8 30 C8 22 14 18 16 12 C18 18 22 20 24 4 Z",
  clock: "M24 6 A18 18 0 1 0 24.1 6 M24 14 V24 L32 29",
  check: "M8 24 L19 35 L40 12",
  book: "M6 10 Q16 6 24 12 Q32 6 42 10 V38 Q32 34 24 40 Q16 34 6 38 Z M24 12 V40",
  target: "M24 6 A18 18 0 1 0 24.1 6 M24 15 A9 9 0 1 0 24.1 15 M24 23 V25",
  brain: "M24 8 C14 4 6 12 9 20 C4 26 8 36 16 36 C18 42 30 42 32 36 C40 36 44 26 39 20 C42 12 34 4 24 8 Z M24 10 V38",
  star: "M24 5 L29.5 17.5 L43 18.5 L32.5 27.5 L36 41 L24 33.5 L12 41 L15.5 27.5 L5 18.5 L18.5 17.5 Z",
  moon: "M30 6 A18 18 0 1 0 42 30 A14 14 0 0 1 30 6 Z",
  map: "M24 24 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M10 10 L19 20 M38 10 L29 20 M10 38 L19 28 M38 38 L29 28",
  cup: "M10 8 H38 V18 A14 14 0 0 1 10 18 Z M24 32 V40 M14 42 H34 M38 12 H44 V18 Q44 22 38 22 M10 12 H4 V18 Q4 22 10 22",
  cap: "M2 18 L24 8 L46 18 L24 28 Z M12 23 V34 Q24 42 36 34 V23 M44 19 V32",
  repeat: "M8 20 A16 16 0 0 1 38 14 M38 6 V14 H30 M40 28 A16 16 0 0 1 10 34 M10 42 V34 H18"
};
var M = [
  ["Primera llama", "Completa tu primer pomodoro.", "1 pomodoro completado", "flame", "bronce", "circ", "pomos", 1, "pomo"],
  ["Foco de acero", "Suma 50 pomodoros completados.", "50 pomodoros", "clock", "plata", "oct", "pomos", 50, "pomo"],
  ["Mente de hierro", "Suma 200 pomodoros completados.", "200 pomodoros", "clock", "oro", "oct", "pomos", 200, "pomo"],
  ["Racha de 7", "Estudia 7 días seguidos. Un día sin estudiar no te quita nada de lo ganado.", "7 días de estudio seguidos", "flame", "plata", "hex", "racha", 7, "racha"],
  ["Constancia total", "Estudia 30 días en total, cuando tú puedas.", "30 días con estudio", "star", "oro", "oct", "dias", 30, "racha"],
  ["Descanso merecido", "Marca un día libre en tu horario. Descansar también cuenta.", "1 día libre en tu horario", "moon", "marino", "circ", "libres", 1, "racha"],
  ["Cien preguntas", "Responde 100 preguntas en el banco o en el repaso.", "100 preguntas respondidas", "check", "bronce", "hex", "preg", 100, "preg"],
  ["Quinientas", "Responde 500 preguntas.", "500 preguntas respondidas", "check", "oro", "hex", "preg", 500, "preg"],
  ["Repaso constante", "Domina 20 preguntas en tu repaso inteligente.", "20 preguntas dominadas", "repeat", "plata", "circ", "dom", 20, "preg"],
  ["Puntería fina", "Llega a 80% de aciertos con al menos 50 preguntas respondidas.", "80% de aciertos (mín. 50)", "brain", "vino", "star", "prec", 1, "preg"],
  ["Primer simulacro", "Registra tu primer simulacro en Mi progreso.", "1 simulacro", "target", "bronce", "shield", "sims", 1, "sim"],
  ["Sobre la meta", "Saca 70 o más en un simulacro.", "nota de 70 o más", "target", "oro", "shield", "meta", 1, "sim"],
  ["Rumbo al SERUMS", "Registra 10 simulacros.", "10 simulacros", "cap", "marino", "star", "sims", 10, "sim"],
  ["Primera infografía", "Crea tu primera infografía desde un PPT.", "1 infografía", "book", "bronce", "circ", "infos", 1, "temas"],
  ["Mente ordenada", "Crea tu primer mapa mental.", "1 mapa mental", "map", "bronce", "circ", "mapas", 1, "temas"],
  ["Plan cumplido", "Completa 10 actividades de tu planificador.", "10 actividades completadas", "cup", "plata", "hex", "plan", 10, "temas"]
];
var CATS = [["all", "Todas"], ["pomo", "Foco"], ["preg", "Preguntas"], ["sim", "Simulacros"], ["temas", "Material"], ["racha", "Constancia"]];
var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function metrics() {
  var T = GMX.totals(), srs = GM.get("srs", {}), sims = GM.get("simulacros", { items: [] }).items || [], plan = GM.get("plan", null), libres = 0;
  if (plan && plan.periods) Object.keys(plan.periods).forEach(function (k) { (plan.periods[k].free || []).forEach(function (f) { if (f) libres++; }); });
  var dom = 0; Object.keys(srs).forEach(function (k) { var c = srs[k]; if (c.ok > 0 && !c.weak) dom++; });
  var best = sims.reduce(function (b, x) { return Math.max(b, x.nota || 0); }, 0);
  var best_r = Math.max(T.racha, (GM.get("logros", {})._racha || 0));
  return { pomos: T.pomos, racha: best_r, rachaNow: T.racha, dias: T.dias, libres: libres ? 1 : 0, preg: T.preg, dom: dom, prec: T.preg >= 50 && T.ok / T.preg >= 0.8 ? 1 : 0,
    sims: sims.length, meta: best >= 70 ? 1 : 0, infos: T.infos, mapas: T.mapas, plan: plan ? (plan.acts || []).filter(function (a) { return a.status === 2; }).length : 0 };
}
function medal(m, i, X, when) {
  var cur = X[m[6]] || 0, un = cur >= m[7], t = TIER[m[4]], sh = SHAPES[m[5]];
  var rib = { bronce: ["#7A1F3D", "#1E3250"], plata: ["#1E3250", "#4F7CAC"], oro: ["#8B1E3F", "#4A1C24"], vino: ["#D2405A", "#4A1C24"], marino: ["#4F7CAC", "#15121C"] }[m[4]];
  var d = when[m[0]], date = d ? +d.split("-")[2] + " " + MES[+d.split("-")[1] - 1] : "hoy";
  return { name: m[0], desc: m[1], cond: m[2], icon: ICON[m[3]], rim: t.rim, face: t.face, ink: t.ink, tierN: t.n, shape: sh[0], inner: sh[1], rib1: rib[0], rib2: rib[1],
    unlocked: un, locked: !un, date: date, pct: Math.min(100, Math.round(100 * cur / m[7])) + "%", prog: Math.min(cur, m[7]) + " de " + m[7], cid: "lgc" + i, cat: m[8], isNew: un && d === GM.today() };
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { cat: "all", sel: -1 }; }
  renderVals() {
    var self = this, st = this.state, X = metrics(), when = GM.get("logros", {});
    var missing = M.filter(function (m) { return (X[m[6]] || 0) >= m[7] && !when[m[0]]; });
    if (missing.length || X.rachaNow > (when._racha || 0)) Promise.resolve().then(function () {
      GM.patch("logros", {}, function (w) { missing.forEach(function (m) { if (!w[m[0]]) w[m[0]] = GM.today(); }); w._racha = Math.max(w._racha || 0, X.rachaNow); });
      if (missing.length) GM.earn(10 * missing.length, 10 * missing.length);
    });
    var all = M.map(function (m, i) { return medal(m, i, X, when); });
    var list = all.map(function (m, i) { return { m: m, i: i }; }).filter(function (x) { return st.cat === "all" || x.m.cat === st.cat; });
    list.sort(function (a, b) { return (b.m.unlocked ? 1 : 0) - (a.m.unlocked ? 1 : 0); });
    var got = all.filter(function (m) { return m.unlocked; }).length, s = st.sel >= 0 ? all[st.sel] : null;
    return {
      got: got, all: all.length, gotPct: Math.round(100 * got / all.length) + "%",
      filters: CATS.map(function (c) { return { t: c[1], cls: st.cat === c[0] ? "is-on" : "", on: function () { self.setState({ cat: c[0] }); } }; }),
      medals: list.map(function (x) { var m = x.m; return Object.assign({}, m, { cls: (m.unlocked ? "" : "is-locked") + (m.isNew ? " is-new" : ""), pick: function () { self.setState({ sel: x.i }); } }); }),
      hasSel: !!s, close: function () { self.setState({ sel: -1 }); },
      sel: s ? Object.assign({}, s, { tier: s.tierN === "Especial" ? "Medalla especial" : "Medalla de " + s.tierN.toLowerCase(), status: s.unlocked ? "Desbloqueada el " + s.date : "Progreso: " + s.prog + " (" + s.pct + ")", style: s.unlocked ? "" : "filter: grayscale(1) opacity(.5)" }) : { name: "", tier: "", desc: "", cond: "", status: "", style: "", icon: "", rim: "", face: "", ink: "", shape: "", inner: "", rib1: "", rib2: "" }
    };
  }
}

;return Component;});
DC.def("Main","\n\n<template sc-if=\"{{needsSetup}}\"><dc-import name=\"Bienvenida\" hint-size=\"100%,800px\"></dc-import></template>\n<template sc-if=\"{{ready}}\">\n<div class=\"gm-shell\">\n\n<!-- ZONA IZQUIERDA: BARRA LATERAL -->\n<aside class=\"gm-side\" aria-label=\"Navegaci\u00f3n principal\">\n  <div style=\"padding: 0 18px 0 6px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Mi portafolio</div>\n  <nav class=\"gm-tabs\" style=\"display: flex; flex-direction: column; gap: 6px; margin-top: 6px\">\n    <button type=\"button\" class=\"gm-tab {{tabPpts}}\" onClick=\"{{goPpts}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #7A1F3D; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"></rect><path d=\"M8 21h8M12 17v4M7 13l3-3 2 2 4-4\"></path></svg>\n      <span style=\"flex: 1\">PPTs</span>\n      <span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{nPpts}}</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab {{tabInfo}}\" onClick=\"{{goInfo}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #B04A63; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"></path><path d=\"M14 3v6h6M8 13h8M8 17h5\"></path></svg>\n      <span style=\"flex: 1\">Infograf\u00edas</span>\n      <span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{nInfo}}</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab {{tabQa}}\" onClick=\"{{goQa}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #B5707E; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"></path><path d=\"M4 19V5M9.5 8.5a2.5 2.5 0 1 1 3.2 2.4c-.5.2-.7.6-.7 1.1M12 14.5v.01\"></path></svg>\n      <span style=\"flex: 1\">Banco de preguntas</span>\n      <span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{nQs}}</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab {{tabRes}}\" onClick=\"{{goRes}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #8B1E3F; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"></path></svg>\n      <span style=\"flex: 1\">Ultra resumen</span>\n      <span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{nRes}}</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab {{tabFlash}}\" onClick=\"{{goFlash}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #1E3250; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"6\" width=\"14\" height=\"14\" rx=\"2\"></rect><path d=\"M7 6V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2\"></path></svg>\n      <span style=\"flex: 1\">Flash cards</span>\n      <span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{nFlash}}</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab {{tabProc}}\" onClick=\"{{goProc}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #9B1D2F; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"></path><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"></path></svg>\n      <span style=\"flex: 1\">Procesos y avisos</span>\n      <template sc-if=\"{{hasUnread}}\"><span style=\"font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #C8283C; color: #FFFFFF\">{{nUnread}}</span></template>\n    </button>\n    <template sc-if=\"{{hasNube}}\">\n    <button type=\"button\" class=\"gm-tab {{tabNube}}\" onClick=\"{{goNube}}\">\n      <span style=\"width: 8px; height: 30px; border-radius: 4px; background: #4F7CAC; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8a4 4 0 0 1 0 8H7z\"></path></svg>\n      <span style=\"flex: 1\">Mi nube</span>\n    </button>\n    </template>\n  </nav>\n  <div class=\"gm-navlabel\" style=\"padding: 0 18px 0 6px; margin-top: 22px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Mi estudio</div>\n  <nav class=\"gm-tabs\" style=\"display: flex; flex-direction: column; gap: 4px; margin-top: 6px\">\n    <button type=\"button\" class=\"gm-tab gm-tab-sm {{tabTools}}\" onClick=\"{{goTools}}\">\n      <span style=\"width: 8px; height: 24px; border-radius: 4px; background: #1E3250; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"></path></svg>\n      <span style=\"flex: 1\">Herramientas de estudio</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab gm-tab-sm {{tabProg}}\" onClick=\"{{goProg}}\">\n      <span style=\"width: 8px; height: 24px; border-radius: 4px; background: #4F7CAC; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"></path></svg>\n      <span style=\"flex: 1\">Mi progreso</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab gm-tab-sm {{tabCal}}\" onClick=\"{{goCal}}\">\n      <span style=\"width: 8px; height: 24px; border-radius: 4px; background: #4F7CAC; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect><path d=\"M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2\"></path></svg>\n      <span style=\"flex: 1\">Calendario</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab gm-tab-sm {{tabLogros}}\" onClick=\"{{goLogros}}\">\n      <span style=\"width: 8px; height: 24px; border-radius: 4px; background: #B8860B; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"14\" r=\"6\"></circle><path d=\"M8.5 9 6 2h4l2 5M15.5 9 18 2h-4l-2 5M12 11.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-1-1.8 1 .35-2L9.1 13.6l2-.3z\"></path></svg>\n      <span style=\"flex: 1\">Logros</span>\n    </button>\n    <button type=\"button\" class=\"gm-tab gm-tab-sm {{tabGames}}\" onClick=\"{{goGames}}\">\n      <span style=\"width: 8px; height: 24px; border-radius: 4px; background: #C8283C; flex-shrink: 0\" aria-hidden=\"true\"></span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"4\"></rect><path d=\"M7 11v3M5.5 12.5h3M15 12h.01M18 13.5h.01\"></path></svg>\n      <span style=\"flex: 1\">Juegos</span>\n      <span style=\"font-size: 11px; padding: 2px 8px; border-radius: 999px; background: {{glBadgeBg}}; color: {{glBadgeFg}}\">{{glBadge}}</span>\n    </button>\n  </nav>\n  <button type=\"button\" class=\"gm-mtile {{tabPet}}\" onClick=\"{{goPet}}\" aria-label=\"Entrar al espacio de Mindi. {{pet.status}}\">\n    <span style=\"width: 64px; height: 64px; flex-shrink: 0; background: radial-gradient(circle at 50% 60%, #2C4468 0%, #1E3250 75%); display: grid; place-items: center; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)\">\n      <dc-import name=\"Mindi\" mood=\"{{pet.mood}}\" head=\"{{pet.head}}\" face=\"{{pet.face}}\" neck=\"{{pet.neck}}\" body=\"{{pet.body}}\" hands=\"{{pet.hands}}\" bag=\"{{pet.bag}}\" size=\"{{ 64 }}\" hint-size=\"64px,64px\"></dc-import>\n    </span>\n    <span style=\"display: flex; flex-direction: column; gap: 5px; flex: 1; min-width: 0; text-align: left\">\n      <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 16px; color: #1E3250\">Mindi</span>\n      <span style=\"font-size: 12px; color: #5A6478\">{{pet.status}}</span>\n      <span style=\"height: 6px; background: #E6EDF6; display: block\"><span style=\"display: block; height: 6px; width: {{pet.satW}}; background: {{pet.satColor}}\"></span></span>\n    </span>\n  </button>\n  <div class=\"gm-sidefoot\" style=\"flex: 1; display: flex; flex-direction: column; justify-content: flex-end; padding-right: 18px; gap: 18px\">\n    <svg width=\"120\" height=\"60\" viewBox=\"0 0 120 60\" fill=\"none\" stroke=\"#D9A3B3\" stroke-width=\"1.2\" aria-hidden=\"true\" class=\"gm-deco\" style=\"align-self: center; opacity: 0.9\"><circle cx=\"20\" cy=\"40\" r=\"3\"></circle><circle cx=\"52\" cy=\"18\" r=\"3\"></circle><circle cx=\"84\" cy=\"36\" r=\"3\"></circle><circle cx=\"106\" cy=\"14\" r=\"2\"></circle><path d=\"M22.5 38.5 49.5 20M54.5 19.5l27 15M86.5 34.5l17.5-18\" stroke-dasharray=\"2 3\"></path></svg>\n    <button type=\"button\" class=\"gm-btn\" onClick=\"{{goHome}}\" aria-label=\"Ir al inicio de GABMIND\" style=\"display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 18px; border: 1px solid #E6D3CE; background: #FFFFFF; text-align: left; min-height: 64px\">\n      <svg width=\"44\" height=\"44\" viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"46\" height=\"46\" rx=\"14\" fill=\"#7A1F3D\"></rect><path d=\"M31.8 16.2A11 11 0 1 0 35 26H28\" stroke=\"#F6ECE8\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><path d=\"M17.5 27.5 20.5 21.5 24 25.5 27.5 21.5\" stroke=\"#C77A8A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><circle cx=\"20.5\" cy=\"21.5\" r=\"1.6\" fill=\"#F6ECE8\"></circle><circle cx=\"24\" cy=\"25.5\" r=\"1.6\" fill=\"#F6ECE8\"></circle><circle cx=\"27.5\" cy=\"21.5\" r=\"1.6\" fill=\"#F6ECE8\"></circle><path d=\"M37 9.5v4M35 11.5h4\" stroke=\"#C77A8A\" stroke-width=\"1.5\" stroke-linecap=\"round\"></path></svg>\n      <span style=\"display: flex; flex-direction: column; gap: 2px\">\n        <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 21px; font-weight: 600; letter-spacing: 0.04em; color: #7A1F3D\">GAB<span style=\"color: #8B1E3F\">MIND</span></span>\n        <span style=\"font-size: 11px; color: #7A5563\">Volver al inicio</span>\n      </span>\n    </button>\n  </div>\n</aside>\n\n<!-- ZONA CENTRAL -->\n<main class=\"gm-main\">\n  <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 26px\">\n    <span style=\"display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: {{saveFg}}; background: {{saveBg}}; border: 1px solid {{saveBd}}; border-radius: 999px; padding: 6px 14px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8a4 4 0 0 1 0 8H7z\"></path><path d=\"m9 13 2 2 4-4\"></path></svg>{{saveLabel}}</span>\n    <div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 8px\">\n      <template sc-if=\"{{procOn}}\"><button type=\"button\" class=\"gm-databtn\" onClick=\"{{goProc}}\" title=\"Ver el panel de procesos\" style=\"background: #F6EAEE; border-color: #D9B3C0; color: #5C1530; max-width: 360px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap\"><span class=\"gm-spin gm-spin-d\" aria-hidden=\"true\"></span> {{procTxt}}</button></template>\n      <template sc-if=\"{{showBell}}\"><button type=\"button\" class=\"gm-databtn\" onClick=\"{{goProc}}\" aria-label=\"Avisos de procesos: {{nUnread}} sin leer\" style=\"position: relative\">\ud83d\udd14 Avisos<template sc-if=\"{{hasUnread}}\"><span style=\"margin-left: 6px; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: #C8283C; color: #FFFFFF; font-size: 12px; display: inline-grid; place-items: center\">{{nUnread}}</span></template></button></template>\n      <button type=\"button\" class=\"gm-databtn\" onClick=\"{{pullNow}}\" title=\"{{pullTitle}}\">\u21bb {{pullLbl}}</button>\n      <button type=\"button\" class=\"gm-databtn\" onClick=\"{{exportData}}\" title=\"Descarga un archivo con todo tu contenido para abrirlo en otro dispositivo o en la versi\u00f3n sin internet\">\u2b07 Copiar mis datos</button>\n      <label class=\"gm-databtn\" style=\"position: relative\" title=\"Abre un archivo de \u00abCopiar mis datos\u00bb\">\u2b06 Cargar mis datos<input type=\"file\" accept=\".json,application/json\" onChange=\"{{importData}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\"></label>\n    </div>\n  </div>\n  <template sc-if=\"{{impAsk}}\">\n    <div role=\"alert\" style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: -12px 0 22px; padding: 12px 16px; border-radius: 14px; background: #F8F1EE; border: 1px solid #E6D3CE; color: #2E1A22; font-size: 14px\">\n      <span style=\"flex: 1 1 260px\">{{impTxt}}</span>\n      <button type=\"button\" class=\"gm-databtn\" style=\"background: #7A1F3D; color: #FFFFFF; border-color: #7A1F3D\" onClick=\"{{impYes}}\">S\u00ed, cargar</button>\n      <button type=\"button\" class=\"gm-databtn\" onClick=\"{{impNo}}\">Cancelar</button>\n    </div>\n  </template>\n\n  <!-- INICIO -->\n  <template sc-if=\"{{isHome}}\">\n    <section style=\"max-width: 1080px\">\n      <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: clamp(34px, 4.2vw, 52px); line-height: 1.08; color: #2E1A22\"><template sc-if=\"{{hasNombre}}\">\u00a1Hola, {{nombre}}! </template><template sc-if=\"{{noNombre}}\">\u00a1Hola! </template>Bienvenida a <span style=\"color: #7A1F3D; font-weight: 600\">GABMIND</span></h1>\n      <p style=\"margin: 12px 0 0; font-size: 19px; color: #6E5560\">{{homeSub}}</p>\n\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; margin-top: 32px\">\n        <button type=\"button\" class=\"gm-card\" onClick=\"{{goPpts}}\" style=\"position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px; text-align: left; min-height: 260px; padding: 28px; border-radius: 26px; border: 0; background: #7A1F3D; color: #FFFFFF\">\n          <svg width=\"150\" height=\"150\" viewBox=\"0 0 150 150\" fill=\"none\" stroke=\"#9E3A5C\" stroke-width=\"1.4\" aria-hidden=\"true\" style=\"position: absolute; right: -30px; top: -30px\"><circle cx=\"75\" cy=\"75\" r=\"40\"></circle><circle cx=\"75\" cy=\"75\" r=\"62\"></circle></svg>\n          <span style=\"width: 64px; height: 64px; border-radius: 20px; background: #F6ECE8; display: grid; place-items: center; position: relative\">\n            <svg width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7A1F3D\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 16V4M7 9l5-5 5 5\"></path><path d=\"M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"></path></svg>\n          </span>\n          <span style=\"font-size: 20px; font-weight: 600; letter-spacing: 0.06em; margin-top: 8px\">SUBIR PPT</span>\n          <span style=\"font-size: 15px; line-height: 1.5; color: #EFE1DC\">Carga tus diapositivas y organiza tu material de estudio</span>\n          <span style=\"margin-top: auto; font-size: 13px; color: #F6ECE8; display: flex; gap: 6px; align-items: center\">PDF \u00b7 PPT \u00b7 PPTX <span aria-hidden=\"true\">\u2192</span></span>\n        </button>\n        <button type=\"button\" class=\"gm-card\" onClick=\"{{goAnalyze}}\" style=\"position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px; text-align: left; min-height: 260px; padding: 28px; border-radius: 26px; border: 0; background: #EFE1DC; color: #5C1530\">\n          <svg width=\"140\" height=\"140\" viewBox=\"0 0 140 140\" fill=\"none\" stroke=\"#EBBACA\" stroke-width=\"1.4\" aria-hidden=\"true\" style=\"position: absolute; right: -24px; top: -20px\"><rect x=\"30\" y=\"20\" width=\"70\" height=\"92\" rx=\"8\"></rect><path d=\"M44 44h42M44 58h42M44 72h28\"></path></svg>\n          <span style=\"width: 64px; height: 64px; border-radius: 20px; background: #FFFFFF; display: grid; place-items: center; position: relative\">\n            <svg width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7A1F3D\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"8\" height=\"10\" rx=\"1.5\"></rect><path d=\"M14 6h3a2 2 0 0 1 2 2v1M17 7l2 2 2-2\"></path><rect x=\"13\" y=\"12\" width=\"8\" height=\"9\" rx=\"1.5\"></rect><path d=\"M15.5 15.5h3M15.5 18h2\"></path></svg>\n          </span>\n          <span style=\"font-size: 20px; font-weight: 600; letter-spacing: 0.06em; margin-top: 8px; color: #7A1F3D\">CONVERTIR A INFOGRAF\u00cdA</span>\n          <span style=\"font-size: 15px; line-height: 1.5\">Transforma tus diapositivas en material de estudio organizado</span>\n          <span style=\"margin-top: auto; font-size: 13px; display: flex; gap: 6px; align-items: center\">Elegir \u00b7 Analizar \u00b7 Generar <span aria-hidden=\"true\">\u2192</span></span>\n        </button>\n        <button type=\"button\" class=\"gm-card\" onClick=\"{{goQa}}\" style=\"position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px; text-align: left; min-height: 260px; padding: 28px; border-radius: 26px; border: 1.5px solid #E3CFC9; background: #FFFFFF; color: #2E1A22\">\n          <svg width=\"130\" height=\"130\" viewBox=\"0 0 130 130\" fill=\"none\" stroke=\"#F3D3DD\" stroke-width=\"1.4\" aria-hidden=\"true\" style=\"position: absolute; right: -16px; top: -16px\"><circle cx=\"65\" cy=\"65\" r=\"34\"></circle><path d=\"M56 56a9 9 0 1 1 12 8.5c-2 .8-3 2.4-3 4.5M65 78v.01\"></path></svg>\n          <span style=\"width: 64px; height: 64px; border-radius: 20px; background: #F8F1EE; border: 1px solid #E6D3CE; display: grid; place-items: center; position: relative\">\n            <svg width=\"32\" height=\"32\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7A1F3D\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5c3-1.3 6.5-1.3 10 1 3.5-2.3 7-2.3 10-1v14c-3-1.3-6.5-1.3-10 1-3.5-2.3-7-2.3-10-1z\"></path><path d=\"M12 6v14\"></path></svg>\n          </span>\n          <span style=\"font-size: 20px; font-weight: 600; letter-spacing: 0.06em; margin-top: 8px; color: #7A1F3D\">BANCO DE PREGUNTAS</span>\n          <span style=\"font-size: 15px; line-height: 1.5; color: #6E5560\">Repasa y comprueba lo que has aprendido</span>\n          <span style=\"margin-top: auto; font-size: 13px; color: #6E5560; display: flex; gap: 6px; align-items: center\">Pregunta \u2192 Respuesta <span aria-hidden=\"true\">\u2192</span></span>\n        </button>\n      </div>\n\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; margin-top: 22px\">\n        <section aria-label=\"Dato del d\u00eda\" style=\"position: relative; overflow: hidden; padding: 20px 22px; border-radius: 22px; background: #1E3250; color: #FFFFFF\">\n          <svg width=\"120\" height=\"120\" viewBox=\"0 0 120 120\" fill=\"none\" stroke=\"#2F4A72\" stroke-width=\"1.4\" aria-hidden=\"true\" style=\"position: absolute; right: -20px; bottom: -24px\"><circle cx=\"60\" cy=\"60\" r=\"30\"></circle><circle cx=\"60\" cy=\"60\" r=\"48\"></circle></svg>\n          <div style=\"display: flex; align-items: center; gap: 8px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #9DB6D6; font-weight: 600\">\n            <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E8C26A\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z\"></path></svg>\n            Dato del d\u00eda \u00b7 {{dato.area}}\n          </div>\n          <p style=\"position: relative; margin: 10px 0 0; font-size: 16px; line-height: 1.55\">{{dato.text}}</p>\n          <div style=\"position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-top: 12px\">\n            <span style=\"font-size: 12px; color: #9DB6D6\">Fuente: {{dato.src}}</span>\n            <button type=\"button\" onClick=\"{{nextDato}}\" style=\"border: 1px solid #4F7CAC; background: transparent; color: #FFFFFF; border-radius: 999px; padding: 6px 14px; font: 500 12px 'Times New Roman', Times, serif; cursor: pointer\">Ver otro dato</button>\n          </div>\n        </section>\n        <section aria-label=\"Tu d\u00eda de estudio\" style=\"padding: 20px 22px; border-radius: 22px; background: #FFFFFF; border: 1px solid #E6D3CE\">\n          <div style=\"font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Hoy en tu plan</div>\n          <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 10px\">\n            <template sc-for=\"{{today}}\" as=\"t\">\n              <button type=\"button\" onClick=\"{{t.go}}\" style=\"display: flex; align-items: center; gap: 10px; border: 0; background: #F8F1EE; border-radius: 12px; padding: 9px 12px; text-align: left; font: 500 14px 'Times New Roman', Times, serif; color: #2E1A22; cursor: pointer\">\n                <span style=\"width: 10px; height: 10px; border-radius: 3px; background: {{t.c}}; flex-shrink: 0\"></span><span style=\"flex: 1\">{{t.t}}</span><span style=\"font-size: 12px; color: #6E5560\">{{t.m}}</span>\n              </button>\n            </template>\n          </div>\n          <button type=\"button\" onClick=\"{{goTools}}\" style=\"margin-top: 12px; border: 0; background: transparent; color: #7A1F3D; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer; padding: 0\">Abrir herramientas de estudio \u2192</button>\n        </section>\n      </div>\n\n      <div style=\"margin-top: 36px; display: flex; align-items: center; gap: 10px\">\n        <h2 style=\"margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Tu actividad</h2>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-top: 14px\">\n        <div style=\"padding: 18px 20px; border-radius: 18px; background: #F8F1EE; display: flex; align-items: baseline; gap: 12px\"><span style=\"font-family: 'Times New Roman', Times, serif; font-size: 36px; color: #7A1F3D\">{{nPpts}}</span><span style=\"font-size: 14px; color: #6E5560\">presentaciones subidas</span></div>\n        <div style=\"padding: 18px 20px; border-radius: 18px; background: #F8F1EE; display: flex; align-items: baseline; gap: 12px\"><span style=\"font-family: 'Times New Roman', Times, serif; font-size: 36px; color: #7A1F3D\">{{nInfo}}</span><span style=\"font-size: 14px; color: #6E5560\">infograf\u00edas generadas</span></div>\n        <div style=\"padding: 18px 20px; border-radius: 18px; background: #F8F1EE; display: flex; align-items: baseline; gap: 12px\"><span style=\"font-family: 'Times New Roman', Times, serif; font-size: 36px; color: #7A1F3D\">{{nQs}}</span><span style=\"font-size: 14px; color: #6E5560\">preguntas guardadas</span></div>\n      </div>\n      <p style=\"margin: 18px 0 0; font-size: 14px; color: #6E5560; display: flex; gap: 8px; align-items: center\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8B1E3F\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z\"></path></svg>Hoy: {{minHoy}} min de estudio y {{pregHoy}} preguntas repasadas \u00b7 Racha: {{racha}} d\u00edas.</p>\n    </section>\n  </template>\n\n  <!-- PESTA\u00d1A 1: PPTs -->\n  <template sc-if=\"{{isPpts}}\">\n    <section style=\"max-width: 1080px\">\n      <div style=\"display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px\">\n        <div>\n          <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 40px; color: #2E1A22\">PPTs</h1>\n          <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Tus diapositivas originales de la academia, cada una vinculada a sus infograf\u00edas y preguntas.</p>\n        </div>\n        <label class=\"gm-btn\" style=\"cursor: pointer; display: inline-flex; align-items: center; gap: 10px; min-height: 50px; padding: 12px 24px; border-radius: 999px; border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; letter-spacing: 0.06em\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 16V4M7 9l5-5 5 5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3\"></path></svg>SUBIR PPT\n        <input type=\"file\" accept=\".pptx,.pdf,.ppt,.txt\" multiple onChange=\"{{onFiles}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\"></label>\n      </div>\n      <div style=\"margin-top: 24px; padding: 22px 24px; border-radius: 22px; background: #FFFFFF; border: 1.5px solid #7A1F3D; box-shadow: 0 8px 24px rgba(122,31,61,.08)\">\n        <div style=\"display: flex; flex-wrap: wrap; gap: 14px; align-items: center; justify-content: space-between\">\n          <div style=\"flex: 1 1 320px\">\n            <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 26px; color: #2E1A22\">Procesar y generar todo</h2>\n            <p style=\"margin: 6px 0 0; font-size: 14px; color: #6E5560; line-height: 1.5\">Sube los PDF de <strong>una clase</strong> (puedes elegir varios). GABMIND los une en el orden de la lista y crea sola: an\u00e1lisis, banco de preguntas (solo las que vienen en tus diapositivas), ultra res\u00famenes, infograf\u00edas, flash cards, mapas mentales y material de repaso.</p>\n          </div>\n          <label class=\"gm-chip\" style=\"position: relative; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600\">+ Elegir PDF<input type=\"file\" accept=\".pdf,application/pdf\" multiple onChange=\"{{pdfAdd}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\"></label>\n        </div>\n        <template sc-if=\"{{pdfHas}}\">\n          <ol style=\"list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px\">\n            <template sc-for=\"{{pdfList}}\" as=\"f\">\n              <li style=\"display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px; background: #F8F1EE; font-size: 14px\">\n                <span style=\"width: 28px; height: 28px; border-radius: 999px; background: #7A1F3D; color: #FFFFFF; display: grid; place-items: center; font-size: 13px; flex-shrink: 0\">{{f.n}}</span>\n                <span style=\"flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap\">{{f.name}}</span>\n                <span style=\"font-size: 12px; color: #8A5566\">{{f.size}}</span>\n                <button type=\"button\" class=\"gm-mini\" onClick=\"{{f.up}}\" aria-label=\"Subir de posici\u00f3n {{f.name}}\">\u2191</button>\n                <button type=\"button\" class=\"gm-mini\" onClick=\"{{f.down}}\" aria-label=\"Bajar de posici\u00f3n {{f.name}}\">\u2193</button>\n                <button type=\"button\" class=\"gm-mini\" onClick=\"{{f.del}}\" aria-label=\"Quitar {{f.name}}\" style=\"color: #9B2C4A\">\u2715</button>\n              </li>\n            </template>\n          </ol>\n          <input class=\"gm-nq\" value=\"{{pdfNombre}}\" onInput=\"{{setPdfNombre}}\" placeholder=\"{{pdfPh}}\" aria-label=\"Nombre de la clase\" style=\"margin-top: 12px\">\n          <div style=\"display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 14px\">\n            <button type=\"button\" class=\"gm-btn\" onClick=\"{{pdfGo}}\" style=\"min-height: 52px; padding: 12px 28px; border-radius: 999px; border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; font-size: 15px; cursor: pointer\">\u25b6 Procesar y generar todo</button>\n            <span style=\"flex: 1 1 260px; font-size: 13px; color: #6E5560; line-height: 1.5\">Mientras se leen los PDF (unos minutos) no cierres GABMIND; puedes ir a cualquier otra secci\u00f3n. Despu\u00e9s, si la cierras, el proceso sigue desde donde qued\u00f3 cuando la vuelvas a abrir.</span>\n          </div>\n        </template>\n      </div>\n      <label class=\"gm-btn\" onDragOver=\"{{onDragOver}}\" onDrop=\"{{onDrop}}\" style=\"cursor: pointer; box-sizing: border-box; width: 100%; margin-top: 24px; padding: 28px; border-radius: 22px; border: 1.5px dashed #DFA9B9; background: #F8F1EE; display: flex; flex-direction: column; align-items: center; gap: 8px; color: #5C1530\">\n        <svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8B1E3F\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8a4 4 0 0 1 0 8h-1\"></path><path d=\"M12 12v8M9 15l3-3 3 3\"></path></svg>\n        <span style=\"font-weight: 600\">Arrastra aqu\u00ed tus archivos o toca para elegirlos</span>\n        <span style=\"font-size: 13px; color: #6E5560\">Formatos aceptados: PPTX y PDF (los .ppt antiguos gu\u00e1rdalos antes como .pptx)</span><input type=\"file\" accept=\".pptx,.pdf,.ppt,.txt\" multiple onChange=\"{{onFiles}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\"></label>\n      <template sc-if=\"{{upBusy}}\"><div role=\"status\" style=\"margin-top: 14px; padding: 14px 16px; border-radius: 16px; background: #EFE1DC; color: #5C1530; font-size: 14px\"><strong>{{upName}}</strong> \u00b7 {{upStep}}</div></template>\n      <template sc-if=\"{{hasUpErr}}\"><div role=\"alert\" style=\"margin-top: 14px; padding: 14px 16px; border-radius: 16px; background: #FFF6E9; color: #6B4210; font-size: 14px; display: flex; gap: 12px; align-items: flex-start; justify-content: space-between\"><span><strong>{{upName}}:</strong> {{upErr}}</span><button type=\"button\" class=\"gm-chip\" onClick=\"{{clearUpErr}}\">Entendido</button></div></template>\n      <div style=\"display: flex; align-items: center; gap: 10px; margin-top: 30px\">\n        <h2 style=\"margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Presentaciones cargadas</h2>\n      </div>\n      <div style=\"display: flex; flex-direction: column; gap: 12px; margin-top: 14px\">\n        <template sc-if=\"{{noPpts}}\"><div style=\"padding: 28px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">Todav\u00eda no subiste ninguna presentaci\u00f3n. Empieza con la que vas a estudiar esta semana.</div></template>\n        <template sc-for=\"{{ppts}}\" as=\"p\">\n          <article style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 16px; padding: 18px 20px; border-radius: 20px; border: 1px solid #E6D3CE; background: #FFFFFF\">\n            <span style=\"width: 54px; height: 64px; border-radius: 10px; background: #EFE1DC; color: #7A1F3D; font-size: 12px; font-weight: 600; display: grid; place-items: center; flex-shrink: 0\">{{p.type}}</span>\n            <div style=\"flex: 1 1 260px; min-width: 0\">\n              <template sc-if=\"{{p.notRen}}\"><div style=\"display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap\"><span style=\"font-weight: 600; font-size: 16px\">{{p.name}}</span><button type=\"button\" onClick=\"{{p.startRen}}\" style=\"border: 0; background: transparent; color: #7A1F3D; font: 13px 'Times New Roman', Times, serif; text-decoration: underline; cursor: pointer; padding: 0\">Cambiar nombre</button></div></template>\n              <template sc-if=\"{{p.ren}}\"><div style=\"display: flex; gap: 8px; flex-wrap: wrap\"><input class=\"gm-nq\" value=\"{{p.renVal}}\" onInput=\"{{p.setRen}}\" onKeyDown=\"{{p.renKey}}\" aria-label=\"Nuevo nombre\" style=\"flex: 1 1 200px\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{p.saveRen}}\">Guardar</button><button type=\"button\" class=\"gm-chip\" onClick=\"{{p.cancelRen}}\">Cancelar</button></div></template>\n              <div style=\"font-size: 13px; color: #6E5560; margin-top: 4px\">Subido el {{p.date}} \u00b7 {{p.slides}} diapositivas{{p.imgLine}}</div>\n              <template sc-if=\"{{p.gone}}\"><div style=\"margin-top: 6px; font-size: 13px; color: #2F6B3A\">Archivo original eliminado el {{p.goneDate}} \u00b7 tus materiales se conservan</div></template>\n              <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px\">\n                <span style=\"font-size: 12px; padding: 4px 10px; border-radius: 999px; background: #F8F1EE; color: #5C1530\">{{p.nTopics}} infograf\u00edas</span>\n                <span style=\"font-size: 12px; padding: 4px 10px; border-radius: 999px; background: #F8F1EE; color: #5C1530\">{{p.nQs}} preguntas</span>\n              </div>\n            </div>\n            <div style=\"display: flex; flex-wrap: wrap; gap: 8px\">\n              <template sc-if=\"{{p.has}}\">\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{p.open}}\">{{p.openLabel}}</button>\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{p.analyze}}\">Analizar</button>\n              <template sc-if=\"{{p.notAsking}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{p.del}}\" aria-label=\"Eliminar el archivo original de {{p.name}}\" style=\"color: #9B2C4A\">Eliminar archivo</button></template>\n              <template sc-if=\"{{p.asking}}\"><span style=\"font-size: 13px; color: #9B2C4A; align-self: center; max-width: 340px\">\u00bfEliminar el archivo original? Se conservan sus infograf\u00edas, ultra res\u00famenes, flash cards, preguntas y mapas.</span><button type=\"button\" class=\"gm-chip\" onClick=\"{{p.confirmDel}}\" style=\"background: #9B2C4A; color: #FFFFFF; border-color: #9B2C4A\">S\u00ed, eliminar archivo</button><button type=\"button\" class=\"gm-chip\" onClick=\"{{p.cancelDel}}\">No</button></template>\n              </template>\n            </div>\n            <template sc-if=\"{{p.viewing}}\">\n              <div style=\"flex-basis: 100%; max-height: 420px; overflow: auto; display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 14px; background: #F8F1EE\">\n                <template sc-for=\"{{p.slideList}}\" as=\"sl\"><div style=\"padding: 10px 12px; border-radius: 10px; background: #FFFFFF; font-size: 14px; line-height: 1.5; white-space: pre-wrap\"><strong style=\"color: #7A1F3D\">Diapositiva {{sl.n}}</strong>\n{{sl.t}}<template sc-if=\"{{sl.hasImg}}\"><span style=\"display: block; margin-top: 6px; padding: 6px 10px; border-radius: 8px; background: {{sl.imgBg}}; color: {{sl.imgFg}}; font-size: 12.5px; white-space: normal\">{{sl.img}}</span></template></div></template>\n              </div>\n            </template>\n          </article>\n        </template>\n      </div>\n    </section>\n  </template>\n\n  <!-- PROCESOS -->\n  <template sc-if=\"{{isProc}}\">\n    <section style=\"max-width: 960px\">\n      <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 40px; color: #2E1A22\">Procesos</h1>\n      <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Cada clase que mandas con \u00abProcesar y generar todo\u00bb, etapa por etapa.</p>\n      <div style=\"margin-top: 18px; padding: 16px 18px; border-radius: 18px; background: #EEF2F8; border: 1px solid #C9D4E5; color: #1E3250; display: flex; flex-wrap: wrap; gap: 12px; align-items: center\">\n        <span style=\"font-size: 22px\" aria-hidden=\"true\">\ud83d\udcf1</span>\n        <div style=\"flex: 1 1 280px\"><strong style=\"display: block; font-size: 15px\">Avisos en el celular y la tablet</strong><span style=\"display: block; font-size: 13px; line-height: 1.5; margin-top: 3px\">{{pushTxt}}</span></div>\n        <template sc-if=\"{{pushCanOn}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{pushOn}}\" style=\"background: #1E3250; border-color: #1E3250\">Activar en este dispositivo</button></template>\n        <template sc-if=\"{{pushIsOn}}\"><button type=\"button\" class=\"gm-mini\" onClick=\"{{pushTest}}\">Probar</button><button type=\"button\" class=\"gm-mini\" onClick=\"{{pushOff}}\">Desactivar aqu\u00ed</button></template>\n      </div>\n      <template sc-if=\"{{hasAvisos}}\">\n        <div style=\"margin-top: 22px; display: flex; flex-direction: column; gap: 10px\">\n          <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 10px\"><h2 style=\"margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Avisos</h2><template sc-if=\"{{hasUnread}}\"><button type=\"button\" class=\"gm-mini\" onClick=\"{{leerTodo}}\">Marcar todo como le\u00eddo</button></template></div>\n          <template sc-for=\"{{avisosL}}\" as=\"a\">\n            <button type=\"button\" onClick=\"{{a.go}}\" style=\"text-align: left; display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: 16px; border: 1px solid {{a.bd}}; background: {{a.bg}}; color: #2E1A22; cursor: pointer; font: inherit\">\n              <span style=\"font-size: 20px; line-height: 1\">{{a.ico}}</span>\n              <span style=\"flex: 1\"><strong style=\"display: block; font-size: 15px\">{{a.titulo}}</strong><span style=\"display: block; font-size: 13px; color: #5A4650; margin-top: 4px; line-height: 1.5\">{{a.texto}}</span><span style=\"display: block; font-size: 12px; color: #8A5566; margin-top: 4px\">{{a.fecha}}{{a.nuevo}}</span></span>\n            </button>\n          </template>\n        </div>\n      </template>\n      <template sc-if=\"{{procNone}}\"><div style=\"margin-top: 24px; padding: 28px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">Todav\u00eda no procesaste ninguna clase. Ve a <button type=\"button\" class=\"gm-mini\" onClick=\"{{goPpts}}\">PPTs</button> y usa \u00abProcesar y generar todo\u00bb.</div></template>\n      <div style=\"display: flex; flex-direction: column; gap: 16px; margin-top: 22px\">\n        <template sc-for=\"{{procs}}\" as=\"j\">\n          <article id=\"{{j.anchor}}\" style=\"padding: 20px 22px; border-radius: 22px; border: {{j.border}}; background: #FFFFFF\">\n            <div style=\"display: flex; flex-wrap: wrap; gap: 10px; align-items: baseline; justify-content: space-between\">\n              <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 24px; color: #2E1A22\">{{j.nombre}}</h2>\n              <span style=\"font-size: 13px; padding: 4px 12px; border-radius: 999px; background: {{j.estBg}}; color: {{j.estFg}}; font-weight: 600\">{{j.estado}}</span>\n            </div>\n            <div style=\"font-size: 13px; color: #6E5560; margin-top: 4px\">{{j.fecha}} \u00b7 {{j.archivos}}</div>\n            <ol style=\"list-style: none; margin: 16px 0 0; padding: 0; display: flex; flex-direction: column; gap: 2px\">\n              <template sc-for=\"{{j.etapas}}\" as=\"e\">\n                <li style=\"display: flex; gap: 12px; align-items: flex-start; padding: 8px 0; border-bottom: 1px solid #F1E6E2\">\n                  <span aria-hidden=\"true\" style=\"width: 26px; height: 26px; border-radius: 999px; background: {{e.bg}}; color: {{e.fg}}; display: grid; place-items: center; font-size: 13px; flex-shrink: 0; font-weight: 700\">{{e.ico}}</span>\n                  <span style=\"flex: 1; min-width: 0\"><span style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline\"><span style=\"font-size: 15px; color: #2E1A22\">{{e.label}}</span><span style=\"font-size: 12px; color: {{e.tc}}; font-weight: 600\">{{e.estado}}</span></span><template sc-if=\"{{e.hasMsg}}\"><span style=\"display: block; font-size: 13px; color: {{e.mc}}; margin-top: 3px; line-height: 1.45; overflow-wrap: anywhere\">{{e.msg}}</span></template></span>\n                </li>\n              </template>\n            </ol>\n            <template sc-if=\"{{j.otro}}\"><div style=\"margin-top: 12px; padding: 10px 12px; border-radius: 12px; background: #EEF2F8; color: #1E3250; font-size: 13px; line-height: 1.5\">{{j.otroTxt}}</div></template>\n            <template sc-if=\"{{j.hasFalta}}\"><div style=\"margin-top: 12px; padding: 10px 12px; border-radius: 12px; background: #FFF6E9; color: #6B4210; font-size: 13px; line-height: 1.5\">{{j.faltaTxt}}</div></template>\n            <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px\">\n              <template sc-if=\"{{j.canPause}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{j.pausar}}\">\u23f8 Pausar</button></template>\n              <template sc-if=\"{{j.paused}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{j.continuar}}\">\u25b6 Continuar</button></template>\n              <template sc-if=\"{{j.canCancel}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{j.cancelar}}\" style=\"color: #9B2C4A\">\u2715 Cancelar</button></template>\n              <template sc-if=\"{{j.canRetry}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{j.retry}}\">{{j.retryLbl}}</button></template>\n              <template sc-if=\"{{j.canAhora}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{j.traer}}\">\u25b6 Continuar ahora</button></template>\n              <template sc-if=\"{{j.canTraer}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{j.traer}}\">Seguir en este dispositivo</button></template>\n              <template sc-if=\"{{j.hasDeck}}\">\n                <button type=\"button\" class=\"gm-chip\" onClick=\"{{j.goRes}}\">Ultra resumen y repaso</button>\n                <button type=\"button\" class=\"gm-chip\" onClick=\"{{j.goInfo}}\">Infograf\u00edas</button>\n                <button type=\"button\" class=\"gm-chip\" onClick=\"{{j.goFlash}}\">Flash cards</button>\n                <button type=\"button\" class=\"gm-chip\" onClick=\"{{j.goQa}}\">Banco de preguntas</button>\n                <button type=\"button\" class=\"gm-chip\" onClick=\"{{j.goMapas}}\">Mapas mentales</button>\n              </template>\n              <template sc-if=\"{{j.canQuitar}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{j.quitar}}\" style=\"color: #9B2C4A\" title=\"Solo lo quita de esta lista; tus materiales se quedan\">Quitar del panel</button></template>\n            </div>\n          </article>\n        </template>\n      </div>\n    </section>\n  </template>\n\n  <!-- PESTA\u00d1A 2: INFOGRAF\u00cdAS -->\n  <template sc-if=\"{{showInfoList}}\">\n    <section style=\"max-width: 1080px\">\n      <div style=\"display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px\">\n        <div>\n          <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 40px; color: #2E1A22\">Infograf\u00edas</h1>\n          <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Documentos A4 de estudio, organizados por presentaci\u00f3n original y por tema.</p>\n        </div>\n        <button type=\"button\" class=\"gm-btn\" onClick=\"{{goAnalyze}}\" style=\"display: inline-flex; align-items: center; gap: 10px; min-height: 50px; padding: 12px 22px; border-radius: 999px; border: 1.5px solid #7A1F3D; background: #FFFFFF; color: #7A1F3D; font-weight: 600\">+ Convertir una presentaci\u00f3n</button>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px\">\n        <template sc-for=\"{{infoChips}}\" as=\"c\">\n          <button type=\"button\" class=\"gm-chip {{c.cls}}\" onClick=\"{{c.pick}}\">{{c.label}}</button>\n        </template>\n      </div>\n      <template sc-if=\"{{hasCortadas}}\">\n        <div role=\"status\" style=\"margin-top: 18px; padding: 14px 16px; border-radius: 16px; background: #FFF6E9; border: 1px solid #E8C98E; color: #6B4210; font-size: 14px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center\">\n          <span style=\"flex: 1 1 280px\">{{cortadasTxt}}</span>\n          <template sc-if=\"{{cortAskNo}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{cortAsk}}\">Rehacerlas completas</button></template>\n          <template sc-if=\"{{cortAsking}}\"><span style=\"flex: 1 1 100%\">Se vuelven a crear esas {{nCortadas}} infograf\u00edas con frases completas (el resto no se toca). \u00bfSigo?</span><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{cortGo}}\">S\u00ed, rehacer</button><button type=\"button\" class=\"gm-chip\" onClick=\"{{cortNo}}\">No</button></template>\n        </div>\n      </template>\n      <template sc-if=\"{{noInfos}}\"><div style=\"margin-top: 24px; padding: 28px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">A\u00fan no tienes infograf\u00edas. Sube una presentaci\u00f3n y usa \u00abConvertir a infograf\u00eda\u00bb.</div></template>\n      <template sc-for=\"{{catGroups}}\" as=\"cg\">\n      <section style=\"margin-top: 30px\">\n      <template sc-if=\"{{cg.many}}\">\n        <div style=\"display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px\">\n          <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-size: 28px; font-weight: 400; color: #2E1A22\">{{cg.name}}</h2>\n          <span style=\"font-size: 13px; padding: 3px 10px; border-radius: 999px; background: #EFE1DC; color: #5C1530\">{{cg.count}}</span>\n        </div>\n      </template>\n      <template sc-for=\"{{cg.subs}}\" as=\"g\">\n        <div style=\"margin-top: 18px\">\n          <div style=\"display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px; padding-bottom: 10px; border-bottom: 1px solid #E6D3CE\">\n            <h3 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-size: 22px; font-weight: 400; color: #7A1F3D\">{{g.name}}</h3>\n            <span style=\"font-size: 13px; color: #6E5560\">Presentaci\u00f3n subida el {{g.date}}</span>\n          </div>\n          <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; margin-top: 16px\">\n            <template sc-for=\"{{g.items}}\" as=\"it\">\n              <article style=\"border-radius: 20px; border: 1px solid #E6D3CE; background: #FFFFFF; padding: 16px; display: flex; flex-direction: column; gap: 12px\">\n                <div aria-hidden=\"true\" style=\"height: 128px; border-radius: 12px; background: #F8F1EE; display: grid; place-items: center\">\n                  <div style=\"width: 84px; height: 112px; background: #FFFFFF; border-radius: 4px; box-shadow: 0 4px 12px rgba(122,31,61,.12); padding: 9px; display: flex; flex-direction: column; gap: 5px\">\n                    <div style=\"height: 6px; width: 70%; background: #7A1F3D; border-radius: 2px\"></div>\n                    <div style=\"height: 3px; width: 90%; background: #B5707E; border-radius: 2px\"></div>\n                    <div style=\"height: 18px; background: #EFE1DC; border-radius: 3px\"></div>\n                    <div style=\"height: 3px; width: 80%; background: #B5707E; border-radius: 2px\"></div>\n                    <div style=\"height: 3px; width: 60%; background: #B5707E; border-radius: 2px\"></div>\n                    <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px\"><div style=\"height: 14px; border: 1px solid #B5707E; border-radius: 2px\"></div><div style=\"height: 14px; border: 1px solid #B5707E; border-radius: 2px\"></div></div>\n                  </div>\n                </div>\n                <div>\n                  <div style=\"font-weight: 600; font-size: 16px\">{{it.title}}</div>\n                  <div style=\"font-size: 13px; color: #6E5560; margin-top: 4px\">{{it.sub}}</div>\n                </div>\n                <div style=\"display: flex; flex-wrap: wrap; gap: 6px\">\n                  <button type=\"button\" class=\"gm-chip\" onClick=\"{{it.view}}\" style=\"background: #7A1F3D; color: #FFFFFF; border-color: #7A1F3D\">Ver</button>\n                  <template sc-if=\"{{it.canRegen}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{it.regen}}\">Regenerar</button></template>\n                  <button type=\"button\" class=\"gm-chip\" onClick=\"{{it.domToggle}}\" aria-pressed=\"{{it.domAttr}}\" title=\"{{it.domTitle}}\" style=\"background: {{it.domBg}}; color: {{it.domFg}}; border-color: {{it.domBd}}\">{{it.domLbl}}</button>\n                  <template sc-if=\"{{it.notAsk}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{it.ask}}\" aria-label=\"Eliminar la infograf\u00eda {{it.title}}\" style=\"color: #9B2C4A\">Eliminar</button></template>\n                </div>\n                <template sc-if=\"{{it.asking}}\">\n                  <div role=\"alert\" style=\"display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding: 10px; border-radius: 12px; background: #FBECEE; color: #5C1530; font-size: 13px\">\n                    <span style=\"flex: 1 1 100%\">\u00bfEliminar solo esta infograf\u00eda? Lo dem\u00e1s no se toca.</span>\n                    <button type=\"button\" class=\"gm-chip\" onClick=\"{{it.del}}\" style=\"background: #9B2C4A; color: #FFFFFF; border-color: #9B2C4A\">S\u00ed, eliminar</button>\n                    <button type=\"button\" class=\"gm-chip\" onClick=\"{{it.cancel}}\">No</button>\n                  </div>\n                </template>\n              </article>\n            </template>\n          </div>\n        </div>\n      </template>\n      </section>\n      </template>\n    </section>\n  </template>\n\n  <!-- VISTA PREVIA A4 -->\n  <template sc-if=\"{{hasPreview}}\">\n    <section style=\"max-width: 1080px\">\n      <button type=\"button\" class=\"gm-chip\" onClick=\"{{closePreview}}\">\u2190 Volver a Infograf\u00edas</button>\n      <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px\">\n        <div>\n          <div style=\"font-size: 13px; color: #6E5560\">De: {{pv.source}} \u00b7 {{pv.meta}}</div>\n          <h1 style=\"margin: 4px 0 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 32px\">{{pv.title}}</h1>\n        </div>\n        <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n          <button type=\"button\" class=\"gm-chip\" onClick=\"{{pv.del}}\" style=\"color: #9B2C4A\">Eliminar</button>\n          <template sc-if=\"{{pv.canRegen}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{pv.regen}}\">Volver a generar</button></template>\n        </div>\n      </div>\n      <div style=\"margin-top: 18px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px\">\n        <span style=\"font-size: 13px; color: #6E5560; margin-right: 4px\">Estilo:</span>\n        <template sc-for=\"{{pv.styles}}\" as=\"e\">\n          <button type=\"button\" class=\"gm-chip\" onClick=\"{{e.pick}}\" aria-pressed=\"{{e.on}}\" style=\"background: {{e.bg}}; color: {{e.fg}}; border-color: {{e.bd}}\">{{e.label}}</button>\n        </template>\n      </div>\n      <div style=\"margin-top: 14px; display: flex; flex-wrap: wrap; gap: 22px; align-items: flex-start\">\n        <div style=\"padding: clamp(10px, 3vw, 30px); border-radius: 24px; background: #F4E6E0; display: flex; justify-content: center; flex: 2 1 420px; min-width: 0; box-sizing: border-box\">\n          <div style=\"width: 100%; max-width: 620px; box-shadow: 0 12px 36px rgba(74,28,36,.22); border-radius: 4px; overflow: hidden; background: #FFFFFF\">\n            <dc-import name=\"Infografia\" estilo=\"{{pv.style}}\" data=\"{{pv.data}}\" hint-size=\"100%,877px\"></dc-import>\n          </div>\n        </div>\n        <aside style=\"flex: 1 1 260px; box-sizing: border-box; padding: 20px; border-radius: 20px; background: #FFFFFF; border: 1px solid #EAD3D9; font-size: 14px; line-height: 1.5\">\n          <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 20px; color: #7A1F3D\">C\u00f3mo elige GABMIND el estilo</div>\n          <p style=\"margin: 8px 0 0; color: #5C4650\">{{pv.why}}</p>\n          <div style=\"margin-top: 14px; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Reglas de cada hoja</div>\n          <ul style=\"margin: 6px 0 0; padding-left: 18px; color: #3B2A30\">\n            <li>Una hoja A4, un tema: si no cabe, se divide en p\u00e1ginas.</li>\n            <li>Lo m\u00e1s preguntable va grande: a\u00f1os, cifras, clasificaciones.</li>\n            <li>Un truco o mnemotecnia por hoja para repasar r\u00e1pido.</li>\n            <li>Solo datos de tus diapositivas; nada inventado.</li>\n          </ul>\n          <div style=\"margin-top: 14px; padding: 10px 12px; border-radius: 12px; background: #F6ECE8; color: #7A1F3D; font-size: 13px\">{{pv.chosen}} Puedes verla en los otros estilos con los botones de arriba.</div>\n        </aside>\n      </div>\n    </section>\n  </template>\n\n  <!-- FLUJO: CONVERTIR A INFOGRAF\u00cdA -->\n  <template sc-if=\"{{isAnalyze}}\">\n    <section style=\"max-width: 1080px\">\n      <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px\">Convertir a infograf\u00eda</h1>\n      <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Nada se genera solo: t\u00fa eliges, revisas el an\u00e1lisis y decides cu\u00e1ndo generar.</p>\n      <ol style=\"list-style: none; padding: 0; margin: 22px 0 0; display: flex; flex-wrap: wrap; gap: 8px\">\n        <template sc-for=\"{{steps}}\" as=\"s\">\n          <li style=\"display: flex; align-items: center; gap: 8px; padding: 8px 14px 8px 8px; border-radius: 999px; background: {{s.bg}}; color: {{s.fg}}; font-size: 14px\"><span style=\"width: 26px; height: 26px; border-radius: 999px; display: grid; place-items: center; background: {{s.dot}}; color: {{s.dotFg}}; font-size: 12px; font-weight: 600\">{{s.n}}</span>{{s.label}}</li>\n        </template>\n      </ol>\n\n      <template sc-if=\"{{busy}}\"><div role=\"status\" style=\"margin-top: 18px; padding: 16px 18px; border-radius: 16px; background: #1E3250; color: #FFFFFF; font-size: 15px; display: flex; gap: 12px; align-items: center\"><span class=\"gm-spin\" aria-hidden=\"true\"></span>{{busyText}}</div></template>\n      <template sc-if=\"{{hasErr}}\"><div role=\"alert\" style=\"margin-top: 18px; padding: 14px 16px; border-radius: 16px; background: #FFF6E9; color: #6B4210; font-size: 14px; display: flex; gap: 12px; align-items: flex-start; justify-content: space-between\"><span>{{errText}}</span><button type=\"button\" class=\"gm-chip\" onClick=\"{{clearErr}}\">Cerrar</button></div></template>\n      <template sc-if=\"{{isStep1}}\">\n        <template sc-if=\"{{noDecksToAnalyze}}\"><div style=\"margin-top: 22px; padding: 24px; border-radius: 20px; background: #F8F1EE; color: #6E5560; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between\"><span>Primero sube una presentaci\u00f3n en PPTs.</span><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{goPpts}}\">Ir a PPTs</button></div></template>\n        <h2 style=\"margin: 28px 0 12px; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">1 \u00b7 Elige una presentaci\u00f3n</h2>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px\">\n          <template sc-for=\"{{anChoices}}\" as=\"c\">\n            <button type=\"button\" class=\"gm-pick {{c.cls}}\" onClick=\"{{c.pick}}\" style=\"text-align: left; padding: 18px; border-radius: 18px; display: flex; flex-direction: column; gap: 6px; min-height: 96px\">\n              <span style=\"font-weight: 600\">{{c.name}}</span>\n              <span style=\"font-size: 13px; color: #6E5560\">{{c.slides}} diapositivas \u00b7 {{c.date}}</span>\n            </button>\n          </template>\n        </div>\n        <button type=\"button\" class=\"gm-btn\" onClick=\"{{runAnalysis}}\" style=\"margin-top: 22px; min-height: 52px; padding: 12px 28px; border-radius: 999px; border: 0; background: {{runBg}}; color: #FFFFFF; font-weight: 600; letter-spacing: 0.06em\" disabled=\"{{busy}}\">{{runLabel}}</button>\n      </template>\n\n      <template sc-if=\"{{isStep2}}\">\n        <div style=\"margin-top: 26px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px\">\n          <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 26px; color: #7A1F3D\">Informe del an\u00e1lisis</h2>\n          <button type=\"button\" class=\"gm-chip\" onClick=\"{{reanalyze}}\">Volver a analizar</button>\n        </div>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 16px\">\n          <div style=\"padding: 14px 16px; border-radius: 16px; background: #F8F1EE; grid-column: span 2\"><div style=\"font-size: 12px; color: #6E5560\">Presentaci\u00f3n</div><div style=\"font-weight: 600; margin-top: 4px\">{{an.name}}</div></div>\n          <div style=\"padding: 14px 16px; border-radius: 16px; background: #F8F1EE\"><div style=\"font-size: 12px; color: #6E5560\">Diapositivas</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{an.slides}}</div></div>\n          <div style=\"padding: 14px 16px; border-radius: 16px; background: #F8F1EE\"><div style=\"font-size: 12px; color: #6E5560\">Temas</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{an.nTopics}}</div></div>\n          <div style=\"padding: 14px 16px; border-radius: 16px; background: #F8F1EE\"><div style=\"font-size: 12px; color: #6E5560\">Subtemas</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{an.nSubs}}</div></div>\n          <div style=\"padding: 14px 16px; border-radius: 16px; background: #F8F1EE\"><div style=\"font-size: 12px; color: #6E5560\">Hojas ya creadas</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 26px; color: #7A1F3D\">{{an.nInfos}}</div></div>\n        </div>\n\n        <h3 style=\"margin: 24px 0 10px; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Organizaci\u00f3n de temas (rev\u00edsala antes de generar)</h3>\n        <div style=\"display: flex; flex-direction: column; gap: 10px\">\n          <template sc-for=\"{{an.topics}}\" as=\"t\">\n            <div style=\"padding: 14px 16px; border-radius: 16px; border: 1px solid #E6D3CE\">\n              <div style=\"font-weight: 600; color: #5C1530\">Tema {{t.n}}: {{t.title}} <span style=\"font-weight: 400; font-size: 13px; color: #6E5560\">\u00b7 {{t.range}}</span></div>\n              <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px\">\n                <template sc-for=\"{{t.subs}}\" as=\"s\"><span style=\"font-size: 12px; padding: 4px 10px; border-radius: 999px; background: #F8F1EE; color: #5C1530\">{{s.t}}</span></template>\n              </div>\n            </div>\n          </template>\n        </div>\n\n        <template sc-if=\"{{an.hasWarn}}\"><div style=\"margin-top: 16px; padding: 14px 16px; border-radius: 16px; background: #FFF6E9; color: #6B4210; font-size: 14px; display: flex; gap: 10px\">\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink: 0\"><path d=\"M12 3 2 20h20zM12 10v4M12 17v.01\"></path></svg>\n          <span><strong>Advertencia:</strong> {{an.warning}} GABMIND te avisar\u00e1 siempre que no pueda leer una diapositiva, en lugar de fingir que la proces\u00f3.</span>\n        </div></template>\n\n        <div style=\"margin-top: 18px; padding: 20px; border-radius: 20px; background: #EFE1DC\">\n          <p style=\"margin: 0; font-size: 15px; line-height: 1.55; color: #5C1530\">Tu presentaci\u00f3n contiene <strong>{{an.nTopics}} temas principales</strong> y <strong>{{an.nSubs}} subtemas</strong>. Recomendamos <strong>{{an.rec}} {{an.recWord}}</strong>: como cada hoja es muy resumida, GABMIND junta temas vecinos en una misma hoja. Las diapositivas que son preguntas no entran en las hojas ni en los ultra res\u00famenes; van solo a tu banco de preguntas.</p>\n          <div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 16px\">\n            <span style=\"font-size: 14px; color: #5C1530\">P\u00e1ginas:</span>\n            <div style=\"display: flex; align-items: center; background: #FFFFFF; border-radius: 999px; padding: 4px\">\n              <button type=\"button\" class=\"gm-btn\" onClick=\"{{decPages}}\" aria-label=\"Reducir p\u00e1ginas\" style=\"width: 44px; height: 44px; border-radius: 999px; border: 0; background: #F8F1EE; font-size: 20px; color: #7A1F3D\">\u2212</button>\n              <span style=\"min-width: 56px; text-align: center; font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #7A1F3D\">{{pages}}</span>\n              <button type=\"button\" class=\"gm-btn\" onClick=\"{{incPages}}\" aria-label=\"Aumentar p\u00e1ginas\" style=\"width: 44px; height: 44px; border-radius: 999px; border: 0; background: #F8F1EE; font-size: 20px; color: #7A1F3D\">+</button>\n            </div>\n            <button type=\"button\" class=\"gm-chip\" onClick=\"{{resetPages}}\">Aceptar recomendaci\u00f3n ({{an.rec}})</button>\n          </div>\n          <template sc-if=\"{{pagesLow}}\"><p style=\"margin: 12px 0 0; font-size: 14px; color: #6B4210\">Con menos hojas, cada una resume m\u00e1s temas y queda m\u00e1s condensada.</p></template>\n        </div>\n        <div style=\"display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px\">\n          <button type=\"button\" class=\"gm-btn\" onClick=\"{{generate}}\" style=\"min-height: 52px; padding: 12px 28px; border-radius: 999px; border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600; letter-spacing: 0.06em\" disabled=\"{{busy}}\">{{genLabel}}</button>\n          <button type=\"button\" class=\"gm-chip\" onClick=\"{{backStep1}}\" style=\"min-height: 52px\">Elegir otra presentaci\u00f3n</button>\n        </div>\n      </template>\n    </section>\n  </template>\n\n  <!-- PESTA\u00d1A 3: BANCO DE PREGUNTAS -->\n  <template sc-if=\"{{isNube}}\">\n    <section style=\"max-width: 1080px\"><dc-import name=\"Nube\" hint-size=\"100%,900px\"></dc-import></section>\n  </template>\n  <template sc-if=\"{{isFlash}}\">\n    <section style=\"max-width: 1080px\"><dc-import name=\"Flash\" hint-size=\"100%,900px\"></dc-import></section>\n  </template>\n  <template sc-if=\"{{isRes}}\">\n    <section style=\"max-width: 1080px\"><dc-import name=\"Resumen\" hint-size=\"100%,900px\"></dc-import></section>\n  </template>\n  <template sc-if=\"{{isQa}}\">\n    <section style=\"max-width: 1080px\">\n      <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 40px\">Banco de preguntas</h1>\n      <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Primero la pregunta. Piensa tu respuesta y luego rev\u00e9lala.</p>\n      <button type=\"button\" onClick=\"{{openBanq}}\" style=\"margin-top: 16px; width: 100%; max-width: 520px; display: flex; align-items: center; justify-content: center; gap: 10px; border: 0; border-radius: 18px; padding: 16px 22px; background: linear-gradient(135deg, #7A1F3D, #A3264A); color: #FFFFFF; font: 600 19px 'Times New Roman', Times, serif; cursor: pointer; min-height: 60px; box-shadow: 0 10px 24px rgba(122,31,61,.25)\">\u25b6 Empezar a banquear</button>\n      <template sc-if=\"{{banq}}\"><dc-import name=\"Banqueo\" on-close=\"{{closeBanq}}\" hint-size=\"100%,100%\"></dc-import></template>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; align-items: center\">\n        <template sc-if=\"{{nqClosed}}\"><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{openNq}}\">+ Agregar pregunta</button></template>\n        <label class=\"gm-chip is-on\" style=\"position: relative; display: inline-flex; align-items: center; cursor: pointer\" title=\"Word (.docx), PDF o texto. La alternativa en negrita se guarda como la correcta.\">{{impLabel}}<input type=\"file\" accept=\".docx,.pdf,.txt,.md\" multiple onChange=\"{{impFiles}}\" disabled=\"{{impBusy}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\"></label>\n        <span style=\"font-size: 13px; color: #6E5560\">Word, PDF o texto \u00b7 la alternativa en <strong>negrita</strong> es la correcta</span>\n      </div>\n      <template sc-if=\"{{hasImpRes}}\">\n        <div role=\"status\" style=\"margin-top: 12px; padding: 14px 16px; border-radius: 16px; background: #FFFFFF; border: 1.5px solid #E3CFC9\">\n          <div style=\"display: flex; justify-content: space-between; gap: 10px; align-items: center\"><strong style=\"color: #5C1530; font-size: 16px\">Resumen de la importaci\u00f3n</strong><button type=\"button\" class=\"gm-chip\" onClick=\"{{closeImp}}\" style=\"min-height: 34px; font-size: 13px\">Cerrar</button></div>\n          <template sc-for=\"{{impRes}}\" as=\"r\">\n            <div style=\"margin-top: 10px\">\n              <div style=\"font-size: 14px; color: #6E5560\">{{r.archivo}}</div>\n              <template sc-if=\"{{r.ok}}\">\n                <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 6px\">\n                  <div style=\"padding: 8px 10px; border-radius: 12px; background: #F8F1EE\"><div style=\"font-size: 22px; color: #7A1F3D\">{{r.encontradas}}</div><div style=\"font-size: 12px; color: #6E5560\">encontradas</div></div>\n                  <div style=\"padding: 8px 10px; border-radius: 12px; background: #E3F2EA\"><div style=\"font-size: 22px; color: #1F6B47\">{{r.nuevas}}</div><div style=\"font-size: 12px; color: #1F6B47\">nuevas agregadas</div></div>\n                  <div style=\"padding: 8px 10px; border-radius: 12px; background: #E6EEF7\"><div style=\"font-size: 22px; color: #1E3250\">{{r.duplicadas}}</div><div style=\"font-size: 12px; color: #1E3250\">duplicadas omitidas</div></div>\n                  <div style=\"padding: 8px 10px; border-radius: 12px; background: #FBE3E6\"><div style=\"font-size: 22px; color: #9B1D2F\">{{r.fallidas}}</div><div style=\"font-size: 12px; color: #9B1D2F\">no se pudieron leer</div></div>\n                </div>\n                <template sc-if=\"{{r.hasNote}}\"><div style=\"margin-top: 6px; font-size: 13px; color: #6B4210\">{{r.note}}</div></template>\n              </template>\n              <template sc-if=\"{{r.err}}\"><div style=\"margin-top: 4px; font-size: 14px; color: #B0283F\">{{r.err}}</div></template>\n            </div>\n          </template>\n        </div>\n      </template>\n      <template sc-if=\"{{nqOpen}}\">\n        <section style=\"margin-top: 16px; padding: 18px 20px; border-radius: 20px; background: #FFFFFF; border: 1.5px solid #E3CFC9\">\n          <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 10px\">\n            <h2 style=\"margin: 0; font-size: 22px; font-weight: 400; color: #5C1530\">Agregar una pregunta</h2>\n            <button type=\"button\" class=\"gm-chip\" onClick=\"{{closeNq}}\">Cerrar</button>\n          </div>\n          <textarea class=\"gm-nq\" rows=\"3\" value=\"{{nq.p}}\" onInput=\"{{nq.setP}}\" placeholder=\"Escribe la pregunta tal como sali\u00f3\" aria-label=\"Pregunta\" style=\"margin-top: 12px\">{{nq.p}}</textarea>\n          <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 10px\">\n            <template sc-for=\"{{nq.alts}}\" as=\"a\">\n              <div style=\"display: flex; gap: 8px; align-items: center\">\n                <strong style=\"color: #7A1F3D; width: 18px\">{{a.l}})</strong>\n                <input class=\"gm-nq\" value=\"{{a.t}}\" onInput=\"{{a.set}}\" placeholder=\"{{a.ph}}\" aria-label=\"{{a.ph}}\" style=\"flex: 1\">\n                <button type=\"button\" onClick=\"{{a.mark}}\" style=\"flex-shrink: 0; min-height: 40px; padding: 6px 10px; border-radius: 10px; border: 1.5px solid #2F8A5F; background: {{a.chkBg}}; color: {{a.chkFg}}; font: 13px 'Times New Roman', Times, serif; cursor: pointer\">{{a.chkTxt}}</button>\n                <template sc-if=\"{{a.canDel}}\"><button type=\"button\" onClick=\"{{a.del}}\" aria-label=\"Quitar alternativa\" style=\"flex-shrink: 0; border: 0; background: transparent; color: #B0283F; font-size: 20px; cursor: pointer; width: 32px\">\u00d7</button></template>\n              </div>\n            </template>\n          </div>\n          <template sc-if=\"{{nq.canMore}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{nq.more}}\" style=\"margin-top: 8px; font-size: 13px\">+ Otra alternativa</button></template>\n          <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 8px; margin-top: 10px\">\n            <input class=\"gm-nq\" value=\"{{nq.tema}}\" onInput=\"{{nq.setTema}}\" placeholder=\"Tema (ej.: Epidemiolog\u00eda)\" aria-label=\"Tema\">\n            <input class=\"gm-nq\" value=\"{{nq.fuente}}\" onInput=\"{{nq.setFuente}}\" placeholder=\"De d\u00f3nde sali\u00f3\" aria-label=\"Fuente\">\n          </div>\n          <textarea class=\"gm-nq\" rows=\"2\" value=\"{{nq.exp}}\" onInput=\"{{nq.setExp}}\" placeholder=\"Explicaci\u00f3n (opcional)\" aria-label=\"Explicaci\u00f3n\" style=\"margin-top: 8px\">{{nq.exp}}</textarea>\n          <template sc-if=\"{{nq.hasErr}}\"><div style=\"margin-top: 8px; color: #B0283F; font-size: 14px\">{{nq.err}}</div></template>\n          <button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{nq.save}}\" style=\"margin-top: 12px\">Guardar pregunta</button>\n        </section>\n      </template>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px\">\n        <label style=\"flex: 1 1 280px; display: flex; align-items: center; gap: 10px; min-height: 50px; padding: 0 16px; border-radius: 999px; border: 1.5px solid #E3CFC9; background: #FFFFFF\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7A1F3D\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path></svg>\n          <span style=\"position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)\">Buscar preguntas</span>\n          <input type=\"search\" value=\"{{q}}\" onChange=\"{{onQ}}\" placeholder=\"Buscar por palabra clave\u2026\" style=\"flex: 1; border: 0; outline: none; background: transparent; font-size: 15px; min-width: 0\">\n        </label>\n        <label style=\"display: flex; align-items: center; gap: 8px; min-height: 50px; padding: 0 8px 0 16px; border-radius: 999px; border: 1.5px solid #E3CFC9; background: #FFFFFF; font-size: 14px; color: #6E5560\">Presentaci\u00f3n\n          <select value=\"{{src}}\" onChange=\"{{onSrc}}\" style=\"border: 0; background: transparent; font-size: 14px; padding: 8px; max-width: 220px; color: #2E1A22\">\n            <template sc-for=\"{{srcOptions}}\" as=\"o\"><option value=\"{{o.value}}\">{{o.label}}</option></template>\n          </select>\n        </label>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px\">\n        <template sc-for=\"{{topicChips}}\" as=\"c\">\n          <button type=\"button\" class=\"gm-chip {{c.cls}}\" onClick=\"{{c.pick}}\">{{c.label}}</button>\n        </template>\n        <template sc-if=\"{{topicsMore}}\"><button type=\"button\" onClick=\"{{toggleTopics}}\" style=\"border: 0; background: transparent; color: #7A1F3D; font: 600 14px 'Times New Roman', Times, serif; cursor: pointer; min-height: 40px; padding: 0 8px; text-decoration: underline\">{{topicsMoreLabel}}</button></template>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 20px\">\n        <span style=\"font-size: 14px; color: #6E5560\">Mostrando {{qCount}} de {{qTotal}} preguntas </span>\n        <button type=\"button\" class=\"gm-chip\" onClick=\"{{hideAll}}\">Ocultar todas las respuestas</button>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px\">\n        <template sc-for=\"{{altModes}}\" as=\"m\"><button type=\"button\" class=\"gm-chip {{m.cls}}\" onClick=\"{{m.pick}}\" style=\"font-size: 13px; min-height: 36px; padding: 6px 12px\">{{m.label}}</button></template>\n      </div>\n      <template sc-if=\"{{hasQBusy}}\"><div style=\"margin-top: 10px; padding: 10px 14px; border-radius: 12px; background: #F8F1EE; color: #5C1530; font-size: 14px\">{{qBusy}}</div></template>\n      <div style=\"display: flex; flex-direction: column; gap: 12px; margin-top: 14px\">\n        <template sc-for=\"{{qList}}\" as=\"x\">\n          <article style=\"padding: 20px; border-radius: 20px; border: 1px solid #E6D3CE; background: #FFFFFF\">\n            <div style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: center\">\n              <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 18px; color: #8B1E3F\">P{{x.n}}</span>\n              <template sc-if=\"{{x.confirmed}}\"><span title=\"Respuesta correcta confirmada por ti\" style=\"font-size: 12px; color: #2F6B3A\">\u2713 Respuesta confirmada</span></template>\n              <template sc-if=\"{{x.pending}}\"><span style=\"font-size: 12px; padding: 3px 10px; border-radius: 999px; background: #FFF6E9; color: #6B4210\">Pendiente de respuesta correcta</span></template>\n              <template sc-if=\"{{x.review}}\"><span style=\"font-size: 12px; padding: 3px 10px; border-radius: 999px; background: #FBE3E6; color: #9B1D2F\">Revisar: varias alternativas en negrita</span></template>\n              <button type=\"button\" onClick=\"{{x.favToggle}}\" aria-pressed=\"{{x.favOn}}\" title=\"{{x.favTitle}}\" style=\"margin-left: auto; border: 1px solid #E6D3CE; background: {{x.favBg}}; color: {{x.favFg}}; border-radius: 999px; padding: 4px 12px; font: 500 12px 'Times New Roman', Times, serif; cursor: pointer\">{{x.favIcon}}</button>\n            </div>\n            <p style=\"margin: 10px 0 0; font-size: 17px; line-height: 1.5; font-weight: 500; white-space: pre-wrap\">{{x.text}}</p>\n            <button type=\"button\" onClick=\"{{x.del}}\" aria-label=\"Borrar esta pregunta del banco\" style=\"margin-top: 6px; border: 0; background: transparent; color: #B0283F; font: 13px 'Times New Roman', Times, serif; cursor: pointer; padding: 0\">{{x.delLabel}}</button>\n            <template sc-if=\"{{x.hasModeTag}}\"><div style=\"margin-top: 6px; font-size: 12px; color: #8A5566\">{{x.modeTag}}</div></template>\n            <template sc-if=\"{{x.showAlts}}\">\n              <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 12px\">\n                <template sc-for=\"{{x.alts}}\" as=\"a\">\n                  <button type=\"button\" onClick=\"{{a.pick}}\" style=\"display: flex; gap: 10px; align-items: flex-start; text-align: left; min-height: 44px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid {{a.bd}}; background: {{a.bg}}; color: #2E1A22; font: 15px/1.45 'Times New Roman', Times, serif; cursor: pointer\"><strong style=\"color: #7A1F3D\">{{a.l}})</strong><span style=\"flex: 1\">{{a.t}}{{a.mark}}</span></button>\n                </template>\n              </div>\n            </template>\n            <template sc-if=\"{{x.altsHidden}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{x.revealAlts}}\" style=\"margin-top: 12px; margin-right: 8px\">Ver alternativas</button></template>\n            <template sc-if=\"{{x.canMark}}\"><button type=\"button\" onClick=\"{{x.markToggle}}\" aria-pressed=\"{{x.markingAttr}}\" style=\"margin-top: 12px; margin-right: 8px; border: 1px dashed #2F8A5F; background: {{x.markBg}}; color: #1F6B47; border-radius: 999px; padding: 8px 14px; min-height: 40px; font: 14px 'Times New Roman', Times, serif; cursor: pointer\">{{x.markLabel}}</button></template>\n            <template sc-if=\"{{x.marking}}\">\n              <div style=\"margin-top: 10px; padding: 12px; border-radius: 14px; border: 1px dashed #2F8A5F; background: #F4FAF6\">\n                <div style=\"font-size: 13px; color: #1F6B47\">Toca la alternativa que es la correcta:</div>\n                <div style=\"display: flex; flex-direction: column; gap: 6px; margin-top: 8px\">\n                  <template sc-for=\"{{x.markAlts}}\" as=\"a\"><button type=\"button\" onClick=\"{{a.pick}}\" style=\"display: flex; gap: 10px; align-items: flex-start; text-align: left; min-height: 44px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid #CFE5D8; background: #FFFFFF; color: #2E1A22; font: 15px/1.45 'Times New Roman', Times, serif; cursor: pointer\"><strong style=\"color: #1F6B47\">{{a.l}})</strong><span style=\"flex: 1\">{{a.t}}</span></button></template>\n                </div>\n              </div>\n            </template>\n            <template sc-if=\"{{x.hasVerdict}}\"><div style=\"margin-top: 10px; font-weight: 600; color: {{x.verdictC}}\">{{x.verdict}}</div></template>\n            <button type=\"button\" class=\"gm-chip {{x.btnCls}}\" onClick=\"{{x.toggle}}\" aria-expanded=\"{{x.isOpen}}\" style=\"margin-top: 14px\">{{x.btnLabel}}</button>\n            <template sc-if=\"{{x.showAns}}\">\n              <div style=\"margin-top: 12px; padding: 14px 16px; border-radius: 14px; background: #F8F1EE; font-size: 15px; line-height: 1.55\"><strong style=\"color: #7A1F3D\">Respuesta: </strong>{{x.ans}}<template sc-if=\"{{x.hasExp}}\"><span style=\"display: block; margin-top: 6px; color: #5C1530\">{{x.exp}}</span></template></div>\n            </template>\n            <template sc-if=\"{{x.showNoAns}}\">\n              <div style=\"margin-top: 12px; padding: 14px 16px; border-radius: 14px; background: #FFF6E9; color: #6B4210; font-size: 14px\">La diapositiva no indica cu\u00e1l es la respuesta correcta, as\u00ed que GABMIND no la marca. Comp\u00e1rala con tus apuntes.</div>\n            </template>\n            <template sc-if=\"{{x.showGrade}}\">\n              <div style=\"margin-top: 14px; font-size: 13px; color: #6E5560\">\u00bfQu\u00e9 tal te fue? Elige y GABMIND te la volver\u00e1 a mostrar en el momento justo.</div>\n              <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 10px; margin-top: 10px\">\n                <template sc-for=\"{{x.grades}}\" as=\"g\">\n                  <button type=\"button\" class=\"gm-srs\" onClick=\"{{g.pick}}\" style=\"min-height: 64px; padding: 10px 12px; border-radius: 14px; border: 1.5px solid {{g.bd}}; background: {{g.bg}}; color: {{g.fg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px\">\n                    <span style=\"font-size: 12px; opacity: 0.85\">{{g.next}}</span>\n                    <span style=\"font-size: 16px; font-weight: 600\">{{g.label}}</span>\n                  </button>\n                </template>\n              </div>\n            </template>\n            <template sc-if=\"{{x.isGraded}}\">\n              <div style=\"margin-top: 12px; display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 13px; padding: 6px 12px; border-radius: 999px; background: {{x.gradeBg}}; color: {{x.gradeFg}}\">Marcaste \u00ab{{x.gradeLabel}}\u00bb \u00b7 pr\u00f3ximo repaso {{x.gradeNext}}</div>\n            </template>\n          </article>\n        </template>\n        <template sc-if=\"{{hasMoreQs}}\"><button type=\"button\" class=\"gm-chip\" onClick=\"{{moreQs}}\" style=\"align-self: center\">Mostrar m\u00e1s preguntas</button></template>\n        <template sc-if=\"{{noQs}}\"><div style=\"padding: 32px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">Tu banco est\u00e1 vac\u00edo. Aqu\u00ed aparecen las preguntas con alternativas que vengan en tus diapositivas, apenas subas una presentaci\u00f3n.</div></template>\n        <template sc-if=\"{{isEmpty}}\">\n          <div style=\"padding: 32px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">No hay preguntas que coincidan. Prueba con otra palabra o quita los filtros.</div>\n        </template>\n      </div>\n      <template sc-if=\"{{cq.open}}\">\n        <div style=\"position: fixed; inset: 0; z-index: 80; background: rgba(21,18,28,.55); display: grid; place-items: center; padding: 20px\" onClick=\"{{cq.backdrop}}\">\n          <div role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"gm-cq-t\" style=\"box-sizing: border-box; width: 100%; max-width: 440px; background: #FFFFFF; border-radius: 22px; padding: 24px; box-shadow: 0 20px 50px rgba(0,0,0,.3); font-family: 'Times New Roman', Times, serif\">\n            <h2 id=\"gm-cq-t\" style=\"margin: 0; font-size: 22px; font-weight: 400; color: #2E1A22\">\u00bfEst\u00e1s segura de que esta respuesta es la definitiva?</h2>\n            <div style=\"margin-top: 12px; padding: 12px 14px; border-radius: 12px; background: #F4FAF6; border: 1px solid #CFE5D8; font-size: 15px; line-height: 1.45\"><strong style=\"color: #1F6B47\">{{cq.l}})</strong> {{cq.t}}</div>\n            <p style=\"margin: 10px 0 0; font-size: 13px; color: #6E5560\">Una vez confirmada, queda fija y ya no se podr\u00e1 cambiar.</p>\n            <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px\">\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{cq.yes}}\" style=\"background: #2F6B3A; color: #FFFFFF; border-color: #2F6B3A; flex: 1 1 180px\">S\u00ed, confirmar respuesta</button>\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{cq.no}}\" style=\"flex: 1 1 160px\">No, quiero revisar</button>\n            </div>\n          </div>\n        </div>\n      </template>\n    </section>\n  </template>\n\n  <!-- JUEGOS (30 min al d\u00eda) -->\n  <template sc-if=\"{{isGames}}\">\n    <section style=\"max-width: 1080px\">\n      <div style=\"display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px\">\n        <div>\n          <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px\">Juegos</h1>\n          <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Un descanso corto para despejarte. Tienes 30 minutos de juego al d\u00eda.</p>\n        </div>\n      </div>\n      <div class=\"gm-gl\" style=\"margin-top: 18px; padding: 16px 20px; border-radius: 20px; background: linear-gradient(135deg, #1E3250, #15121C); color: #FFFFFF; display: flex; flex-wrap: wrap; gap: 16px; align-items: center\">\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 34px; letter-spacing: .04em; color: {{gl.clockColor}}\" aria-live=\"polite\">{{gl.clock}}</div>\n        <div style=\"flex: 1; min-width: 200px\">\n          <div style=\"font-size: 13px; opacity: .85\">{{gl.label}}</div>\n          <div style=\"margin-top: 8px; height: 12px; background: #2C4468; display: flex; gap: 2px; padding: 2px\">\n            <template sc-for=\"{{gl.cells}}\" as=\"c\"><span style=\"flex: 1; background: {{c.bg}}\"></span></template>\n          </div>\n        </div>\n        <span style=\"font-size: 12px; padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,.1)\">El tiempo solo corre mientras juegas</span>\n      </div>\n      <template sc-if=\"{{gl.locked}}\">\n        <div style=\"margin-top: 16px; padding: 28px; border-radius: 22px; background: #FFFFFF; border: 1px solid #E6D3CE; display: flex; flex-wrap: wrap; gap: 20px; align-items: center\">\n          <svg width=\"72\" height=\"72\" viewBox=\"0 0 18 18\" shape-rendering=\"crispEdges\" aria-hidden=\"true\"><rect x=\"5\" y=\"2\" width=\"8\" height=\"2\" fill=\"#1E3250\"></rect><rect x=\"4\" y=\"3\" width=\"2\" height=\"5\" fill=\"#1E3250\"></rect><rect x=\"12\" y=\"3\" width=\"2\" height=\"5\" fill=\"#1E3250\"></rect><rect x=\"3\" y=\"8\" width=\"12\" height=\"9\" fill=\"#8B1E3F\"></rect><rect x=\"3\" y=\"8\" width=\"12\" height=\"2\" fill=\"#C8283C\"></rect><rect x=\"8\" y=\"11\" width=\"2\" height=\"4\" fill=\"#F2F0F4\"></rect><rect x=\"3\" y=\"16\" width=\"12\" height=\"1\" fill=\"#4A1C24\"></rect></svg>\n          <div style=\"flex: 1; min-width: 220px\">\n            <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #1E3250\">Ya usaste tus 30 minutos de hoy</div>\n            <p style=\"margin: 6px 0 0; color: #6E5560; line-height: 1.5\">Los juegos vuelven ma\u00f1ana. Mientras tanto, Mindi te espera en su rinc\u00f3n o puedes hacer un repaso cortito.</p>\n          </div>\n          <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n            <button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{goPet}}\">Visitar a Mindi</button>\n          </div>\n        </div>\n      </template>\n      <!-- Juegos -->\n      <template sc-if=\"{{gl.canPlay}}\">\n        <template sc-if=\"{{gm.hub}}\">\n          \n          <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; margin-top: 14px\">\n            <template sc-for=\"{{gamesList}}\" as=\"g\">\n              <button type=\"button\" class=\"gm-card\" onClick=\"{{g.open}}\" style=\"text-align: left; padding: 0; border-radius: 20px; border: 1px solid #E6D3CE; background: #FFFFFF; overflow: hidden; display: flex; flex-direction: column\">\n                <span style=\"height: 92px; background: {{g.bg}}; display: grid; place-items: center; position: relative\">\n                  <svg width=\"62\" height=\"62\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\n                    <template sc-if=\"{{g.isBloques}}\"><rect x=\"8\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#8B1E3F\"></rect><rect x=\"22\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#8B1E3F\"></rect><rect x=\"22\" y=\"20\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#8B1E3F\"></rect><rect x=\"36\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#8B1E3F\"></rect><rect x=\"36\" y=\"6\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#F2C14E\"></rect><rect x=\"50\" y=\"6\" width=\"0\" height=\"0\"></rect><rect x=\"8\" y=\"48\" width=\"48\" height=\"10\" rx=\"3\" fill=\"#FFFFFF\" opacity=\".7\"></rect></template>\n                    <template sc-if=\"{{g.isSudoku}}\"><rect x=\"6\" y=\"6\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\"></rect><path d=\"M23 6v52M41 6v52M6 23h52M6 41h52\" stroke=\"#7A1F3D\" stroke-width=\"2.5\"></path><text x=\"14.5\" y=\"19\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"12\" fill=\"#7A1F3D\">5</text><text x=\"32\" y=\"37\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"12\" fill=\"#7A1F3D\">3</text><text x=\"49.5\" y=\"55\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"12\" fill=\"#8B1E3F\">9</text></template>\n                    <template sc-if=\"{{g.isFusion}}\"><rect x=\"6\" y=\"6\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#C77A8A\"></rect><rect x=\"34\" y=\"6\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#8B1E3F\"></rect><rect x=\"6\" y=\"34\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#7A1F3D\"></rect><rect x=\"34\" y=\"34\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#F2C14E\"></rect><text x=\"18\" y=\"23\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"12\" font-weight=\"700\" fill=\"#7A1F3D\">4</text><text x=\"46\" y=\"23\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"11\" font-weight=\"700\" fill=\"#FFFFFF\">32</text><text x=\"18\" y=\"51\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFE08A\">512</text><text x=\"46\" y=\"51\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"8\" font-weight=\"700\" fill=\"#7A1F3D\">2048</text></template>\n                    <template sc-if=\"{{g.isMemoria}}\"><rect x=\"8\" y=\"10\" width=\"22\" height=\"30\" rx=\"4\" fill=\"#7A1F3D\" transform=\"rotate(-10 19 25)\"></rect><rect x=\"32\" y=\"14\" width=\"22\" height=\"30\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#B5707E\" stroke-width=\"2\" transform=\"rotate(8 43 29)\"></rect><path d=\"M43 38c-5-3-7-6-7-8a3.5 3.5 0 0 1 7-1.5 3.5 3.5 0 0 1 7 1.5c0 2-2 5-7 8z\" fill=\"#C0392B\"></path></template>\n                    <template sc-if=\"{{g.isSopa}}\"><rect x=\"6\" y=\"6\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\"></rect><text x=\"32\" y=\"22\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"10\" font-weight=\"700\" fill=\"#7A5563\" letter-spacing=\"3\">QSAL</text><text x=\"32\" y=\"36\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"10\" font-weight=\"700\" fill=\"#7A5563\" letter-spacing=\"3\">AUDR</text><text x=\"32\" y=\"50\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"10\" font-weight=\"700\" fill=\"#7A5563\" letter-spacing=\"3\">MPLE</text><rect x=\"12\" y=\"13\" width=\"40\" height=\"12\" rx=\"6\" fill=\"#C77A8A\" opacity=\".55\"></rect></template>\n                    <template sc-if=\"{{g.isBurbujas}}\"><circle cx=\"16\" cy=\"16\" r=\"9\" fill=\"#9E3A5C\"></circle><circle cx=\"34\" cy=\"16\" r=\"9\" fill=\"#F3A6BE\"></circle><circle cx=\"52\" cy=\"16\" r=\"9\" fill=\"#F2C14E\"></circle><circle cx=\"25\" cy=\"31\" r=\"9\" fill=\"#7FC4A4\"></circle><circle cx=\"43\" cy=\"31\" r=\"9\" fill=\"#9E3A5C\"></circle><circle cx=\"32\" cy=\"54\" r=\"8\" fill=\"#7FA6E0\"></circle><circle cx=\"13\" cy=\"13\" r=\"2.5\" fill=\"#FFFFFF\" opacity=\".7\"></circle><circle cx=\"31\" cy=\"13\" r=\"2.5\" fill=\"#FFFFFF\" opacity=\".7\"></circle><path d=\"M32 46l0-8\" stroke=\"#7A1F3D\" stroke-width=\"2\" stroke-dasharray=\"2 2\"></path></template>\n                    <template sc-if=\"{{g.isTres}}\"><path d=\"M24 8v48M40 8v48M8 24h48M8 40h48\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"></path><path d=\"M16 22c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z\" fill=\"#7A1F3D\"></path><path d=\"m32 26 2 4 4.5.6-3.3 3 .8 4.4-4-2-4 2 .8-4.4-3.3-3 4.5-.6z\" fill=\"#F2C14E\"></path><path d=\"M48 54c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z\" fill=\"#7A1F3D\"></path></template>\n                    <template sc-if=\"{{g.isTubos}}\"><path d=\"M10 8v40a6 6 0 0 0 12 0V8\" fill=\"#FFFFFF\" stroke=\"#D6BFB8\" stroke-width=\"2\"></path><rect x=\"11\" y=\"36\" width=\"10\" height=\"14\" fill=\"#7A1F3D\"></rect><rect x=\"11\" y=\"24\" width=\"10\" height=\"12\" fill=\"#F2C14E\"></rect><path d=\"M26 8v40a6 6 0 0 0 12 0V8\" fill=\"#FFFFFF\" stroke=\"#D6BFB8\" stroke-width=\"2\"></path><rect x=\"27\" y=\"36\" width=\"10\" height=\"14\" fill=\"#F3A6BE\"></rect><path d=\"M42 8v40a6 6 0 0 0 12 0V8\" fill=\"#FFFFFF\" stroke=\"#D6BFB8\" stroke-width=\"2\"></path><rect x=\"43\" y=\"24\" width=\"10\" height=\"26\" fill=\"#7FC4A4\"></rect></template>\n                    <template sc-if=\"{{g.isPalabra}}\"><rect x=\"4\" y=\"22\" width=\"11\" height=\"13\" rx=\"2\" fill=\"#7A1F3D\"></rect><rect x=\"16\" y=\"22\" width=\"11\" height=\"13\" rx=\"2\" fill=\"#E99AB2\"></rect><rect x=\"28\" y=\"22\" width=\"11\" height=\"13\" rx=\"2\" fill=\"#D8CDD1\"></rect><rect x=\"40\" y=\"22\" width=\"11\" height=\"13\" rx=\"2\" fill=\"#7A1F3D\"></rect><rect x=\"52\" y=\"22\" width=\"9\" height=\"13\" rx=\"2\" fill=\"#D8CDD1\"></rect><text x=\"9.5\" y=\"32\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">S</text><text x=\"21.5\" y=\"32\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">A</text><text x=\"33.5\" y=\"32\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">L</text><text x=\"45.5\" y=\"32\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">U</text><text x=\"56.5\" y=\"32\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">D</text></template>\n                    <template sc-if=\"{{g.isPuzzle}}\"><path d=\"M8 8h20v6a4 4 0 1 0 8 0V8h20v20h-6a4 4 0 1 0 0 8h6v20H36v-6a4 4 0 1 0-8 0v6H8V36h6a4 4 0 1 0 0-8H8z\" fill=\"#FFFFFF\" stroke=\"#8B1E3F\" stroke-width=\"2\"></path><path d=\"M32 8v48M8 32h48\" stroke=\"#B5707E\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"></path><circle cx=\"20\" cy=\"20\" r=\"5\" fill=\"#C77A8A\"></circle></template>\n                  </svg>\n                </span>\n                <span style=\"padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 3px\">\n                  <span style=\"font-family: 'Times New Roman', Times, serif; font-weight: 700; font-size: 17px; color: #1E3250\">{{g.name}}</span>\n                  <span style=\"font-size: 12.5px; color: #6E5560; line-height: 1.4\">{{g.desc}}</span>\n                </span>\n              </button>\n            </template>\n          </div>\n        </template>\n        <template sc-if=\"{{gm.open}}\">\n          <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin: 18px 0 16px\">\n            <button type=\"button\" class=\"gm-chip\" onClick=\"{{gm.close}}\">\u2190 Todos los juegos</button>\n            <h3 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 26px; color: #7A1F3D\">{{gm.title}}</h3>\n          </div>\n          <div style=\"padding: clamp(12px, 3vw, 24px); border-radius: 24px; background: #FFFFFF; border: 1px solid #E6D3CE\">\n            <template sc-if=\"{{gm.bloques}}\"><dc-import name=\"GBloques\" on-win=\"{{gameWin}}\" hint-size=\"100%,620px\"></dc-import></template>\n            <template sc-if=\"{{gm.sudoku}}\"><dc-import name=\"GSudoku\" on-win=\"{{gameWin}}\" hint-size=\"100%,700px\"></dc-import></template>\n            <template sc-if=\"{{gm.fusion}}\"><dc-import name=\"GFusion\" on-win=\"{{gameWin}}\" hint-size=\"100%,640px\"></dc-import></template>\n            <template sc-if=\"{{gm.memoria}}\"><dc-import name=\"GMemoria\" on-win=\"{{gameWin}}\" hint-size=\"100%,760px\"></dc-import></template>\n            <template sc-if=\"{{gm.sopa}}\"><dc-import name=\"GSopa\" on-win=\"{{gameWin}}\" hint-size=\"100%,700px\"></dc-import></template>\n            <template sc-if=\"{{gm.burbujas}}\"><dc-import name=\"GBurbujas\" on-win=\"{{gameWin}}\" hint-size=\"100%,760px\"></dc-import></template>\n            <template sc-if=\"{{gm.tres}}\"><dc-import name=\"GTresRaya\" on-win=\"{{gameWin}}\" hint-size=\"100%,640px\"></dc-import></template>\n            <template sc-if=\"{{gm.tubos}}\"><dc-import name=\"GTubos\" on-win=\"{{gameWin}}\" hint-size=\"100%,520px\"></dc-import></template>\n            <template sc-if=\"{{gm.palabra}}\"><dc-import name=\"GPalabra\" on-win=\"{{gameWin}}\" hint-size=\"100%,720px\"></dc-import></template>\n            <template sc-if=\"{{gm.puzzle}}\"><dc-import name=\"GPuzzle\" on-win=\"{{gameWin}}\" hint-size=\"100%,460px\"></dc-import></template>\n          </div>\n        </template>\n      </template>\n    </section>\n  </template>\n\n  <!-- MI ESTUDIO: HERRAMIENTAS, PROGRESO, CALENDARIO, LOGROS -->\n  <template sc-if=\"{{isTools}}\">\n    <dc-import name=\"Herramientas\" tool=\"{{toolPick}}\" on-tool=\"{{onTool}}\" on-nav=\"{{onNav}}\" hint-size=\"100%,1000px\"></dc-import>\n  </template>\n  <template sc-if=\"{{isProg}}\">\n    <dc-import name=\"Progreso\" on-repaso=\"{{goRepaso}}\" on-nav=\"{{onNav}}\" hint-size=\"100%,1500px\"></dc-import>\n  </template>\n  <template sc-if=\"{{isCal}}\">\n    <dc-import name=\"Calendario\" hint-size=\"100%,900px\"></dc-import>\n  </template>\n  <template sc-if=\"{{isLogros}}\">\n    <dc-import name=\"Logros\" hint-size=\"100%,1100px\"></dc-import>\n  </template>\n\n  <!-- EL RINC\u00d3N DE MINDI (MASCOTA) -->\n  <template sc-if=\"{{isPet}}\">\n    <section style=\"max-width: 1080px\">\n      <div style=\"display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px\">\n        <div>\n          <h1 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px\">El rinc\u00f3n de <span style=\"color: #7A1F3D; font-weight: 600\">Mindi</span></h1>\n          <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Tu compa\u00f1era de estudio. Crece contigo cuando repasas y estudias.</p>\n        </div>\n        <div style=\"display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 999px; background: #FFF4D6; color: #6B4210; font-weight: 600\">\n          <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#F2C14E\" stroke=\"#D9A21E\" stroke-width=\"1.5\"></circle><path d=\"M8 13l2.5-4 2 3 1.5-2 2 3\" fill=\"none\" stroke=\"#7A4A0A\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n          {{pet.coins}} neuronitas\n        </div>\n      </div>\n\n      <!-- Escena del cuarto -->\n      <div style=\"position: relative; margin-top: 20px; border-radius: 26px; overflow: hidden; border: 1px solid #1E3250; background: radial-gradient(ellipse at 50% 40%, #2C4468 0%, #1E3250 45%, #15121C 100%); user-select: none\">\n        <div class=\"gm-iso\" onClick=\"{{room.floorClick}}\" role=\"img\" aria-label=\"Cuarto isom\u00e9trico de Mindi, decoraci\u00f3n {{room.name}}\" style=\"cursor: {{room.cursor}}\">\n          <img class=\"gm-px\" src=\"{{room.shell}}\" alt=\"\" style=\"position: absolute; inset: 0; width: 100%; height: 100%\">\n          <template sc-for=\"{{room.furn}}\" as=\"f\">\n            <button type=\"button\" class=\"gm-furn {{f.cls}}\" onClick=\"{{f.pick}}\" aria-label=\"{{f.label}}\" tabindex=\"{{f.tab}}\" style=\"left: {{f.l}}; top: {{f.t}}; width: {{f.w}}; z-index: {{f.z}}; pointer-events: {{f.pe}}\"><img class=\"gm-px\" src=\"{{f.src}}\" alt=\"\" style=\"width: 100%; display: block; filter: {{room.furnFilter}}\"></button>\n          </template>\n          <template sc-for=\"{{room.glows}}\" as=\"g\"><span class=\"gm-glow\" style=\"left: {{g.l}}; top: {{g.t}}; z-index: {{g.z}}\"></span></template>\n          <template sc-if=\"{{room.deco}}\">\n            <template sc-for=\"{{room.slots}}\" as=\"sl\"><button type=\"button\" class=\"gm-slot\" onClick=\"{{sl.pick}}\" aria-label=\"{{sl.label}}\" style=\"left: {{sl.l}}; top: {{sl.t}}\"></button></template>\n          </template>\n\n        <!-- Luces apagadas cuando Mindi duerme -->\n        <div aria-hidden=\"true\" style=\"position: absolute; inset: 0; background: rgba(21, 18, 40, 0.55); opacity: {{room.darkness}}; transition: opacity 1.2s ease; pointer-events: none; z-index: 950\"></div>\n\n\n        <!-- Mindi -->\n        <div class=\"gm-pet\" style=\"left: {{pet.left}}; top: {{pet.top}}; width: {{pet.w}}; z-index: {{pet.z}}; transition: left {{pet.dur}} linear, top {{pet.dur}} linear\">\n          <template sc-if=\"{{pet.showSay}}\">\n            <div aria-live=\"polite\" style=\"position: absolute; bottom: 100%; margin-bottom: 4px; {{pet.bubblePos}}; width: max-content; max-width: 210px; padding: 9px 13px; border-radius: 16px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(122,31,61,.14); font-size: 13.5px; line-height: 1.4; color: #5C1530\">{{pet.say}}</div>\n          </template>\n          <template sc-if=\"{{pet.showFood}}\">\n            <div class=\"gm-pop\" style=\"position: absolute; left: 50%; top: -58px; margin-left: -36px; width: 72px; height: 62px; border-radius: 18px; background: #FFFFFF; box-shadow: 0 6px 16px rgba(122,31,61,.16); display: grid; place-items: center\">\n              <dc-import name=\"Food\" dish=\"{{pet.foodId}}\" size=\"{{ 64 }}\" hint-size=\"64px,48px\"></dc-import>\n            </div>\n          </template>\n          <template sc-if=\"{{pet.showHearts}}\">\n            <svg class=\"gm-heart\" style=\"left: 18px; top: 10px\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21c-7-5-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13z\" fill=\"#E86A8E\"></path></svg>\n            <svg class=\"gm-heart\" style=\"left: 58px; top: -4px; animation-delay: .2s\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21c-7-5-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13z\" fill=\"#C77A8A\"></path></svg>\n            <svg class=\"gm-heart\" style=\"left: 96px; top: 14px; animation-delay: .4s\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21c-7-5-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13z\" fill=\"#8B1E3F\"></path></svg>\n          </template>\n          <button type=\"button\" onClick=\"{{petBoop}}\" aria-label=\"Acariciar a Mindi\" style=\"display: block; width: 100%; padding: 0; border: 0; background: transparent; cursor: pointer\">\n            <div style=\"transform: scaleX({{pet.flip}})\">\n              <div class=\"{{pet.anim}}\">\n                <dc-import name=\"Mindi\" fluid=\"{{ true }}\" mood=\"{{pet.mood}}\" walking=\"{{pet.walking}}\" head=\"{{pet.head}}\" face=\"{{pet.face}}\" neck=\"{{pet.neck}}\" body=\"{{pet.body}}\" hands=\"{{pet.hands}}\" bag=\"{{pet.bag}}\" hint-size=\"100%,100%\"></dc-import>\n              </div>\n            </div>\n          </button>\n        </div>\n        </div>\n        <template sc-if=\"{{room.deco}}\">\n          <div style=\"position: absolute; left: 12px; right: 12px; top: 12px; z-index: 990; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 14px; background: rgba(21,18,28,.82); color: #FFFFFF; font-size: 13px\">\n            <span>{{room.decoHint}}</span>\n            <button type=\"button\" onClick=\"{{room.decoDone}}\" style=\"border: 0; border-radius: 10px; padding: 8px 14px; background: #FFFFFF; color: #1E3250; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Listo</button>\n          </div>\n        </template>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; margin-top: 8px\">\n        <p style=\"margin: 0 2px; font-size: 13px; color: #6E5560\">Toca el piso para que Mindi camine hasta ah\u00ed, o t\u00f3cala a ella para hacerle cari\u00f1o.</p>\n        <button type=\"button\" class=\"gm-chip {{room.decoCls}}\" onClick=\"{{room.decoToggle}}\" style=\"min-height: 40px; font-weight: 600\">Reorganizar muebles</button>\n      </div>\n\n      <!-- Estado y acciones -->\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-top: 16px\">\n        <div style=\"padding: 16px 18px; border-radius: 18px; background: #F8F1EE; display: flex; flex-direction: column; gap: 10px\">\n          <div style=\"display: flex; justify-content: space-between; font-size: 13px\"><span style=\"font-weight: 600\">Saciedad</span><span style=\"color: #6E5560\">{{pet.sat}}%</span></div>\n          <div style=\"height: 10px; border-radius: 999px; background: #FFFFFF\"><div style=\"height: 10px; border-radius: 999px; width: {{pet.satW}}; background: {{pet.satColor}}; transition: width .4s\"></div></div>\n          <div style=\"display: flex; justify-content: space-between; font-size: 13px\"><span style=\"font-weight: 600\">Energ\u00eda</span><span style=\"color: #6E5560\">{{pet.energy}}%</span></div>\n          <div style=\"height: 10px; border-radius: 999px; background: #FFFFFF\"><div style=\"height: 10px; border-radius: 999px; width: {{pet.energyW}}; background: #9CC7EA; transition: width .4s\"></div></div>\n          <div style=\"display: flex; justify-content: space-between; font-size: 13px\"><span style=\"font-weight: 600\">\u00c1nimo</span><span style=\"color: #6E5560\">{{pet.joy}}%</span></div>\n          <div style=\"height: 10px; border-radius: 999px; background: #FFFFFF\"><div style=\"height: 10px; border-radius: 999px; width: {{pet.joyW}}; background: #B04A63; transition: width .4s\"></div></div>\n        </div>\n        <div style=\"padding: 16px 18px; border-radius: 18px; background: #F8F1EE; display: flex; flex-direction: column; gap: 8px\">\n          <div style=\"font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Evoluci\u00f3n</div>\n          <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 22px; color: #7A1F3D\">{{pet.stage}}</div>\n          <div style=\"height: 10px; border-radius: 999px; background: #FFFFFF\"><div style=\"height: 10px; border-radius: 999px; width: {{pet.xpW}}; background: #7A1F3D\"></div></div>\n          <div style=\"font-size: 13px; color: #6E5560\">{{pet.xpText}}</div>\n        </div>\n        <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px\">\n          <button type=\"button\" class=\"gm-btn\" onClick=\"{{petFeedTab}}\" style=\"min-height: 52px; border-radius: 16px; border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600\">Alimentar</button>\n          <button type=\"button\" class=\"gm-btn\" onClick=\"{{petSleep}}\" style=\"min-height: 52px; border-radius: 16px; border: 1.5px solid #E3CFC9; background: #FFFFFF; color: #5C1530; font-weight: 600\">{{pet.sleepLabel}}</button>\n          <button type=\"button\" class=\"gm-btn\" onClick=\"{{petPlay}}\" style=\"min-height: 52px; border-radius: 16px; border: 1.5px solid #E3CFC9; background: #FFFFFF; color: #5C1530; font-weight: 600\">Jugar</button>\n          <button type=\"button\" class=\"gm-btn\" onClick=\"{{petStudyTab}}\" style=\"min-height: 52px; border-radius: 16px; border: 1.5px solid #E3CFC9; background: #FFFFFF; color: #5C1530; font-weight: 600\">Estudiar juntas</button>\n        </div>\n      </div>\n\n      <!-- Pesta\u00f1as internas del rinc\u00f3n -->\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px\">\n        <template sc-for=\"{{petTabs}}\" as=\"t\">\n          <button type=\"button\" class=\"gm-chip {{t.cls}}\" onClick=\"{{t.pick}}\" style=\"min-height: 46px; padding: 10px 20px; font-weight: 600\">{{t.label}}</button>\n        </template>\n      </div>\n\n      <!-- Alimentar -->\n      <template sc-if=\"{{pt.feed}}\">\n        <p style=\"margin: 16px 0 0; font-size: 14px; color: #6E5560\">Comida t\u00edpica del Per\u00fa. Si Mindi pasa mucho tiempo sin comer, se pone triste.</p>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; margin-top: 14px\">\n          <template sc-for=\"{{foods}}\" as=\"f\">\n            <article style=\"padding: 14px; border-radius: 18px; border: 1px solid #E6D3CE; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center\">\n              <dc-import name=\"Food\" dish=\"{{f.id}}\" size=\"{{ 150 }}\" hint-size=\"150px,113px\"></dc-import>\n              <div style=\"font-weight: 600; font-size: 15px\">{{f.name}}</div>\n              <div style=\"font-size: 12px; color: #6E5560\">+{{f.fill}} saciedad</div>\n              <button type=\"button\" class=\"gm-btn\" onClick=\"{{f.feed}}\" style=\"width: 100%; min-height: 44px; border-radius: 12px; border: 0; background: {{f.btnBg}}; color: {{f.btnFg}}; font-weight: 600; font-size: 14px\">{{f.btn}}</button>\n            </article>\n          </template>\n        </div>\n      </template>\n\n      <!-- Tienda -->\n      <template sc-if=\"{{pt.shop}}\">\n        <template sc-for=\"{{shop}}\" as=\"sec\">\n          <h3 style=\"margin: 22px 0 10px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">{{sec.title}}</h3>\n          <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px\">\n            <template sc-for=\"{{sec.items}}\" as=\"it\">\n              <article style=\"padding: 14px; border-radius: 18px; border: 1.5px solid {{it.bd}}; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center\">\n                <div style=\"width: 100%; height: 130px; border-radius: 16px; background: #F8F1EE; display: grid; place-items: center; padding: 10px; box-sizing: border-box\">\n                  <div role=\"img\" aria-label=\"Mindi con {{it.name}}\" style=\"position: relative; width: 112px; height: 112px; margin: 0 auto; border-radius: 14px; background: radial-gradient(circle at 50% 60%, #2C4468 0%, #1E3250 70%)\"><img class=\"gm-px\" src=\"px/m_feliz.png\" alt=\"\" style=\"position: absolute; inset: 0; width: 100%; height: 100%\"><img class=\"gm-px\" src=\"{{it.img}}\" alt=\"\" style=\"position: absolute; inset: 0; width: 100%; height: 100%\"></div>\n                </div>\n                <div style=\"font-weight: 600; font-size: 15px\">{{it.name}}</div>\n                <div style=\"font-size: 12px; color: #6E5560; line-height: 1.4; min-height: 34px\">{{it.desc}}</div>\n                <div style=\"font-size: 13px; font-weight: 600; color: {{it.priceColor}}\">{{it.priceText}}</div>\n                <button type=\"button\" class=\"gm-btn\" onClick=\"{{it.act}}\" style=\"width: 100%; min-height: 44px; border-radius: 12px; border: 0; background: {{it.btnBg}}; color: {{it.btnFg}}; font-weight: 600; font-size: 14px\">{{it.btn}}</button>\n              </article>\n            </template>\n          </div>\n        </template>\n      </template>\n\n      <!-- Decorar -->\n      <template sc-if=\"{{pt.deco}}\">\n        <p style=\"margin: 16px 0 0; font-size: 14px; color: #6E5560\">Cambia la decoraci\u00f3n del cuarto. La vista de la ventana cambia sola entre d\u00eda y noche seg\u00fan tu hora.</p>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; margin-top: 14px\">\n          <template sc-for=\"{{themes}}\" as=\"t\">\n            <button type=\"button\" class=\"gm-pick {{t.cls}}\" onClick=\"{{t.pick}}\" style=\"text-align: left; padding: 16px; border-radius: 18px; display: flex; gap: 12px; align-items: flex-start; min-height: 88px\">\n              <span aria-hidden=\"true\" style=\"width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0; background: {{t.swatch}}; border: 3px solid {{t.swatch2}}\"></span>\n              <span style=\"display: flex; flex-direction: column; gap: 4px\">\n                <span style=\"font-weight: 600; font-size: 15px\">{{t.name}}</span>\n                <span style=\"font-size: 13px; color: #6E5560\">{{t.desc}}</span>\n                <template sc-if=\"{{t.on}}\"><span style=\"align-self: flex-start; font-size: 12px; padding: 2px 10px; border-radius: 999px; background: #E3F1E4; color: #2F6B3A\">Seleccionado</span></template>\n              </span>\n            </button>\n          </template>\n        </div>\n      </template>\n\n      <!-- Estudiar juntas: pomodoro -->\n      <template sc-if=\"{{pt.pomo}}\">\n        <div style=\"margin-top: 16px; display: flex; flex-wrap: wrap; gap: 18px; align-items: stretch\">\n          <div style=\"flex: 1 1 260px; padding: 24px; border-radius: 22px; background: #FFFFFF; border: 1px solid #E6D3CE; display: flex; flex-direction: column; align-items: center; gap: 14px\">\n            <div style=\"font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">{{pomo.phase}} \u00b7 Ronda {{pomo.round}} de {{pomo.rounds}}</div>\n            <div style=\"width: 180px; height: 180px; border-radius: 999px; border: 10px solid {{pomo.ring}}; display: grid; place-items: center; background: #F8F1EE\">\n              <span aria-live=\"polite\" style=\"font-family: 'Times New Roman', Times, serif; font-size: 44px; color: #7A1F3D\">{{pomo.clock}}</span>\n            </div>\n            <div style=\"display: flex; flex-wrap: wrap; gap: 8px; justify-content: center\">\n              <button type=\"button\" class=\"gm-btn\" onClick=\"{{pomo.toggle}}\" style=\"min-height: 50px; padding: 10px 26px; border-radius: 999px; border: 0; background: #7A1F3D; color: #FFFFFF; font-weight: 600\">{{pomo.toggleLabel}}</button>\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{pomo.reset}}\" style=\"min-height: 50px\">Reiniciar</button>\n              <button type=\"button\" class=\"gm-chip\" onClick=\"{{pomo.skip}}\" style=\"min-height: 50px\">Saltar fase</button>\n            </div>\n          </div>\n          <div style=\"flex: 1 1 260px; padding: 20px; border-radius: 22px; background: #F8F1EE; display: flex; flex-direction: column; gap: 12px\">\n            <template sc-for=\"{{pomo.settings}}\" as=\"s\">\n              <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; border-radius: 14px; background: #FFFFFF\">\n                <span style=\"font-weight: 600; font-size: 14px\">{{s.label}}</span>\n                <span style=\"display: flex; align-items: center; gap: 6px\">\n                  <button type=\"button\" class=\"gm-btn\" onClick=\"{{s.dec}}\" aria-label=\"Reducir {{s.label}}\" style=\"width: 44px; height: 44px; border-radius: 999px; border: 0; background: #F8F1EE; color: #7A1F3D; font-size: 20px\">\u2212</button>\n                  <span style=\"min-width: 64px; text-align: center; font-size: 15px\">{{s.value}}</span>\n                  <button type=\"button\" class=\"gm-btn\" onClick=\"{{s.inc}}\" aria-label=\"Aumentar {{s.label}}\" style=\"width: 44px; height: 44px; border-radius: 999px; border: 0; background: #F8F1EE; color: #7A1F3D; font-size: 20px\">+</button>\n                </span>\n              </div>\n            </template>\n            <p style=\"margin: 0; font-size: 13px; color: #6E5560; line-height: 1.5\">Mientras estudias, Mindi se sienta en su escritorio contigo. Cada bloque completo te da 15 neuronitas y la acerca a su siguiente evoluci\u00f3n.</p>\n          </div>\n        </div>\n      </template>\n\n      <!-- Juegos: ahora tienen su propia secci\u00f3n -->\n      <template sc-if=\"{{pt.games}}\">\n        <div style=\"margin-top: 16px; padding: 18px; border-radius: 18px; background: #1E3250; color: #FFFFFF; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between\">\n          <span style=\"font-size: 14px\">Los juegos ahora est\u00e1n en su propia secci\u00f3n, con un l\u00edmite de 30 minutos al d\u00eda.</span>\n          <button type=\"button\" onClick=\"{{goGames}}\" style=\"border: 0; border-radius: 12px; padding: 10px 16px; background: #FFFFFF; color: #1E3250; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Ir a Juegos</button>\n        </div>\n      </template>\n    </section>\n  </template>\n</main>\n\n<!-- ZONA DERECHA: PANEL MOTIVACIONAL -->\n<aside class=\"gm-right\" aria-label=\"Mensajes de \u00e1nimo\">\n  <div class=\"gm-fc\" style=\"position: relative; overflow: hidden; border-radius: 26px; background: radial-gradient(ellipse at 50% 20%, #2C4468 0%, #1E3250 55%, #15121C 100%); padding: 22px 20px 20px; display: flex; flex-direction: column; gap: 14px; color: #FFFFFF\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between\">\n      <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 18px; letter-spacing: .04em\">Galleta de la fortuna</span>\n      <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 12px; padding: 3px 8px; background: rgba(255,255,255,.12)\">#{{fc.num}}</span>\n    </div>\n    <template sc-if=\"{{fc.closed}}\">\n      <button type=\"button\" onClick=\"{{fc.crack}}\" aria-label=\"Abrir la galleta de la fortuna\" class=\"gm-fcbtn\">\n        <img class=\"gm-px gm-fcbob\" src=\"px/fc_closed.png\" alt=\"\" style=\"width: 62%; max-width: 192px\">\n        <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 15px; color: #E8C26A\">Toca la galleta para abrirla</span>\n      </button>\n    </template>\n    <template sc-if=\"{{fc.open}}\">\n      <div style=\"position: relative; height: 92px\" aria-hidden=\"true\">\n        <img class=\"gm-px gm-fcL\" src=\"px/fc_left.png\" alt=\"\" style=\"position: absolute; left: 50%; top: 4px; width: 66px\">\n        <img class=\"gm-px gm-fcR\" src=\"px/fc_right.png\" alt=\"\" style=\"position: absolute; left: 50%; top: 4px; width: 66px\">\n        <span class=\"gm-crumb\" style=\"left: 44%; top: 70px\"></span><span class=\"gm-crumb\" style=\"left: 55%; top: 76px; animation-delay: .1s\"></span><span class=\"gm-crumb\" style=\"left: 49%; top: 82px; animation-delay: .2s\"></span>\n      </div>\n      <div class=\"gm-slip\" aria-live=\"polite\">\n        <span style=\"display: inline-block; font-family: 'Times New Roman', Times, serif; font-size: 12px; padding: 2px 8px; background: {{fc.tagBg}}; color: #FFFFFF\">{{fc.tag}}</span>\n        <p style=\"margin: 8px 0 0; font-family: 'Times New Roman', Times, serif; font-size: 19px; line-height: 1.4; color: #1E1A22\">{{fc.text}}</p>\n        <div style=\"margin-top: 10px; padding-top: 8px; border-top: 2px dashed #D5D9E2; font-family: 'Times New Roman', Times, serif; font-size: 12.5px; color: #5A6478; line-height: 1.5\">{{fc.lucky}}</div>\n      </div>\n      <button type=\"button\" onClick=\"{{fc.again}}\" style=\"font-family: 'Times New Roman', Times, serif; font-size: 16px; min-height: 46px; border: 0; background: #C8283C; color: #FFFFFF; cursor: pointer; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); box-shadow: inset -3px -3px 0 rgba(0,0,0,.25), inset 3px 3px 0 rgba(255,255,255,.25)\">Otra galleta</button>\n    </template>\n  </div>\n  <template sc-if=\"{{pomoBox.on}}\">\n    <button type=\"button\" class=\"gm-pbox\" onClick=\"{{pomoBox.go}}\" aria-label=\"Pomodoro: {{pomoBox.phase}}, quedan {{pomoBox.clock}}. Abrir el temporizador\" style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 12px 16px; border: 0; cursor: pointer; text-align: left; background: {{pomoBox.bg}}; color: #FFFFFF; clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px); box-shadow: inset -3px -3px 0 rgba(0,0,0,.25), inset 3px 3px 0 rgba(255,255,255,.18)\">\n      <span style=\"display: flex; flex-direction: column; gap: 2px; min-width: 0\">\n        <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: #E8C26A\">Pomodoro</span>\n        <span style=\"font-family: 'Times New Roman', Times, serif; font-size: 14px; opacity: .9\">{{pomoBox.phase}}{{pomoBox.paused}}</span>\n      </span>\n      <span role=\"timer\" aria-live=\"off\" style=\"font-family: 'Times New Roman', Times, serif; font-size: 34px; line-height: 1; letter-spacing: .02em; font-variant-numeric: tabular-nums\">{{pomoBox.clock}}</span>\n    </button>\n  </template>\n</aside>\n\n<template sc-if=\"{{hasBanner}}\">\n  <div role=\"alert\" style=\"position: fixed; right: 20px; bottom: 84px; width: min(380px, calc(100% - 40px)); padding: 16px 18px; border-radius: 18px; background: #FFFFFF; border: 1.5px solid {{banner.bd}}; box-shadow: 0 14px 40px rgba(46,26,34,.25); z-index: 11; color: #2E1A22\">\n    <div style=\"display: flex; gap: 10px; align-items: flex-start\"><span style=\"font-size: 22px; line-height: 1\">{{banner.ico}}</span><div style=\"flex: 1\"><strong style=\"display: block; font-size: 15px\">{{banner.titulo}}</strong><span style=\"display: block; font-size: 13px; color: #5A4650; margin-top: 4px; line-height: 1.5\">{{banner.corto}}</span></div></div>\n    <div style=\"display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px\"><button type=\"button\" class=\"gm-mini\" onClick=\"{{banner.cerrar}}\">Cerrar</button><button type=\"button\" class=\"gm-chip is-on\" onClick=\"{{banner.go}}\">{{banner.btn}}</button></div>\n  </div>\n</template>\n<template sc-if=\"{{hasToast}}\">\n  <div role=\"status\" style=\"position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); max-width: calc(100% - 32px); padding: 14px 22px; border-radius: 16px; background: #2E1A22; color: #FFFFFF; font-size: 14px; box-shadow: 0 10px 30px rgba(46,26,34,.25); z-index: 10\">{{toast}}</div>\n</template>\n</div>\n</template>\n","\nbody{margin:0;background:#FFFFFF;font-family:'Times New Roman', Times, serif;color:#2E1A22}\n*{box-sizing:border-box} button,input,select{font:inherit;color:inherit}\na{color:#7A1F3D}a:hover{color:#5C1530}\n.gm-shell{display:flex;flex-wrap:wrap;min-height:100vh}\n.gm-side{flex:0 0 244px;background:#F3E7E3;display:flex;flex-direction:column;padding:28px 0 24px 18px;gap:8px}\n.gm-main{flex:999 1 560px;min-width:0;background:#FFFFFF;padding:28px clamp(20px,3.4vw,48px) 48px}\n.gm-right{flex:1 1 300px;background:#F8F1EE;padding:28px 24px;display:flex;flex-direction:column;gap:16px}\n.gm-tab{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 16px;border:0;background:transparent;border-radius:16px 0 0 16px;cursor:pointer;text-align:left;color:#5C1530;font-weight:500;font-size:15px}\n.gm-tab-sm{min-height:44px;font-size:14px}\n.gm-tab:hover{background:#EAD8D2}\n.gm-tab.is-on{background:#FFFFFF;color:#7A1F3D;font-weight:600;box-shadow:-6px 4px 14px rgba(122,31,61,.08)}\n.gm-card{transition:transform .18s ease,box-shadow .18s ease;cursor:pointer}\n.gm-card:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(122,31,61,.14)}\n.gm-btn{cursor:pointer;transition:background .15s ease} .gm-btn:hover{filter:brightness(.95)}\n.gm-chip{min-height:40px;padding:8px 16px;border-radius:999px;border:1px solid #E3CFC9;background:#FFFFFF;color:#5C1530;cursor:pointer;font-size:14px}\n.gm-chip.is-on{background:#7A1F3D;border-color:#7A1F3D;color:#FFFFFF}\n.gm-pick{cursor:pointer;border:1.5px solid #E6D3CE;background:#FFFFFF}\n.gm-pick.is-on{border-color:#7A1F3D;background:#F8F1EE;box-shadow:0 0 0 3px #EFE1DC}\n.gm-nq{width:100%;box-sizing:border-box;border:1.5px solid #E3CFC9;border-radius:12px;padding:10px 12px;font:16px 'Times New Roman', Times, serif;color:#2E1A22;background:#FFFFFF;min-height:44px;resize:vertical}\n.gm-srs{cursor:pointer;transition:transform .12s ease}.gm-srs:hover{transform:translateY(-2px)}\n.gm-pet{position:absolute;z-index:2}\n.gm-iso{position:relative;width:100%;aspect-ratio:4/3}\n.gm-px{image-rendering:pixelated;image-rendering:crisp-edges}\n.gm-furn{position:absolute;padding:0;border:0;background:transparent;cursor:pointer;line-height:0}\n.gm-furn.is-sel img{filter:drop-shadow(0 0 0 #FFFFFF) drop-shadow(2px 0 0 #FFFFFF) drop-shadow(-2px 0 0 #FFFFFF) drop-shadow(0 2px 0 #FFFFFF) drop-shadow(0 -2px 0 #FFFFFF) !important}\n.gm-furn.is-deco:hover img{filter:brightness(1.12) !important}\n.gm-slot{position:absolute;width:7%;aspect-ratio:2/1;transform:translate(-50%,-50%);border:0;padding:0;cursor:pointer;z-index:900;background:transparent;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}\n.gm-slot::before{content:\"\";position:absolute;inset:0;background:rgba(255,255,255,.75);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%,50% 0,50% 18%,18% 50%,50% 82%,82% 50%,50% 18%);animation:gm-slotp 1s steps(2) infinite}\n@keyframes gm-slotp{50%{opacity:.4}}\n.gm-mtile{display:flex;align-items:center;gap:12px;margin:10px 18px 0 6px;padding:10px;border:1px solid #E6D3CE;background:#FFFFFF;cursor:pointer;border-radius:16px}\n.gm-mtile:hover{border-color:#4F7CAC}\n.gm-mtile.is-on{border-color:#1E3250;box-shadow:0 0 0 2px #1E3250}\n.gm-fcbtn{display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 0 8px;border:0;background:transparent;cursor:pointer;width:100%}\n.gm-fcbob{animation:gm-fcb 1.4s steps(2) infinite}\n@keyframes gm-fcb{50%{transform:translateY(-6px) rotate(-3deg)}}\n.gm-fcL{animation:gm-fcl .45s steps(3) forwards}\n.gm-fcR{animation:gm-fcr .45s steps(3) forwards}\n@keyframes gm-fcl{from{transform:translate(-50%,0)}to{transform:translate(-115%,6px) rotate(-14deg)}}\n@keyframes gm-fcr{from{transform:translate(-50%,0)}to{transform:translate(15%,6px) rotate(14deg)}}\n.gm-crumb{position:absolute;width:5px;height:5px;background:#C47C26;animation:gm-cr .6s steps(3) forwards}\n@keyframes gm-cr{to{transform:translateY(10px);opacity:0}}\n.gm-slip{background:#FBFAF7;padding:14px 16px;transform-origin:50% 0;animation:gm-slip .5s steps(4) .25s both;box-shadow:0 0 0 3px #C8283C,0 0 0 6px #FBFAF7;margin:3px}\n@keyframes gm-slip{from{transform:scaleY(0)}to{transform:scaleY(1)}}\n.gm-spin{width:18px;height:18px;border:3px solid rgba(255,255,255,.3);border-top-color:#FFFFFF;border-radius:50%;animation:gm-rot 1s linear infinite;flex-shrink:0}@keyframes gm-rot{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.gm-fcbob,.gm-fcL,.gm-fcR,.gm-slip,.gm-crumb{animation:none}}\n.gm-glow{position:absolute;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,214,150,.55) 0%,rgba(255,214,150,0) 65%);pointer-events:none;mix-blend-mode:screen}\n@keyframes gm-float{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-70px) scale(1.1)}}\n.gm-heart{position:absolute;opacity:0;animation:gm-float 1.4s ease-out forwards;pointer-events:none}\n@keyframes gm-pop{0%{transform:scale(0)}60%{transform:scale(1.15)}100%{transform:scale(1)}}.gm-pop{animation:gm-pop .35s ease-out}\n@keyframes gm-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@keyframes gm-hop{0%,100%{transform:translateY(0)}30%{transform:translateY(-40px)}60%{transform:translateY(0)}78%{transform:translateY(-12px)}}\n.gm-breathe{animation:gm-breathe 3s ease-in-out infinite}.gm-hop{animation:gm-hop .9s ease-out 2}\n@media (prefers-reduced-motion:reduce){.gm-breathe,.gm-hop,.gm-heart,.gm-pop{animation:none}}\n\n@media (max-width:820px){.gm-side{flex-basis:100%;padding:16px;box-sizing:border-box;max-width:100vw;min-width:0;overflow:hidden}.gm-side>*{max-width:100%;box-sizing:border-box}.gm-tabs{flex-direction:row !important;overflow-x:auto}.gm-tab{border-radius:14px;min-width:max-content}.gm-tab.is-on{box-shadow:none}.gm-navlabel{display:none}.gm-sidefoot{padding-right:0 !important}.gm-deco{display:none}.gm-right{padding:20px 16px}}\n.gm-spin-d{width:14px;height:14px;border-width:2px;border-color:rgba(122,31,61,.25);border-top-color:#7A1F3D}\n.gm-mini{min-height:32px;min-width:32px;padding:4px 10px;border-radius:999px;border:1px solid #E3CFC9;background:#FFFFFF;color:#5C1530;cursor:pointer;font:inherit;font-size:13px}.gm-mini:hover{background:#F8F1EE}\n.gm-databtn{display:inline-flex;align-items:center;gap:6px;border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:999px;padding:6px 14px;font:500 13px \"Times New Roman\",Times,serif;cursor:pointer;min-height:34px}.gm-databtn:hover{background:#F8F1EE}.gm-databtn:focus-within{outline:2px solid #7A1F3D;outline-offset:2px}\n",function(DCLogic){

function GMdom(dk, id) { var d = GM.get("dominadas", { infos: {} }); return !!(d.infos && d.infos[dk + "|" + id]); }
var RISA = [
  "Tu cerebro tiene más pestañas abiertas que tu navegador. Cierra una y abre tus apuntes.",
  "Dato comprobado: las diapositivas no se aprenden por ósmosis. Ya lo intentamos con la almohada.",
  "Si la escala de Glasgow midiera las ganas de estudiar un lunes, hoy tendrías 3. Un pomodoro y subes a 15.",
  "El café no cuenta como horas de estudio. Mirar el PPT mientras tomas café, tampoco.",
  "Tu yo del día del examen te manda saludos… y una lista de reclamos.",
  "Procrastinar no es una medida de prevención primaria. Lo revisé.",
  "Mindi apostó todas sus neuronitas a que hoy terminas un tema. No la dejes en quiebra.",
  "Estudiar 5 minutos sigue siendo infinitamente más que 0. Las matemáticas están de tu lado.",
  "Las diapositivas no muerden. Bueno, las de Normativa un poquito.",
  "Hoy tu signo es Epidemiología, con ascendente en repaso.",
  "Un mapa mental al día mantiene al estrés en la lejanía.",
  "Tus apuntes te extrañan. Dicen que ya no los visitas."
];
var REGANO = [
  "¿Otra vez el celular? El SERUMS no se aprueba viendo historias. Suelta eso y abre tus apuntes.",
  "Mindi está cruzada de brazos: hoy todavía no hiciste ni un pomodoro. Son solo 25 minutos.",
  "Esta galleta se niega a darte un mensaje bonito hasta que repases algo. Así de simple.",
  "Te estoy viendo. Ese «ahorita empiezo» ya lleva un buen rato.",
  "Si hoy no estudias, mañana el temario será el mismo y tú tendrás un día menos. Piénsalo.",
  "Galleta en huelga: no hay suerte sin repaso."
];
var LUCKY_T = ["Epidemiología", "Salud pública", "Normativa sanitaria", "Terapia física", "Anatomía", "APS", "Determinantes sociales"];
var MSGS = [
  "Cada pequeño esfuerzo que haces hoy construye la profesional que serás mañana.",
  "No necesitas aprenderlo todo en un día. Necesitas avanzar un poco cada día.",
  "Confía en todo lo que estás construyendo.",
  "Cada tema que dominas es un paso más cerca de tu meta.",
  "Descansa cuando lo necesites, pero no olvides por qué comenzaste.",
  "Tu futuro profesional también se construye en esos días en los que decides no rendirte.",
  "Lo que hoy parece difícil, mañana será parte de todo lo que sabes.",
  "La constancia vence a la prisa. Hoy, un tema más.",
  "Estudiar cansada también cuenta. Lo importante es que sigues aquí.",
  "No compitas con nadie: compite con la versión de ti que empezó este camino.",
  "Un repaso hoy es una duda menos el día del examen.",
  "Tu disciplina de hoy es la tranquilidad de mañana.",
  "Equivocarte en el banco de preguntas es aprender antes del examen, no después.",
  "Eres más capaz de lo que tu cansancio te hace creer.",
  "Cada página que lees es una inversión en tu futuro.",
  "Respira. Ordena. Avanza. Un tema a la vez.",
  "La profesional que quieres ser ya se está formando en estas horas de estudio.",
  "No importa lo lento que vayas, siempre que no te detengas.",
  "Hoy no tienes que ser perfecta, solo constante.",
  "Recuerda todo lo que ya aprendiste: no empiezas de cero.",
  "Tu esfuerzo silencioso hablará por ti el día del examen.",
  "Las metas grandes se alcanzan con hábitos pequeños.",
  "Celebra cada tema terminado. Te lo has ganado.",
  "La duda es parte del camino; la preparación es tu respuesta.",
  "Cuando sientas que no puedes más, haz solo cinco minutos más.",
  "Tu vocación de servir merece toda esta preparación.",
  "Hoy siembras conocimiento; pronto cosecharás confianza.",
  "Organizar tu estudio también es estudiar.",
  "Mereces sentirte orgullosa de cada día que eliges seguir.",
  "Cada concepto que entiendes hoy es una herramienta para cuidar a otros mañana.",
  "Paso a paso también se llega lejos.",
  "Tu mente es más fuerte cuando la tratas con paciencia.",
  "El examen mide lo que sabes, no lo que vales. Y sabes mucho.",
  "Lo difícil no es señal de que no puedes; es señal de que estás creciendo.",
  "Un descanso a tiempo también es parte del plan.",
  "Vuelve a tu porqué cada vez que te falte energía.",
  "Hoy es un buen día para dominar un tema más.",
  "Tu futuro yo te agradecerá esta hora de estudio.",
  "La seguridad llega con la práctica. Sigue practicando.",
  "Estás construyendo algo grande, incluso en los días tranquilos."
];
var DATOS = [
  ["Salud pública", "La Declaración de Alma-Ata (1978), de la Conferencia Internacional sobre Atención Primaria de Salud convocada por la OMS y UNICEF, situó a la atención primaria como la clave para lograr «salud para todos».", "OMS · Declaración de Alma-Ata, 1978"],
  ["Normativa", "La Ley N.° 26842, Ley General de Salud del Perú, se publicó en 1997 y establece que la protección de la salud es de interés público.", "Ley N.° 26842, Diario Oficial El Peruano, 1997"],
  ["Normativa", "El SERUMS se creó por la Ley N.° 23330, Ley del Servicio Rural y Urbano Marginal de Salud, de 1981.", "Ley N.° 23330, 1981"],
  ["Normativa", "La Ley N.° 29344 (2009) es la Ley Marco de Aseguramiento Universal en Salud.", "Ley N.° 29344, 2009"],
  ["Evaluación", "La Escala de Coma de Glasgow puntúa de 3 a 15 y evalúa tres respuestas: apertura ocular, respuesta verbal y respuesta motora.", "Teasdale y Jennett, The Lancet, 1974"],
  ["Anatomía", "El nervio frénico nace de las raíces C3, C4 y C5 y es el nervio motor del diafragma.", "Moore, Anatomía con orientación clínica"],
  ["Terapia física", "En la escala de Daniels de fuerza muscular, el grado 3 indica que el músculo completa el movimiento contra la gravedad, sin resistencia añadida.", "Daniels y Worthingham, Pruebas funcionales musculares"],
  ["Epidemiología", "La letalidad divide las muertes por una enfermedad entre los casos de esa enfermedad; la mortalidad las divide entre toda la población.", "OPS · Módulos de Principios de Epidemiología"],
  ["Epidemiología", "La incidencia cuenta los casos nuevos en un periodo; la prevalencia cuenta todos los casos existentes en un momento o periodo.", "OPS · Módulos de Principios de Epidemiología"],
  ["Promoción de la salud", "La Carta de Ottawa (1986), de la Primera Conferencia Internacional sobre Promoción de la Salud, definió cinco áreas de acción, entre ellas crear entornos favorables.", "OMS · Carta de Ottawa, 1986"]
];
var GRADES = [
  { k: "again", label: "Otra vez", next: "1 min", when: "en 1 min", reward: 1, bg: "#F6ECE8", fg: "#9B2C2C", bd: "#F2C4C4" },
  { k: "hard", label: "Difícil", next: "1 min", when: "en 1 min", reward: 2, bg: "#F3F0F1", fg: "#3A2530", bd: "#DDD3D7" },
  { k: "good", label: "La sabía", next: "10 min", when: "en 10 min", reward: 3, bg: "#E4F2E6", fg: "#2F6B3A", bd: "#BFDFC4" },
  { k: "easy", label: "Fácil", next: "4 días", when: "en 4 días", reward: 4, bg: "#FFFFFF", fg: "#5C1530", bd: "#E3CFC9" }
];
var FOODS = [
  ["Ceviche", "bowl", 30, 20, "#F6EBD9", "#E8862E", "#7A3FA0", "ceviche"],
  ["Lomo saltado", "plate", 35, 25, "#8A4B2A", "#F2C14E", "#C0392B", "lomo"],
  ["Ají de gallina", "plate", 30, 22, "#F2C14E", "#FFFFFF", "#3A2530", "aji"],
  ["Arroz con pollo", "plate", 35, 25, "#4F9A5B", "#C9873E", "#F2C14E", "arrozpollo"],
  ["Pollo a la brasa", "plate", 40, 30, "#B8652A", "#F2C14E", "#4F9A5B", "brasa"],
  ["Papa a la huancaína", "plate", 20, 15, "#F2C14E", "#F6EBD9", "#2E1A22", "huancaina"],
  ["Causa limeña", "dessert", 20, 15, "#F6D55C", "#C0392B", "#4F9A5B", "causa"],
  ["Anticuchos", "skewer", 25, 18, "#7A2E1F", "#9B3B26", "#F2C14E", "anticuchos"],
  ["Picarones", "rings", 15, 12, "#C9873E", "#5C2A0A", "#5C2A0A", "picarones"],
  ["Arroz con leche", "dessert", 12, 10, "#FBF3E4", "#8A5A3B", "#C9873E", "arrozleche"],
  ["Mazamorra morada", "dessert", 12, 10, "#5B2A6E", "#F2C14E", "#F28C6B", "mazamorra"],
  ["Chicha morada", "cup", 10, 6, "#5B2A6E", "#F28C6B", "#F28C6B", "chicha"],
  ["Emoliente", "cup", 10, 6, "#8BA65A", "#F2C14E", "#F2C14E", "emoliente"]

];
var SHOP = [
  { title: "Para empezar", items: [
    { key: "lentes", slot: "face", name: "Lentes de lectura", price: 50, img: "a7547c23d070214e954c58316f1435d1", desc: "Para leer tus diapositivas sin forzar la vista." },
    { key: "guantes", slot: "hands", name: "Guantes rojos", price: 60, img: "4ed64970e3caefc50561f21a090488fa", desc: "Manitos calentitas para las madrugadas de repaso." },
    { key: "gorro", slot: "head", name: "Gorro de lana", price: 80, img: "a52973fd00bbc3593ee4676308f76838", desc: "Rojo, con pompón blanco y botón dorado." },
    { key: "bufanda", slot: "neck", name: "Bufanda tejida", price: 90, img: "a4deb8a426dd98bef564475b16ee0f23", desc: "Abrigadita y del color de GABMIND." } ] },
  { title: "Cuando ya llevas semanas", items: [
    { key: "lentesSol", slot: "face", name: "Lentes de sol", price: 120, img: "52778f823236c7b3904c686ad0e13ec2", desc: "Para el descanso después del simulacro." },
    { key: "cartera", slot: "bag", name: "Cartera negra", price: 150, img: "b3deaaa48617b7260d34ed7492799430", desc: "Con lacito y detalles dorados." },
    { key: "chompa", slot: "body", name: "Chompa navideña", price: 180, img: "0042eb2b95d82104253b43d46b66429a", desc: "Tejida en azul marino con franjas rojas y blancas." },
    { key: "mochila", slot: "bag", name: "Mochila azul", price: 200, img: "e4ec341f293ea56841e631cffafe8047", desc: "Para llevar tus apuntes a todos lados." } ] },
  { title: "La meta", items: [
    { key: "casaca", slot: "body", name: "Casaca roja", price: 260, img: "4c85111ad847055b1ced74d0a4bfec43", desc: "Elegante, con cierre dorado." },
    { key: "uniforme", slot: "body", name: "Uniforme clínico", price: 350, img: "61c83edd88d03b033ed20ea5a552173b", desc: "El que usarás en tu SERUMS." },
    { key: "graduacion", slot: "head", name: "Birrete de graduada", price: 450, img: "82cc50118c545a7cf11e740f9c637d60", desc: "Un ensayo de tu gran día." } ] }
];
var PX = {"f_cama": "px/f_cama.png", "f_escritorio": "px/f_escritorio.png", "f_librero": "px/f_librero.png", "f_mesita": "px/f_mesita.png", "f_planta": "px/f_planta.png", "f_puff": "px/f_puff.png", "f_tema_acogedor": "px/f_tema_acogedor.png", "f_tema_halloween": "px/f_tema_halloween.png", "f_tema_navidad": "px/f_tema_navidad.png", "f_tema_primavera": "px/f_tema_primavera.png", "f_tema_study": "px/f_tema_study.png", "f_tema_verano": "px/f_tema_verano.png", "food_aji": "px/food_aji.png", "food_anticuchos": "px/food_anticuchos.png", "food_arrozleche": "px/food_arrozleche.png", "food_arrozpollo": "px/food_arrozpollo.png", "food_brasa": "px/food_brasa.png", "food_causa": "px/food_causa.png", "food_ceviche": "px/food_ceviche.png", "food_chicha": "px/food_chicha.png", "food_emoliente": "px/food_emoliente.png", "food_huancaina": "px/food_huancaina.png", "food_lomo": "px/food_lomo.png", "food_mazamorra": "px/food_mazamorra.png", "food_picarones": "px/food_picarones.png", "m_comiendo": "px/m_comiendo.png", "m_dormida": "px/m_dormida.png", "m_feliz": "px/m_feliz.png", "m_parpadeo": "px/m_parpadeo.png", "m_paso": "px/m_paso.png", "m_paso2": "px/m_paso2.png", "m_ropa_bufanda": "px/m_ropa_bufanda.png", "m_ropa_cartera": "px/m_ropa_cartera.png", "m_ropa_casaca": "px/m_ropa_casaca.png", "m_ropa_chompa": "px/m_ropa_chompa.png", "m_ropa_gorro": "px/m_ropa_gorro.png", "m_ropa_graduacion": "px/m_ropa_graduacion.png", "m_ropa_guantes": "px/m_ropa_guantes.png", "m_ropa_lentes": "px/m_ropa_lentes.png", "m_ropa_lentesSol": "px/m_ropa_lentesSol.png", "m_ropa_mochila": "px/m_ropa_mochila.png", "m_ropa_uniforme": "px/m_ropa_uniforme.png", "m_triste": "px/m_triste.png", "shell_acogedor_dia": "px/shell_acogedor_dia.png", "shell_acogedor_noche": "px/shell_acogedor_noche.png", "shell_halloween_dia": "px/shell_halloween_dia.png", "shell_halloween_noche": "px/shell_halloween_noche.png", "shell_navidad_dia": "px/shell_navidad_dia.png", "shell_navidad_noche": "px/shell_navidad_noche.png", "shell_primavera_dia": "px/shell_primavera_dia.png", "shell_primavera_noche": "px/shell_primavera_noche.png", "shell_study_dia": "px/shell_study_dia.png", "shell_study_noche": "px/shell_study_noche.png", "shell_verano_dia": "px/shell_verano_dia.png", "shell_verano_noche": "px/shell_verano_noche.png"};
function pxu(n) { return PX[n] || ""; }
var ISO_W = 600, ISO_H = 450, AFF = [[48.7859, -49.8796, 340.1353], [-27.4842, -26.8709, 298.1177]];
var FURN = {"cama": [106.1, 128.1, 199, 182], "escritorio": [102.1, 108.1, 156, 147], "librero": [92.1, 104.1, 124, 126], "mesita": [54.1, 70.1, 80, 91], "planta": [50.1, 70.1, 79, 87], "puff": [57.1, 38.1, 87, 60], "tema_acogedor": [50.1, 54.1, 87, 62], "tema_halloween": [38.1, 28.1, 85, 51], "tema_navidad": [62.1, 112.1, 119, 143], "tema_primavera": [37.1, 70.1, 54, 77], "tema_study": [35.1, 37.1, 70, 60], "tema_verano": [26.1, 29.1, 78, 38]};
var SLOTW = { P1: [-2.05, 2.1], P2: [0.0, 2.35], P3: [2.0, 2.35], R1: [2.55, 0.6], R2: [2.5, -0.9], F1: [-1.6, -0.7], F2: [0.6, -0.9], F3: [-2.5, 0.4] };
var FGROUP = { cama: "back", librero: "back", escritorio: "back", mesita: "small", planta: "small", puff: "small", tema: "small" };
var GSLOTS = { back: ["P1", "P2", "P3"], small: ["R1", "R2", "F1", "F2", "F3"] };
var FNAME = { cama: "Cama", librero: "Librero", escritorio: "Escritorio", mesita: "Mesita de noche", planta: "Planta", puff: "Puf", tema: "Decoración del tema" };
function isoPt(x, y) { return [AFF[0][0] * x + AFF[0][1] * y + AFF[0][2], AFF[1][0] * x + AFF[1][1] * y + AFF[1][2]]; }
function isoInv(u, v) { var a = AFF[0][0], b = AFF[0][1], c = AFF[1][0], d = AFF[1][1], det = a * d - b * c, U = u - AFF[0][2], V = v - AFF[1][2]; return [(d * U - b * V) / det, (-c * U + a * V) / det]; }
function isoZ(x, y) { return Math.round(500 - (x + y) * 40); }
var THEMES = [
  { id: "navidad", name: "Navidad", desc: "Árbol, regalos y guirnaldas de luces.", wall: "#8B1E3F", side: "#6A1830", dot: "#96294A", rug: "#1E3250", rug2: "#D2405A", sw: "#2E8B57", sw2: "#E04B4B" },
  { id: "primavera", name: "Primavera", desc: "Flores, banderines y colores suaves.", wall: "#8B1E3F", side: "#6A1830", dot: "#9A2E4E", rug: "#1E3250", rug2: "#F4E6E0", sw: "#C77A8A", sw2: "#9FD3A5" },
  { id: "acogedor", name: "Acogedor", desc: "Lucecitas cálidas y un puf suave.", wall: "#6E1F33", side: "#4A1C24", dot: "#7A2A40", rug: "#1E3250", rug2: "#C9A24A", sw: "#FFE08A", sw2: "#C9BFEA" },
  { id: "halloween", name: "Halloween", desc: "Calabazas y banderines.", wall: "#4A1C24", side: "#2E1218", dot: "#55222C", rug: "#15121C", rug2: "#E8862E", sw: "#E8862E", sw2: "#6B3FA0" },
  { id: "verano", name: "Verano", desc: "Sombrero de playa, pelota y conchitas.", wall: "#8B1E3F", side: "#6A1830", dot: "#96294A", rug: "#1E3250", rug2: "#F6D58A", sw: "#FFD36B", sw2: "#9CC7EA" },
  { id: "study", name: "Study room", desc: "Libros apilados y detalles académicos.", wall: "#4A1C24", side: "#2E1218", dot: "#5A2430", rug: "#1E3250", rug2: "#D2405A", sw: "#7A1F3D", sw2: "#B98763" }
];
var GAMES = [
  ["bloques", "Bloques", "Encaja las piezas que caen y completa filas.", "#1E3250"],
  ["sudoku", "Sudoku", "Números del 1 al 9 sin repetir.", "#E6EDF6"],
  ["fusion", "Fusión", "Une fichas iguales hasta llegar a 2048.", "#4A1C24"],
  ["memoria", "Memoria", "Encuentra las parejas de cartas.", "#4F7CAC"],
  ["sopa", "Sopa de letras", "Palabras de salud escondidas.", "#F2F0F4"],
  ["burbujas", "Burbujas", "Junta 3 del mismo color y revienta.", "#15121C"],
  ["tres", "Tres en raya", "Corazones contra las estrellas de Mindi.", "#8B1E3F"],
  ["tubos", "Tubos de colores", "Ordena los colores en cada tubo.", "#2C4468"],
  ["palabra", "Adivina la palabra", "Descubre la palabra en 6 intentos.", "#E6EDF6"],
  ["puzzle", "Rompecabezas", "Desliza las piezas y arma a Mindi.", "#7A1F3D"]
];
var STAGES = [[0, "Semillita"], [60, "Brotecito"], [150, "Mente curiosa"], [300, "Doctora en formación"], [500, "Profesional SERUMS"]];
function clamp(v) { return Math.max(0, Math.min(100, v)); }
function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r; }
function shuffled(n, avoidFirst) {
  var a = [];
  for (var i = 0; i < n; i++) a.push(i);
  for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
  if (a[0] === avoidFirst && n > 1) { var s = a[0]; a[0] = a[n - 1]; a[n - 1] = s; }
  return a;
}
var INFO_STYLES = [{ id: "ilustrado", label: "Ilustrado" }, { id: "mnemo", label: "Mnemotecnia" }, { id: "apuntes", label: "Apuntes a mano" }];
var STYLE_WHY = {
  ilustrado: "Para temas con conceptos, fechas y clasificaciones: cada bloque tiene su color e ícono para que lo ubiques de memoria.",
  mnemo: "Para secuencias o listas que debes recitar en orden (ABCDE, SAMPLER): una letra gigante por paso, qué hacer y qué preguntar.",
  apuntes: "Para temas teóricos y largos: parece tu cuaderno, con lo clave subrayado en rojo y un truco para recordar al final."
};

var MAX_PAGES = 20;
function fmtDate(ms) { var d = new Date(ms); return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear(); }
function daysTo(iso) { if (!iso) return null; var p = iso.split("-"), t = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / 86400000); }
/* temas que sí tienen contenido para estudiar (no solo preguntas ni datos del curso) */
function studyTemas(an, dk) { var ts = an.temas.filter(function (t) { return !GMX.isAdmin(t.titulo) && (!dk || !dk.slides || !dk.slides.length || GMX.contentSlides(dk, t.desde, t.hasta) > 0); }); return ts.length ? ts : an.temas; }
/* hojas muy resumidas: unas 15 diapositivas de contenido por hoja, juntando temas vecinos */
function recPagesFor(an, dk) { var ts = studyTemas(an, dk), n = 0; ts.forEach(function (t) { n += dk && dk.slides && dk.slides.length ? GMX.contentSlides(dk, t.desde, t.hasta) : (t.hasta - t.desde + 1); }); return Math.max(1, Math.min(MAX_PAGES, ts.length, Math.ceil(n / 15))); }
var WD = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { view: "home", preview: null, infoFilter: "all", anSel: null, anStep: 1, pages: 0,
      pdfN: 0, pdfNombre: "", pushSt: "", pushBusy: false, bannerOff: {}, q: "", topic: "Todos", src: "all", open: {}, toast: "", pick: {}, showAlts: {}, altMode: "siempre", banq: false, qBusy: "", nq: null, delQ: "",
      petTab: "feed", eating: false, hopping: false, eatDish: "", fx: false, game: "", petX: 0.3, petY: -0.3, walking: false, facing: 1, walkDur: 1, deco: false, decoSel: "",
      fc: { open: false, cat: "animo", i: 0, n: 1 }, dato: Math.floor(Date.now() / 86400000) % DATOS.length, toolPick: "",
      up: null, delAsk: "", viewDeck: "", busy: "", err: "", infoStyle: "" };
  }
  componentWillUnmount() { clearTimeout(this._t); clearInterval(this._iv); clearTimeout(this._e); clearTimeout(this._h); clearTimeout(this._w); clearTimeout(this._fx); }
  componentDidMount() {
    var self = this;
    this._iv = setInterval(function () { self.tick(); }, 1000);
    window.addEventListener("hashchange", function () { self.fromHash(); });
    this.fromHash();
    setTimeout(function () { self.findMissingQs(); }, 1500);
    this._pdfs = this._pdfs || []; this._notif = this._notif || {};
    try { GMX.J.avisos().forEach(function (x) { self._notif[x.id] = 1; }); } catch (e) {}
    setTimeout(function () { try { GMX.J.run(); } catch (e) {} }, 2500);
    if (this.state.view === "procesos" || (location.hash || "") === "#procesos") setTimeout(function () { self.pushCheck(); }, 300);
  }
  findMissingQs() {
    var self = this;
    if (this._qsRun || !GM.get("perfil", {}).creado) return;
    var dk = GM.decks().filter(function (d) { return !d.pregBuscadas && !d._qsFail; })[0];
    if (!dk) { if (this.state.qBusy) this.setState({ qBusy: "" }); GMX.autoSummaries(); return; }
    this._qsRun = true;
    this.setState({ qBusy: "Buscando las preguntas con alternativas de «" + dk.nombre + "»…" });
    GMX.extractQuestions(dk).then(function (qs) {
      var d2 = GM.deck(dk.id); if (!d2) return; d2 = GM.clone(d2);
      d2.preguntas = (d2.preguntas || []).filter(function (q) { return !q.info && q.alts; }).concat(qs); d2.pregBuscadas = true; GM.putDeck(d2);
      self.notify("«" + dk.nombre + "»: " + (qs.length ? qs.length + (qs.length === 1 ? " pregunta con alternativas" : " preguntas con alternativas") + " en tu banco." : "no encontré preguntas con alternativas en sus diapositivas."));
    }, function () { dk._qsFail = true; self.setState({ qBusy: "" }); }).then(function () { self._qsRun = false; if (!dk._qsFail) self.findMissingQs(); });
  }
  fromHash() {
    var h = (location.hash || "").slice(1), ok = ["home", "ppts", "info", "qa", "resumen", "flash", "nube", "analyze", "tools", "progress", "calendar", "logros", "games", "pet", "procesos"];
    if (ok.indexOf(h) >= 0 && h !== this.state.view) this.setState({ view: h, preview: null });
    if (h === "procesos") this.pushCheck();
  }
  go(v) { var self = this; return function () { self.nav(v); }; }
  nav(v, extra) { var o = Object.assign({ view: v, preview: null, err: "" }, extra || {}); if (v === "procesos") this.pushCheck(); this.setState(o); try { history.replaceState(null, "", "#" + v); } catch (e) {} window.scrollTo(0, 0); }
  hearts() {
    var self = this;
    this.setState({ fx: false });
    setTimeout(function () { self.setState({ fx: true }); }, 20);
    clearTimeout(this._fx); this._fx = setTimeout(function () { self.setState({ fx: false }); }, 1900);
  }
  walkTo(x, y) {
    var self = this, st = this.state, m = GMX.mindi();
    if (m.sleeping) { this.notify("Mindi está durmiendo. Despiértala primero."); return; }
    if (y === undefined) { y = -1.2 + Math.random() * 2.0; }
    x = Math.max(-2.3, Math.min(2.3, x)); y = Math.max(-1.4, Math.min(1.0, y));
    var a = isoPt(st.petX, st.petY), b = isoPt(x, y), dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (dist < 4) return;
    var dur = Math.max(0.5, Math.round(dist / 55 * 100) / 100);
    this.setState({ petX: x, petY: y, walking: true, facing: b[0] < a[0] ? -1 : 1, walkDur: dur });
    clearTimeout(this._w); this._w = setTimeout(function () { self.setState({ walking: false }); }, dur * 1000);
  }
  tick() {
    var s0 = this.state;
    var pm = GMX.P.tick(); if (pm) this.notify(pm);
    if (s0.game && s0.view === "games" && !document.hidden) {
      var gs = GMX.gameAdd(1);
      if (gs >= GMX.LIMIT) { this.setState({ game: "" }); this.notify("Se terminaron tus 30 minutos de juego de hoy. ¡Buen descanso! Mañana hay más."); }
    }
    if (s0.view === "pet" && !s0.walking && !s0.eating && !s0.hopping && !GMX.P.working() && Math.random() < 0.18) {
      var m = GMX.mindi(); if (!m.sleeping) this.walkTo(-2.2 + Math.random() * 4.4);
    }
    if ((this._jn = (this._jn || 0) + 1) % 20 === 0) { try { GMX.J.run(); } catch (e) {} }
    this.avisoCheck();
    if (s0.view === "pet" || s0.view === "games" || GMX.J.running() || (this._n = (this._n || 0) + 1) % 30 === 0) this.forceUpdate();
    else if (GMX.P.state().running && !this.pomoLive()) this.forceUpdate();
  }
  /* con el pomodoro corriendo, cada segundo solo cambia el reloj del cuadradito: se actualiza ese texto sin redibujar toda la app */
  pomoLive() {
    var b = document.querySelector(".gm-pbox"), t = b && b.querySelector('[role="timer"]'); if (!t) return false;
    var Ps = GMX.P.state(), c = GMX.P.clock(GMX.P.left(Ps)), ph = Ps.phase === "work" ? "Concentraci\u00f3n" : (Ps.phase === "short" ? "Descanso corto" : "Descanso largo");
    if (t.textContent !== c) t.textContent = c;
    b.setAttribute("aria-label", "Pomodoro: " + ph + ", quedan " + c + ". Abrir el temporizador");
    return true;
  }
  exportData() {
    var self = this, txt = JSON.stringify(GM.exportAll()), name = "gabmind-mis-datos-" + GM.today() + ".json";
    function fallback() { try { var u = URL.createObjectURL(new Blob([txt], { type: "application/json" })), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); self.notify("Listo: se descargó «" + name + "». Ábrelo con «Cargar mis datos» en tu otro dispositivo."); } catch (e) { self.notify("No se pudo descargar el archivo."); } }
    var use = window.claude && window.claude.use ? window.claude.use("downloads") : Promise.resolve(null);
    Promise.resolve(use).then(function (dl) {
      if (!dl) return fallback();
      return dl.save({ filename: name, data: txt }).then(function () { self.notify("Listo: se guardó «" + name + "». Ábrelo con «Cargar mis datos» en tu otro dispositivo."); }, function () { self.notify("No se guardó el archivo. Vuelve a intentarlo cuando quieras."); });
    }, fallback);
  }
  importData(f) {
    var self = this, r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        var n = o && o.decks ? Object.keys(o.decks).length : 0;
        if (!o || o.app !== "GABMIND") throw new Error("Ese archivo no es una copia de GABMIND.");
        self._imp = o; self.setState({ impN: n, impFecha: o.fecha ? new Date(o.fecha).toLocaleDateString("es-PE") : "" });
      } catch (e) { self.notify((e && e.message && /GABMIND/.test(e.message)) ? e.message : "No pude leer ese archivo. Usa el que descargaste con «Copiar mis datos»."); }
    };
    r.onerror = function () { self.notify("No pude abrir ese archivo."); };
    r.readAsText(f);
  }
  /* ---------- Procesar y generar todo ---------- */
  pushCheck() { var self = this; try { GMX.J.push.estado().then(function (e) { self.setState({ pushSt: e }); }, function () { self.setState({ pushSt: "sin" }); }); } catch (e) {} }
  pushDo(fn, ok) { var self = this; if (this.state.pushBusy) return; this.setState({ pushBusy: true }); Promise.resolve().then(fn).then(function (e) { self.setState({ pushBusy: false, pushSt: typeof e === "string" ? e : self.state.pushSt }); if (ok) self.notify(ok); }, function (er) { self.setState({ pushBusy: false }); self.notify((er && er.message) || "No se pudo."); self.pushCheck(); }); }
  avisoCheck() {
    var self = this, nuevos = GMX.J.avisos().filter(function (a) { return !a.leido && !self._notif[a.id]; });
    nuevos.forEach(function (a) {
      self._notif[a.id] = 1;
      try {
        if (document.hidden && window.Notification && Notification.permission === "granted") {
          var n = new Notification(a.titulo, { body: a.tipo === "ok" ? "Se han procesado tus diapositivas y todos tus recursos de estudio ya están disponibles. ¡Es momento de aprender!" : String(a.texto || "").slice(0, 180), tag: a.id });
          n.onclick = function () { try { window.focus(); } catch (e) {} self.openAviso(a); n.close(); };
        }
      } catch (e) {}
    });
    if (nuevos.length) this.forceUpdate();
  }
  openAviso(a) { GMX.J.leer(a.id); this.nav("procesos", { jobSel: a.jobId || "" }); var id = "job-" + (a.jobId || ""); setTimeout(function () { var el = document.getElementById(id); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 120); }
  pdfAdd(list) {
    var add = Array.prototype.slice.call(list || []), malos = add.filter(function (f) { return !/\.pdf$/i.test(f.name) && f.type !== "application/pdf"; });
    add = add.filter(function (f) { return malos.indexOf(f) < 0; });
    var self = this; add.forEach(function (f) { if (!self._pdfs.some(function (g) { return g.name === f.name && g.size === f.size; })) self._pdfs.push(f); });
    if (malos.length) this.notify("Aquí solo van PDF. No agregué: " + malos.map(function (f) { return f.name; }).join(", ") + ".");
    this.setState({ pdfN: this._pdfs.length });
  }
  pdfGo() {
    var self = this, files = this._pdfs.slice(), nombre = this.state.pdfNombre;
    if (!files.length) return;
    if (!GM.get("perfil", {}).creado) { this.notify("Primero crea tu perfil."); return; }
    try { if (window.Notification && Notification.permission === "default") Notification.requestPermission(); } catch (e) {}
    this._pdfs = []; this.setState({ pdfN: 0, pdfNombre: "" });
    GMX.J.start(files, nombre).catch(function (e) { self.notify((e && e.message) || "No se pudo empezar."); });
    this.nav("procesos");
    this.notify("¡Listo! Estoy leyendo tus PDF. Puedes seguir en cualquier sección; te aviso cuando todo esté listo.");
  }
  procVals() {
    var self = this, st = this.state, J = GMX.J, jobs = J.jobs().slice().reverse(), avisos = J.avisos().slice().reverse();
    var unread = avisos.filter(function (a) { return !a.leido; });
    var act = jobs.filter(function (j) { return j.estado === "activo"; })[0];
    function fecha(t) { try { return new Date(t).toLocaleString("es-PE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); } catch (e) { return ""; } }
    var procTxt = "";
    if (act) {
      var cur = J.ETAPAS.filter(function (x) { return act.etapas[x[0]] && act.etapas[x[0]].e === "proceso"; })[0];
      var vivo = J.live(act.id);
      procTxt = "«" + act.nombre + "» · " + (vivo || (cur ? cur[1] + "…" : (J.mine(act) || J.running() ? "en cola…" : "esperando…")));
    }
    var EST = { pendiente: ["Pendiente", "○", "#F1E6E2", "#8A5566", "#8A5566"], proceso: ["En proceso", "", "#FBECEE", "#7A1F3D", "#7A1F3D"], ok: ["Completada", "✓", "#E3F1E6", "#2F6B3A", "#2F6B3A"], error: ["Error", "!", "#FDE7E3", "#A3261C", "#A3261C"] };
    var procs = jobs.map(function (j) {
      var dk = j.deckId ? GM.deck(j.deckId) : null, vivo = J.live(j.id), fo = J.faltan(j), falt = Object.keys(fo).map(function (k) { return fo[k]; });
      var et = J.ETAPAS.map(function (x) {
        var e = j.etapas[x[0]] || { e: "pendiente", m: "" }, k = EST[e.e] || EST.pendiente;
        var msg = e.e === "proceso" ? (vivo || e.m || "Trabajando…") : (e.m || "");
        if (e.e === "proceso" && !(J.mine(j) && J.running()) && x[0] !== "lectura") msg = (J.aqui(j) || J.esteDisp(j) ? "Detenido por ahora (se cerró la app o la pantalla se apagó). Toca «▶ Continuar ahora». " : "Trabajando en el otro dispositivo… ") + (e.m || "");
        return { label: x[1], estado: k[0], ico: e.e === "proceso" ? "⋯" : k[1], bg: k[2], fg: k[3], tc: k[4], msg: msg, hasMsg: !!msg, mc: e.e === "error" ? "#A3261C" : "#5A4650" };
      });
      var perdido = !!j.deckId && !dk && j.estado !== "activo" && (!window.claude || window.GMCLOUD || (GM.supa && !GM.supaLoading));
      if (perdido) falt = ["no se guardó en tu cuenta; vuelve a subir los PDF con «Procesar y generar todo»"];
      var estado = perdido ? "No se guardó" : j.estado === "listo" ? (falt.length ? "Incompleto" : "Listo") : j.estado === "error" ? "Con pendientes" : j.estado === "pausado" ? "En pausa" : j.estado === "cancelado" ? "Cancelado" : "En proceso";
      var go = function (v, extra) { return function () { self.nav(v, extra); }; };
      return {
        anchor: "job-" + j.id, nombre: j.nombre, fecha: fecha(j.creado), archivos: (j.archivos || []).map(function (a, i) { return (i + 1) + ". " + a; }).join("  ·  "),
        estado: estado, estBg: j.estado === "listo" && !falt.length ? "#E3F1E6" : j.estado === "listo" ? "#FFF6E9" : j.estado === "error" ? "#FDE7E3" : "#FBECEE", estFg: j.estado === "listo" && !falt.length ? "#2F6B3A" : j.estado === "listo" ? "#6B4210" : j.estado === "error" ? "#A3261C" : "#7A1F3D",
        border: st.jobSel === j.id ? "2px solid #7A1F3D" : "1px solid #E6D3CE", etapas: et,
        canRetry: !!dk && (j.estado === "error" || (j.estado === "listo" && falt.length > 0)), retryLbl: j.estado === "listo" ? "↻ Completar lo que falta" : "↻ Reintentar lo pendiente",
        otro: j.estado === "activo" && !J.aqui(j) && !J.esteDisp(j), otroTxt: "Esta clase quedó a cargo de otra pantalla o navegador. Si no la estás usando allá, toca «Seguir en este dispositivo» y continúa aquí.",
        canTraer: j.estado === "activo" && !J.aqui(j) && !J.esteDisp(j) && !!j.deckId,
        canAhora: j.estado === "activo" && !!j.deckId && (J.aqui(j) || J.esteDisp(j)) && !(J.mine(j) && J.running()),
        traer: function () { J.traer(j.id); self.notify("Sigo procesando «" + j.nombre + "» en este dispositivo."); },
        faltaTxt: perdido ? "Este material no llegó a guardarse en tu cuenta (la clase era muy grande; ya está corregido). Vuelve a subir los PDF con «Procesar y generar todo»." : falt.length && j.estado === "listo" ? "Ojo: falta " + falt.join(" · ") + ". Toca «Completar lo que falta»." : "", hasFalta: perdido || !!(falt.length && j.estado === "listo"), canPause: j.estado === "activo" && !!j.deckId && J.aqui(j), canCancel: j.estado === "activo" || j.estado === "pausado",
        cancelar: function () { J.cancelar(j.id); self.notify("Cancelado. Lo que ya se había creado se queda; puedes quitarlo del panel."); }, paused: j.estado === "pausado",
        pausar: function () { J.pausar(j.id); self.notify("En pausa. Termina lo que estaba creando en ese momento y no sigue hasta que toques «Continuar»."); },
        continuar: function () { J.continuar(j.id); self.notify("Continuando «" + j.nombre + "»…"); }, hasDeck: !!dk && j.estado !== "activo", canQuitar: j.estado !== "activo",
        retry: function () { J.retry(j.id); self.notify("Retomando lo pendiente de «" + j.nombre + "»…"); },
        quitar: function () { J.quitar(j.id); self.forceUpdate(); },
        goRes: go("resumen"), goInfo: go("info", { infoFilter: j.deckId }), goFlash: go("flash"), goQa: go("qa", { src: j.deckId, topic: "Todos" }), goMapas: go("tools", { toolPick: "mapas" })
      };
    });
    var b = unread.filter(function (a) { return !st.bannerOff[a.id]; })[0], banner = null;
    if (b) banner = { titulo: b.titulo, corto: b.tipo === "ok" ? "Se han procesado tus diapositivas y todos tus recursos de estudio ya están disponibles. ¡Es momento de aprender!" : String(b.texto || "").slice(0, 220), ico: b.tipo === "ok" ? "🎉" : "⚠️", bd: b.tipo === "ok" ? "#7A1F3D" : "#D97A3A", btn: b.tipo === "ok" ? "Ver mi material" : "Ver qué falta",
      go: function () { self.openAviso(b); }, cerrar: function () { var o = Object.assign({}, self.state.bannerOff); o[b.id] = 1; self.setState({ bannerOff: o }); } };
    if (!this._pdfs) this._pdfs = [];
    var pdfList = this._pdfs.map(function (f, i, arr) {
      function mv(d) { return function () { var a = self._pdfs, k = i + d; if (k < 0 || k >= a.length) return; var t = a[i]; a[i] = a[k]; a[k] = t; self.setState({ pdfN: a.length }); self.forceUpdate(); }; }
      return { n: i + 1, name: f.name, size: f.size > 1048576 ? (f.size / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(f.size / 1024)) + " KB", up: mv(-1), down: mv(1),
        del: function () { self._pdfs.splice(i, 1); self.setState({ pdfN: self._pdfs.length }); self.forceUpdate(); } };
    });
    var cs = this._pdfs.map(function (f) { return GMX.categoria(f.name.replace(/\.pdf$/i, "")); });
    var ph = !cs.length ? "" : cs.length === 1 ? this._pdfs[0].name.replace(/\.pdf$/i, "") : (cs.every(function (c) { return c.key === cs[0].key; }) ? cs[0].nombre : this._pdfs[0].name.replace(/\.pdf$/i, ""));
    return {
      isProc: st.view === "procesos", goProc: function () { self.nav("procesos"); }, procOn: !!act, procTxt: procTxt,
      showBell: true, tabProc: st.view === "procesos" ? "is-on" : "", nUnread: unread.length, hasUnread: unread.length > 0,
      hasAvisos: avisos.length > 0, avisosL: avisos.slice(0, 6).map(function (a) { return { titulo: a.titulo, texto: a.texto, fecha: fecha(a.at), nuevo: a.leido ? "" : " · nuevo", ico: a.tipo === "ok" ? "🎉" : "⚠️", bg: a.leido ? "#FFFFFF" : (a.tipo === "ok" ? "#F6EAEE" : "#FFF6E9"), bd: a.tipo === "ok" ? "#E6D3CE" : "#E8C98E", go: function () { self.openAviso(a); } }; }),
      leerTodo: function () { J.leer(); self.forceUpdate(); },
      procNone: !jobs.length, procs: procs, hasBanner: !!banner && st.view !== "procesos", banner: banner || { titulo: "", corto: "", ico: "", bd: "", btn: "", go: null, cerrar: null },
      pdfHas: pdfList.length > 0, pdfList: pdfList, pdfNombre: st.pdfNombre, pdfPh: "Nombre de la clase (si lo dejas vacío: «" + ph + "»)",
      setPdfNombre: function (e) { self.setState({ pdfNombre: e.target.value }); },
      pdfAdd: function (e) { var fs = Array.prototype.slice.call(e.target.files || []); try { e.target.value = ""; } catch (x) {} self.pdfAdd(fs); },
      pdfGo: function () { self.pdfGo(); },
      pushTxt: st.pushBusy ? "Un momento…" : ({
        claude: "Este link de Claude no puede mandar avisos al celular. En tu celular y en tu tablet abre GABMIND desde https://gabriela-02-sv.github.io/Gabmind/ (inicia sesión con tu correo) y toca aquí «Activar en este dispositivo». Te llegará el aviso aunque tengas la app cerrada, sin importar en qué dispositivo se procesó tu clase.",
        sin: "Este navegador no permite notificaciones. En Android usa Chrome; en iPhone o iPad, Safari con la app agregada a la pantalla de inicio.",
        instalar: "En iPhone o iPad primero agrega GABMIND a tu pantalla de inicio: en Safari toca Compartir → «Agregar a inicio». Luego ábrela desde ese ícono, entra aquí y toca «Activar».",
        bloqueado: "Las notificaciones están bloqueadas para GABMIND en este dispositivo. Actívalas en los ajustes del navegador (Notificaciones) y vuelve aquí.",
        off: "Activa los avisos en cada dispositivo donde los quieras (celular, tablet, laptop). Te llegarán aunque GABMIND esté cerrada.",
        on: "Activados en este dispositivo ✓. Cuando una clase termine (o algo quede pendiente) te llegará una notificación."
      }[st.pushSt] || "Revisando…"),
      pushCanOn: st.pushSt === "off" && !st.pushBusy, pushIsOn: st.pushSt === "on" && !st.pushBusy,
      pushOn: function () { self.pushDo(function () { return GMX.J.push.activar(); }, "¡Listo! Este dispositivo recibirá tus avisos."); },
      pushOff: function () { self.pushDo(function () { return GMX.J.push.desactivar(); }, "Avisos desactivados en este dispositivo."); },
      pushTest: function () { self.pushDo(function () { return GMX.J.push.prueba(); }, ""); }
    };
  }
  notify(m) {
    var self = this;
    this.setState({ toast: m });
    clearTimeout(this._t);
    this._t = setTimeout(function () { self.setState({ toast: "" }); }, 3600);
  }
  /* ---------- subir archivos ---------- */
  upload(files) {
    var self = this; files = Array.prototype.slice.call(files || []);
    if (!files.length) return;
    var i = 0;
    function next() {
      if (i >= files.length) { self.setState({ up: null }); self.findMissingQs(); return; }
      var f = files[i++];
      if (f.size > 80 * 1024 * 1024) { self.setState({ up: { name: f.name, err: "El archivo pesa más de 80 MB. Divídelo o expórtalo como PDF más liviano." } }); return; }
      self.setState({ up: { name: f.name, step: "Leyendo el archivo…" } });
      GMX.readFile(f, function (a, b) { self.setState({ up: { name: f.name, step: "Leyendo diapositiva " + a + " de " + b + "…" } }); }).then(function (slides) {
        return GMX.readImages(slides, function (a, b) { self.setState({ up: { name: f.name, step: "Leyendo las imágenes con IA (varias a la vez): " + a + " de " + b + " diapositivas listas…" } }); }).then(function (res) { return { n: slides.length, res: res }; });
      }).then(function (o) {
        var res = o.res, slides = res.slides;
        var withText = slides.filter(function (s) { return (s || "").trim(); }).length;
        if (!withText) throw new Error(res.fallo ? "«" + f.name + "» solo tiene imágenes y no se pudieron leer: " + (res.fallo === "not_granted" ? "acepta el permiso de la IA y súbelo otra vez." : res.fallo === "rate_limited" ? "la IA está ocupada, espera un minuto y súbelo otra vez." : "la IA no está disponible aquí.") : "No encontré texto en «" + f.name + "», ni en sus imágenes.");
        var ext = (f.name.split(".").pop() || "").toUpperCase();
        var dk = { id: GM.uid(), nombre: f.name.replace(/\.[^.]+$/, ""), tipo: ext, creado: Date.now(), slides: slides.map(function (s) { return String(s || "").slice(0, 8000); }), imagenes: res.imagenes, imgPend: res.pendientes || [], infos: [], preguntas: [], mapas: [], analisis: null };
        self.setState({ up: { name: f.name, step: "Buscando las preguntas con alternativas de tus diapositivas…" } });
        return GMX.extractQuestions(dk, function (a, b) { if (b > 1) self.setState({ up: { name: f.name, step: "Buscando las preguntas con alternativas: parte " + a + " de " + b + "…" } }); })
          .then(function (qs) { dk.preguntas = qs; dk.pregBuscadas = true; }, function () { dk.preguntas = []; dk.pregBuscadas = false; })
          .then(function () { return { dk: dk, res: res, o: o }; });
      }).then(function (w) {
        var dk = w.dk, res = w.res, o = w.o;
        GM.putDeck(dk);
        var leidas = res.imagenes.filter(function (x) { return !x.error; }).length, imp = res.imagenes.filter(function (x) { return x.importante; }).length;
        var msg = "«" + dk.nombre + "» se guardó: " + o.n + " diapositivas leídas";
        if (leidas) msg += ", y " + leidas + (leidas === 1 ? " con imágenes" : " con imágenes") + " (" + imp + " con contenido útil para estudiar)";
        msg += ". " + (dk.pregBuscadas ? (dk.preguntas.length ? dk.preguntas.length + (dk.preguntas.length === 1 ? " pregunta con alternativas pasó" : " preguntas con alternativas pasaron") + " a tu banco." : "No encontré preguntas con alternativas en esta presentación.") : "No pude buscar sus preguntas; lo intentaré de nuevo cuando vuelvas a entrar.");
        if (res.fallo) msg += " Ojo: " + (res.pendientes || []).length + " diapositivas con imágenes quedaron sin leer porque " + (res.fallo === "not_granted" ? "no se dio permiso a la IA" : res.fallo === "rate_limited" ? "la IA estaba ocupada" : "la IA no está disponible aquí") + ". Puedes volver a subir el archivo.";
        self.notify(msg);
        next();
      }).catch(function (e) { self.setState({ up: { name: f.name, err: (e && e.message) || "No se pudo leer el archivo." } }); });
    }
    next();
  }
  /* ---------- análisis y generación con IA ---------- */
  runAnalysis() {
    var self = this, dk = GM.deck(this.state.anSel);
    if (!dk) { this.notify("Primero elige una presentación."); return; }
    if (this.state.busy) return;
    if (dk.analisis) { this.setState({ anStep: 2, pages: recPagesFor(dk.analisis, dk), err: "" }); return; }
    this.setState({ busy: "Analizando «" + dk.nombre + "» con IA… puede tardar un minuto.", err: "" });
    GMX.analyze(dk).then(function (an) {
      var d2 = GM.deck(dk.id); if (!d2) return; d2 = GM.clone(d2); d2.analisis = an; GM.putDeck(d2);
      self.setState({ busy: "", anStep: 2, pages: recPagesFor(an, GM.deck(self.state.anSel)) });
    }).catch(function (e) { self.setState({ busy: "", err: (e && e.message) || "No se pudo analizar." }); });
  }
  reanalyze() { var dk = GM.deck(this.state.anSel); if (!dk) return; dk = GM.clone(dk); dk.analisis = null; GM.putDeck(dk); this.setState({ anStep: 1 }); var self = this; setTimeout(function () { self.runAnalysis(); }, 0); }
  generate() {
    var self = this, dk = GM.deck(this.state.anSel);
    if (!dk || !dk.analisis || this.state.busy) return;
    var temas = studyTemas(dk.analisis, dk), pages = Math.max(1, Math.min(temas.length, this.state.pages || recPagesFor(dk.analisis, dk)));
    var groups = []; for (var g = 0; g < pages; g++) groups.push([]);
    temas.forEach(function (t, i) { groups[Math.floor(i * pages / temas.length)].push(t); });
    var k = 0, made = 0, errs = [];
    function step() {
      if (k >= groups.length) {
        self.setState({ busy: "" });
        if (made) { GM.earn(10 * made, 10 * made); self.nav("info", { infoFilter: dk.id }); self.notify(made + (made === 1 ? " infografía creada" : " infografías creadas") + ". +" + (10 * made) + " neuronitas."); }
        if (errs.length) self.setState({ err: errs[0] });
        return;
      }
      var grp = groups[k++];
      self.setState({ busy: "Creando hoja " + k + " de " + groups.length + ": " + grp[0].titulo + "…" });
      GMX.makeSheet(GM.deck(dk.id) || dk, grp, k, groups.length).then(function (r) {
        var d2 = GM.clone(GM.deck(dk.id)); if (!d2) return;
        d2.infos = (d2.infos || []).concat([r.info]); d2.preguntas = (d2.preguntas || []).concat(r.preguntas); GM.putDeck(d2); made++;
      }).catch(function (e) { errs.push((e && e.message) || "Una hoja no se pudo crear."); if (e && (e.code === "no_ai" || e.code === "not_granted")) k = groups.length; }).then(step);
    }
    step();
  }
  importQs(files) {
    var self = this, out = [], i = 0;
    this.setState({ impBusy: true, impRes: null });
    function next() {
      if (i >= files.length) { self.setState({ impBusy: false, impRes: out, src: "all", topic: "Todos" }); var n = out.reduce(function (a, r) { return a + (r.nuevas || 0); }, 0); self.notify(n ? n + (n === 1 ? " pregunta nueva agregada al banco." : " preguntas nuevas agregadas al banco.") : "No se agregaron preguntas nuevas."); return; }
      var f = files[i++];
      GMQ.importFile(f, GMX.questions()).then(function (r) { out.push(r); }, function (e) { out.push({ archivo: f.name, err: (e && e.message) || "No se pudo leer este archivo." }); }).then(next);
    }
    next();
  }
  delInfo(deckId, infoId) {
    var d2 = GM.deck(deckId); if (!d2) return; d2 = GM.clone(d2);
    var before = (d2.infos || []).length; d2.infos = (d2.infos || []).filter(function (x) { return x.id !== infoId; });
    if (d2.infos.length === before) return;
    GM.putDeck(d2); this.setState({ infoDel: "" }); this.notify("Infografía eliminada. Lo demás sigue igual.");
  }
  fixCortadas() {
    var self = this, list = []; GM.decks().forEach(function (d) { if (d.fuenteEliminada) return; (d.infos || []).forEach(function (x) { if (GMX.infoCortada(x)) list.push([d.id, x.id]); }); });
    var i = 0, ok = 0;
    this.setState({ cortAsk: false, cortRun: "0 de " + list.length });
    (function next() {
      if (i >= list.length) { self.setState({ cortRun: "" }); self.notify(ok + " de " + list.length + " infografías rehechas con frases completas."); return; }
      var it = list[i++]; self.setState({ cortRun: i + " de " + list.length });
      Promise.resolve(self.regenInfo(it[0], it[1])).then(function () { ok++; }, function () {}).then(function () { setTimeout(next, 300); });
    })();
  }
  regenInfo(deckId, infoId) {
    var self = this, dk = GM.deck(deckId); if (!dk || this.state.busy) return;
    var info = (dk.infos || []).filter(function (x) { return x.id === infoId; })[0]; if (!info) return;
    var temas = (dk.analisis && dk.analisis.temas || []).filter(function (t) { return t.hasta >= info.desde && t.desde <= info.hasta; });
    if (!temas.length) temas = [{ titulo: info.titulo, subtemas: [], desde: info.desde, hasta: info.hasta }];
    this.setState({ busy: "Volviendo a crear «" + info.titulo + "»…", err: "" });
    return GMX.makeSheet(dk, temas, 1, 1).then(function (r) {
      var d2 = GM.clone(GM.deck(deckId)); if (!d2) return;
      r.info.id = info.id; if (info.proceso) r.info.proceso = info.proceso; if (info.grupo != null) r.info.grupo = info.grupo;
      d2.infos = d2.infos.map(function (x) { return x.id === info.id ? r.info : x; });
      var keep = d2.preguntas.filter(function (q) { return q.info !== info.id; });
      r.preguntas.forEach(function (q) { q.info = info.id; });
      d2.preguntas = keep.concat(r.preguntas); GM.putDeck(d2);
      self.setState({ busy: "", infoStyle: "" }); self.notify("Infografía actualizada.");
    }).catch(function (e) { self.setState({ busy: "", err: (e && e.message) || "No se pudo volver a crear." }); });
  }
  renderVals() {
    var self = this, st = this.state;
    var perfil = GM.get("perfil", {}), nombre = perfil.nombre || "";
    var decks = GM.decks();
    var nInfo = 0, nQsAll = 0; decks.forEach(function (d) { nInfo += (d.infos || []).length; nQsAll += (d.preguntas || []).length; });
    var allQs = GMX.questions();
    var cortadas = []; if (st.view === "info") decks.forEach(function (d) { if (d.fuenteEliminada) return; (d.infos || []).forEach(function (x) { if (GMX.infoCortada(x)) cortadas.push([d.id, x.id]); }); });

    /* estado de guardado */
    var cloud = GM.mode === "nube";
    var saveLabel = GM.supaLoading ? "Trayendo tu material de tu cuenta… (las clases grandes tardan un poquito)" + (GM.supaPartes ? " · " + GM.supaPartes + " partes" : "") + (GM.pullErr ? " · reintentando: " + GM.pullErr : "") : (window.claude && !window.GMCLOUD && !GM.supa && GM.pullErr) ? "No pude traer tu material de tu cuenta · toca «Actualizar» (no subas nada todavía)" : GM.supaError ? "No se pudo guardar en tu cuenta · se reintentará (no cierres GABMIND)" : cloud ? (GM.saveError && !GM.supa ? "No se pudo guardar el último cambio · se reintentará" : "Tu progreso se guarda en tu cuenta") : "Guardado solo en este navegador";

    /* PPTs */
    var liveDecks = decks.filter(function (p) { return !p.fuenteEliminada; });
    var ppts = liveDecks.map(function (p) {
      var asking = st.delAsk === p.id, viewing = st.viewDeck === p.id;
      var gone = !!p.fuenteEliminada;
      return { gone: gone, has: !gone, goneDate: gone ? fmtDate(p.fuenteEliminada.fecha) : "", name: p.nombre, type: p.tipo, date: fmtDate(p.creado), slides: gone ? p.fuenteEliminada.diapositivas : p.slides.length, nTopics: (p.infos || []).length, nQs: (p.preguntas || []).length,
        viewing: viewing, openLabel: viewing ? "Ocultar texto" : "Ver texto",
        imgLine: gone ? "" : (function () { var n = (p.imagenes || []).length, u = (p.imagenes || []).filter(function (x) { return x.importante; }).length; return n ? " · " + n + (n === 1 ? " imagen revisada" : " imágenes revisadas") + " (" + u + (u === 1 ? " útil" : " útiles") + ")" : ""; })(),
        slideList: viewing ? p.slides.map(function (s, i) {
          var im = (p.imagenes || []).filter(function (x) { return x.n === i + 1; })[0], pend = (p.imgPend || []).indexOf(i + 1) >= 0;
          var img = im ? (im.error ? "Imagen: no se pudo leer." : im.importante ? "Imagen leída: sirve para estudiar" + (im.motivo ? " (" + im.motivo + ")" : "") + ". Su texto ya está arriba y se usa en infografías y mapas." : "Imagen revisada: no aporta para estudiar" + (im.motivo ? " (" + im.motivo + ")" : "") + ". No se usa.") : (pend ? "Imagen sin leer: vuelve a subir el archivo para leerla." : "");
          return { n: i + 1, t: (s || "").trim() || "(sin texto)", hasImg: !!img, img: img, imgBg: im && im.importante ? "#EAF5EF" : "#F3F6FA", imgFg: im && im.importante ? "#0E6B50" : "#5A6478" };
        }) : [],
        open: function () { self.setState({ viewDeck: viewing ? "" : p.id }); },
        analyze: function () { self.nav("analyze", { anSel: p.id, anStep: 1 }); },
        asking: asking, notAsking: !asking,
        ren: st.renId === p.id, notRen: st.renId !== p.id, renVal: st.renId === p.id ? st.renVal : p.nombre,
        startRen: function () { self.setState({ renId: p.id, renVal: p.nombre }); },
        setRen: function (e) { self.setState({ renVal: e.target.value }); },
        cancelRen: function () { self.setState({ renId: "" }); },
        saveRen: function () { var v = (self.state.renVal || "").trim().slice(0, 120); if (!v) { self.notify("Escribe un nombre."); return; } var d2 = GM.clone(GM.deck(p.id)); d2.nombre = v; GM.putDeck(d2); self.setState({ renId: "" }); self.notify("Nombre cambiado a «" + v + "»."); },
        renKey: function (e) { if (e.key === "Enter") { var v = (self.state.renVal || "").trim().slice(0, 120); if (v) { var d2 = GM.clone(GM.deck(p.id)); d2.nombre = v; GM.putDeck(d2); self.setState({ renId: "" }); self.notify("Nombre cambiado a «" + v + "»."); } } else if (e.key === "Escape") self.setState({ renId: "" }); },
        del: function () { self.setState({ delAsk: p.id }); },
        cancelDel: function () { self.setState({ delAsk: "" }); },
        confirmDel: function () { GMX.dropSource(p.id); self.setState({ delAsk: "", viewDeck: "" }); self.notify("Se eliminó «" + p.nombre + "» de tus presentaciones. Sus infografías, ultra resúmenes, flash cards, preguntas y mapas siguen en sus secciones."); } };
    });
    var up = st.up || {};

    /* Infografías */
    var cats = [], catBy = {};
    decks.filter(function (d) { return (d.infos || []).length; }).forEach(function (p) {
      var c = GMX.categoria(p.nombre), g = catBy[c.key];
      if (!g) { g = catBy[c.key] = { key: c.key, nombre: c.nombre, decks: [], last: 0 }; cats.push(g); }
      g.decks.push({ p: p, num: c.num }); g.last = Math.max(g.last, p.creado || 0);
    });
    cats.sort(function (a, b) { return b.last - a.last; });
    cats.forEach(function (g) { g.decks.sort(function (a, b) { return (a.num == null ? 1e9 : a.num) - (b.num == null ? 1e9 : b.num) || (a.p.creado || 0) - (b.p.creado || 0); }); });
    var fDeck = GM.deck(st.infoFilter), fCat = fDeck ? GMX.categoria(fDeck.nombre).key : (String(st.infoFilter).indexOf("cat:") === 0 ? st.infoFilter.slice(4) : "");
    var infoChips = [{ id: "all", label: "Todas", on: st.infoFilter === "all" }].concat(cats.map(function (g) { var n = g.decks.reduce(function (a, x) { return a + x.p.infos.length; }, 0); return { id: "cat:" + g.key, label: g.nombre + " (" + n + ")", on: fCat === g.key }; }))
      .map(function (c) { return { label: c.label, cls: c.on ? "is-on" : "", pick: function () { self.setState({ infoFilter: c.id }); } }; });
    var catGroups = cats.filter(function (g) { return st.infoFilter === "all" || fCat === g.key; }).map(function (g) {
      var many = g.decks.length > 1 || g.decks[0].num != null;
      return { name: g.nombre, many: many, count: g.decks.length + (g.decks.length === 1 ? " presentación" : " presentaciones"), subs: g.decks.filter(function (x) { return !fDeck || x.p.id === fDeck.id || st.infoFilter.indexOf("cat:") === 0; }).map(function (x) { var p = x.p;
      return { name: many ? "Infografías de " + p.nombre : p.nombre, date: fmtDate(p.creado), items: p.infos.map(function (t) {
        return { title: t.titulo, sub: "Diapositivas " + t.desde + "–" + t.hasta,
          view: function () { self.setState({ preview: { deck: p.id, info: t.id }, infoStyle: "" }); window.scrollTo(0, 0); },
          regen: function () { self.regenInfo(p.id, t.id); }, canRegen: !p.fuenteEliminada,
          domAttr: GMdom(p.id, t.id) ? "true" : "false", domLbl: GMdom(p.id, t.id) ? "✓ Dominada" : "Ya dominada", domTitle: GMdom(p.id, t.id) ? "Toca para quitar la marca" : "Marca esta infografía como dominada",
          domBg: GMdom(p.id, t.id) ? "#E3F1E6" : "#FFFFFF", domFg: GMdom(p.id, t.id) ? "#2F6B3A" : "#5C1530", domBd: GMdom(p.id, t.id) ? "#BFDFC4" : "#E3CFC9",
          domToggle: function () { var k = p.id + "|" + t.id, on = !GMdom(p.id, t.id); GM.patch("dominadas", { infos: {} }, function (d) { d.infos = d.infos || {}; if (on) d.infos[k] = Date.now(); else delete d.infos[k]; }); self.notify(on ? "¡Bien! Marcada como dominada." : "Quitaste la marca de dominada."); self.forceUpdate(); },
          asking: st.infoDel === t.id, notAsk: st.infoDel !== t.id, ask: function () { self.setState({ infoDel: t.id }); }, cancel: function () { self.setState({ infoDel: "" }); },
          del: function () { self.delInfo(p.id, t.id); } };
      }) };
    }) };
    });
    var pvDeck = st.preview ? GM.deck(st.preview.deck) : null, pvInfo = pvDeck ? (pvDeck.infos || []).filter(function (x) { return x.id === st.preview.info; })[0] : null;
    var pvStyle = st.infoStyle || (pvInfo && pvInfo.estilo) || "ilustrado";
    var pv = pvInfo ? { title: pvInfo.titulo, source: pvDeck.nombre, meta: "Diapositivas " + pvInfo.desde + "–" + pvInfo.hasta, data: pvInfo, style: pvStyle, why: STYLE_WHY[pvStyle],
      chosen: "GABMIND eligió «" + (INFO_STYLES.filter(function (e) { return e.id === pvInfo.estilo; })[0] || INFO_STYLES[0]).label + "» para esta hoja.",
      styles: INFO_STYLES.map(function (e) { var on = e.id === pvStyle; return { label: e.label, on: on ? "true" : "false", bg: on ? "#7A1F3D" : "#FFFFFF", fg: on ? "#FFFFFF" : "#7A1F3D", bd: on ? "#7A1F3D" : "#B5707E", pick: function () { self.setState({ infoStyle: e.id }); } }; }),
      regen: function () { self.regenInfo(pvDeck.id, pvInfo.id); }, canRegen: !pvDeck.fuenteEliminada,
      del: function () { if (self.state.infoDel !== pvInfo.id) { self.setState({ infoDel: pvInfo.id }); self.notify("Toca «Eliminar» otra vez para confirmar. Solo se borra esta infografía."); return; } self.delInfo(pvDeck.id, pvInfo.id); self.setState({ preview: null }); } }
      : { title: "", source: "", meta: "", data: null, style: "ilustrado", why: "", chosen: "", styles: [] };

    /* Análisis */
    var sel = st.anSel ? GM.deck(st.anSel) : null, an = sel && sel.analisis;
    var anChoices = decks.filter(function (p) { return !p.fuenteEliminada; }).map(function (p) {
      return { name: p.nombre, slides: p.slides.length, date: fmtDate(p.creado) + (p.analisis ? " · ya analizada" : ""), cls: st.anSel === p.id ? "is-on" : "",
        pick: function () { self.setState({ anSel: p.id, err: "" }); } };
    });
    var anV = an ? { name: sel.nombre, slides: sel.slides.length, nTopics: an.temas.length, nSubs: an.temas.reduce(function (a, t) { return a + t.subtemas.length; }, 0), rec: recPagesFor(an, sel), recWord: recPagesFor(an, sel) === 1 ? "hoja A4" : "hojas A4",
      hasWarn: an.advertencias.length > 0, warning: an.advertencias.join(" "), nInfos: (sel.infos || []).length,
      topics: an.temas.map(function (t, i) { return { n: i + 1, title: t.titulo, range: "Diap. " + t.desde + "–" + t.hasta, subs: t.subtemas.map(function (s) { return { t: s }; }) }; }) }
      : { name: "", slides: 0, nTopics: 0, nSubs: 0, rec: 0, hasWarn: false, warning: "", topics: [], nInfos: 0 };
    var stepNow = st.anStep === 2 && an ? 3 : (st.busy && st.anStep === 1 ? 2 : 1);
    var steps = ["Elegir presentación", "Analizar contenido", "Revisar informe", "Generar"].map(function (label, i) {
      var done = i + 1 < stepNow, on = i + 1 === stepNow;
      return { n: i + 1, label: label,
        bg: on ? "#7A1F3D" : (done ? "#EFE1DC" : "#F8F1EE"), fg: on ? "#FFFFFF" : "#5C1530",
        dot: on ? "#FFFFFF" : (done ? "#7A1F3D" : "#FFFFFF"), dotFg: on ? "#7A1F3D" : (done ? "#FFFFFF" : "#7A5563") };
    });

    /* Banco de preguntas */
    var srs = GMX.S.all();
    var topics = ["Todos"]; allQs.forEach(function (q) { if (topics.indexOf(q.tema) < 0) topics.push(q.tema); });
    var ql = st.q.trim().toLowerCase();
    var filtered = allQs.filter(function (q) {
      if (st.topic !== "Todos" && q.tema !== st.topic) return false;
      if (st.src === "mine" ? !q.mine : (st.src !== "all" && q.deck !== st.src)) return false;
      if (ql && (q.p + " " + q.r + " " + q.tema).toLowerCase().indexOf(ql) === -1) return false;
      return true;
    });
    var shown = filtered.slice(0, st.qMore || 60);
    var qList = shown.map(function (q, idx) {
      var isOpen = !!st.open[q.id], c = srs[q.id], g = null;
      var hasAlts = !!(q.alts && q.alts.length), h = 0, hk = q.id + GM.today(); for (var hi = 0; hi < hk.length; hi++) h = (h * 31 + hk.charCodeAt(hi)) | 0;
      var altsHidden = hasAlts && !st.showAlts[q.id] && (st.altMode === "nunca" || (st.altMode === "aveces" && Math.abs(h) % 2 === 1));
      var picked = st.pick[q.id] || "";
      if (c && c.last) GRADES.forEach(function (x) { if (x.k === c.last) g = x; });
      var due = c && c.due ? c.due - Date.now() : 0;
      return { n: idx + 1, text: q.p, ans: q.r, topic: q.tema, source: q.deckName + (q.diap ? " · diapositiva " + q.diap : ""), isOpen: isOpen ? "true" : "false",
        showAlts: hasAlts && !altsHidden, altsHidden: altsHidden, modeTag: hasAlts ? (altsHidden ? "Sin alternativas: piensa la respuesta" : "Con alternativas") : "",
        hasModeTag: hasAlts, revealAlts: function () { var o = Object.assign({}, self.state.showAlts); o[q.id] = true; self.setState({ showAlts: o }); },
        alts: hasAlts ? q.alts.map(function (a) {
          var isPick = picked === a.l, known = !!q.clave, ok = a.l === q.clave, reveal = isOpen && known;
          var bg = reveal && ok ? "#E3F2EA" : (isPick && reveal && !ok ? "#FBE3E6" : (isPick ? "#EFE1DC" : "#FFFFFF"));
          var bd = reveal && ok ? "#2F8A5F" : (isPick && reveal && !ok ? "#C8283C" : (isPick ? "#7A1F3D" : "#E6D3CE"));
          var mark = reveal && ok ? " ✓" : (isPick && reveal && !ok ? " ✗" : "");
          return { l: a.l, t: a.t, bg: bg, bd: bd, mark: mark, pick: function () { if (self.state.pick[q.id]) return; var pk = Object.assign({}, self.state.pick); pk[q.id] = a.l; var o = Object.assign({}, self.state.open); o[q.id] = true; self.setState({ pick: pk, open: o }); } };
        }) : [],
        confirmed: !!q.confirmada, pending: !q.confirmada && hasAlts && !q.clave && q.estado !== "revisar", review: !q.confirmada && q.estado === "revisar",
        canMark: hasAlts && !q.confirmada && !q.clave, marking: hasAlts && !q.confirmada && !q.clave && st.markQ === q.id, markingAttr: st.markQ === q.id ? "true" : "false",
        markBg: st.markQ === q.id ? "#E3F2EA" : "#FFFFFF", markLabel: st.markQ === q.id ? "Cancelar" : "✓ Marcar respuesta correcta",
        markToggle: function () { self.setState({ markQ: self.state.markQ === q.id ? "" : q.id }); },
        markAlts: hasAlts && st.markQ === q.id ? q.alts.map(function (a) { return { l: a.l, t: a.t, pick: function () { self.setState({ confirmQ: { id: q.id, l: a.l, t: a.t } }); } }; }) : [],
        verdict: isOpen && picked && q.clave ? (picked === q.clave ? "¡Correcto!" : "Incorrecto: la respuesta es la " + q.clave + ")") : "", hasVerdict: !!(isOpen && picked && q.clave), verdictC: picked === q.clave ? "#2F6B3A" : "#B0283F",
        exp: q.exp || "", hasExp: isOpen && !!q.exp,
        showAns: isOpen && !!q.r, showNoAns: isOpen && !q.r, showGrade: isOpen,
        isGraded: !isOpen && !!g, gradeLabel: g ? g.label : "", gradeNext: g ? (due > 0 ? "en " + GMX.S.waitTxt(due) : "ya toca repasarla") : "", gradeBg: g ? g.bg : "#FFFFFF", gradeFg: g ? g.fg : "#5C1530",
        grades: GRADES.map(function (x) {
          return { label: x.label, next: GMX.S.preview(q.id, x.k), bg: x.bg, fg: x.fg, bd: x.bd, pick: function () {
            GMX.S.grade(q.id, x.k, { tema: q.tema, deck: q.deck });
            var o = Object.assign({}, self.state.open); o[q.id] = false;
            self.setState({ open: o });
            self.notify((x.k === "again" || x.k === "hard") ? "Se guardó en tu Repaso inteligente. +" + x.reward + " neuronitas para Mindi." : "Guardado: te la vuelvo a mostrar en " + GMX.S.preview(q.id, x.k) + ". +" + x.reward + " neuronitas.");
          } };
        }),
        btnLabel: isOpen ? "Ocultar respuesta" : "Mostrar respuesta", btnCls: isOpen ? "" : "is-on",
        favOn: c && c.fav ? "true" : "false", favIcon: c && c.fav ? "★ En marcadores" : "☆ Marcar", favTitle: "Guardar en Marcadores",
        favBg: c && c.fav ? "#7A1F3D" : "#FFFFFF", favFg: c && c.fav ? "#FFFFFF" : "#7A1F3D",
        favToggle: function () { var was = !!(c && c.fav); GMX.S.fav(q.id); self.notify(!was ? "Guardada en Marcadores (Herramientas de estudio)." : "Quitada de Marcadores. La pregunta sigue en el banco."); },
        mine: !!q.mine, delLabel: st.delQ === q.id ? "¿Seguro? Toca otra vez para borrar" : "Borrar pregunta",
        del: function () {
          if (self.state.delQ !== q.id) { self.setState({ delQ: q.id }); clearTimeout(self._dq); self._dq = setTimeout(function () { if (self.state.delQ === q.id) self.setState({ delQ: "" }); }, 6000); return; }
          if (q.mine) GM.patch("propias", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return x.id !== q.id; }); });
          else { var d2 = GM.deck(q.deck); if (d2) { d2 = GM.clone(d2); d2.preguntas = (d2.preguntas || []).filter(function (x) { return x.id !== q.id; }); GM.putDeck(d2); } }
          self.setState({ delQ: "" }); self.notify("Pregunta borrada del banco. Lo demás sigue igual."); },
        toggle: function () { var o = Object.assign({}, self.state.open); o[q.id] = !o[q.id]; var pk = self.state.pick; if (!o[q.id] && pk[q.id]) { pk = Object.assign({}, pk); delete pk[q.id]; } self.setState({ open: o, pick: pk }); } };
    });

    /* Mindi */
    var m = GMX.mindi();
    var mood = m.sleeping ? "dormida" : (st.eating ? "comiendo" : ((m.sat < 35 || m.joy < 30) ? "triste" : "feliz"));
    var studying = GMX.P.working();
    var say, status;
    if (mood === "dormida") { say = "Zzz… descansando para estudiar contigo mañana."; status = "durmiendo"; }
    else if (mood === "comiendo") { say = "¡Qué rico! Gracias por cuidarme."; status = "comiendo"; }
    else if (m.sat < 35) { say = "Tengo hambre… ¿me invitas algo rico?"; status = "tiene hambre"; }
    else if (m.joy < 30) { say = "Estoy un poquito aburrida. ¿Jugamos un rato?"; status = "algo aburrida"; }
    else if (studying) { say = "Estudiemos juntas. ¡Tú puedes!"; status = "estudiando contigo"; }
    else if (m.energy < 25) { say = "Estoy cansadita… ¿descansamos un ratito?"; status = "cansada"; }
    else if (!m.ganado) { say = "¡Hola" + (nombre ? ", " + nombre : "") + "! Gana neuronitas estudiando y me compras algo rico."; status = "feliz"; }
    else { say = "¡Hola" + (nombre ? ", " + nombre : "") + "! Hoy vamos a aprender mucho."; status = "feliz"; }
    var stIdx = 0; STAGES.forEach(function (s, i) { if (m.xp >= s[0]) stIdx = i; });
    var nextSt = STAGES[stIdx + 1];
    var xpW = nextSt ? Math.round(100 * (m.xp - STAGES[stIdx][0]) / (nextSt[0] - STAGES[stIdx][0])) : 100;
    var theme = THEMES[0]; THEMES.forEach(function (t) { if (t.id === m.theme) theme = t; });
    var hr = new Date().getHours(), night = hr >= 18 || hr < 6;
    var lay = m.layout;
    var spot = m.sleeping ? [SLOTW[lay.cama][0] + 0.05, SLOTW[lay.cama][1] + 0.1] : (studying ? [SLOTW[lay.escritorio][0] - 0.1, SLOTW[lay.escritorio][1] - 0.95] : [st.petX, st.petY]);
    var pp = isoPt(spot[0], spot[1]), MW = 80;
    var pet = { coins: m.coins, mood: mood, say: say, status: status,
      head: m.wear.head, face: m.wear.face, neck: m.wear.neck, body: m.wear.body, hands: m.wear.hands, bag: m.wear.bag,
      left: ((pp[0] - 0.496 * MW) / ISO_W * 100).toFixed(2) + "%", top: ((pp[1] - (m.sleeping ? 0.62 : 0.906) * MW) / ISO_H * 100).toFixed(2) + "%", w: (MW / ISO_W * 100).toFixed(2) + "%", z: m.sleeping ? 600 : isoZ(spot[0], spot[1]) + 1,
      dur: st.walkDur + "s", walking: st.walking && !m.sleeping, flip: st.facing, showHearts: !!st.fx, showFood: st.eating && !!st.eatDish, foodId: st.eatDish || "ceviche", showSay: !(st.eating && st.eatDish),
      bubblePos: "left: 50%; transform: translateX(-50%)",
      anim: st.hopping ? "gm-hop" : (st.walking ? "" : "gm-breathe"),
      sat: m.sat, satW: m.sat + "%", satColor: m.sat < 35 ? "#E0787F" : "#7FB685",
      energy: m.energy, energyW: m.energy + "%", joy: m.joy, joyW: m.joy + "%",
      stage: STAGES[stIdx][1], xpW: xpW + "%",
      xpText: nextSt ? (m.xp + " XP · faltan " + (nextSt[0] - m.xp) + " para «" + nextSt[1] + "»") : (m.xp + " XP · ¡evolución máxima!"),
      sleepLabel: m.sleeping ? "Despertar" : "Descansar" };
    var furn = Object.keys(lay).map(function (k) {
      var key = k === "tema" ? "tema_" + theme.id : k, mm = FURN[key], w = SLOTW[lay[k]], sp = isoPt(w[0], w[1]);
      return { label: FNAME[k] + (st.deco ? (st.decoSel === k ? " (seleccionado)" : ": tocar para mover") : ""), src: pxu("f_" + key),
        l: ((sp[0] - mm[0]) / ISO_W * 100).toFixed(2) + "%", t: ((sp[1] - mm[1]) / ISO_H * 100).toFixed(2) + "%", w: (mm[2] / ISO_W * 100).toFixed(2) + "%",
        z: isoZ(w[0], w[1]), pe: st.deco ? "auto" : "none", tab: st.deco ? "0" : "-1",
        cls: st.deco ? ("is-deco" + (st.decoSel === k ? " is-sel" : "")) : "",
        pick: function () { if (self.state.deco) self.setState({ decoSel: self.state.decoSel === k ? "" : k }); } };
    });
    var glows = [];
    if (night && !m.sleeping) { var mw = SLOTW[lay.mesita], mp = isoPt(mw[0], mw[1]); glows.push({ l: (mp[0] / ISO_W * 100).toFixed(2) + "%", t: ((mp[1] - 60) / ISO_H * 100).toFixed(2) + "%", z: isoZ(mw[0], mw[1]) + 2 });
      var dw = SLOTW[lay.escritorio], dp = isoPt(dw[0] + 0.6, dw[1] + 0.4); glows.push({ l: (dp[0] / ISO_W * 100).toFixed(2) + "%", t: ((dp[1] - 75) / ISO_H * 100).toFixed(2) + "%", z: isoZ(dw[0], dw[1]) + 2 }); }
    var slots = [];
    if (st.deco && st.decoSel) GSLOTS[FGROUP[st.decoSel]].forEach(function (sl) {
      if (lay[st.decoSel] === sl) return;
      var w = SLOTW[sl], sp = isoPt(w[0], w[1]);
      slots.push({ l: (sp[0] / ISO_W * 100).toFixed(2) + "%", t: (sp[1] / ISO_H * 100).toFixed(2) + "%", label: "Mover " + FNAME[st.decoSel] + " aquí",
        pick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); var sel = self.state.decoSel, other = null;
          GMX.mindiSave(function (mm) { var L = mm.layout, cur = L[sel]; Object.keys(L).forEach(function (k) { if (L[k] === sl) other = k; }); if (other) L[other] = cur; L[sel] = sl; });
          self.setState({ decoSel: "" }); self.notify(other ? FNAME[sel] + " y " + FNAME[other].toLowerCase() + " cambiaron de lugar." : FNAME[sel] + " cambió de lugar."); } });
    });
    var room = { shell: pxu("shell_" + theme.id + "_" + (night ? "noche" : "dia")), furn: furn, glows: glows, slots: slots,
      furnFilter: night ? "brightness(.62) saturate(.85) hue-rotate(-8deg)" : "none",
      deco: st.deco, decoCls: st.deco ? "is-on" : "", cursor: st.deco ? "default" : "pointer",
      decoHint: st.decoSel ? "Elige un rombo blanco para mover: " + FNAME[st.decoSel].toLowerCase() + ". Si está ocupado, se intercambian." : "Toca un mueble para moverlo.",
      decoToggle: function () { self.setState({ deco: !self.state.deco, decoSel: "" }); },
      decoDone: function (e) { if (e && e.stopPropagation) e.stopPropagation(); self.setState({ deco: false, decoSel: "" }); },
      floorClick: function (e) {
        if (self.state.deco) return;
        var r = e.currentTarget.getBoundingClientRect(), u = (e.clientX - r.left) / r.width * ISO_W, v = (e.clientY - r.top) / r.height * ISO_H;
        var wv = isoInv(u, v); self.walkTo(wv[0], wv[1]);
      },
      lampGlow: night && !m.sleeping, bulb: m.sleeping ? "#C9A9B4" : "#FFF1D6", darkness: m.sleeping ? 1 : 0, name: theme.name, isNight: night, isDay: !night };
    var foods = FOODS.map(function (f) {
      var can = m.coins >= f[3];
      return { id: f[7], name: f[0], fill: f[2],
        btn: can ? ("Dar · " + f[3]) : ("Te faltan " + (f[3] - m.coins)), btnBg: can ? "#7A1F3D" : "#EDE4E7", btnFg: can ? "#FFFFFF" : "#6E5560",
        feed: function () {
          var m2 = GMX.mindi();
          if (m2.sleeping) { self.notify("Mindi está durmiendo. Despiértala para darle de comer."); return; }
          if (m2.sat >= 100) { self.notify("Mindi ya está llenita."); return; }
          if (m2.coins < f[3]) { self.notify("Te faltan " + (f[3] - m2.coins) + " neuronitas. Repasa preguntas o haz un pomodoro para ganar más."); return; }
          GMX.mindiSave(function (mm) { mm.coins -= f[3]; mm.sat = clamp(mm.sat + f[2]); mm.joy = clamp(mm.joy + 5); });
          self.setState({ eating: true, eatDish: f[7] }); self.hearts();
          clearTimeout(self._e); self._e = setTimeout(function () { self.setState({ eating: false }); }, 1600);
        } };
    });
    var shop = SHOP.map(function (sec) {
      return { title: sec.title, items: sec.items.map(function (it) {
        var owned = !!m.owned[it.key], on = m.wear[it.slot] === it.key, can = m.coins >= it.price;
        var v = { name: it.name, desc: it.desc, img: pxu("m_ropa_" + it.key), bd: on ? "#BFDFC4" : "#E6D3CE" };
        if (on) { v.priceText = "Puesta ahora"; v.priceColor = "#2F6B3A"; v.btn = "Quitar"; v.btnBg = "#7A1F3D"; v.btnFg = "#FFFFFF"; }
        else if (owned) { v.priceText = "Es tuya"; v.priceColor = "#2F6B3A"; v.btn = "Ponérsela"; v.btnBg = "#EFE1DC"; v.btnFg = "#5C1530"; }
        else if (can) { v.priceText = it.price + " neuronitas"; v.priceColor = "#9B2C4A"; v.btn = "Comprar"; v.btnBg = "#7A1F3D"; v.btnFg = "#FFFFFF"; }
        else { v.priceText = it.price + " neuronitas"; v.priceColor = "#9B2C4A"; v.btn = "Te faltan " + (it.price - m.coins); v.btnBg = "#EDE4E7"; v.btnFg = "#6E5560"; }
        v.act = function () {
          var m2 = GMX.mindi();
          if (m2.wear[it.slot] === it.key) { GMX.mindiSave(function (mm) { mm.wear[it.slot] = ""; }); return; }
          if (m2.owned[it.key]) { GMX.mindiSave(function (mm) { mm.wear[it.slot] = it.key; }); return; }
          if (m2.coins < it.price) { self.notify("Te faltan " + (it.price - m2.coins) + " neuronitas. ¡Sigue estudiando!"); return; }
          GMX.mindiSave(function (mm) { mm.coins -= it.price; mm.owned[it.key] = true; mm.wear[it.slot] = it.key; mm.joy = clamp(mm.joy + 10); });
          self.notify("¡Compraste " + it.name + "! Mindi ya lo lleva puesto.");
        };
        return v;
      }) };
    });
    var themes = THEMES.map(function (t) { return { name: t.name, desc: t.desc, swatch: t.sw, swatch2: t.sw2, on: m.theme === t.id, cls: m.theme === t.id ? "is-on" : "", pick: function () { GMX.mindiSave(function (mm) { mm.theme = t.id; }); } }; });
    var petTabs = [["feed", "Alimentar"], ["shop", "Tienda"], ["deco", "Decorar"], ["pomo", "Estudiar juntas"], ["games", "Juegos"]].map(function (t) {
      return { label: t[1], cls: st.petTab === t[0] ? "is-on" : "", pick: function () { if (t[0] === "games") { self.nav("games", { game: "" }); return; } self.setState({ petTab: t[0] }); } };
    });
    var P = GMX.P.state(), pleft = GMX.P.left(P);
    var pomo = { phase: P.phase === "work" ? "Concentración" : (P.phase === "short" ? "Descanso corto" : "Descanso largo"), round: P.sessions + (P.phase === "work" ? 1 : 0), rounds: P.every, clock: GMX.P.clock(pleft),
      ring: P.running ? "#7A1F3D" : "#EFE1DC", toggleLabel: P.running ? "Pausar" : (pleft < GMX.P.len(P, P.phase) ? "Continuar" : "Empezar"),
      toggle: function () { GMX.P.toggle(); if (GMX.mindi().sleeping) GMX.mindiSave(function (mm) { mm.sleeping = false; }); },
      reset: function () { GMX.P.reset(); },
      skip: function () { GMX.P.skip(); },
      settings: [
        { label: "Concentración", value: P.work + " min", dec: function () { GMX.P.set("work", Math.max(5, P.work - 5)); }, inc: function () { GMX.P.set("work", Math.min(90, P.work + 5)); } },
        { label: "Descanso", value: P.short + " min", dec: function () { GMX.P.set("short", Math.max(1, P.short - 1)); }, inc: function () { GMX.P.set("short", Math.min(30, P.short + 1)); } },
        { label: "Sesiones por ciclo", value: "× " + P.every, dec: function () { GMX.P.set("every", Math.max(2, P.every - 1)); }, inc: function () { GMX.P.set("every", Math.min(8, P.every + 1)); } }
      ] };

    /* Juegos */
    var gSec = GMX.gameSec();
    var gl = (function () { var left = Math.max(0, GMX.LIMIT - gSec), cells = []; for (var i = 0; i < 30; i++) cells.push({ bg: i < Math.ceil(left / 60) ? (left < 300 ? "#C8283C" : "#F2F0F4") : "#15121C" });
      return { locked: left <= 0, canPlay: left > 0, clock: mmss(left), clockColor: left < 300 ? "#FF8A9A" : "#FFFFFF", cells: cells,
        label: left <= 0 ? "Tiempo de juego de hoy terminado" : (st.game ? "Jugando… el reloj está corriendo" : "Tiempo de juego que te queda hoy") }; })();

    /* Inicio */
    var dleft = daysTo(perfil.examen);
    var homeSub = dleft == null ? "¿Qué vamos a estudiar hoy?" : (dleft > 1 ? "Faltan " + dleft + " días para tu examen. ¿Qué vamos a estudiar hoy?" : (dleft === 1 ? "Tu examen es mañana. Repasa tranquila y descansa bien." : (dleft === 0 ? "¡Hoy es tu examen! Confía en todo lo que estudiaste." : "¿Qué vamos a estudiar hoy?")));
    var plan = GM.get("plan", null), today = [];
    var dueN = allQs.filter(function (q) { return GMX.S.isDue(q.id); }).length;
    var wdi = (new Date().getDay() + 6) % 7, per = plan && plan.periods ? (plan.periods[plan.period] || plan.periods[Object.keys(plan.periods)[0]]) : null;
    var libre = !!(per && per.free[wdi]);
    if (plan && plan.acts) {
      plan.acts.filter(function (a) { return a.date === GM.today() && a.status !== 2; }).slice(0, 3).forEach(function (a) { today.push({ t: a.title, m: (a.dur || 1) + " h", c: "#B8860B", go: function () { self.nav("tools", { toolPick: "plan" }); } }); });
    }
    if (libre) today.unshift({ t: "Hoy es tu día libre: descansa sin culpa", m: "☾", c: "#4F7CAC", go: function () { self.nav("tools", { toolPick: "plan" }); } });
    if (dueN) today.push({ t: "Repaso inteligente · " + dueN + (dueN === 1 ? " pregunta" : " preguntas"), m: Math.max(5, Math.round(dueN * 1.5)) + " min", c: "#C8283C", go: function () { self.nav("tools", { toolPick: "repaso" }); } });
    if (!today.length) today.push(!decks.length ? { t: "Empieza subiendo tu primera presentación", m: "→", c: "#7A1F3D", go: function () { self.nav("ppts"); } } : (!plan ? { t: "Arma tu plan con tus horarios libres", m: "→", c: "#1E3250", go: function () { self.nav("tools", { toolPick: "plan" }); } } : { t: "Nada pendiente para hoy. ¡Bien hecho!", m: "✓", c: "#2F6B3A", go: function () { self.nav("tools", { toolPick: "plan" }); } }));
    var td = GM.day(), tot = GMX.totals();

    var nextMsgFc = function () {
      var lazy = !(td.pomos > 0 || td.preg > 0), r = Math.random(), cat = lazy && r < 0.4 ? "regano" : (r < 0.72 ? "animo" : (r < 0.94 ? "risa" : (lazy ? "regano" : "animo")));
      var L = cat === "risa" ? RISA : (cat === "regano" ? REGANO : MSGS), i = Math.floor(Math.random() * L.length);
      if (cat === self.state.fc.cat && i === self.state.fc.i) i = (i + 1) % L.length;
      self.setState({ fc: { open: true, cat: cat, i: i, n: self.state.fc.n } });
    };

    return {
      saveLabel: saveLabel, saveBg: cloud && !GM.saveError && !GM.supaError && !GM.supaLoading ? "#EEF5EF" : "#FFF6E9", saveFg: cloud && !GM.saveError && !GM.supaError && !GM.supaLoading ? "#2F6B3A" : "#6B4210", saveBd: cloud && !GM.saveError ? "#BFDFC4" : "#E8C98E",
      needsSetup: !perfil.creado, ready: !!perfil.creado, nombre: nombre, hasNombre: !!nombre, noNombre: !nombre, homeSub: homeSub, minHoy: td.min || 0, pregHoy: td.preg || 0, racha: tot.racha,
      isHome: st.view === "home", isPpts: st.view === "ppts", isQa: st.view === "qa", isRes: st.view === "resumen", hasNube: !!(window.GMCLOUD && window.GMCLOUD.user), isNube: st.view === "nube", tabNube: st.view === "nube" ? "is-on" : "", goNube: this.go("nube"), isFlash: st.view === "flash", tabFlash: st.view === "flash" ? "is-on" : "", goFlash: this.go("flash"), nFlash: decks.reduce(function (a, d) { return a + (d.flash || []).length; }, 0), tabRes: st.view === "resumen" ? "is-on" : "", goRes: this.go("resumen"), nRes: decks.reduce(function (a, d) { return a + (d.resumenes || []).length; }, 0), isAnalyze: st.view === "analyze",
      hasCortadas: st.view === "info" && cortadas.length > 0, nCortadas: cortadas.length, cortAskNo: !st.cortAsk && !st.cortRun && !!(window.claude && window.claude.use), cortAsking: !!st.cortAsk && !st.cortRun,
      cortadasTxt: st.cortRun ? "Rehaciendo infografías con frases cortadas: " + st.cortRun + "…" : (cortadas.length === 1 ? "1 infografía tiene frases que quedaron cortadas." : cortadas.length + " infografías tienen frases que quedaron cortadas.") + " Mientras tanto te las muestro hasta la última oración completa." + (window.claude && window.claude.use ? "" : " Para rehacerlas abre GABMIND desde su link de Claude (funciona también en el celular y la tablet)."),
      cortAsk: function () { self.setState({ cortAsk: true }); }, cortNo: function () { self.setState({ cortAsk: false }); },
      cortGo: function () { self.fixCortadas(); },
      showInfoList: st.view === "info" && !pvInfo, hasPreview: st.view === "info" && !!pvInfo,
      tabPpts: st.view === "ppts" ? "is-on" : "", tabInfo: (st.view === "info" || st.view === "analyze") ? "is-on" : "", tabQa: st.view === "qa" ? "is-on" : "",
      goHome: this.go("home"), goPpts: this.go("ppts"), goInfo: this.go("info"), goQa: this.go("qa"),
      isGames: st.view === "games", tabGames: st.view === "games" ? "is-on" : "",
      goGames: function () { self.nav("games", { game: "" }); },
      glBadge: gSec >= GMX.LIMIT ? "mañana" : Math.ceil((GMX.LIMIT - gSec) / 60) + " min",
      glBadgeBg: gSec >= GMX.LIMIT ? "#E3E6EE" : "#1E3250", glBadgeFg: gSec >= GMX.LIMIT ? "#5A6478" : "#FFFFFF",
      gl: gl,
      isTools: st.view === "tools", isProg: st.view === "progress", isCal: st.view === "calendar", isLogros: st.view === "logros",
      tabTools: st.view === "tools" ? "is-on" : "", tabProg: st.view === "progress" ? "is-on" : "", tabCal: st.view === "calendar" ? "is-on" : "", tabLogros: st.view === "logros" ? "is-on" : "",
      goTools: function () { self.nav("tools", { toolPick: "" }); }, goProg: this.go("progress"), goCal: this.go("calendar"), goLogros: this.go("logros"),
      goRepaso: function () { self.nav("tools", { toolPick: "repaso" }); },
      toolPick: st.toolPick, onTool: function (id) { self.setState({ toolPick: id }); },
      onNav: function (v) { self.nav(v); },
      dato: { area: DATOS[st.dato % DATOS.length][0], text: DATOS[st.dato % DATOS.length][1], src: DATOS[st.dato % DATOS.length][2] },
      nextDato: function () { self.setState({ dato: (self.state.dato + 1) % DATOS.length }); },
      today: today,
      goAnalyze: function () { self.nav("analyze", { anStep: 1 }); },
      nPpts: liveDecks.length, nInfo: nInfo, nQs: allQs.length,
      tabPet: st.view === "pet" ? "is-on" : "",
      pomoBox: (function () {
        var Ps = GMX.P.state(), pl = GMX.P.left(Ps), on = Ps.running || pl < GMX.P.len(Ps, Ps.phase);
        var bgs = { work: "linear-gradient(150deg, #7A1F3D 0%, #4A1C24 100%)", short: "linear-gradient(150deg, #4F7CAC 0%, #1E3250 100%)", long: "linear-gradient(150deg, #1E3250 0%, #15121C 100%)" };
        return { on: on, clock: GMX.P.clock(pl), bg: bgs[Ps.phase] || bgs.work, paused: Ps.running ? "" : " · en pausa",
          phase: Ps.phase === "work" ? "Concentración" : (Ps.phase === "short" ? "Descanso corto" : "Descanso largo"),
          go: function () { self.nav("tools", { toolPick: "pomo" }); } };
      })(),
      fc: (function () {
        var f = st.fc, list = f.cat === "risa" ? RISA : (f.cat === "regano" ? REGANO : MSGS), text = list[f.i % list.length];
        var tag = f.cat === "risa" ? "Para reírte" : (f.cat === "regano" ? "Jalón de orejas" : "Ánimo");
        var lucky = "Tema de la suerte: " + LUCKY_T[(f.n * 3) % LUCKY_T.length] + " · Número de la suerte: " + (5 + (f.n * 7) % 16) + " preguntas";
        return { open: f.open, closed: !f.open, num: f.n, text: text, tag: tag, tagBg: f.cat === "risa" ? "#B8860B" : (f.cat === "regano" ? "#C8283C" : "#4F7CAC"), lucky: lucky,
          crack: nextMsgFc,
          again: function () { self.setState({ fc: { open: false, cat: self.state.fc.cat, i: self.state.fc.i, n: self.state.fc.n + 1 } }); } };
      })(),
      /* PPTs */
      ppts: ppts, noPpts: liveDecks.length === 0, hasPpts: liveDecks.length > 0,
      exportData: function () { self.exportData(); },
      impAsk: st.impN != null, impTxt: "¿Cargar la copia" + (st.impFecha ? " del " + st.impFecha : "") + "? Trae " + st.impN + (st.impN === 1 ? " presentación" : " presentaciones") + " con sus infografías, resúmenes, flash cards y tu progreso. Lo que ya tengas con el mismo nombre se reemplaza.",
      impYes: function () { var o = self._imp, n = st.impN; self._imp = null; self.setState({ impN: null }); try { GM.importAll(o); self.notify("¡Datos cargados! " + n + (n === 1 ? " presentación" : " presentaciones") + " con todo su contenido."); } catch (e) { self.notify(e.message || "No pude cargar el archivo."); } },
      impNo: function () { self._imp = null; self.setState({ impN: null }); },
      importData: function (e) { var f = e.target.files && e.target.files[0]; try { e.target.value = ""; } catch (x) {} if (f) self.importData(f); },
      onFiles: function (e) { var fs = e.target.files; self.upload(fs); try { e.target.value = ""; } catch (x) {} },
      onDrop: function (e) { e.preventDefault(); self.upload(e.dataTransfer && e.dataTransfer.files); },
      onDragOver: function (e) { e.preventDefault(); },
      upBusy: !!up.step, upStep: up.step || "", upName: up.name || "", upErr: up.err || "", hasUpErr: !!up.err, clearUpErr: function () { self.setState({ up: null }); },
      /* Infografías */
      infoChips: infoChips, catGroups: catGroups, noInfos: nInfo === 0, pv: pv, closePreview: function () { self.setState({ preview: null }); },
      /* Análisis */
      steps: steps, isStep1: !(st.anStep === 2 && an), isStep2: st.anStep === 2 && !!an, anChoices: anChoices, an: anV, noDecksToAnalyze: liveDecks.length === 0,
      runBg: sel && !st.busy ? "#7A1F3D" : "#C9A3B0", runLabel: sel && sel.analisis ? "VER INFORME DEL ANÁLISIS" : "ANALIZAR CON IA",
      runAnalysis: function () { self.runAnalysis(); }, reanalyze: function () { self.reanalyze(); },
      backStep1: function () { self.setState({ anStep: 1, err: "" }); },
      busy: !!st.busy, busyText: st.busy, notBusy: !st.busy, hasErr: !!st.err, errText: st.err, clearErr: function () { self.setState({ err: "" }); },
      pages: st.pages, maxPages: anV.nTopics, pagesLow: !!an && st.pages < anV.rec, pagesMax: false,
      decPages: function () { self.setState({ pages: Math.max(1, self.state.pages - 1) }); },
      incPages: function () { self.setState({ pages: Math.min(anV.nTopics || 1, self.state.pages + 1) }); },
      resetPages: function () { if (an) self.setState({ pages: anV.rec }); },
      generate: function () { self.generate(); }, genLabel: anV.nInfos ? "GENERAR OTRA VEZ (SE AGREGAN NUEVAS HOJAS)" : "GENERAR INFOGRAFÍAS Y PREGUNTAS",
      /* Banco */
      q: st.q, onQ: function (e) { self.setState({ q: e.target.value }); },
      src: st.src, onSrc: function (e) { self.setState({ src: e.target.value }); },
      srcOptions: [{ value: "all", label: "Todas" }, { value: "mine", label: "Agregadas por mí" }].concat(decks.filter(function (d) { return (d.preguntas || []).length; }).map(function (p) { return { value: p.id, label: p.nombre }; })),
      topicChips: (st.topicsAll || topics.length <= 1 ? topics : topics.slice(0, 1).concat(topics.slice(1).indexOf(st.topic) >= 0 ? [st.topic] : [])).map(function (t) { return { label: t, cls: st.topic === t ? "is-on" : "", pick: function () { self.setState({ topic: t }); } }; }),
      topicsMore: topics.length > 1, topicsMoreLabel: st.topicsAll ? "Mostrar menos ▴" : "Mostrar más (" + (topics.length - 1) + " temas) ▾", toggleTopics: function () { self.setState({ topicsAll: !self.state.topicsAll }); },
      nqOpen: !!st.nq, nqClosed: !st.nq,
      openNq: function () { self.setState({ nq: { p: "", alts: ["", "", "", ""], clave: "", tema: "", exp: "", fuente: (self.state.lastFuente || "Revisión de examen"), err: "" } }); },
      closeNq: function () { self.setState({ nq: null }); },
      nq: st.nq ? (function () {
        var f = st.nq;
        function upd(k, v) { var n = Object.assign({}, self.state.nq); n[k] = v; n.err = ""; self.setState({ nq: n }); }
        return { p: f.p, tema: f.tema, exp: f.exp, fuente: f.fuente, err: f.err, hasErr: !!f.err,
          setP: function (e) { upd("p", e.target.value); }, setTema: function (e) { upd("tema", e.target.value); }, setExp: function (e) { upd("exp", e.target.value); }, setFuente: function (e) { upd("fuente", e.target.value); },
          canMore: f.alts.length < 6, more: function () { upd("alts", self.state.nq.alts.concat([""])); },
          alts: f.alts.map(function (t, i) {
            var l = "abcdef".charAt(i), on = f.clave === l;
            return { l: l, t: t, ph: "Alternativa " + l, on: on, chkBg: on ? "#2F8A5F" : "#FFFFFF", chkFg: on ? "#FFFFFF" : "#2F8A5F", chkTxt: on ? "✓ Correcta" : "Marcar correcta",
              set: function (e) { var a = self.state.nq.alts.slice(); a[i] = e.target.value; upd("alts", a); },
              mark: function () { upd("clave", self.state.nq.clave === l ? "" : l); },
              canDel: f.alts.length > 2, del: function () { var n = Object.assign({}, self.state.nq), a = n.alts.slice(); a.splice(i, 1); n.alts = a; if (n.clave === l) n.clave = ""; else if (n.clave && n.clave > l) n.clave = "abcdef".charAt("abcdef".indexOf(n.clave) - 1); self.setState({ nq: n }); } };
          }),
          save: function () {
            var n = self.state.nq, alts = [], map = {};
            n.alts.forEach(function (t, i) { if (t.trim()) { var l = "abcdef".charAt(alts.length); map["abcdef".charAt(i)] = l; alts.push({ l: l, t: t.trim().slice(0, 400) }); } });
            var err = !n.p.trim() ? "Escribe la pregunta." : (alts.length < 2 ? "Pon al menos 2 alternativas." : (!n.clave || !map[n.clave] ? "Marca cuál es la alternativa correcta." : ""));
            if (err) { var e2 = Object.assign({}, n); e2.err = err; self.setState({ nq: e2 }); return; }
            var item = { id: GM.uid(), p: n.p.trim().slice(0, 1200), alts: alts, clave: map[n.clave], exp: n.exp.trim().slice(0, 800), tema: (n.tema.trim() || "Mis preguntas").slice(0, 60), fuente: (n.fuente.trim() || "Agregada por ti").slice(0, 60), creado: Date.now() };
            GM.patch("propias", { items: [] }, function (d) { d.items = [item].concat(d.items || []); });
            GM.earn(1, 1);
            self.setState({ nq: { p: "", alts: ["", "", "", ""], clave: "", tema: n.tema, exp: "", fuente: n.fuente, err: "" }, lastFuente: n.fuente });
            self.notify("Pregunta guardada en tu banco. Puedes seguir agregando la siguiente.");
          } };
      })() : null,
      banq: !!st.banq, openBanq: function () { self.setState({ banq: true }); }, closeBanq: function () { self.setState({ banq: false }); },
      altModes: [["aveces", "A veces con alternativas"], ["siempre", "Siempre con alternativas"], ["nunca", "Sin alternativas"]].map(function (m) { return { label: m[1], cls: st.altMode === m[0] ? "is-on" : "", pick: function () { self.setState({ altMode: m[0], showAlts: {} }); } }; }),
      qBusy: st.qBusy, hasQBusy: !!st.qBusy,
      cq: (function () {
        var c = st.confirmQ;
        if (!c) return { open: false, l: "", t: "", yes: function () {}, no: function () {}, backdrop: function () {} };
        return { open: true, l: c.l, t: c.t,
          yes: function () {
            var saved = false;
            GM.patch("claves", {}, function (all) { if (!all[c.id]) { all[c.id] = { l: c.l, at: Date.now() }; saved = true; } });
            self.setState({ confirmQ: null, markQ: "" });
            self.notify(saved ? "Respuesta confirmada y guardada. Ya no se puede cambiar." : "Esta pregunta ya tenía una respuesta confirmada.");
          },
          no: function () { self.setState({ confirmQ: null }); },
          backdrop: function (e) { if (e.target === e.currentTarget) self.setState({ confirmQ: null }); } };
      })(),
      impLabel: st.impBusy ? "Leyendo archivo…" : "+ Agregar preguntas desde archivo", impBusy: !!st.impBusy,
      impFiles: function (e) { var fs = Array.prototype.slice.call(e.target.files || []); try { e.target.value = ""; } catch (x) {} if (fs.length) self.importQs(fs); },
      hasImpRes: !!(st.impRes && st.impRes.length), closeImp: function () { self.setState({ impRes: null }); },
      impRes: (st.impRes || []).map(function (r) {
        var notes = []; if (r.pendientes) notes.push(r.pendientes + (r.pendientes === 1 ? " quedó pendiente de respuesta correcta (sin negrita)" : " quedaron pendientes de respuesta correcta (sin negrita)")); if (r.revisar) notes.push(r.revisar + (r.revisar === 1 ? " tiene" : " tienen") + " varias alternativas en negrita: revísalas y marca la correcta");
        return { archivo: r.archivo, ok: !r.err, err: r.err || "", encontradas: r.encontradas || 0, nuevas: r.nuevas || 0, duplicadas: r.duplicadas || 0, fallidas: r.fallidas || 0, hasNote: notes.length > 0, note: notes.join(" · ") + "." };
      }),
      qList: qList, qCount: filtered.length, qTotal: allQs.length, isEmpty: filtered.length === 0 && allQs.length > 0, noQs: allQs.length === 0,
      hasMoreQs: filtered.length > shown.length, moreQs: function () { self.setState({ qMore: (self.state.qMore || 60) + 60 }); },
      hideAll: function () { self.setState({ open: {}, pick: {} }); },
      ...this.procVals(),
      pullLbl: st.pulling ? "Actualizando…" : "Actualizar", pullTitle: GM.lastPull ? "Última actualización desde tu cuenta: " + new Date(GM.lastPull).toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }) : "Traer lo último de tu cuenta",
      pullNow: function () { if (self.state.pulling) return; self.setState({ pulling: true }); GM.pull().then(function () { self.setState({ pulling: false }); self.notify(GM.pullErr ? "No pude conectar con tu cuenta desde aquí: " + GM.pullErr : "Listo, ya tienes lo último de tu cuenta."); }, function (e) { self.setState({ pulling: false }); self.notify("No pude conectar con tu cuenta desde aquí."); }); },
      toast: st.toast, hasToast: !!st.toast,
      isPet: st.view === "pet", goPet: this.go("pet"), pet: pet, room: room, foods: foods, shop: shop, themes: themes, petTabs: petTabs, pomo: pomo,
      pt: { feed: st.petTab === "feed", shop: st.petTab === "shop", deco: st.petTab === "deco", pomo: st.petTab === "pomo", games: false },
      petBoop: function () {
        var m2 = GMX.mindi();
        if (m2.sleeping) { self.notify("Shh… Mindi está durmiendo."); return; }
        GMX.mindiSave(function (mm) { mm.joy = clamp(mm.joy + 3); });
        self.setState({ hopping: true }); self.hearts();
        clearTimeout(self._h); self._h = setTimeout(function () { self.setState({ hopping: false }); }, 1900);
      },
      gamesList: GAMES.map(function (g) { var o = { name: g[1], desc: g[2], bg: g[3], open: function () { self.setState({ game: g[0] }); window.scrollTo(0, 0); } }; GAMES.forEach(function (h) { o["is" + h[0].charAt(0).toUpperCase() + h[0].slice(1)] = h[0] === g[0]; }); return o; }),
      gm: (function () { var o = { hub: !st.game, open: !!st.game, title: "", close: function () { self.setState({ game: "" }); } }; GAMES.forEach(function (g) { o[g[0]] = st.game === g[0]; if (st.game === g[0]) o.title = g[1]; }); return o; })(),
      gameWin: function (pts, msg) {
        GM.earn(pts, pts); GMX.mindiSave(function (mm) { mm.joy = clamp(mm.joy + 6); mm.energy = clamp(mm.energy - 2); });
        self.notify((msg ? msg + " " : "") + "+" + pts + " neuronitas para Mindi.");
      },
      petFeedTab: function () { self.setState({ petTab: "feed" }); },
      petStudyTab: function () { self.setState({ petTab: "pomo" }); },
      petSleep: function () { var was = GMX.mindi().sleeping; GMX.mindiSave(function (mm) { mm.sleeping = !was; }); if (!was && GMX.P.state().running) GMX.P.toggle(); },
      petPlay: function () {
        var m2 = GMX.mindi();
        if (m2.sleeping) { self.notify("Shh… Mindi está durmiendo."); return; }
        if (m2.energy < 15) { self.notify("Mindi está muy cansada para jugar. Déjala descansar."); return; }
        GMX.mindiSave(function (mm) { mm.joy = clamp(mm.joy + 15); mm.energy = clamp(mm.energy - 6); mm.sat = clamp(mm.sat - 4); });
        self.hearts(); self.nav("games", { game: "" });
      }
    };
  }
}


;return Component;});
DC.def("MapaMental","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px\">\n    <div>\n      <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Mapas mentales</h2>\n      <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Ordena un tema en concepto central, categor\u00edas y subtemas. Toca un recuadro para editarlo.</p>\n    </div>\n    <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n      <button type=\"button\" class=\"mm-btn\" onClick=\"{{newMap}}\" style=\"background: #FFFFFF; color: #1E3250; border: 1px solid #D6DCE6\">+ Mapa en blanco</button>\n      <button type=\"button\" class=\"mm-btn\" onClick=\"{{openGen}}\" style=\"background: #7A1F3D; color: #FFFFFF\">Generar desde un PPT</button>\n    </div>\n  </div>\n\n  <template sc-if=\"{{showGen}}\">\n    <div style=\"margin-top: 14px; padding: 16px; border-radius: 16px; background: #F3F6FA; border: 1px solid #D6DCE6\">\n      <div style=\"font-weight: 600; color: #1E3250\">\u00bfDe qu\u00e9 material generamos el mapa?</div>\n      <div style=\"font-size: 13px; color: #5A6478; margin-top: 2px\">Se conservan todos los conceptos importantes de las diapositivas. Nada relevante se elimina para simplificar.</div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px\">\n        <template sc-for=\"{{genOpts}}\" as=\"g\">\n          <button type=\"button\" class=\"mm-chip\" onClick=\"{{g.pick}}\">{{g.label}}</button>\n        </template>\n      </div>\n      <template sc-if=\"{{noDecks}}\"><div style=\"margin-top: 10px; font-size: 13px; color: #5A6478\">Primero sube un PPT o PDF en \u00abPPTs\u00bb. Luego podr\u00e1s generar mapas de cada tema.</div></template>\n      <template sc-if=\"{{hasErr}}\"><div style=\"margin-top: 10px; font-size: 13px; color: #C8283C\">{{genErr}}</div></template>\n      <template sc-if=\"{{generating}}\">\n        <div style=\"margin-top: 12px; font-size: 13px; color: #7A1F3D\">Leyendo tus diapositivas y armando las ramas\u2026 puede tardar unos segundos.</div>\n      </template>\n    </div>\n  </template>\n\n  <template sc-if=\"{{noMap}}\">\n    <div style=\"margin-top: 16px; padding: 36px 20px; text-align: center; color: #5A6478; border: 1px dashed #D6DCE6; border-radius: 18px; background: #FBFCFE\">\n      <div style=\"font-size: 20px; color: #1E3250\">A\u00fan no tienes mapas mentales</div>\n      <div style=\"margin-top: 6px; font-size: 14px\">Empieza con un mapa en blanco o genera uno desde tus diapositivas.</div>\n    </div>\n  </template>\n  <template sc-if=\"{{hasMap}}\">\n  <div style=\"display: flex; flex-wrap: wrap; gap: 16px; margin-top: 16px; align-items: flex-start\">\n    <!-- Lista de mapas -->\n    <aside style=\"flex: 1 1 220px; max-width: 280px; min-width: 200px; display: flex; flex-direction: column; gap: 10px\">\n      <div style=\"display: flex; flex-wrap: wrap; gap: 6px\">\n        <template sc-for=\"{{subjChips}}\" as=\"c\">\n          <button type=\"button\" class=\"mm-chip {{c.cls}}\" onClick=\"{{c.pick}}\" style=\"padding: 6px 11px; min-height: 30px; font-size: 12px\">{{c.label}}</button>\n        </template>\n      </div>\n      <template sc-for=\"{{mapList}}\" as=\"m\">\n        <button type=\"button\" class=\"mm-map {{m.cls}}\" onClick=\"{{m.pick}}\">\n          <div style=\"display: flex; align-items: center; gap: 8px\"><span style=\"width: 10px; height: 10px; border-radius: 3px; background: {{m.color}}; flex-shrink: 0\"></span><span style=\"font-size: 12px; color: #5A6478\">{{m.subject}}</span><template sc-if=\"{{m.fav}}\"><span style=\"margin-left: auto; color: #C8283C\" aria-label=\"En marcadores\">\u2605</span></template></div>\n          <div style=\"font-weight: 600; font-size: 14px; margin-top: 4px; color: #1E3250\">{{m.title}}</div>\n          <div style=\"font-size: 12px; color: #5A6478; margin-top: 2px\">{{m.meta}}</div>\n        </button>\n      </template>\n    </aside>\n\n    <!-- Lienzo -->\n    <section style=\"flex: 4 1 520px; min-width: 0\">\n      <div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 8px; justify-content: space-between\">\n        <div style=\"display: flex; flex-wrap: wrap; gap: 6px; align-items: center\">\n          <span style=\"font-size: 12px; color: #5A6478\">Estilo:</span>\n          <template sc-for=\"{{styles}}\" as=\"s\">\n            <button type=\"button\" class=\"mm-chip {{s.cls}}\" onClick=\"{{s.pick}}\" style=\"padding: 6px 12px; min-height: 32px\">{{s.label}}</button>\n          </template>\n        </div>\n        <div style=\"display: flex; gap: 6px; align-items: center\">\n          <button type=\"button\" class=\"mm-ic\" onClick=\"{{zoomOut}}\" aria-label=\"Alejar\">\u2212</button>\n          <span style=\"font-size: 12px; color: #5A6478; min-width: 42px; text-align: center\">{{zoomTxt}}</span>\n          <button type=\"button\" class=\"mm-ic\" onClick=\"{{zoomIn}}\" aria-label=\"Acercar\">+</button>\n          <button type=\"button\" class=\"mm-chip\" onClick=\"{{toggleFav}}\" style=\"padding: 6px 12px; min-height: 34px\">{{favTxt}}</button>\n          <button type=\"button\" class=\"mm-chip\" onClick=\"{{delMap}}\" style=\"padding: 6px 12px; min-height: 34px; color: #C8283C\">{{delLabel}}</button>\n        </div>\n      </div>\n      <div style=\"margin-top: 10px; height: 560px; overflow: auto; border-radius: 18px; border: 1px solid #D6DCE6; background: {{canvasBg}}; background-size: 22px 22px\">\n        <div style=\"width: {{cw}}; height: {{ch}}; position: relative\">\n          <div style=\"position: absolute; left: 0; top: 0; width: 1200px; height: 820px; transform: scale({{zoom}}); transform-origin: 0 0\">\n            <svg width=\"1200\" height=\"820\" viewBox=\"0 0 1200 820\" style=\"position: absolute; inset: 0\" aria-hidden=\"true\">\n              <template sc-for=\"{{edges}}\" as=\"e\">\n                <path d=\"{{e.d}}\" fill=\"none\" stroke=\"{{e.color}}\" stroke-width=\"{{e.w}}\" stroke-linecap=\"round\" stroke-dasharray=\"{{e.dash}}\"></path>\n              </template>\n            </svg>\n            <template sc-for=\"{{nodes}}\" as=\"n\">\n              <div class=\"mm-node\" role=\"button\" tabIndex=\"0\" onClick=\"{{n.pick}}\" aria-label=\"{{n.text}}\" style=\"left: {{n.x}}px; top: {{n.y}}px; width: {{n.w}}px; padding: {{n.pad}}; border-radius: {{n.radius}}; background: {{n.bg}}; color: {{n.fg}}; border: {{n.border}}; box-shadow: {{n.shadow}}; font-family: {{n.font}}; font-size: {{n.fs}}px; font-weight: {{n.fw}}; line-height: 1.25\">\n                <template sc-if=\"{{n.badge}}\"><div style=\"font-size: {{n.badgeFs}}px; font-weight: 700; line-height: 1; margin-bottom: 4px; color: {{n.badgeColor}}\">{{n.letter}}</div></template>\n                {{n.text}}\n              </div>\n            </template>\n          </div>\n        </div>\n      </div>\n      <p style=\"margin: 8px 2px 0; font-size: 12px; color: #5A6478\">Despl\u00e1zate dentro del lienzo para recorrer el mapa. {{mapNote}}</p>\n    </section>\n\n    <!-- Edici\u00f3n -->\n    <aside style=\"flex: 1 1 220px; max-width: 280px; min-width: 200px; padding: 16px; border-radius: 16px; border: 1px solid #D6DCE6; background: #FFFFFF\">\n      <template sc-if=\"{{hasSel}}\">\n        <div style=\"font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #5A6478; font-weight: 600\">{{selKind}}</div>\n        <input class=\"mm-in\" style=\"margin-top: 8px\" value=\"{{selText}}\" onInput=\"{{editText}}\" aria-label=\"Texto del recuadro\">\n        <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px\">\n          <button type=\"button\" class=\"mm-btn\" onClick=\"{{addChild}}\" style=\"background: #1E3250; color: #FFFFFF\">+ {{addLabel}}</button>\n          <button type=\"button\" class=\"mm-btn\" onClick=\"{{delNode}}\" style=\"background: #FFFFFF; color: #C8283C; border: 1px solid #F0C9CF\">Eliminar</button>\n          <button type=\"button\" class=\"mm-btn\" onClick=\"{{moveUp}}\" style=\"background: #F3F6FA; color: #1E3250\">\u2191 Subir</button>\n          <button type=\"button\" class=\"mm-btn\" onClick=\"{{moveDown}}\" style=\"background: #F3F6FA; color: #1E3250\">\u2193 Bajar</button>\n        </div>\n        <template sc-if=\"{{isCat}}\">\n          <div style=\"margin-top: 12px; font-size: 12px; color: #5A6478\">Color de la categor\u00eda</div>\n          <div style=\"display: flex; gap: 6px; margin-top: 6px\">\n            <template sc-for=\"{{colorOpts}}\" as=\"k\">\n              <button type=\"button\" onClick=\"{{k.pick}}\" aria-label=\"{{k.name}}\" style=\"width: 30px; height: 30px; border-radius: 9px; border: {{k.bd}}; background: {{k.c}}; cursor: pointer\"></button>\n            </template>\n          </div>\n        </template>\n        <div style=\"margin-top: 14px; padding-top: 12px; border-top: 1px solid #E8ECF2; font-size: 12px; color: #5A6478\">Conectado con: <b style=\"color: #1E3250\">{{linkTxt}}</b></div>\n      </template>\n      <template sc-if=\"{{noSel}}\">\n        <div style=\"font-weight: 600; color: #1E3250\">Edita el mapa</div>\n        <p style=\"margin: 6px 0 0; font-size: 13px; color: #5A6478; line-height: 1.5\">Toca el concepto central para agregar categor\u00edas, o una categor\u00eda para agregar subtemas. Puedes renombrar, eliminar y reordenar.</p>\n        <div style=\"margin-top: 14px; font-size: 12px; color: #5A6478\">Leyenda</div>\n        <template sc-for=\"{{legend}}\" as=\"l\">\n          <div style=\"display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 13px\"><span style=\"width: 12px; height: 12px; border-radius: 4px; background: {{l.c}}\"></span>{{l.t}}</div>\n        </template>\n      </template>\n    </aside>\n  </div>\n  </template>\n  <template sc-if=\"{{hasToast}}\">\n    <div role=\"status\" style=\"margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: #1E3250; color: #FFFFFF; font-size: 13px\">{{toast}}</div>\n  </template>\n</div>\n","\nbody{margin:0}\n.mm-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:8px 14px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:36px;transition:background .15s,border-color .15s}\n.mm-chip:hover{border-color:#4F7CAC}\n.mm-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.mm-btn{border:0;border-radius:12px;padding:10px 16px;font:600 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px;transition:transform .12s,filter .12s}\n.mm-btn:hover{filter:brightness(1.08)}\n.mm-btn:active{transform:translateY(1px)}\n.mm-node{position:absolute;transform:translate(-50%,-50%);cursor:pointer;text-align:center;box-sizing:border-box;transition:box-shadow .15s,transform .15s}\n.mm-node:hover{transform:translate(-50%,-50%) scale(1.03)}\n.mm-ic{width:34px;height:34px;border-radius:10px;border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;cursor:pointer;font:600 16px 'Times New Roman', Times, serif}\n.mm-map{border:1px solid #E6D3CE;background:#FFFFFF;border-radius:14px;padding:12px 14px;text-align:left;cursor:pointer;width:100%;font:inherit;color:inherit}\n.mm-map.is-on{border-color:#7A1F3D;box-shadow:0 0 0 2px rgba(122,31,61,.15)}\n.mm-in{width:100%;box-sizing:border-box;border:1px solid #D6DCE6;border-radius:10px;padding:9px 11px;font:14px 'Times New Roman', Times, serif;color:#1E3250}\n",function(DCLogic){

var COLORS = [["#C8283C", "Rojo"], ["#3D78C2", "Azul acero"], ["#B8860B", "Dorado"], ["#0E8F6A", "Verde"], ["#7A4FA0", "Violeta"]];
var SUBJC = ["#C8283C", "#3D78C2", "#B8860B", "#0E8F6A", "#7A4FA0", "#1E3250"];
function N(t, kids, c) { return { id: "n" + Math.random().toString(36).slice(2, 9), text: t, kids: kids || [], color: c || "" }; }
function fromAI(r) { return N(r.centro, r.ramas.map(function (b, i) { return N(b.titulo, b.hijos.map(function (h) { return N(h); }), COLORS[i % COLORS.length][0]); })); }
function find(node, id, parent, depth) {
  if (node.id === id) return { node: node, parent: parent, depth: depth };
  for (var i = 0; i < node.kids.length; i++) { var r = find(node.kids[i], id, node, depth + 1); if (r) return r; }
  return null;
}
function clone(n) { return { id: n.id, text: n.text, color: n.color, kids: n.kids.map(clone) }; }
function count(n) { return 1 + n.kids.reduce(function (a, k) { return a + count(k); }, 0); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { cur: "", sel: "", style: "ilustrado", zoom: 0.8, subj: "Todas", showGen: false, generating: false, err: "", toast: "" }; }
  componentWillUnmount() { clearTimeout(this._t); }
  note(t) { var self = this; this.setState({ toast: t }); clearTimeout(this._t); this._t = setTimeout(function () { self.setState({ toast: "" }); }, 2600); }
  maps() { return GM.get("mapas", { items: [] }).items || []; }
  addMap(m) { GM.patch("mapas", { items: [] }, function (d) { d.items = (d.items || []).concat([m]); }); this.setState({ cur: m.id, sel: "" }); }
  mutate(fn) {
    var cur = this.curId(), extra = {};
    GM.patch("mapas", { items: [] }, function (d) { (d.items || []).forEach(function (m) { if (m.id === cur) { extra = fn(m) || {}; m.t = Date.now(); } }); });
    this.setState(extra);
  }
  curId() { var ms = this.maps(), c = this.state.cur; return ms.some(function (m) { return m.id === c; }) ? c : (ms[0] ? ms[0].id : ""); }
  renderVals() {
    var self = this, st = this.state;
    var maps = this.maps(), curId = this.curId();
    var map = maps.filter(function (m) { return m.id === curId; })[0] || { id: "", title: "", subject: "", src: "", root: N("Tu primer mapa", []) };
    var subjList = []; maps.forEach(function (m) { if (subjList.indexOf(m.subject) < 0) subjList.push(m.subject); });
    var SUBJ = {}; subjList.forEach(function (x, i) { SUBJ[x] = SUBJC[i % SUBJC.length]; });
    var marks = {}; (GM.get("marcadores", { items: [] }).items || []).forEach(function (x) { marks[x.ref] = x.id; });
    var isFav = !!marks["map:" + map.id];
    var style = st.style;
    // layout
    var cx = 600, cy = 410, root = map.root, nodes = [], edges = [];
    var K = root.kids.length || 1;
    var ink = style === "apuntes" ? "#1E1A22" : "#1E3250";
    function nodeStyle(level, color, text, isSel, idx) {
      var o = { font: "'Times New Roman', Times, serif", fw: 500, fs: 13, pad: "9px 12px", radius: "12px", bg: "#FFFFFF", fg: "#1E1A22", border: "1.5px solid " + color, shadow: "0 4px 12px rgba(30,50,80,.10)", w: 160, badge: false, letter: "", badgeFs: 0, badgeColor: color };
      if (style === "ilustrado") {
        o.font = "'Times New Roman', Times, serif";
        if (level === 0) { o.bg = "#1E3250"; o.fg = "#FFFFFF"; o.border = "3px solid #FFFFFF"; o.fs = 20; o.fw = 700; o.w = 220; o.pad = "16px 18px"; o.radius = "999px"; o.shadow = "0 10px 26px rgba(30,50,80,.28)"; }
        else if (level === 1) { o.bg = color; o.fg = "#FFFFFF"; o.border = "3px solid #FFFFFF"; o.fs = 15; o.fw = 600; o.w = 170; o.radius = "999px"; o.shadow = "0 6px 16px rgba(30,50,80,.18)"; }
        else { o.bg = "#FFFFFF"; o.border = "2px solid " + color; o.radius = "16px"; o.fs = 12.5; o.w = 168; }
      } else if (style === "mnemo") {
        o.font = "'Times New Roman', Times, serif";
        if (level === 0) { o.bg = "#FFFFFF"; o.fg = "#1E3250"; o.border = "3px dashed #1E3250"; o.fs = 20; o.fw = 700; o.w = 230; o.pad = "14px 16px"; o.radius = "18px"; }
        else if (level === 1) { o.bg = "#FFFFFF"; o.fg = "#1E3250"; o.border = "3px dashed " + color; o.fs = 14; o.fw = 600; o.w = 160; o.radius = "16px"; o.badge = true; o.letter = text.charAt(0).toUpperCase(); o.badgeFs = 34; o.badgeColor = color; }
        else { o.bg = "#F7F8FB"; o.border = "1.5px solid " + color; o.radius = "12px"; o.fs = 12.5; o.w = 168; o.shadow = "none"; }
      } else {
        o.font = "'Patrick Hand', cursive"; o.shadow = "none";
        if (level === 0) { o.bg = "#FFFFFF"; o.fg = "#B0283F"; o.border = "2.5px solid #B0283F"; o.fs = 30; o.fw = 400; o.w = 240; o.pad = "10px 14px"; o.radius = "40% 60% 55% 45% / 55% 45% 60% 40%"; o.font = "Caveat, cursive"; }
        else if (level === 1) { o.bg = "transparent"; o.fg = color; o.border = "0"; o.fs = 24; o.fw = 700; o.w = 170; o.font = "Caveat, cursive"; o.pad = "2px 6px"; }
        else { o.bg = "rgba(255,255,255,.85)"; o.border = "1.5px solid #1E1A22"; o.radius = "6px"; o.fs = 15; o.w = 170; o.pad = "6px 9px"; }
      }
      if (isSel) o.shadow = "0 0 0 4px rgba(122,31,61,.35)";
      return o;
    }
    function push(n, x, y, level, color) {
      var s = nodeStyle(level, color, n.text, st.sel === n.id);
      s.id = n.id; s.text = n.text; s.x = Math.round(x); s.y = Math.round(y);
      s.pick = function () { self.setState({ sel: self.state.sel === n.id ? "" : n.id }); };
      nodes.push(s);
    }
    function curve(x1, y1, x2, y2) { var mx = (x1 + x2) / 2; return "M" + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2; }
    root.kids.forEach(function (cat, i) {
      var a = -Math.PI / 2 + (2 * Math.PI * i) / K + (K === 2 ? Math.PI / 2 : 0);
      var color = cat.color || COLORS[i % COLORS.length][0];
      var R1 = 215, x = cx + R1 * Math.cos(a) * 1.25, y = cy + R1 * Math.sin(a) * 0.95;
      edges.push({ d: curve(cx, cy, x, y), color: style === "apuntes" ? "#B0283F" : color, w: style === "apuntes" ? 2.5 : 6, dash: style === "apuntes" ? "1 0" : "1 0" });
      var n = cat.kids.length, spread = 0.28;
      cat.kids.forEach(function (k, j) {
        var b = a + (j - (n - 1) / 2) * spread;
        var R2 = 380, x2 = cx + R2 * Math.cos(b) * 1.32, y2 = cy + R2 * Math.sin(b) * 0.98;
        x2 = Math.max(95, Math.min(1105, x2)); y2 = Math.max(40, Math.min(780, y2));
        edges.push({ d: curve(x, y, x2, y2), color: style === "apuntes" ? "#1E1A22" : color, w: style === "apuntes" ? 1.5 : 2.5, dash: style === "apuntes" ? "5 5" : (style === "mnemo" ? "6 6" : "1 0") });
        push(k, x2, y2, 2, color);
      });
      push(cat, x, y, 1, color);
    });
    push(root, cx, cy, 0, "#1E3250");
    // selection
    var found = st.sel ? find(root, st.sel, null, 0) : null;
    var selKind = found ? (found.depth === 0 ? "Concepto central" : (found.depth === 1 ? "Categoría" : "Subtema")) : "";
    var subjects = subjList.length > 1 ? ["Todas"].concat(subjList) : [];
    var list = maps.filter(function (m) { return st.subj === "Todas" || m.subject === st.subj; }).map(function (m) {
      return { title: m.title, subject: m.subject, color: SUBJ[m.subject] || "#1E3250", meta: (count(m.root) - 1) + " ideas · " + m.src, fav: !!marks["map:" + m.id], cls: m.id === curId ? "is-on" : "", pick: function () { self.setState({ cur: m.id, sel: "" }); } };
    });
    var bg = style === "apuntes" ? "#FFFFFF linear-gradient(#E8ECF2 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #E8ECF2 1px, transparent 1px) 0 0 / 22px 22px" : (style === "mnemo" ? "#FFFDF9" : "radial-gradient(#E3E8F0 1.2px, transparent 1.2px) 0 0 / 22px 22px, #FBFCFE");
    return {
      nodes: nodes, edges: edges, zoom: st.zoom, zoomTxt: Math.round(st.zoom * 100) + "%", cw: Math.round(1200 * st.zoom) + "px", ch: Math.round(820 * st.zoom) + "px", canvasBg: bg,
      mapNote: map.src ? map.src + "." : "",
      styles: [["ilustrado", "Ilustrado"], ["mnemo", "Mnemotecnia"], ["apuntes", "Apuntes a mano"]].map(function (s) { return { label: s[1], cls: st.style === s[0] ? "is-on" : "", pick: function () { self.setState({ style: s[0] }); } }; }),
      subjChips: subjects.map(function (s) { return { label: s, cls: st.subj === s ? "is-on" : "", pick: function () { self.setState({ subj: s }); } }; }),
      mapList: list,
      zoomIn: function () { self.setState({ zoom: Math.min(1.6, +(self.state.zoom + 0.1).toFixed(2)) }); },
      zoomOut: function () { self.setState({ zoom: Math.max(0.4, +(self.state.zoom - 0.1).toFixed(2)) }); },
      favTxt: isFav ? "★ En marcadores" : "☆ Marcar",
      toggleFav: function () { if (!map.id) return; var on = isFav; GM.patch("marcadores", { items: [] }, function (d) { d.items = on ? (d.items || []).filter(function (x) { return x.ref !== "map:" + map.id; }) : [{ id: GM.uid(), cat: "Mapas mentales", title: map.title, topic: map.subject, ref: "map:" + map.id, t: Date.now() }].concat(d.items || []); }); self.note(on ? "Quitado de Marcadores. El mapa sigue guardado." : "Guardado en Marcadores."); },
      delMap: function () { if (!map.id) return; if (self.state.confirmDel !== map.id) { self.setState({ confirmDel: map.id }); self.note("Toca «Borrar mapa» otra vez para confirmar."); return; } GM.patch("mapas", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return x.id !== map.id; }); }); GM.patch("marcadores", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return x.ref !== "map:" + map.id; }); }); self.setState({ cur: "", sel: "", confirmDel: "" }); self.note("Mapa borrado."); },
      delLabel: st.confirmDel === map.id && map.id ? "¿Seguro? Borrar" : "Borrar mapa",
      hasMap: !!map.id, noMap: !map.id,
      newMap: function () { self.addMap({ id: GM.uid(), title: "Nuevo tema", subject: "Mis mapas", root: N("Nuevo tema", []), src: "Creado a mano", t: Date.now() }); self.note("Toca el concepto central para escribir tu tema y agregar categorías."); },
      showGen: st.showGen, generating: st.generating, genErr: st.err, hasErr: !!st.err,
      openGen: function () { self.setState({ showGen: !self.state.showGen, err: "" }); },
      noDecks: GM.decks().length === 0,
      genOpts: (function () {
        var out = [];
        GM.decks().forEach(function (dk) {
          var n = (dk.slides || []).length;
          var temas = dk.analisis && dk.analisis.temas && dk.analisis.temas.length ? dk.analisis.temas : [{ titulo: dk.nombre, desde: 1, hasta: n }];
          temas.forEach(function (t) {
            out.push({ label: (temas.length > 1 ? dk.nombre + " · " : "") + t.titulo + " (diap. " + t.desde + "–" + t.hasta + ")", pick: function () {
              if (self.state.generating) return;
              self.setState({ generating: true, err: "" });
              GMX.makeMap(dk, t.desde, t.hasta, t.titulo).then(function (r) {
                self.setState({ generating: false, showGen: false });
                self.addMap({ id: GM.uid(), title: r.centro, subject: dk.nombre, root: fromAI(r), src: "Generado de «" + dk.nombre + "» · diapositivas " + t.desde + "–" + t.hasta, t: Date.now() });
                GM.earn(5, 5); self.note("Mapa generado con tus diapositivas. +5 neuronitas. Revisa y ajusta lo que quieras.");
              }).catch(function (e) { self.setState({ generating: false, err: (e && e.message) || "No se pudo generar el mapa. Inténtalo otra vez." }); });
            } });
          });
        });
        return out;
      })(),
      hasSel: !!found, noSel: !found, selKind: selKind, selText: found ? found.node.text : "", isCat: !!found && found.depth === 1,
      addLabel: found && found.depth === 0 ? "Categoría" : "Subtema",
      editText: function (e) { var v = e && e.target ? e.target.value : ""; var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (f) f.node.text = v; if (f && f.depth === 0) m.title = v; }); },
      addChild: function () { var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (!f) return; var target = f.depth >= 2 ? f.parent : f.node; var k = N(f.depth === 0 ? "Nueva categoría" : "Nuevo subtema", [], f.depth === 0 ? COLORS[target.kids.length % COLORS.length][0] : ""); target.kids.push(k); return { sel: k.id }; }); },
      delNode: function () { var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (!f || !f.parent) { self.note("El concepto central no se puede eliminar."); return; } f.parent.kids = f.parent.kids.filter(function (k) { return k.id !== id; }); return { sel: "" }; }); },
      moveUp: function () { var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (!f || !f.parent) return; var a = f.parent.kids, i = a.indexOf(f.node); if (i > 0) { a.splice(i, 1); a.splice(i - 1, 0, f.node); } }); },
      moveDown: function () { var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (!f || !f.parent) return; var a = f.parent.kids, i = a.indexOf(f.node); if (i < a.length - 1) { a.splice(i, 1); a.splice(i + 1, 0, f.node); } }); },
      colorOpts: COLORS.map(function (c) { var on = found && found.node.color === c[0]; return { c: c[0], name: c[1], bd: on ? "3px solid #1E1A22" : "2px solid #FFFFFF", pick: function () { var id = self.state.sel; self.mutate(function (m) { var f = find(m.root, id, null, 0); if (f) f.node.color = c[0]; }); } }; }),
      linkTxt: map.subject,
      legend: root.kids.map(function (c, i) { return { c: c.color || COLORS[i % COLORS.length][0], t: c.text }; }),
      hasToast: !!st.toast, toast: st.toast
    };
  }
}

;return Component;});
DC.def("Marcadores","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22; max-width: 960px\">\n  <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Marcadores</h2>\n  <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Las preguntas que marcas con \u2606 en el banco aparecen aqu\u00ed solas. Tambi\u00e9n puedes guardar tus PPT, infograf\u00edas, mapas o un apunte r\u00e1pido. Quitarlo de aqu\u00ed no borra el material original.</p>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 10px; margin-top: 14px\">\n    <div style=\"display: flex; gap: 8px\"><select class=\"mk-in\" onChange=\"{{setPick}}\" aria-label=\"Material para marcar\"><template sc-for=\"{{matOpts}}\" as=\"o\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.label}}</option></template></select><button type=\"button\" class=\"mk-chip is-on\" onClick=\"{{addMat}}\" style=\"flex-shrink: 0\">\u2606 Guardar</button></div>\n    <div style=\"display: flex; gap: 8px\"><input class=\"mk-in\" value=\"{{nota}}\" onInput=\"{{setNota}}\" placeholder=\"Apunte r\u00e1pido, ej.: repasar Ley 29344\" aria-label=\"Apunte r\u00e1pido\"><button type=\"button\" class=\"mk-chip is-on\" onClick=\"{{addNota}}\" style=\"flex-shrink: 0\">+ Apunte</button></div>\n  </div>\n  <input class=\"mk-in\" style=\"margin-top: 14px\" value=\"{{q}}\" onInput=\"{{setQ}}\" placeholder=\"Buscar por nombre o tema\" aria-label=\"Buscar en marcadores\">\n  <div style=\"display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px\">\n    <template sc-for=\"{{cats}}\" as=\"c\"><button type=\"button\" class=\"mk-chip {{c.cls}}\" onClick=\"{{c.pick}}\">{{c.label}}</button></template>\n  </div>\n  <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 12px\">\n    <template sc-for=\"{{items}}\" as=\"i\">\n      <div class=\"mk-item\">\n        <span style=\"width: 40px; height: 40px; border-radius: 12px; background: {{i.bg}}; display: grid; place-items: center; flex-shrink: 0\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"{{i.fg}}\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"{{i.icon}}\"></path></svg></span>\n        <div style=\"flex: 1; min-width: 0\">\n          <div style=\"font-weight: 600; font-size: 14.5px; color: #1E3250\">{{i.title}}</div>\n          <div style=\"font-size: 12px; color: #5A6478; margin-top: 2px\">{{i.cat}} \u00b7 {{i.topic}} \u00b7 {{i.when}}</div>\n          <template sc-if=\"{{i.showDetail}}\"><div style=\"margin-top: 8px; padding: 10px 12px; border-radius: 10px; background: #F3F6FA; font-size: 14px; color: #1E3250; white-space: pre-wrap\">{{i.detail}}</div></template>\n        </div>\n        <template sc-if=\"{{i.isNew}}\"><span style=\"font-size: 11px; padding: 2px 8px; border-radius: 99px; background: #FBECEE; color: #9B1D2F; font-weight: 600\">Reci\u00e9n marcado</span></template>\n        <button type=\"button\" onClick=\"{{i.open}}\" style=\"border: 1px solid #D6DCE6; background: #FFFFFF; color: #1E3250; border-radius: 10px; padding: 7px 12px; font: 600 12px 'Times New Roman', Times, serif; cursor: pointer\">{{i.openLabel}}</button>\n        <button type=\"button\" onClick=\"{{i.remove}}\" aria-label=\"Quitar de marcadores\" title=\"Quitar de marcadores\" style=\"border: 0; background: transparent; color: #C8283C; font-size: 20px; cursor: pointer; width: 36px; height: 36px; border-radius: 10px\">\u2605</button>\n      </div>\n    </template>\n    <template sc-if=\"{{empty}}\"><div style=\"padding: 28px; text-align: center; color: #5A6478; border: 1px dashed #D6DCE6; border-radius: 14px\">A\u00fan no tienes marcadores. Marca una pregunta con \u2606 en tu banco o guarda aqu\u00ed tu material.</div></template>\n    <template sc-if=\"{{none}}\"><div style=\"padding: 24px; text-align: center; color: #5A6478; border: 1px dashed #D6DCE6; border-radius: 14px\">No hay marcadores con ese filtro.</div></template>\n  </div>\n  <template sc-if=\"{{hasToast}}\"><div role=\"status\" style=\"margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: #1E3250; color: #FFFFFF; font-size: 13px\">{{toast}}</div></template>\n</div>\n","\nbody{margin:0}\n.mk-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:7px 13px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:34px}\n.mk-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.mk-item{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:#FFFFFF;border:1px solid #E3E8F0}\n.mk-item:hover{border-color:#C9D3E2}\n.mk-in{border:1px solid #D6DCE6;border-radius:12px;padding:10px 14px;font:14px 'Times New Roman', Times, serif;color:#1E3250;width:100%;box-sizing:border-box;min-height:44px}\n",function(DCLogic){

var ICON = {
  "PPT": ["M3 4h18v12H3zM8 20h8M12 16v4", "#FBECEE", "#C8283C"],
  "Infografías": ["M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4", "#E6EEF7", "#1E3250"],
  "Preguntas": ["M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01M4 4h16v16H4z", "#FFF4DC", "#8A6408"],
  "Mapas mentales": ["M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M4 5l5 5M20 5l-5 5M4 19l5-5M20 19l-5-5", "#EAF5EF", "#0E8F6A"],
  "Apuntes": ["M4 20h4L19 9l-4-4L4 16zM13 7l4 4", "#F1ECF7", "#7A4FA0"]
};
function ago(t) { if (!t) return ""; var d = Math.floor((Date.now() - t) / 86400000); return d <= 0 ? "hoy" : d === 1 ? "ayer" : "hace " + d + " días"; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { q: "", cat: "Todos", open: "", toast: "", pick: "", nota: "" }; }
  componentWillUnmount() { clearTimeout(this._t); }
  say(m) { var self = this; this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(function () { self.setState({ toast: "" }); }, 2600); }
  material() {
    var out = [], saved = {};
    (GM.get("marcadores", { items: [] }).items || []).forEach(function (m) { saved[m.ref] = true; });
    GM.decks().forEach(function (d) {
      out.push({ ref: "deck:" + d.id, cat: "PPT", title: d.nombre, topic: (d.slides || []).length + " diapositivas" });
      (d.infos || []).forEach(function (i) { out.push({ ref: "info:" + i.id, cat: "Infografías", title: i.titulo || "Infografía", topic: d.nombre }); });
    });
    (GM.get("mapas", { items: [] }).items || []).forEach(function (m) { out.push({ ref: "map:" + m.id, cat: "Mapas mentales", title: m.title || "Mapa mental", topic: m.subject || "Hecho por ti" }); });
    return out.filter(function (m) { return !saved[m.ref]; });
  }
  renderVals() {
    var self = this, st = this.state, srs = GM.get("srs", {}), byId = {};
    GMX.questions().forEach(function (q) { byId[q.id] = q; });
    var all = [];
    Object.keys(srs).forEach(function (id) { var c = srs[id]; if (c.fav && byId[id]) all.push({ key: "q:" + id, cat: "Preguntas", title: byId[id].p, topic: byId[id].tema, t: c.favAt || c.at, detail: "Respuesta: " + (byId[id].r || "—"), unfav: function () { GMX.S.fav(id); } }); });
    (GM.get("marcadores", { items: [] }).items || []).forEach(function (m) { all.push({ key: m.id, cat: m.cat, title: m.title, topic: m.topic, t: m.t, ref: m.ref, detail: m.cat === "Apuntes" ? m.title : "", unfav: function () { GM.patch("marcadores", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return x.id !== m.id; }); }); } }); });
    all.sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
    var q = st.q.trim().toLowerCase();
    var items = all.filter(function (b) { return (st.cat === "Todos" || b.cat === st.cat) && (!q || (b.title + " " + b.topic).toLowerCase().indexOf(q) !== -1); }).map(function (b) {
      var ic = ICON[b.cat] || ICON.Apuntes, isOpen = st.open === b.key;
      return { cat: b.cat, title: b.title, topic: b.topic, when: ago(b.t), isNew: false, icon: ic[0], bg: ic[1], fg: ic[2],
        showDetail: isOpen && !!b.detail, detail: b.detail, openLabel: b.detail ? (isOpen ? "Cerrar" : "Ver") : "Abrir",
        open: function () {
          if (b.detail) { self.setState({ open: isOpen ? "" : b.key }); return; }
          var v = /^deck:/.test(b.ref) ? "ppts" : /^info:/.test(b.ref) ? "info" : "tool:mapas";
          if (self.props.onNav) self.props.onNav(v);
        },
        remove: function () { b.unfav(); self.say("Quitado de marcadores. El material sigue en su lugar."); } };
    });
    var cats = ["Todos"].concat(Object.keys(ICON)).map(function (c) { var n = c === "Todos" ? all.length : all.filter(function (b) { return b.cat === c; }).length; return { label: c + " (" + n + ")", cls: st.cat === c ? "is-on" : "", pick: function () { self.setState({ cat: c }); } }; });
    var mat = this.material();
    return {
      q: st.q, setQ: function (e) { self.setState({ q: e.target.value }); }, cats: cats, items: items,
      none: items.length === 0 && all.length > 0, empty: all.length === 0,
      hasToast: !!st.toast, toast: st.toast,
      matOpts: [{ v: "", label: mat.length ? "Elige un material tuyo…" : "Aún no tienes material para marcar", sel: !st.pick }].concat(mat.map(function (m) { return { v: m.ref, label: m.cat + " · " + m.title, sel: st.pick === m.ref }; })),
      setPick: function (e) { self.setState({ pick: e.target.value }); },
      addMat: function () { var m = mat.filter(function (x) { return x.ref === self.state.pick; })[0]; if (!m) return; GM.patch("marcadores", { items: [] }, function (d) { d.items = [{ id: GM.uid(), cat: m.cat, title: m.title, topic: m.topic, ref: m.ref, t: Date.now() }].concat(d.items || []); }); self.setState({ pick: "" }); self.say("Guardado en marcadores."); },
      nota: st.nota, setNota: function (e) { self.setState({ nota: e.target.value }); },
      addNota: function () { var t = self.state.nota.trim(); if (!t) return; GM.patch("marcadores", { items: [] }, function (d) { d.items = [{ id: GM.uid(), cat: "Apuntes", title: t.slice(0, 300), topic: "Apunte rápido", ref: "", t: Date.now() }].concat(d.items || []); }); self.setState({ nota: "" }); self.say("Apunte guardado."); }
    };
  }
}


;return Component;});
DC.def("Mindi","\n\n<div class=\"mi-box\" style=\"width: {{px}}; {{hcss}}\" role=\"img\" aria-label=\"Mindi, la mascota de GABMIND, se ve {{moodLabel}}\">\n  <span class=\"mi-sh\"></span>\n  <div class=\"mi-l {{moveCls}}\">\n    <template sc-if=\"{{still}}\">\n      <img class=\"mi-l\" src=\"{{baseImg}}\" alt=\"\">\n      <template sc-if=\"{{canBlink}}\"><img class=\"mi-l mi-blink\" src=\"px/m_parpadeo.png\" alt=\"\"></template>\n    </template>\n    <template sc-if=\"{{walking}}\">\n      <img class=\"mi-l mi-wA\" src=\"px/m_paso.png\" alt=\"\">\n      <img class=\"mi-l mi-wB\" src=\"px/m_paso2.png\" alt=\"\">\n    </template>\n    <template sc-for=\"{{layers}}\" as=\"l\"><img class=\"mi-l\" src=\"{{l.src}}\" alt=\"\"></template>\n  </div>\n</div>\n","\nbody{margin:0}\n.mi-box{position:relative;display:block}\n.mi-l{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none}\n.mi-idle{animation:mi-breathe 1.6s steps(2) infinite}\n@keyframes mi-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5%)}}\n.mi-blink{opacity:0;animation:mi-bl 4.6s steps(1) infinite}\n@keyframes mi-bl{0%,93%{opacity:0}94%,97%{opacity:1}98%,100%{opacity:0}}\n.mi-wA{animation:mi-wa .36s steps(1) infinite}\n.mi-wB{animation:mi-wb .36s steps(1) infinite}\n@keyframes mi-wa{0%{opacity:1}50%{opacity:0}}\n@keyframes mi-wb{0%{opacity:0}50%{opacity:1}}\n.mi-walk{animation:mi-hop .36s steps(2) infinite}\n@keyframes mi-hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5%)}}\n.mi-sh{position:absolute;left:28%;width:44%;top:86%;height:6%;border-radius:50%;background:rgba(21,10,20,.28)}\n@media (prefers-reduced-motion:reduce){.mi-idle,.mi-blink,.mi-walk,.mi-wA,.mi-wB{animation:none}}\n",function(DCLogic){

var PX = {"f_cama": "px/f_cama.png", "f_escritorio": "px/f_escritorio.png", "f_librero": "px/f_librero.png", "f_mesita": "px/f_mesita.png", "f_planta": "px/f_planta.png", "f_puff": "px/f_puff.png", "f_tema_acogedor": "px/f_tema_acogedor.png", "f_tema_halloween": "px/f_tema_halloween.png", "f_tema_navidad": "px/f_tema_navidad.png", "f_tema_primavera": "px/f_tema_primavera.png", "f_tema_study": "px/f_tema_study.png", "f_tema_verano": "px/f_tema_verano.png", "food_aji": "px/food_aji.png", "food_anticuchos": "px/food_anticuchos.png", "food_arrozleche": "px/food_arrozleche.png", "food_arrozpollo": "px/food_arrozpollo.png", "food_brasa": "px/food_brasa.png", "food_causa": "px/food_causa.png", "food_ceviche": "px/food_ceviche.png", "food_chicha": "px/food_chicha.png", "food_emoliente": "px/food_emoliente.png", "food_huancaina": "px/food_huancaina.png", "food_lomo": "px/food_lomo.png", "food_mazamorra": "px/food_mazamorra.png", "food_picarones": "px/food_picarones.png", "m_comiendo": "px/m_comiendo.png", "m_dormida": "px/m_dormida.png", "m_feliz": "px/m_feliz.png", "m_parpadeo": "px/m_parpadeo.png", "m_paso": "px/m_paso.png", "m_paso2": "px/m_paso2.png", "m_ropa_bufanda": "px/m_ropa_bufanda.png", "m_ropa_cartera": "px/m_ropa_cartera.png", "m_ropa_casaca": "px/m_ropa_casaca.png", "m_ropa_chompa": "px/m_ropa_chompa.png", "m_ropa_gorro": "px/m_ropa_gorro.png", "m_ropa_graduacion": "px/m_ropa_graduacion.png", "m_ropa_guantes": "px/m_ropa_guantes.png", "m_ropa_lentes": "px/m_ropa_lentes.png", "m_ropa_lentesSol": "px/m_ropa_lentesSol.png", "m_ropa_mochila": "px/m_ropa_mochila.png", "m_ropa_uniforme": "px/m_ropa_uniforme.png", "m_triste": "px/m_triste.png", "shell_acogedor_dia": "px/shell_acogedor_dia.png", "shell_acogedor_noche": "px/shell_acogedor_noche.png", "shell_halloween_dia": "px/shell_halloween_dia.png", "shell_halloween_noche": "px/shell_halloween_noche.png", "shell_navidad_dia": "px/shell_navidad_dia.png", "shell_navidad_noche": "px/shell_navidad_noche.png", "shell_primavera_dia": "px/shell_primavera_dia.png", "shell_primavera_noche": "px/shell_primavera_noche.png", "shell_study_dia": "px/shell_study_dia.png", "shell_study_noche": "px/shell_study_noche.png", "shell_verano_dia": "px/shell_verano_dia.png", "shell_verano_noche": "px/shell_verano_noche.png"};
function pxu(n) { return PX[n] || ""; }
var ORDER = ["body", "neck", "hands", "bag", "face", "head"];
var OK = { casaca: 1, chompa: 1, uniforme: 1, bufanda: 1, guantes: 1, mochila: 1, cartera: 1, lentes: 1, lentesSol: 1, gorro: 1, graduacion: 1 };
var MOODS = { feliz: "feliz", triste: "triste", dormida: "dormida", comiendo: "comiendo" };
class Component extends DCLogic {
  renderVals() {
    var p = this.props, mood = MOODS[p.mood] || "feliz", size = p.size || 200, walking = !!p.walking;
    var layers = [];
    ORDER.forEach(function (k) { var v = p[k]; if (v && OK[v]) layers.push({ src: pxu("m_ropa_" + v) }); });
    return {
      px: p.fluid ? "100%" : size + "px", hcss: p.fluid ? "aspect-ratio: 1 / 1" : "height: " + size + "px", moodLabel: mood, still: !walking, walking: walking,
      moveCls: walking ? "mi-walk" : (mood === "dormida" ? "" : "mi-idle"),
      baseImg: pxu("m_" + mood), canBlink: !walking && (mood === "feliz" || mood === "comiendo"),
      layers: layers
    };
  }
}

;return Component;});
DC.def("Nube","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #2E1A22\">\n  <h1 style=\"margin: 0; font-weight: 400; font-size: 40px\">Mi nube</h1>\n  <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Tus PDF y lo que te creo en el chat (infograf\u00edas, res\u00famenes y flash cards), guardados en tu cuenta. Entra con el mismo correo desde la laptop, la tablet o el celular.</p>\n\n  <template sc-if=\"{{noCloud}}\">\n    <div style=\"margin-top: 18px; padding: 22px; border-radius: 18px; background: #F8F1EE; color: #6E5560\">Esta secci\u00f3n funciona en tu versi\u00f3n de GitHub con tu cuenta de Supabase.</div>\n  </template>\n\n  <template sc-if=\"{{hasCloud}}\">\n    <template sc-if=\"{{needExport}}\">\n      <div role=\"status\" style=\"display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 16px; padding: 12px 16px; border-radius: 14px; background: #FFF6E9; border: 1px solid #E8C98E; color: #6B4210; font-size: 14px\">\n        <span style=\"flex: 1 1 240px\">{{exportNag}}</span>\n        <button type=\"button\" class=\"nb-act is-main\" onClick=\"{{doExport}}\">Exportar mis datos</button>\n      </div>\n    </template>\n\n    <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; align-items: center\">\n      <button type=\"button\" class=\"nb-chip {{tabFilesCls}}\" onClick=\"{{tabFiles}}\">Archivos ({{nFiles}})</button>\n      <button type=\"button\" class=\"nb-chip {{tabInfoCls}}\" onClick=\"{{tabInfo}}\">Infograf\u00edas y res\u00famenes ({{nInfo}})</button>\n      <span style=\"flex: 1\"></span>\n      <button type=\"button\" class=\"nb-act\" onClick=\"{{doExport}}\">{{exportLbl}}</button>\n      <button type=\"button\" class=\"nb-act\" onClick=\"{{signOut}}\">Cerrar sesi\u00f3n</button>\n    </div>\n\n    <template sc-if=\"{{hasNote}}\"><div role=\"status\" style=\"margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: {{noteBg}}; color: {{noteFg}}; font-size: 14px\">{{note}}</div></template>\n\n    <template sc-if=\"{{isFiles}}\">\n      <div style=\"margin-top: 16px; padding: 18px; border-radius: 22px; background: #FFFFFF; border: 1px solid #EFE1DC\">\n        <label class=\"nb-drop\" onDragOver=\"{{dragOver}}\" onDrop=\"{{drop}}\">\n          <svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 16V4M7 9l5-5 5 5\"></path><path d=\"M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"></path></svg>\n          <strong style=\"font-size: 17px\">{{pickLbl}}</strong>\n          <span style=\"font-size: 13px; color: #6E5560\">Toca para elegir o arrastra aqu\u00ed \u00b7 PDF o PPT \u00b7 m\u00e1ximo 50 MB por archivo</span>\n          <input type=\"file\" accept=\".pdf,.ppt,.pptx,application/pdf\" onChange=\"{{pick}}\" style=\"position: absolute; width: 1px; height: 1px; opacity: 0\">\n        </label>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-top: 12px\">\n          <label style=\"font-size: 13px; color: #6E5560\">Nombre (opcional)<input class=\"nb-in\" value=\"{{upName}}\" onInput=\"{{setName}}\" placeholder=\"Se usa el del archivo\"></label>\n          <label style=\"font-size: 13px; color: #6E5560\">Etiqueta o carpeta (opcional)<input class=\"nb-in\" value=\"{{upTag}}\" onInput=\"{{setTag}}\" placeholder=\"Ej. Neumolog\u00eda\" list=\"nb-tags\"></label>\n        </div>\n        <datalist id=\"nb-tags\"><template sc-for=\"{{tags}}\" as=\"t\"><option value=\"{{t}}\"></option></template></datalist>\n        <div style=\"display: flex; gap: 10px; margin-top: 12px; align-items: center; flex-wrap: wrap\">\n          <button type=\"button\" class=\"nb-act is-main\" onClick=\"{{upload}}\" disabled=\"{{upDisabled}}\">{{upLbl}}</button>\n          <template sc-if=\"{{hasPicked}}\"><button type=\"button\" class=\"nb-act\" onClick=\"{{clearPick}}\">Quitar</button></template>\n        </div>\n      </div>\n\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px\">\n        <input class=\"nb-in\" style=\"flex: 1 1 220px\" type=\"search\" placeholder=\"Buscar por nombre o etiqueta\" value=\"{{q}}\" onInput=\"{{setQ}}\" aria-label=\"Buscar archivos\">\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px\">\n        <template sc-for=\"{{tagChips}}\" as=\"t\"><button type=\"button\" class=\"nb-chip {{t.cls}}\" style=\"padding: 5px 12px; min-height: 34px; font-size: 13px\" onClick=\"{{t.pick}}\">{{t.label}}</button></template>\n      </div>\n      <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 12px\">\n        <template sc-if=\"{{noFiles}}\"><div style=\"padding: 24px; text-align: center; border-radius: 16px; background: #F8F1EE; color: #6E5560\">{{noFilesMsg}}</div></template>\n        <template sc-for=\"{{files}}\" as=\"f\">\n          <div class=\"nb-row\">\n            <span style=\"flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #FFFFFF; background: {{f.color}}\">{{f.ext}}</span>\n            <span style=\"flex: 1 1 160px; min-width: 0\">\n              <span style=\"display: block; font-size: 16px; overflow-wrap: anywhere\">{{f.nombre}}</span>\n              <span style=\"display: block; font-size: 13px; color: #7A5563\">{{f.meta}}</span>\n            </span>\n            <span class=\"nb-acts\" style=\"display: flex; gap: 6px; flex-wrap: wrap\">\n              <template sc-if=\"{{f.isPdf}}\"><button type=\"button\" class=\"nb-act is-main\" onClick=\"{{f.view}}\">Ver</button></template>\n              <button type=\"button\" class=\"nb-act\" onClick=\"{{f.dl}}\">Descargar</button>\n              <button type=\"button\" class=\"nb-act is-danger\" onClick=\"{{f.del}}\">{{f.delLbl}}</button>\n            </span>\n          </div>\n        </template>\n      </div>\n      <p style=\"margin: 14px 0 0; font-size: 13px; color: #7A5563\">Usado: {{usedTxt}} de 1 GB. Los PPT se guardan solo para descargar; para verlos aqu\u00ed, exp\u00f3rtalos a PDF desde PowerPoint.</p>\n    </template>\n\n    <template sc-if=\"{{isInfo}}\">\n      <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px\">\n        <input class=\"nb-in\" style=\"flex: 1 1 220px\" type=\"search\" placeholder=\"Buscar por t\u00edtulo o etiqueta\" value=\"{{q}}\" onInput=\"{{setQ}}\" aria-label=\"Buscar infograf\u00edas\">\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px\">\n        <template sc-for=\"{{kindChips}}\" as=\"t\"><button type=\"button\" class=\"nb-chip {{t.cls}}\" style=\"padding: 5px 12px; min-height: 34px; font-size: 13px\" onClick=\"{{t.pick}}\">{{t.label}}</button></template>\n      </div>\n      <template sc-if=\"{{noInfo}}\"><div style=\"margin-top: 12px; padding: 24px; text-align: center; border-radius: 16px; background: #F8F1EE; color: #6E5560\">{{noInfoMsg}}</div></template>\n      <div class=\"nb-grid\" style=\"margin-top: 12px\">\n        <template sc-for=\"{{infos}}\" as=\"i\">\n          <div style=\"display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 18px; background: #FFFFFF; border: 1px solid #EFE1DC; border-top: 5px solid {{i.color}}\">\n            <span style=\"font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: {{i.color}}\">{{i.kind}}</span>\n            <span style=\"font-size: 18px; line-height: 1.25; overflow-wrap: anywhere\">{{i.titulo}}</span>\n            <span style=\"font-size: 13px; color: #7A5563\">{{i.meta}}</span>\n            <span style=\"display: flex; gap: 6px; margin-top: auto; flex-wrap: wrap\">\n              <button type=\"button\" class=\"nb-act is-main\" onClick=\"{{i.open}}\">Abrir</button>\n              <button type=\"button\" class=\"nb-act is-danger\" onClick=\"{{i.del}}\">{{i.delLbl}}</button>\n            </span>\n          </div>\n        </template>\n      </div>\n    </template>\n  </template>\n</div>\n","\n.nb-chip{border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:999px;padding:8px 14px;font:500 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px}\n.nb-chip.is-on{background:#7A1F3D;color:#FFFFFF;border-color:#7A1F3D}\n.nb-in{box-sizing:border-box;width:100%;border:1px solid #E6D3CE;border-radius:12px;padding:10px 12px;font:15px 'Times New Roman', Times, serif;color:#2E1A22;background:#FFFFFF;min-height:44px}\n.nb-in:focus{outline:2px solid #7A1F3D;outline-offset:1px}\n.nb-drop{box-sizing:border-box;width:100%;padding:26px 18px;border-radius:20px;border:1.5px dashed #DFA9B9;background:#F8F1EE;display:flex;flex-direction:column;align-items:center;gap:8px;color:#5C1530;cursor:pointer;text-align:center}\n.nb-drop:focus-within{outline:2px solid #7A1F3D;outline-offset:2px}\n.nb-row{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid #EFE1DC;border-radius:16px;background:#FFFFFF}\n.nb-act{border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:10px;padding:7px 12px;font:500 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:38px;white-space:nowrap}\n.nb-act.is-main{background:#7A1F3D;color:#FFFFFF;border-color:#7A1F3D}\n.nb-act.is-danger{color:#9B1D2F;border-color:#F0C4CB}\n.nb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}\n@media (max-width:620px){.nb-row{flex-wrap:wrap}.nb-acts{width:100%;justify-content:flex-end}}\n",function(DCLogic){

var KIND = { infografia: ["Infografía", "#7A1F3D"], resumen: ["Ultra resumen", "#1E3250"], flashcards: ["Flash cards", "#4F7CAC"] };
function fmtSize(b) { if (!b && b !== 0) return ""; if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + " KB"; return (b / 1024 / 1024).toFixed(b < 10485760 ? 1 : 0) + " MB"; }
function fmtDate(s) { try { return new Date(s).toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } }
function safeName(n) { return (n.normalize ? n.normalize("NFD").replace(/[̀-ͯ]/g, "") : n).replace(/[^\w.\-]+/g, "_").slice(-80); }
function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
function btn(txt, label) { var b = el("button", "border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#FFFFFF;border-radius:10px;min-width:44px;min-height:40px;padding:0 12px;font:600 16px 'Times New Roman',Times,serif;cursor:pointer", txt); b.type = "button"; if (label) b.setAttribute("aria-label", label); return b; }
function overlay(title) {
  var prev = document.activeElement;
  var o = el("div", "position:fixed;inset:0;z-index:9999;background:#15121C;display:flex;flex-direction:column;font-family:'Times New Roman',Times,serif");
  o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", title);
  var bar = el("div", "display:flex;align-items:center;gap:8px;padding:10px 12px;background:#4A1C24;color:#FFFFFF;flex-shrink:0");
  var t = el("div", "flex:1;min-width:0;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis", title);
  var close = btn("✕ Cerrar", "Cerrar");
  bar.appendChild(t);
  var tools = el("div", "display:flex;gap:6px;align-items:center"); bar.appendChild(tools); bar.appendChild(close);
  var body = el("div", "flex:1;min-height:0;position:relative"); o.appendChild(bar); o.appendChild(body);
  var oldOv = document.body.style.overflow; document.body.style.overflow = "hidden";
  function shut() { o.remove(); document.body.style.overflow = oldOv; document.removeEventListener("keydown", key); if (o.onclose) o.onclose(); try { prev && prev.focus(); } catch (e) {} }
  function key(e) { if (e.key === "Escape") shut(); }
  close.onclick = shut; document.addEventListener("keydown", key);
  document.body.appendChild(o); close.focus();
  return { o: o, body: body, tools: tools, close: shut };
}
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve();
  return new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = "lib/pdf.min.js"; s.onload = function () { pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdf.worker.min.js"; ok(); }; s.onerror = bad; document.head.appendChild(s); });
}
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { tab: "files", files: null, infos: null, q: "", tag: "", kind: "", up: null, upName: "", upTag: "", busy: false, note: "", noteOk: true, delId: "", exporting: "" }; }
  componentDidMount() { this.load(); }
  C() { return window.GMCLOUD && window.GMCLOUD.user ? window.GMCLOUD : null; }
  say(t, ok) { var self = this; this.setState({ note: t, noteOk: ok !== false }); clearTimeout(this._n); this._n = setTimeout(function () { self.setState({ note: "" }); }, 7000); }
  load() {
    var self = this, C = this.C(); if (!C) return;
    C.sb.from("archivos").select("id,nombre,etiqueta,ruta,tipo,tamano,creado_en").order("creado_en", { ascending: false }).then(function (r) {
      if (r.error) return self.say("No pude cargar tus archivos. Revisa tu internet.", false);
      self.setState({ files: r.data || [] });
    });
    C.sb.from("infografias").select("id,titulo,etiqueta,tipo,creado_en").order("creado_en", { ascending: false }).then(function (r) {
      if (r.error) return self.say("No pude cargar tus infografías. Revisa tu internet.", false);
      self.setState({ infos: r.data || [] });
    });
  }
  setPick(f) {
    if (!f) return;
    var C = this.C(), ext = (f.name.split(".").pop() || "").toLowerCase();
    if (["pdf", "ppt", "pptx"].indexOf(ext) < 0) return this.say("Solo puedes subir PDF o PPT.", false);
    if (f.size > C.maxBytes) return this.say("«" + f.name + "» pesa " + fmtSize(f.size) + " y el límite es 50 MB por archivo. Comprímelo (por ejemplo, en PowerPoint: Archivo → Exportar → PDF → «Tamaño mínimo») y vuelve a intentarlo.", false);
    this.setState({ up: f, upName: this.state.upName || f.name.replace(/\.[^.]+$/, "") });
  }
  upload() {
    var self = this, C = this.C(), f = this.state.up; if (!f || this.state.busy) return;
    var ext = (f.name.split(".").pop() || "").toLowerCase();
    var ruta = C.user.id + "/" + Date.now() + "-" + safeName(f.name);
    var nombre = (this.state.upName || f.name.replace(/\.[^.]+$/, "")).trim().slice(0, 160), etiqueta = this.state.upTag.trim().slice(0, 60) || null;
    this.setState({ busy: true }); this.say("Subiendo «" + nombre + "» (" + fmtSize(f.size) + ")…");
    C.sb.storage.from(C.bucket).upload(ruta, f, { contentType: f.type || (ext === "pdf" ? "application/pdf" : "application/octet-stream"), upsert: false }).then(function (r) {
      if (r.error) throw r.error;
      return C.sb.from("archivos").insert({ user_id: C.user.id, nombre: nombre, etiqueta: etiqueta, ruta: ruta, tipo: ext, tamano: f.size }).select().single();
    }).then(function (r) {
      if (r.error) { C.sb.storage.from(C.bucket).remove([ruta]); throw r.error; }
      self.setState({ busy: false, up: null, upName: "", files: [r.data].concat(self.state.files || []) });
      self.say("¡Listo! «" + nombre + "» quedó guardado en tu nube.");
    }).then(null, function (e) {
      self.setState({ busy: false });
      var m = (e && e.message) || "";
      self.say(/exceeded|too large|413/i.test(m) ? "El archivo supera el límite de tamaño. Comprímelo e inténtalo otra vez." : /quota|402/i.test(m) ? "Se llenó el espacio gratis de tu nube (1 GB). Borra archivos que no uses." : "No se pudo subir: " + (m || "revisa tu internet."), false);
    });
  }
  signed(f, dl) { var C = this.C(); return C.sb.storage.from(C.bucket).createSignedUrl(f.ruta, 300, dl ? { download: (f.nombre || "archivo") + "." + (f.tipo || "pdf") } : undefined).then(function (r) { if (r.error) throw r.error; return r.data.signedUrl; }); }
  download(f) {
    var self = this;
    this.signed(f, true).then(function (u) { var a = document.createElement("a"); a.href = u; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }, function () { self.say("No pude preparar la descarga. Revisa tu internet.", false); });
  }
  viewPdf(f) {
    var self = this, ov = overlay(f.nombre), scale = 0, pdf = null, token = 0, alive = true;
    var wrap = el("div", "position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y pinch-zoom;background:#2A2530");
    var pages = el("div", "display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 8px 40px;min-width:min-content");
    var status = el("div", "color:#F2E6EA;padding:30px;text-align:center;font-size:16px", "Abriendo PDF…");
    wrap.appendChild(status); wrap.appendChild(pages); ov.body.appendChild(wrap);
    var minus = btn("−", "Alejar"), lbl = el("span", "color:#FFFFFF;font-size:14px;min-width:46px;text-align:center"), plus = btn("+", "Acercar"), fit = btn("Ajustar", "Ajustar al ancho");
    [minus, lbl, plus, fit].forEach(function (x) { ov.tools.appendChild(x); });
    ov.o.onclose = function () { alive = false; if (pdf) pdf.destroy(); };
    function fitScale(p) { var vw = wrap.clientWidth - 16; var w = p.getViewport({ scale: 1 }).width; return Math.max(0.3, Math.min(3, vw / w)); }
    function render() {
      var my = ++token; pages.textContent = ""; lbl.textContent = Math.round(scale * 100) + "%";
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var holders = [];
      for (var n = 1; n <= pdf.numPages; n++) { var h = el("div", "background:#FFFFFF;box-shadow:0 2px 10px rgba(0,0,0,.4);flex-shrink:0"); h.dataset.n = n; pages.appendChild(h); holders.push(h); }
      // dibuja página por página (las cercanas primero) para que el celular no se sature
      var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) draw(e.target); }); }, { root: wrap, rootMargin: "800px 0px" }) : null;
      pdf.getPage(1).then(function (p1) {
        var v1 = p1.getViewport({ scale: scale });
        holders.forEach(function (h) { h.style.width = Math.floor(v1.width) + "px"; h.style.height = Math.floor(v1.height) + "px"; if (io) io.observe(h); else draw(h); });
      });
      function draw(h) {
        if (h.dataset.done || my !== token || !alive) return; h.dataset.done = "1";
        pdf.getPage(+h.dataset.n).then(function (p) {
          if (my !== token || !alive) return;
          var v = p.getViewport({ scale: scale }), c = document.createElement("canvas");
          c.width = Math.floor(v.width * dpr); c.height = Math.floor(v.height * dpr);
          c.style.width = Math.floor(v.width) + "px"; c.style.height = Math.floor(v.height) + "px"; c.style.display = "block";
          h.style.width = c.style.width; h.style.height = c.style.height;
          c.setAttribute("aria-label", "Página " + h.dataset.n);
          return p.render({ canvasContext: c.getContext("2d"), viewport: v, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise.then(function () { if (my === token) { h.textContent = ""; h.appendChild(c); } });
        });
      }
    }
    function zoom(z) { scale = Math.max(0.3, Math.min(4, z)); render(); }
    minus.onclick = function () { zoom(scale / 1.25); }; plus.onclick = function () { zoom(scale * 1.25); };
    fit.onclick = function () { pdf.getPage(1).then(function (p) { zoom(fitScale(p)); }); };
    Promise.all([loadPdfJs(), this.signed(f)]).then(function (r) {
      return pdfjsLib.getDocument({ url: r[1], isEvalSupported: false }).promise;
    }).then(function (doc) {
      if (!alive) return doc.destroy(); pdf = doc; status.remove();
      return doc.getPage(1).then(function (p) { scale = fitScale(p); render(); });
    }).then(null, function () { status.textContent = "No pude abrir el PDF. Revisa tu internet o descárgalo."; });
  }
  openInfo(i) {
    var self = this, C = this.C(), ov = overlay(i.titulo);
    var st = el("div", "color:#F2E6EA;padding:30px;text-align:center;font-size:16px", "Abriendo…"); ov.body.appendChild(st);
    C.sb.from("infografias").select("html").eq("id", i.id).single().then(function (r) {
      if (r.error) throw r.error;
      var fr = document.createElement("iframe");
      fr.setAttribute("sandbox", "allow-scripts allow-popups");
      fr.setAttribute("referrerpolicy", "no-referrer");
      fr.title = i.titulo;
      fr.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;background:#FFFFFF";
      fr.srcdoc = r.data.html;
      st.remove(); ov.body.appendChild(fr);
    }).then(null, function () { st.textContent = "No pude abrirla. Revisa tu internet."; });
  }
  askDel(id, fn) {
    var self = this;
    if (this.state.delId !== id) { this.setState({ delId: id }); clearTimeout(this._d); this._d = setTimeout(function () { self.setState({ delId: "" }); }, 5000); return; }
    this.setState({ delId: "" }); fn();
  }
  delFile(f) {
    var self = this, C = this.C();
    C.sb.storage.from(C.bucket).remove([f.ruta]).then(function (r) {
      if (r.error) throw r.error;
      return C.sb.from("archivos").delete().eq("id", f.id);
    }).then(function (r) {
      if (r.error) throw r.error;
      self.setState({ files: (self.state.files || []).filter(function (x) { return x.id !== f.id; }) }); self.say("Archivo eliminado.");
    }).then(null, function () { self.say("No pude eliminarlo. Revisa tu internet.", false); });
  }
  delInfo(i) {
    var self = this, C = this.C();
    C.sb.from("infografias").delete().eq("id", i.id).then(function (r) {
      if (r.error) return self.say("No pude eliminarla. Revisa tu internet.", false);
      self.setState({ infos: (self.state.infos || []).filter(function (x) { return x.id !== i.id; }) }); self.say("Eliminada.");
    });
  }
  exportAll() {
    var self = this, C = this.C(); if (this.state.exporting) return;
    this.setState({ exporting: "Preparando…" });
    var load = window.JSZip ? Promise.resolve() : new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = "lib/jszip.min.js"; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
    var zip, files = [];
    load.then(function () {
      zip = new JSZip();
      zip.file("gabmind-datos.json", JSON.stringify(GM.exportAll(), null, 1));
      return C.sb.from("infografias").select("*").order("creado_en");
    }).then(function (r) {
      if (r.error) throw r.error;
      var used = {};
      (r.data || []).forEach(function (i) { var b = safeName((i.creado_en || "").slice(0, 10) + "-" + (i.titulo || "infografia")).replace(/\.+$/, ""), n = b, k = 2; while (used[n]) n = b + "-" + (k++); used[n] = 1; zip.file("infografias/" + n + ".html", i.html || ""); });
      zip.file("infografias/indice.json", JSON.stringify((r.data || []).map(function (i) { return { id: i.id, titulo: i.titulo, etiqueta: i.etiqueta, tipo: i.tipo, creado_en: i.creado_en }; }), null, 1));
      return C.sb.from("archivos").select("*").order("creado_en");
    }).then(function (r) {
      if (r.error) throw r.error;
      files = r.data || [];
      zip.file("archivos/indice.json", JSON.stringify(files, null, 1));
      var i = 0;
      function next() {
        if (i >= files.length) return Promise.resolve();
        var f = files[i++]; self.setState({ exporting: "Archivo " + i + " de " + files.length + "…" });
        return C.sb.storage.from(C.bucket).download(f.ruta).then(function (d) { if (!d.error && d.data) zip.file("archivos/" + safeName(f.ruta.split("/").pop()), d.data); }).then(next);
      }
      return next();
    }).then(function () {
      self.setState({ exporting: "Comprimiendo…" });
      return zip.generateAsync({ type: "blob" });
    }).then(function (blob) {
      var name = "gabmind-respaldo-" + GM.today() + ".zip", u = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 10000);
      GM.put("respaldo", { ultimo: Date.now() });
      self.setState({ exporting: "" }); self.say("Se descargó «" + name + "» con tus datos, infografías y archivos. Guárdalo en un lugar seguro (Drive, USB).");
    }).then(null, function (e) { self.setState({ exporting: "" }); self.say("No pude exportar: " + ((e && e.message) || "revisa tu internet."), false); });
  }
  renderVals() {
    var self = this, st = this.state, C = this.C();
    if (!C) return { noCloud: true, hasCloud: false };
    var q = st.q.trim().toLowerCase();
    var allF = st.files || [], allI = st.infos || [];
    var tags = []; allF.forEach(function (f) { if (f.etiqueta && tags.indexOf(f.etiqueta) < 0) tags.push(f.etiqueta); });
    var files = allF.filter(function (f) { return (!st.tag || f.etiqueta === st.tag) && (!q || (f.nombre + " " + (f.etiqueta || "")).toLowerCase().indexOf(q) >= 0); });
    var infos = allI.filter(function (i) { return (!st.kind || i.tipo === st.kind) && (!q || (i.titulo + " " + (i.etiqueta || "")).toLowerCase().indexOf(q) >= 0); });
    var used = allF.reduce(function (a, f) { return a + (f.tamano || 0); }, 0);
    var last = (GM.get("respaldo", {}) || {}).ultimo || 0, hasData = allF.length + allI.length > 0;
    var days = last ? Math.floor((Date.now() - last) / 86400000) : null;
    var f0 = st.up;
    return {
      noCloud: false, hasCloud: true,
      needExport: hasData && (days === null || days >= 30),
      exportNag: days === null ? "Recordatorio: el plan gratis no guarda copias de seguridad. Descarga una copia de todo una vez al mes." : "Ya pasaron " + days + " días desde tu último respaldo. Descarga una copia nueva de todo.",
      doExport: function () { self.exportAll(); }, exportLbl: st.exporting || "⬇ Exportar mis datos",
      signOut: function () { GMCLOUD.signOut(); },
      tabFilesCls: st.tab === "files" ? "is-on" : "", tabInfoCls: st.tab === "info" ? "is-on" : "",
      tabFiles: function () { self.setState({ tab: "files", q: "" }); }, tabInfo: function () { self.setState({ tab: "info", q: "" }); },
      nFiles: allF.length, nInfo: allI.length, isFiles: st.tab === "files", isInfo: st.tab === "info",
      hasNote: !!st.note, note: st.note, noteBg: st.noteOk ? "#EEF5EF" : "#FBE3E6", noteFg: st.noteOk ? "#2F6B3A" : "#9B1D2F",
      dragOver: function (e) { e.preventDefault(); }, drop: function (e) { e.preventDefault(); self.setPick(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); },
      pick: function (e) { var f = e.target.files && e.target.files[0]; try { e.target.value = ""; } catch (x) {} self.setPick(f); },
      pickLbl: f0 ? f0.name + " · " + fmtSize(f0.size) : "Subir archivo",
      hasPicked: !!f0, clearPick: function () { self.setState({ up: null, upName: "" }); },
      upName: st.upName, upTag: st.upTag, setName: function (e) { self.setState({ upName: e.target.value }); }, setTag: function (e) { self.setState({ upTag: e.target.value }); },
      tags: tags, upload: function () { self.upload(); }, upDisabled: !f0 || st.busy, upLbl: st.busy ? "Subiendo…" : "Guardar en mi nube",
      q: st.q, setQ: function (e) { self.setState({ q: e.target.value }); },
      tagChips: tags.length ? [{ label: "Todas", cls: !st.tag ? "is-on" : "", pick: function () { self.setState({ tag: "" }); } }].concat(tags.map(function (t) { return { label: t, cls: st.tag === t ? "is-on" : "", pick: function () { self.setState({ tag: t }); } }; })) : [],
      noFiles: st.files !== null && !files.length, noFilesMsg: allF.length ? "No hay archivos con esa búsqueda." : "Aún no subes archivos. Usa «Subir archivo» desde tu computadora.",
      files: files.map(function (f) {
        var isPdf = f.tipo === "pdf";
        return { nombre: f.nombre, ext: (f.tipo || "?").toUpperCase(), color: isPdf ? "#7A1F3D" : "#1E3250", meta: [f.etiqueta, fmtSize(f.tamano), fmtDate(f.creado_en)].filter(Boolean).join(" · "), isPdf: isPdf,
          view: function () { self.viewPdf(f); }, dl: function () { self.download(f); },
          del: function () { self.askDel(f.id, function () { self.delFile(f); }); }, delLbl: st.delId === f.id ? "¿Seguro? Toca otra vez" : "Eliminar" };
      }),
      usedTxt: fmtSize(used) || "0 KB",
      kindChips: [["", "Todo"], ["infografia", "Infografías"], ["resumen", "Ultra resúmenes"], ["flashcards", "Flash cards"]].map(function (k) { return { label: k[1], cls: st.kind === k[0] ? "is-on" : "", pick: function () { self.setState({ kind: k[0] }); } }; }),
      noInfo: st.infos !== null && !infos.length, noInfoMsg: allI.length ? "No hay nada con esa búsqueda." : "Aún no hay nada aquí. Pídeme en el chat una infografía, un ultra resumen o flash cards y aparecerán solos.",
      infos: infos.map(function (i) { var k = KIND[i.tipo] || KIND.infografia; return { titulo: i.titulo, kind: k[0], color: k[1], meta: [i.etiqueta, fmtDate(i.creado_en)].filter(Boolean).join(" · "), open: function () { self.openInfo(i); }, del: function () { self.askDel(i.id, function () { self.delInfo(i); }); }, delLbl: st.delId === i.id ? "¿Seguro? Toca otra vez" : "Eliminar" }; })
    };
  }
}

;return Component;});
DC.def("Pendientes","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22; max-width: 920px\">\n  <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Lista de pendientes</h2>\n  <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Todo lo que tienes que hacer, en un solo lugar. Toca el texto de una tarea para editarla.</p>\n\n  <div style=\"margin-top: 16px; padding: 14px; border-radius: 16px; background: #F3F6FA; border: 1px solid #D6DCE6; display: flex; flex-wrap: wrap; gap: 8px\">\n    <input class=\"td-in\" style=\"flex: 3 1 240px\" value=\"{{nText}}\" onInput=\"{{setText}}\" placeholder=\"Nueva tarea, ej.: Resolver 30 preguntas\" aria-label=\"Nueva tarea\">\n    <select class=\"td-in\" style=\"flex: 1 1 130px\" onChange=\"{{setCat}}\" aria-label=\"Categor\u00eda\"><template sc-for=\"{{catOpts}}\" as=\"o\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.v}}</option></template></select>\n    <select class=\"td-in\" style=\"flex: 1 1 110px\" onChange=\"{{setPrio}}\" aria-label=\"Prioridad\"><option value=\"Alta\">Prioridad alta</option><option value=\"Media\" selected>Prioridad media</option><option value=\"Baja\">Prioridad baja</option></select>\n    <select class=\"td-in\" style=\"flex: 1 1 120px\" onChange=\"{{setDue}}\" aria-label=\"Fecha de vencimiento\"><template sc-for=\"{{dueOpts}}\" as=\"o\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.label}}</option></template></select>\n    <button type=\"button\" onClick=\"{{add}}\" style=\"border: 0; border-radius: 12px; padding: 10px 18px; background: #7A1F3D; color: #FFFFFF; font: 600 14px 'Times New Roman', Times, serif; cursor: pointer; min-height: 42px\">Agregar</button>\n  </div>\n\n  <div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 16px; align-items: center\">\n    <div style=\"display: flex; gap: 6px; flex-wrap: wrap\">\n      <template sc-for=\"{{tabs}}\" as=\"t\"><button type=\"button\" class=\"td-chip {{t.cls}}\" onClick=\"{{t.pick}}\">{{t.label}}</button></template>\n    </div>\n    <div style=\"display: flex; gap: 6px; flex-wrap: wrap\">\n      <template sc-for=\"{{cats}}\" as=\"c\"><button type=\"button\" class=\"td-chip {{c.cls}}\" onClick=\"{{c.pick}}\" style=\"padding: 6px 11px; min-height: 30px; font-size: 12px\">{{c.label}}</button></template>\n    </div>\n  </div>\n\n  <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 12px\">\n    <template sc-for=\"{{rows}}\" as=\"r\">\n      <div class=\"td-row\" style=\"opacity: {{r.op}}\">\n        <button type=\"button\" class=\"td-check {{r.chk}}\" onClick=\"{{r.toggle}}\" aria-label=\"{{r.chkLabel}}\">\u2713</button>\n        <div style=\"flex: 1; min-width: 0\">\n          <template sc-if=\"{{r.editing}}\">\n            <input class=\"td-in\" style=\"width: 100%; min-height: 36px\" value=\"{{r.text}}\" onInput=\"{{r.edit}}\" onBlur=\"{{r.stopEdit}}\" aria-label=\"Editar tarea\">\n          </template>\n          <template sc-if=\"{{r.viewing}}\">\n            <button type=\"button\" onClick=\"{{r.startEdit}}\" style=\"border: 0; background: transparent; padding: 0; text-align: left; font: 500 14.5px 'Times New Roman', Times, serif; color: #1E1A22; cursor: text; text-decoration: {{r.deco}}; width: 100%\">{{r.text}}</button>\n          </template>\n          <div style=\"display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; font-size: 12px; color: #5A6478\">\n            <span style=\"padding: 2px 8px; border-radius: 99px; background: #F3F6FA\">{{r.cat}}</span>\n            <span style=\"color: {{r.prioC}}; font-weight: 600\">\u25cf {{r.prio}}</span>\n            <span>{{r.due}}</span>\n          </div>\n        </div>\n        <button type=\"button\" class=\"td-x\" onClick=\"{{r.del}}\" aria-label=\"Eliminar tarea\">\u00d7</button>\n      </div>\n    </template>\n    <template sc-if=\"{{none}}\"><div style=\"padding: 24px; text-align: center; color: #5A6478; border: 1px dashed #D6DCE6; border-radius: 14px\">A\u00fan no hay tareas aqu\u00ed.</div></template>\n  </div>\n  <div style=\"margin-top: 12px; font-size: 12px; color: #5A6478\">{{summary}} Completar una tarea le da 2 neuronitas a Mindi.</div>\n</div>\n","\nbody{margin:0}\n.td-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:7px 13px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:34px}\n.td-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.td-in{border:1px solid #D6DCE6;border-radius:10px;padding:9px 11px;font:14px 'Times New Roman', Times, serif;color:#1E3250;background:#FFFFFF;min-height:42px;box-sizing:border-box}\n.td-row{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:#FFFFFF;border:1px solid #E3E8F0}\n.td-row:hover{border-color:#C9D3E2}\n.td-check{width:26px;height:26px;border-radius:8px;border:2px solid #1E3250;background:#FFFFFF;cursor:pointer;display:grid;place-items:center;flex-shrink:0;color:#FFFFFF;font-weight:700}\n.td-check.is-on{background:#0E8F6A;border-color:#0E8F6A}\n.td-x{border:0;background:transparent;color:#8A93A6;cursor:pointer;font-size:18px;width:32px;height:32px;border-radius:8px}\n.td-x:hover{background:#FBECEE;color:#C8283C}\n",function(DCLogic){

var CATS = ["Lectura", "Preguntas", "Infografías", "Repaso", "Simulacros", "Otro"];
var PRIO = { Alta: "#C8283C", Media: "#B8860B", Baja: "#4F7CAC" };
var DN = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
function dueOptions() { var out = [{ v: "", label: "Sin fecha" }]; for (var i = 0; i < 8; i++) { var d = new Date(); d.setDate(d.getDate() + i); out.push({ v: GM.today(d), label: i === 0 ? "Hoy" : (i === 1 ? "Mañana" : DN[d.getDay()].charAt(0).toUpperCase() + DN[d.getDay()].slice(1) + " " + d.getDate()) }); } return out; }
function dueLabel(v) { if (!v) return "Sin fecha"; var t = GM.today(); if (v === t) return "Hoy"; var p = v.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date(); n.setHours(0, 0, 0, 0); var diff = Math.round((d - n) / 86400000); if (diff === 1) return "Mañana"; if (diff < 0) return "Venció el " + d.getDate() + "/" + (d.getMonth() + 1); return DN[d.getDay()] + " " + d.getDate(); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { tab: "pend", cat: "Todas", nText: "", nCat: "Lectura", nPrio: "Media", nDue: GM.today(), editing: "" }; }
  tasks() { return GM.get("tareas", { items: [] }).items || []; }
  save(fn) { GM.patch("tareas", { items: [] }, function (t) { t.items = fn(t.items || []); }); }
  upd(id, fn) { this.save(function (items) { return items.map(function (t) { if (t.id !== id) return t; var c = Object.assign({}, t); fn(c); return c; }); }); }
  renderVals() {
    var self = this, st = this.state, all = this.tasks();
    var list = all.filter(function (t) { return (st.tab === "all" || (st.tab === "pend" ? !t.done : t.done)) && (st.cat === "Todas" || t.cat === st.cat); });
    var order = { Alta: 0, Media: 1, Baja: 2 };
    list.sort(function (a, b) { return (a.done - b.done) || (order[a.prio] - order[b.prio]) || ((a.due || "9") < (b.due || "9") ? -1 : 1); });
    var pend = all.filter(function (t) { return !t.done; }).length;
    return {
      nText: st.nText, setText: function (e) { self.setState({ nText: e.target.value }); },
      catOpts: CATS.map(function (c) { return { v: c, sel: st.nCat === c }; }), setCat: function (e) { self.setState({ nCat: e.target.value }); },
      setPrio: function (e) { self.setState({ nPrio: e.target.value }); },
      dueOpts: dueOptions().map(function (d) { return { v: d.v, label: d.label, sel: st.nDue === d.v }; }), setDue: function (e) { self.setState({ nDue: e.target.value }); },
      add: function () { var s = self.state; if (!s.nText.trim()) return; var t = { id: GM.uid(), text: s.nText.trim().slice(0, 200), cat: s.nCat, prio: s.nPrio, due: s.nDue, done: false, creado: Date.now() }; self.save(function (items) { return [t].concat(items); }); self.setState({ nText: "", tab: "pend" }); },
      tabs: [["pend", "Pendientes (" + pend + ")"], ["done", "Finalizadas (" + (all.length - pend) + ")"], ["all", "Todas"]].map(function (t) { return { label: t[1], cls: st.tab === t[0] ? "is-on" : "", pick: function () { self.setState({ tab: t[0] }); } }; }),
      cats: ["Todas"].concat(CATS).map(function (c) { return { label: c, cls: st.cat === c ? "is-on" : "", pick: function () { self.setState({ cat: c }); } }; }),
      rows: list.map(function (t) {
        var ed = st.editing === t.id;
        return { text: t.text, cat: t.cat, prio: t.prio, prioC: PRIO[t.prio], due: dueLabel(t.due), chk: t.done ? "is-on" : "", chkLabel: t.done ? "Marcar como pendiente" : "Marcar como completada", deco: t.done ? "line-through" : "none", op: t.done ? 0.7 : 1,
          editing: ed, viewing: !ed,
          toggle: function () { var was = t.done; self.upd(t.id, function (c) { c.done = !c.done; c.hecho = c.done ? Date.now() : 0; }); if (!was) GM.earn(2, 2); },
          startEdit: function () { self.setState({ editing: t.id }); }, stopEdit: function () { self.setState({ editing: "" }); },
          edit: function (e) { var v = e.target.value; self.upd(t.id, function (c) { c.text = v.slice(0, 200); }); },
          del: function () { self.save(function (items) { return items.filter(function (x) { return x.id !== t.id; }); }); } };
      }),
      none: list.length === 0,
      summary: all.length ? pend + " pendientes y " + (all.length - pend) + " finalizadas." : "Tu lista está vacía. Anota lo primero que quieras hacer."
    };
  }
}


;return Component;});
DC.def("Planificador","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px\">\n    <div>\n      <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Planificador de estudio</h2>\n      <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Reparte tu temario SERUMS por semanas y mira qu\u00e9 te toca cada d\u00eda.</p>\n    </div>\n    <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n      <button type=\"button\" class=\"pl-chip {{wkCls}}\" onClick=\"{{viewWeek}}\">Semana</button>\n      <button type=\"button\" class=\"pl-chip {{moCls}}\" onClick=\"{{viewMonth}}\">Mes</button>\n      <button type=\"button\" class=\"pl-btn\" onClick=\"{{distribute}}\" style=\"background: #1E3250; color: #FFFFFF\">Distribuir temario</button>\n      <button type=\"button\" class=\"pl-btn\" onClick=\"{{toggleForm}}\" style=\"background: #7A1F3D; color: #FFFFFF\">+ Actividad</button>\n    </div>\n  </div>\n\n  <!-- Objetivos -->\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 16px\">\n    <template sc-for=\"{{goals}}\" as=\"g\">\n      <div style=\"padding: 14px 16px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E3E8F0\">\n        <div style=\"display: flex; justify-content: space-between; align-items: baseline\"><span style=\"font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #5A6478; font-weight: 600\">{{g.label}}</span><span style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #1E3250\">{{g.pct}}</span></div>\n        <div style=\"font-size: 13px; margin-top: 2px\">{{g.text}}</div>\n        <div style=\"height: 8px; border-radius: 99px; background: #E8ECF2; margin-top: 10px; overflow: hidden\"><div style=\"height: 100%; width: {{g.pct}}; background: {{g.color}}; border-radius: 99px; transition: width .4s\"></div></div>\n        <div style=\"font-size: 12px; color: #5A6478; margin-top: 6px\">{{g.detail}}</div>\n      </div>\n    </template>\n  </div>\n\n  <!-- Disponibilidad -->\n  <div style=\"margin-top: 14px; padding: 16px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E3E8F0\">\n    <div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px\">\n      <div>\n        <div style=\"font-weight: 600; color: #1E3250\">Mi disponibilidad</div>\n        <div style=\"font-size: 13px; color: #5A6478\">Sin horas fijas: t\u00fa decides cu\u00e1nto estudias cada d\u00eda y puedes cambiarlo cuando quieras.</div>\n      </div>\n      <div style=\"display: flex; gap: 6px; flex-wrap: wrap\">\n        <template sc-for=\"{{periods}}\" as=\"p\">\n          <button type=\"button\" class=\"pl-chip {{p.cls}}\" onClick=\"{{p.pick}}\">{{p.label}}</button>\n        </template>\n        <button type=\"button\" class=\"pl-chip\" onClick=\"{{addPeriod}}\">+ Otro horario</button>\n      </div>\n    </div>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 8px; margin-top: 12px\">\n      <template sc-for=\"{{avail}}\" as=\"v\">\n        <div style=\"border: 1px solid #E3E8F0; border-radius: 12px; padding: 10px; background: #FBFCFE\">\n          <div style=\"font-size: 12px; font-weight: 600; color: #1E3250\">{{v.name}}</div>\n          <button type=\"button\" onClick=\"{{v.toggleWork}}\" style=\"margin-top: 6px; width: 100%; border: 1px dashed {{v.wBd}}; background: {{v.wBg}}; color: {{v.wFg}}; border-radius: 8px; padding: 5px 6px; font: 500 11.5px 'Times New Roman', Times, serif; cursor: pointer\">{{v.workTxt}}</button>\n          <div style=\"display: flex; align-items: center; justify-content: space-between; margin-top: 8px\">\n            <button type=\"button\" onClick=\"{{v.less}}\" aria-label=\"Menos tiempo de estudio\" style=\"width: 28px; height: 28px; border-radius: 8px; border: 1px solid #D6DCE6; background: #FFFFFF; cursor: pointer; color: #1E3250\">\u2212</button>\n            <span style=\"font-size: 13px; color: #1E3250\"><b>{{v.hours}}</b> de estudio</span>\n            <button type=\"button\" onClick=\"{{v.more}}\" aria-label=\"M\u00e1s tiempo de estudio\" style=\"width: 28px; height: 28px; border-radius: 8px; border: 1px solid #D6DCE6; background: #FFFFFF; cursor: pointer; color: #1E3250\">+</button>\n          </div>\n          <button type=\"button\" onClick=\"{{v.toggleFree}}\" style=\"margin-top: 6px; width: 100%; border: 0; border-radius: 8px; padding: 6px; font: 600 11.5px 'Times New Roman', Times, serif; cursor: pointer; background: {{v.fBg}}; color: {{v.fFg}}\">{{v.freeTxt}}</button>\n        </div>\n      </template>\n    </div>\n    <div style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px\"><label style=\"font-size: 12px; color: #5A6478; display: flex; gap: 6px; align-items: center\">Nombre de este horario <input class=\"pl-in\" value=\"{{periodLabel}}\" onChange=\"{{setPeriodLabel}}\" style=\"max-width: 220px\"></label><template sc-if=\"{{canDelPeriod}}\"><button type=\"button\" class=\"pl-chip\" onClick=\"{{delPeriod}}\">Quitar este horario</button></template></div>\n    <div style=\"font-size: 12px; color: #5A6478; margin-top: 10px\">{{availNote}}</div>\n  </div>\n\n  <template sc-if=\"{{showForm}}\">\n    <div style=\"margin-top: 14px; padding: 16px; border-radius: 16px; background: #F3F6FA; border: 1px solid #D6DCE6; display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end\">\n      <label style=\"display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #5A6478; flex: 2 1 220px\">Tema o actividad<input class=\"pl-in\" value=\"{{fTitle}}\" onInput=\"{{setTitle}}\" placeholder=\"Ej.: Repasar Ley 26842\"></label>\n      <label style=\"display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #5A6478; flex: 1 1 150px\">Asignatura<select class=\"pl-in\" onChange=\"{{setSubj}}\"><template sc-for=\"{{subjOpts}}\" as=\"o\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.v}}</option></template></select></label>\n      <label style=\"display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #5A6478; flex: 1 1 150px\">Fecha<input class=\"pl-in\" type=\"date\" value=\"{{fDate}}\" onChange=\"{{setDate}}\"></label><label style=\"display: none\">D\u00eda<select class=\"pl-in\" onChange=\"{{setDay}}\"><template sc-for=\"{{dayOpts}}\" as=\"o\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.label}}</option></template></select></label>\n      <label style=\"display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #5A6478; flex: 1 1 120px\">Prioridad<select class=\"pl-in\" onChange=\"{{setPrio}}\"><option value=\"Alta\">Alta</option><option value=\"Media\" selected>Media</option><option value=\"Baja\">Baja</option></select></label>\n      <button type=\"button\" class=\"pl-btn\" onClick=\"{{addAct}}\" style=\"background: #7A1F3D; color: #FFFFFF\">Guardar</button>\n    </div>\n  </template>\n\n  <!-- Semana -->\n  <template sc-if=\"{{isWeek}}\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; margin-top: 18px\">\n      <div style=\"display: flex; align-items: center; gap: 8px; flex-wrap: wrap\"><button type=\"button\" class=\"pl-chip\" onClick=\"{{prevWeek}}\" aria-label=\"Semana anterior\">\u2190</button><span style=\"font-weight: 600; color: #1E3250\">{{weekLabel}}</span><button type=\"button\" class=\"pl-chip\" onClick=\"{{nextWeek}}\" aria-label=\"Semana siguiente\">\u2192</button><template sc-if=\"{{notThisWeek}}\"><button type=\"button\" class=\"pl-chip\" onClick=\"{{thisWeek}}\">Hoy</button></template></div>\n      <div style=\"display: flex; gap: 12px; font-size: 12px; color: #5A6478; flex-wrap: wrap\">\n        <span>Toca una actividad para cambiar su estado</span>\n        <span><b style=\"color: #C8283C\">\u25cf</b> Alta</span><span><b style=\"color: #B8860B\">\u25cf</b> Media</span><span><b style=\"color: #4F7CAC\">\u25cf</b> Baja</span>\n      </div>\n    </div>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 10px\">\n      <template sc-for=\"{{days}}\" as=\"d\">\n        <div class=\"pl-day {{d.cls}}\">\n          <div style=\"display: flex; justify-content: space-between; align-items: baseline\"><b style=\"font-size: 13px; color: #1E3250\">{{d.name}}</b><span style=\"font-size: 12px; color: #5A6478\">{{d.date}}</span></div>\n          <div style=\"font-size: 11.5px; color: {{d.loadC}}\">{{d.load}}</div>\n          <template sc-for=\"{{d.acts}}\" as=\"a\">\n            <div style=\"position: relative\">\n              <button type=\"button\" class=\"pl-act\" onClick=\"{{a.cycle}}\" style=\"background: {{a.bg}}; color: {{a.fg}}; text-decoration: {{a.deco}}\">\n                <div style=\"display: flex; gap: 6px; align-items: center\"><span style=\"width: 8px; height: 8px; border-radius: 50%; background: {{a.prioC}}; flex-shrink: 0\"></span><span style=\"font-size: 11px; color: {{a.subC}}; font-weight: 600\">{{a.subject}}</span></div>\n                <div style=\"margin-top: 3px\">{{a.title}}</div>\n                <div style=\"margin-top: 4px; font-size: 11px; opacity: .85\">{{a.status}} \u00b7 ~{{a.dur}} \u00b7 l\u00edmite {{a.due}}</div>\n              </button>\n              <div style=\"display: flex; gap: 4px; margin-top: 3px; justify-content: flex-end\">\n                <button type=\"button\" onClick=\"{{a.left}}\" aria-label=\"Mover al d\u00eda anterior\" style=\"border: 0; background: #F3F6FA; border-radius: 6px; width: 26px; height: 22px; cursor: pointer; color: #1E3250\">\u2039</button>\n                <button type=\"button\" onClick=\"{{a.right}}\" aria-label=\"Mover al d\u00eda siguiente\" style=\"border: 0; background: #F3F6FA; border-radius: 6px; width: 26px; height: 22px; cursor: pointer; color: #1E3250\">\u203a</button>\n                <button type=\"button\" onClick=\"{{a.del}}\" aria-label=\"Eliminar actividad\" style=\"border: 0; background: #FBECEE; border-radius: 6px; width: 26px; height: 22px; cursor: pointer; color: #C8283C\">\u00d7</button>\n              </div>\n            </div>\n          </template>\n          <template sc-if=\"{{d.empty}}\"><div style=\"font-size: 12px; color: #8A93A6; margin-top: 6px\">Nada programado. Descansar tambi\u00e9n suma.</div></template>\n        </div>\n      </template>\n    </div>\n  </template>\n\n  <!-- Mes -->\n  <template sc-if=\"{{isMonth}}\">\n    <div style=\"display: flex; align-items: center; gap: 8px; margin-top: 18px\"><button type=\"button\" class=\"pl-chip\" onClick=\"{{prevMonth}}\" aria-label=\"Mes anterior\">\u2190</button><span style=\"font-weight: 600; color: #1E3250\">{{monthLabel}}</span><button type=\"button\" class=\"pl-chip\" onClick=\"{{nextMonth}}\" aria-label=\"Mes siguiente\">\u2192</button></div>\n    <div style=\"display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; margin-top: 10px; font-size: 11px; color: #5A6478; text-align: center\">\n      <span>Lun</span><span>Mar</span><span>Mi\u00e9</span><span>Jue</span><span>Vie</span><span>S\u00e1b</span><span>Dom</span>\n    </div>\n    <div style=\"display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; margin-top: 6px\">\n      <template sc-for=\"{{month}}\" as=\"c\">\n        <div class=\"pl-mcell\" style=\"opacity: {{c.op}}; border-color: {{c.bd}}\">\n          <b style=\"color: #1E3250\">{{c.n}}</b>\n          <template sc-for=\"{{c.items}}\" as=\"i\"><span style=\"display: block; padding: 2px 5px; border-radius: 6px; background: {{i.bg}}; color: {{i.fg}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis\">{{i.t}}</span></template>\n        </div>\n      </template>\n    </div>\n  </template>\n\n  <div style=\"margin-top: 14px; font-size: 12px; color: #5A6478\">Conectado con: completar un tema actualiza <b>Mi progreso</b>, se marca en el <b>Calendario</b> y puede desbloquear <b>Logros</b>. Cada tema enlaza a su PPT, infograf\u00eda, mapa mental y preguntas.</div>\n  <template sc-if=\"{{hasToast}}\">\n    <div role=\"status\" style=\"margin-top: 12px; padding: 10px 14px; border-radius: 12px; background: #1E3250; color: #FFFFFF; font-size: 13px\">{{toast}}</div>\n  </template>\n</div>\n","\nbody{margin:0}\n.pl-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:7px 13px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:34px}\n.pl-chip:hover{border-color:#4F7CAC}\n.pl-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.pl-btn{border:0;border-radius:12px;padding:10px 16px;font:600 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px}\n.pl-btn:hover{filter:brightness(1.08)}\n.pl-day{border:1px solid #E3E8F0;border-radius:14px;background:#FFFFFF;padding:10px;min-height:190px;display:flex;flex-direction:column;gap:6px;min-width:0}\n.pl-day.is-today{border-color:#7A1F3D;box-shadow:0 0 0 2px rgba(122,31,61,.12)}\n.pl-act{border-radius:10px;padding:8px 9px;font-size:12.5px;line-height:1.35;cursor:pointer;border:1px solid transparent;text-align:left;width:100%;font-family:inherit}\n.pl-act:hover{border-color:#4F7CAC}\n.pl-in{border:1px solid #D6DCE6;border-radius:10px;padding:9px 11px;font:14px 'Times New Roman', Times, serif;color:#1E3250;background:#FFFFFF;min-height:40px;box-sizing:border-box}\n.pl-mcell{border:1px solid #E3E8F0;border-radius:10px;min-height:78px;padding:6px;background:#FFFFFF;font-size:11px;display:flex;flex-direction:column;gap:3px;min-width:0}\n",function(DCLogic){

var SUBJ = { "Salud Pública": "#C8283C", "Terapia física": "#3D78C2", "Epidemiología": "#B8860B", "Normativa": "#0E8F6A", "Anatomía": "#7A4FA0", "Otro": "#1E3250" };
var DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
var MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
var STATUS = ["Pendiente", "En progreso", "Completada"];
var PRIO = { Alta: "#C8283C", Media: "#B8860B", Baja: "#4F7CAC" };
var PLAN0 = { period: "p1", periods: { p1: { label: "Mi horario", work: [false, false, false, false, false, false, false], hours: [0, 0, 0, 0, 0, 0, 0], free: [false, false, false, false, false, false, false], prev: [2, 2, 2, 2, 2, 2, 2] } }, acts: [] };
function hTxt(h) { if (!h) return "0 h"; var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return (hh ? hh + " h" : "") + (mm ? (hh ? " " : "") + mm + " min" : ""); }
function iso(d) { return GM.today(d); }
function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function monday(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
function short(d) { return d.getDate() + " " + MES[d.getMonth()].slice(0, 3); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { view: "week", wk: 0, mo: 0, showForm: false, fTitle: "", fSubj: "Salud Pública", fDate: GM.today(), fPrio: "Media", toast: "" }; }
  componentWillUnmount() { clearTimeout(this._t); }
  note(t) { var self = this; this.setState({ toast: t }); clearTimeout(this._t); this._t = setTimeout(function () { self.setState({ toast: "" }); }, 3000); }
  plan() { var p = GM.get("plan", null); return p && p.periods ? p : GM.clone(PLAN0); }
  save(fn) { var p = GM.clone(this.plan()); fn(p); GM.put("plan", p); }
  upd(id, fn) { this.save(function (p) { p.acts = p.acts.map(function (a) { if (a.id !== id) return a; var b = Object.assign({}, a); fn(b); return b; }); }); }
  renderVals() {
    var self = this, st = this.state, P = this.plan(), plan = P.periods[P.period] || P.periods[Object.keys(P.periods)[0]];
    var today = GM.today(), mon = addDays(monday(new Date()), st.wk * 7), weekDates = []; for (var i = 0; i < 7; i++) weekDates.push(iso(addDays(mon, i)));
    var curMon = monday(new Date()), curWeek = []; for (var j = 0; j < 7; j++) curWeek.push(iso(addDays(curMon, j)));
    var acts = P.acts || [];
    function pct(a, b) { return Math.round(100 * a / Math.max(1, b)) + "%"; }
    var tA = acts.filter(function (a) { return a.date === today; }), tD = tA.filter(function (a) { return a.status === 2; }).length;
    var wA = acts.filter(function (a) { return curWeek.indexOf(a.date) >= 0; }), wD = wA.filter(function (a) { return a.status === 2; }).length;
    var ym = today.slice(0, 7), mA = acts.filter(function (a) { return a.date.slice(0, 7) === ym; }), mD = mA.filter(function (a) { return a.status === 2; }).length;
    var goals = [
      { label: "Hoy", text: tA.length ? "Actividades de hoy" : "Nada programado hoy", pct: pct(tD, tA.length), detail: tD + " de " + tA.length + " actividades", color: "#7A1F3D" },
      { label: "Esta semana", text: "Lo programado de lunes a domingo", pct: pct(wD, wA.length), detail: wD + " de " + wA.length + " actividades", color: "#1E3250" },
      { label: MES[new Date().getMonth()].charAt(0).toUpperCase() + MES[new Date().getMonth()].slice(1), text: "Todo lo del mes", pct: pct(mD, mA.length), detail: mD + " de " + mA.length + " actividades", color: "#4F7CAC" }
    ];
    function setPlan(fn) { self.save(function (p) { var k = p.period in p.periods ? p.period : Object.keys(p.periods)[0]; fn(p.periods[k]); }); }
    var avail = DAYS.map(function (name, i) {
      var w = plan.work[i], fr = plan.free[i];
      return { name: name, hours: fr ? "Libre" : hTxt(plan.hours[i]), freeTxt: fr ? "☀ Día libre" : "Hacerlo día libre", fBg: fr ? "#1E3250" : "#F3F6FA", fFg: fr ? "#FFFFFF" : "#1E3250",
        toggleFree: function () { setPlan(function (p) { if (p.free[i]) { p.free[i] = false; p.hours[i] = p.prev[i] || 2; } else { p.free[i] = true; p.prev[i] = p.hours[i] || p.prev[i] || 2; p.hours[i] = 0; } }); },
        workTxt: w ? "Ese día trabajo" : "No trabajo", wBd: w ? "#C8283C" : "#D6DCE6", wBg: w ? "#FBECEE" : "#FFFFFF", wFg: w ? "#9B1D2F" : "#5A6478",
        toggleWork: function () { setPlan(function (p) { p.work[i] = !p.work[i]; }); },
        less: function () { setPlan(function (p) { p.hours[i] = Math.max(0, p.hours[i] - 0.5); }); },
        more: function () { setPlan(function (p) { p.hours[i] = Math.min(12, p.hours[i] + 0.5); p.free[i] = false; }); } };
    });
    var weekH = plan.hours.reduce(function (a, b) { return a + b; }, 0);
    var days = weekDates.map(function (date, i) {
      var list = acts.filter(function (a) { return a.date === date; }).sort(function (a, b) { return a.status - b.status; }).map(function (a) {
        var bgs = ["#F7F8FB", "#EAF1F9", "#EAF5EF"], fgs = ["#1E1A22", "#1E3250", "#2B5E45"];
        return { title: a.title, dur: hTxt(a.dur), subject: a.subject, subC: SUBJ[a.subject] || "#1E3250", prioC: PRIO[a.prio], status: STATUS[a.status], due: short(parse(a.date)), bg: bgs[a.status], fg: fgs[a.status], deco: a.status === 2 ? "line-through" : "none",
          cycle: function () { var next = (a.status + 1) % 3; self.upd(a.id, function (b) { b.status = next; }); if (next === 2) { GM.log({ temas: 1 }); GM.earn(5, 5); self.note("¡Actividad completada! +5 neuronitas. Se suma a Mi progreso y al Calendario."); } },
          left: function () { self.upd(a.id, function (b) { b.date = iso(addDays(parse(b.date), -1)); }); },
          right: function () { self.upd(a.id, function (b) { b.date = iso(addDays(parse(b.date), 1)); }); },
          del: function () { self.save(function (p) { p.acts = p.acts.filter(function (x) { return x.id !== a.id; }); }); } };
      });
      var planned = acts.filter(function (a) { return a.date === date && a.status !== 2; }).reduce(function (x, a) { return x + (a.dur || 1); }, 0);
      var cap = plan.free[i] ? 0 : plan.hours[i], over = planned > cap && cap > 0;
      return { name: DAYS[i], date: short(parse(date)), acts: list, empty: list.length === 0, cls: date === today ? "is-today" : "",
        load: plan.free[i] ? "Día libre: tiempo para ti" : (cap === 0 ? "Sin horas de estudio marcadas" : (over ? "Tienes ~" + hTxt(planned) + " para " + hTxt(cap) + ": mueve algo si quieres" : "~" + hTxt(planned) + " de " + hTxt(cap) + " disponibles")),
        loadC: over ? "#B8860B" : "#5A6478" };
    });
    var mBase = new Date(new Date().getFullYear(), new Date().getMonth() + st.mo, 1), first = monday(mBase), month = [];
    for (var c = 0; c < 42; c++) {
      var dd = addDays(first, c), ds = iso(dd), inMonth = dd.getMonth() === mBase.getMonth();
      if (c >= 35 && !inMonth) break;
      var items = acts.filter(function (a) { return a.date === ds; }).slice(0, 3).map(function (a) { return { t: (a.status === 2 ? "✓ " : "") + a.title, bg: a.status === 2 ? "#EAF5EF" : ((SUBJ[a.subject] || "#1E3250") + "22"), fg: a.status === 2 ? "#2B5E45" : "#1E3250" }; });
      month.push({ n: dd.getDate(), items: items, op: inMonth ? 1 : 0.35, bd: ds === today ? "#7A1F3D" : "#E3E8F0" });
    }
    var pkeys = Object.keys(P.periods);
    return {
      goals: goals, days: days, avail: avail,
      periods: pkeys.map(function (k) { return { label: P.periods[k].label, cls: P.period === k ? "is-on" : "", pick: function () { self.save(function (p) { p.period = k; }); } }; }),
      addPeriod: function () { self.save(function (p) { var k = "p" + Date.now().toString(36), cur = p.periods[p.period]; p.periods[k] = GM.clone(cur); p.periods[k].label = "Horario " + (Object.keys(p.periods).length); p.period = k; }); self.note("Nuevo horario creado. Ponle nombre (por ejemplo «Desde enero») y ajusta sus horas."); },
      periodLabel: plan.label, setPeriodLabel: function (e) { var v = e.target.value.trim() || "Mi horario"; setPlan(function (p) { p.label = v.slice(0, 40); }); },
      canDelPeriod: pkeys.length > 1, delPeriod: function () { self.save(function (p) { delete p.periods[p.period]; p.period = Object.keys(p.periods)[0]; }); },
      availNote: "Total: " + hTxt(weekH) + " por semana y " + plan.free.filter(function (x) { return x; }).length + " día(s) libre(s). Los días libres no se llenan con temas ni cuentan como falta. GABMIND solo te avisa si un día se llena; nunca te pone una hora obligatoria.",
      month: month, isWeek: st.view === "week", isMonth: st.view === "month",
      wkCls: st.view === "week" ? "is-on" : "", moCls: st.view === "month" ? "is-on" : "",
      viewWeek: function () { self.setState({ view: "week" }); }, viewMonth: function () { self.setState({ view: "month" }); },
      weekLabel: "Semana del " + short(mon) + " al " + short(addDays(mon, 6)),
      prevWeek: function () { self.setState({ wk: self.state.wk - 1 }); }, nextWeek: function () { self.setState({ wk: self.state.wk + 1 }); }, thisWeek: function () { self.setState({ wk: 0 }); }, notThisWeek: st.wk !== 0,
      monthLabel: MES[mBase.getMonth()].charAt(0).toUpperCase() + MES[mBase.getMonth()].slice(1) + " " + mBase.getFullYear(),
      prevMonth: function () { self.setState({ mo: self.state.mo - 1 }); }, nextMonth: function () { self.setState({ mo: self.state.mo + 1 }); },
      showForm: st.showForm, toggleForm: function () { self.setState({ showForm: !self.state.showForm }); },
      fTitle: st.fTitle, setTitle: function (e) { self.setState({ fTitle: e.target.value }); },
      subjOpts: Object.keys(SUBJ).map(function (s) { return { v: s, sel: st.fSubj === s }; }), setSubj: function (e) { self.setState({ fSubj: e.target.value }); },
      fDate: st.fDate, setDate: function (e) { if (e.target.value) self.setState({ fDate: e.target.value }); },
      dayOpts: [], setDay: function () {},
      setPrio: function (e) { self.setState({ fPrio: e.target.value }); },
      addAct: function () { var s = self.state; if (!s.fTitle.trim()) { self.note("Escribe el tema o la actividad."); return; }
        self.save(function (p) { p.acts = (p.acts || []).concat([{ id: GM.uid(), date: s.fDate, title: s.fTitle.trim().slice(0, 120), subject: s.fSubj, prio: s.fPrio, status: 0, dur: 1 }]); });
        self.setState({ fTitle: "", showForm: false }); self.note("Actividad agregada para el " + short(parse(s.fDate)) + "."); },
      distribute: function () {
        var p0 = self.plan(), have = {}; (p0.acts || []).forEach(function (a) { have[a.title] = 1; });
        var topics = []; GM.decks().forEach(function (d) { (d.analisis && d.analisis.temas || []).forEach(function (t) { var title = t.titulo; if (!have[title]) topics.push({ title: title, deck: d.nombre }); }); });
        if (!topics.length) { self.note(GM.decks().length ? "No hay temas nuevos por repartir. Analiza otra presentación en «Convertir a infografía»." : "Primero sube tus presentaciones y analízalas: sus temas se reparten aquí."); return; }
        var per = p0.periods[p0.period] || p0.periods[Object.keys(p0.periods)[0]];
        if (!per.hours.some(function (h, i) { return h > 0 && !per.free[i]; })) { self.note("Marca primero cuántas horas puedes estudiar cada día (arriba, en Mi disponibilidad)."); return; }
        var load = {}; (p0.acts || []).forEach(function (a) { if (a.status !== 2) load[a.date] = (load[a.date] || 0) + (a.dur || 1); });
        var add = [], d = new Date(), guard = 0;
        topics.forEach(function (t) {
          while (guard++ < 400) {
            var wd = (d.getDay() + 6) % 7, ds = iso(d), cap = per.free[wd] ? 0 : per.hours[wd];
            if (cap > 0 && (load[ds] || 0) + 1 <= cap) { load[ds] = (load[ds] || 0) + 1; add.push({ id: GM.uid(), date: ds, title: t.title, subject: "Otro", prio: "Media", status: 0, dur: 1 }); break; }
            d = addDays(d, 1);
          }
        });
        self.save(function (p) { p.acts = (p.acts || []).concat(add); });
        self.note("Repartí " + add.length + " temas en tus días con tiempo libre, sin tocar tus días libres.");
      },
      hasToast: !!st.toast, toast: st.toast
    };
  }
}

;return Component;});
DC.def("Pomodoro","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22; max-width: 980px\">\n  <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Temporizador Pomodoro</h2>\n  <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Conc\u00e9ntrate en bloques cortos. Cada sesi\u00f3n se suma a tus estad\u00edsticas y al calendario.</p>\n  <div style=\"display: flex; flex-wrap: wrap; gap: 18px; margin-top: 18px; align-items: stretch\">\n    <section class=\"{{flashCls}}\" style=\"flex: 2 1 380px; padding: 28px; border-radius: 24px; background: {{panelBg}}; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 18px; transition: background .6s\">\n      <div style=\"display: flex; gap: 6px\">\n        <template sc-for=\"{{modes}}\" as=\"m\">\n          <span style=\"padding: 6px 12px; border-radius: 99px; font-size: 13px; background: {{m.bg}}; color: {{m.fg}}\">{{m.label}}</span>\n        </template>\n      </div>\n      <div style=\"position: relative; width: 260px; height: 260px\">\n        <svg width=\"260\" height=\"260\" viewBox=\"0 0 260 260\" aria-hidden=\"true\">\n          <circle cx=\"130\" cy=\"130\" r=\"112\" fill=\"none\" stroke=\"rgba(255,255,255,.14)\" stroke-width=\"12\"></circle>\n          <circle cx=\"130\" cy=\"130\" r=\"112\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-dasharray=\"703.7\" stroke-dashoffset=\"{{dash}}\" transform=\"rotate(-90 130 130)\" style=\"transition: stroke-dashoffset 1s linear\"></circle>\n        </svg>\n        <div style=\"position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n          <div role=\"timer\" aria-live=\"off\" style=\"font-family: 'Times New Roman', Times, serif; font-size: 64px; letter-spacing: .02em; font-variant-numeric: tabular-nums\">{{clock}}</div>\n          <div style=\"font-size: 14px; opacity: .85\">{{phaseLabel}}</div>\n        </div>\n      </div>\n      <div style=\"display: flex; gap: 10px; flex-wrap: wrap; justify-content: center\">\n        <button type=\"button\" class=\"po-btn\" onClick=\"{{main}}\" style=\"background: #FFFFFF; color: #1E3250\">{{mainLabel}}</button>\n        <button type=\"button\" class=\"po-btn\" onClick=\"{{reset}}\" style=\"background: rgba(255,255,255,.14); color: #FFFFFF\">Reiniciar</button>\n        <button type=\"button\" class=\"po-btn\" onClick=\"{{skip}}\" style=\"background: rgba(255,255,255,.14); color: #FFFFFF\">Saltar fase</button>\n      </div>\n      <template sc-if=\"{{hasMsg}}\">\n        <div role=\"status\" style=\"padding: 10px 16px; border-radius: 12px; background: rgba(255,255,255,.16); font-size: 14px\">{{msg}}</div>\n      </template>\n      <div style=\"font-size: 12px; opacity: .8\">El tiempo sigue corriendo aunque cierres GABMIND; al volver se suma solo.</div>\n    </section>\n    <aside style=\"flex: 1 1 260px; display: flex; flex-direction: column; gap: 12px\">\n      <div style=\"padding: 18px; border-radius: 18px; background: #FFFFFF; border: 1px solid #E3E8F0\">\n        <div style=\"font-weight: 600; color: #1E3250\">Tiempos</div>\n        <template sc-for=\"{{settings}}\" as=\"s\">\n          <div style=\"display: flex; align-items: center; justify-content: space-between; margin-top: 10px; font-size: 14px\">\n            <span>{{s.label}}</span>\n            <span style=\"display: flex; align-items: center; gap: 8px\"><button type=\"button\" class=\"po-step\" onClick=\"{{s.less}}\" aria-label=\"Menos\">\u2212</button><b style=\"min-width: 54px; text-align: center; color: #1E3250\">{{s.val}}</b><button type=\"button\" class=\"po-step\" onClick=\"{{s.more}}\" aria-label=\"M\u00e1s\">+</button></span>\n          </div>\n        </template>\n        <label style=\"display: flex; align-items: center; gap: 8px; margin-top: 14px; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" checked=\"{{sound}}\" onChange=\"{{toggleSound}}\"> Aviso con sonido al terminar</label>\n      </div>\n      <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 12px\">\n        <div style=\"padding: 16px; border-radius: 18px; background: #FFFFFF; border: 1px solid #E3E8F0\"><div style=\"font-size: 12px; color: #5A6478\">Sesiones hoy</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 32px; color: #7A1F3D\">{{sessions}}</div><div style=\"display: flex; gap: 4px; flex-wrap: wrap\"><template sc-for=\"{{dots}}\" as=\"d\"><span style=\"width: 12px; height: 12px; border-radius: 4px; background: {{d.c}}\"></span></template></div></div>\n        <div style=\"padding: 16px; border-radius: 18px; background: #FFFFFF; border: 1px solid #E3E8F0\"><div style=\"font-size: 12px; color: #5A6478\">Concentraci\u00f3n total</div><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 32px; color: #1E3250\">{{focusTotal}}</div><div style=\"font-size: 12px; color: #5A6478\">acumulada</div></div>\n      </div>\n      <div style=\"font-size: 12px; color: #5A6478; line-height: 1.5\">Si activas \u00abAmbiente de estudio\u00bb, el sonido sigue mientras usas el temporizador. Mindi tambi\u00e9n te acompa\u00f1a en su rinc\u00f3n.</div>\n    </aside>\n  </div>\n</div>\n","\nbody{margin:0}\n.po-btn{border:0;border-radius:14px;padding:12px 22px;font:600 15px 'Times New Roman', Times, serif;cursor:pointer;min-height:48px;min-width:120px}\n.po-btn:hover{filter:brightness(1.08)}\n.po-step{width:32px;height:32px;border-radius:9px;border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;cursor:pointer;font:600 16px 'Times New Roman', Times, serif}\n.po-flash{animation:po-flash 1.2s ease 2}\n@keyframes po-flash{0%,100%{box-shadow:0 0 0 0 rgba(200,40,60,0)}50%{box-shadow:0 0 0 14px rgba(200,40,60,.25)}}\n@media (prefers-reduced-motion:reduce){.po-flash{animation:none}}\n",function(DCLogic){

function pad(n) { return (n < 10 ? "0" : "") + n; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { flash: false }; }
  componentDidMount() { var self = this; this._i = setInterval(function () { if (GMX.P.state().running) self.setState({}); }, 1000); }
  componentWillUnmount() { clearInterval(this._i); }
  renderVals() {
    var self = this, P = GMX.P.state(), left = GMX.P.left(P), total = GMX.P.len(P, P.phase);
    var frac = Math.max(0, Math.min(1, left / total));
    var bgs = { work: "linear-gradient(150deg, #7A1F3D 0%, #4A1C24 100%)", short: "linear-gradient(150deg, #4F7CAC 0%, #1E3250 100%)", long: "linear-gradient(150deg, #1E3250 0%, #15121C 100%)" };
    function set(key, step, min, max) { return { less: function () { GMX.P.set(key, Math.max(min, GMX.P.state()[key] - step)); }, more: function () { GMX.P.set(key, Math.min(max, GMX.P.state()[key] + step)); } }; }
    var sw = set("work", 5, 5, 90), ss = set("short", 1, 1, 30), sl = set("long", 5, 5, 60), se = set("every", 1, 2, 8);
    var totalMin = 0; var dias = GM.get("stats", { dias: {} }).dias || {}; Object.keys(dias).forEach(function (k) { totalMin += dias[k].min || 0; });
    var msg = GMX.P.msg();
    return {
      clock: GMX.P.clock(left), dash: (703.7 * (1 - frac)).toFixed(1),
      phaseLabel: P.phase === "work" ? "Concentración" : (P.phase === "short" ? "Descanso corto" : "Descanso largo"),
      panelBg: bgs[P.phase], flashCls: msg ? "po-flash" : "",
      modes: [["work", "Estudio"], ["short", "Descanso"], ["long", "Descanso largo"]].map(function (m) { var on = P.phase === m[0]; return { label: m[1], bg: on ? "#FFFFFF" : "rgba(255,255,255,.12)", fg: on ? "#1E3250" : "#FFFFFF", pick: function () { GMX.P.setPhase(m[0]); } }; }),
      mainLabel: P.running ? "Pausar" : (left < total ? "Continuar" : "Iniciar"),
      main: function () { GMX.P.toggle(); },
      reset: function () { GMX.P.reset(); },
      skip: function () { GMX.P.skip(); },
      settings: [{ label: "Concentración", val: P.work + " min", less: sw.less, more: sw.more }, { label: "Descanso corto", val: P.short + " min", less: ss.less, more: ss.more }, { label: "Descanso largo", val: P.long + " min", less: sl.less, more: sl.more }, { label: "Descanso largo cada", val: P.every + " sesiones", less: se.less, more: se.more }],
      sound: P.sound !== false, toggleSound: function () { GMX.P.set("sound", !(GMX.P.state().sound !== false)); },
      sessions: P.sessions, dots: Array.apply(null, Array(Math.max(P.every, P.sessions))).map(function (_, k) { return { c: k < P.sessions ? "#7A1F3D" : "#E3E8F0" }; }),
      focusTotal: Math.floor(totalMin / 60) + " h " + pad(totalMin % 60) + " min",
      hasMsg: !!msg, msg: msg
    };
  }
}

;return Component;});
DC.def("Progreso","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px\">\n    <div>\n      <div style=\"font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #4F7CAC; font-weight: 600\">Mi estudio</div>\n      <h1 style=\"margin: 4px 0 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 38px; color: #1E3250\">Mi progreso</h1>\n    </div>\n    <span style=\"font-size: 12px; padding: 6px 12px; border-radius: 99px; border: 1px solid #D6DCE6; color: #5A6478\">Se actualiza solo con lo que haces en GABMIND</span>\n  </div>\n\n  <!-- KPIs -->\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 18px\">\n    <template sc-for=\"{{kpis}}\" as=\"k\">\n      <div class=\"pg-kpi\">\n        <div style=\"font-size: 12px; color: #5A6478\">{{k.label}}</div>\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 30px; color: #1E3250; margin-top: 2px; line-height: 1.1\">{{k.value}}</div>\n        <div style=\"font-size: 12px; color: {{k.subC}}; margin-top: 4px\">{{k.sub}}</div>\n      </div>\n    </template>\n  </div>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 14px; margin-top: 14px\">\n    <!-- Tiempo de estudio -->\n    <section class=\"pg-card\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap\">\n        <div><div style=\"font-weight: 600; color: #1E3250\">Tiempo de estudio</div><div style=\"font-size: 12px; color: #5A6478\">{{timeSub}}</div></div>\n        <div style=\"display: flex; gap: 6px\"><button type=\"button\" class=\"pg-chip {{dCls}}\" onClick=\"{{byDay}}\">Por d\u00eda</button><button type=\"button\" class=\"pg-chip {{wCls}}\" onClick=\"{{byWeek}}\">Por semana</button></div>\n      </div>\n      <svg viewBox=\"0 0 460 220\" width=\"100%\" style=\"display: block; margin-top: 10px\" role=\"img\" aria-label=\"{{timeAria}}\">\n        <template sc-for=\"{{grid}}\" as=\"g\"><line x1=\"40\" x2=\"450\" y1=\"{{g.y}}\" y2=\"{{g.y}}\" stroke=\"#EEF1F6\"></line><text x=\"32\" y=\"{{g.ty}}\" text-anchor=\"end\" font-size=\"11\" fill=\"#8A93A6\">{{g.t}}</text></template>\n        <line x1=\"40\" x2=\"450\" y1=\"190\" y2=\"190\" stroke=\"#C9D0DC\"></line>\n        <template sc-for=\"{{bars}}\" as=\"b\">\n          <g class=\"pg-h\">\n            <rect x=\"{{b.hx}}\" y=\"20\" width=\"{{b.hw}}\" height=\"170\" fill=\"transparent\"></rect>\n            <path class=\"pg-mark\" d=\"{{b.d}}\" fill=\"{{b.c}}\"></path>\n            <text x=\"{{b.cx}}\" y=\"207\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5A6478\">{{b.label}}</text>\n            <g class=\"pg-tip\"><rect x=\"{{b.tx}}\" y=\"{{b.ty}}\" width=\"92\" height=\"26\" rx=\"7\" fill=\"#1E3250\"></rect><text x=\"{{b.cx}}\" y=\"{{b.tty}}\" text-anchor=\"middle\" font-size=\"12\" fill=\"#FFFFFF\">{{b.tip}}</text></g>\n          </g>\n        </template>\n      </svg>\n      <template sc-if=\"{{noTime}}\"><div style=\"font-size: 12px; color: #5A6478; text-align: center\">Cada sesi\u00f3n de Pomodoro que completes se suma aqu\u00ed.</div></template>\n    </section>\n\n    <!-- Aciertos -->\n    <section class=\"pg-card\">\n      <div style=\"font-weight: 600; color: #1E3250\">Respuestas correctas e incorrectas</div>\n      <div style=\"font-size: 12px; color: #5A6478\">{{totalQ}} preguntas respondidas en total</div>\n      <div style=\"display: flex; align-items: center; gap: 22px; flex-wrap: wrap; margin-top: 10px\">\n        <svg viewBox=\"0 0 200 200\" width=\"190\" height=\"190\" role=\"img\" aria-label=\"{{donutAria}}\">\n          <template sc-for=\"{{donut}}\" as=\"s\">\n            <g class=\"pg-h\"><path class=\"pg-mark\" d=\"{{s.d}}\" fill=\"{{s.c}}\"></path></g>\n          </template>\n          <text x=\"100\" y=\"98\" text-anchor=\"middle\" font-family=\"'Times New Roman', Times, serif\" font-size=\"34\" fill=\"#1E3250\">{{okPct}}</text>\n          <text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5A6478\">de aciertos</text>\n        </svg>\n        <div style=\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\">\n          <template sc-for=\"{{legendQ}}\" as=\"l\">\n            <div style=\"display: flex; align-items: center; gap: 10px\"><span style=\"width: 14px; height: 14px; border-radius: 4px; background: {{l.c}}\"></span><span>{{l.t}}</span><b style=\"color: #1E3250\">{{l.v}}</b></div>\n          </template>\n        </div>\n      </div>\n    </section>\n\n    <!-- Simulacros -->\n    <section class=\"pg-card\">\n      <div style=\"font-weight: 600; color: #1E3250\">Evoluci\u00f3n en simulacros</div>\n      <div style=\"font-size: 12px; color: #5A6478\">Registra aqu\u00ed las notas de los simulacros que des (sobre 100).</div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px\">\n        <input class=\"pg-in\" style=\"flex: 2 1 140px\" value=\"{{sn}}\" onInput=\"{{setSn}}\" placeholder=\"Nombre (opcional)\" aria-label=\"Nombre del simulacro\">\n        <input class=\"pg-in\" style=\"flex: 1 1 130px\" type=\"date\" value=\"{{sd}}\" onInput=\"{{setSd}}\" aria-label=\"Fecha\">\n        <input class=\"pg-in\" style=\"flex: 1 1 80px\" inputmode=\"decimal\" value=\"{{ss}}\" onInput=\"{{setSs}}\" placeholder=\"Nota\" aria-label=\"Nota sobre 100\">\n        <button type=\"button\" class=\"pg-chip is-on\" onClick=\"{{addSim}}\" style=\"min-height: 40px\">Guardar</button>\n      </div>\n      <template sc-if=\"{{hasSimErr}}\"><div style=\"font-size: 12px; color: #C8283C; margin-top: 6px\">{{simErr}}</div></template>\n      <template sc-if=\"{{noSims}}\"><div class=\"pg-empty\">A\u00fan no registras simulacros.</div></template>\n      <template sc-if=\"{{hasSims}}\">\n      <svg viewBox=\"0 0 460 220\" width=\"100%\" style=\"display: block; margin-top: 10px\" role=\"img\" aria-label=\"{{lineAria}}\">\n        <template sc-for=\"{{lgrid}}\" as=\"g\"><line x1=\"40\" x2=\"450\" y1=\"{{g.y}}\" y2=\"{{g.y}}\" stroke=\"#EEF1F6\"></line><text x=\"32\" y=\"{{g.ty}}\" text-anchor=\"end\" font-size=\"11\" fill=\"#8A93A6\">{{g.t}}</text></template>\n        <line x1=\"40\" x2=\"450\" y1=\"{{goalY}}\" y2=\"{{goalY}}\" stroke=\"#B8860B\" stroke-dasharray=\"5 5\"></line><text x=\"448\" y=\"{{goalTY}}\" text-anchor=\"end\" font-size=\"11\" fill=\"#8A6408\">Meta 70</text>\n        <path d=\"{{lineD}}\" fill=\"none\" stroke=\"#1E3250\" stroke-width=\"2\" stroke-linejoin=\"round\"></path>\n        <template sc-for=\"{{pts}}\" as=\"p\">\n          <g class=\"pg-h\">\n            <circle cx=\"{{p.x}}\" cy=\"{{p.y}}\" r=\"16\" fill=\"transparent\"></circle>\n            <circle class=\"pg-mark\" cx=\"{{p.x}}\" cy=\"{{p.y}}\" r=\"5\" fill=\"#1E3250\" stroke=\"#FFFFFF\" stroke-width=\"2\"></circle>\n            <text x=\"{{p.x}}\" y=\"207\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5A6478\">{{p.label}}</text>\n            <g class=\"pg-tip\"><rect x=\"{{p.tx}}\" y=\"{{p.ty}}\" width=\"120\" height=\"26\" rx=\"7\" fill=\"#1E3250\"></rect><text x=\"{{p.x}}\" y=\"{{p.tty}}\" text-anchor=\"middle\" font-size=\"12\" fill=\"#FFFFFF\">{{p.tip}}</text></g>\n          </g>\n        </template>\n      </svg>\n      <table class=\"pg-tbl\" style=\"margin-top: 6px\">\n        <thead><tr><th>Simulacro</th><th>Fecha</th><th>Nota</th><th></th></tr></thead>\n        <tbody><template sc-for=\"{{simRows}}\" as=\"r\"><tr><td>{{r.n}}</td><td>{{r.date}}</td><td><b>{{r.score}}</b></td><td style=\"text-align: right\"><button type=\"button\" onClick=\"{{r.del}}\" aria-label=\"Borrar simulacro\" style=\"border: 0; background: transparent; color: #C8283C; cursor: pointer; font-size: 16px\">\u00d7</button></td></tr></template></tbody>\n      </table>\n      </template>\n    </section>\n\n    <!-- Por asignatura -->\n    <section class=\"pg-card\">\n      <div style=\"font-weight: 600; color: #1E3250\">Dominio por presentaci\u00f3n</div>\n      <div style=\"font-size: 12px; color: #5A6478\">Preguntas que ya respondes bien, de cada PPT</div>\n      <template sc-if=\"{{noSubjects}}\"><div class=\"pg-empty\">Sube tu primer PPT para ver tu avance aqu\u00ed.</div></template>\n      <div style=\"display: flex; flex-direction: column; gap: 14px; margin-top: 14px\">\n        <template sc-for=\"{{subjects}}\" as=\"s\">\n          <div class=\"pg-h\" style=\"position: relative\">\n            <div style=\"display: flex; justify-content: space-between; font-size: 13px\"><span>{{s.name}}</span><b style=\"color: #1E3250\">{{s.pct}}</b></div>\n            <div style=\"height: 10px; border-radius: 4px; background: #EEF1F6; margin-top: 5px\"><div class=\"pg-mark\" style=\"height: 100%; width: {{s.pct}}; background: #7A1F3D; border-radius: 4px\"></div></div>\n            <span class=\"pg-tip\" style=\"position: absolute; right: 0; top: -26px; background: #1E3250; color: #FFFFFF; font-size: 12px; padding: 3px 8px; border-radius: 7px\">{{s.tip}}</span>\n          </div>\n        </template>\n      </div>\n    </section>\n  </div>\n\n  <!-- Puntos d\u00e9biles -->\n  <section class=\"pg-card\" style=\"margin-top: 14px; border-color: #F0C9CF; background: linear-gradient(180deg, #FFFFFF 0%, #FFF8F9 100%)\">\n    <div style=\"display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; align-items: center\">\n      <div>\n        <div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: #7A1F3D\">Mis puntos d\u00e9biles</div>\n        <div style=\"font-size: 13px; color: #5A6478\">Temas con menor porcentaje de aciertos. Empieza por aqu\u00ed en tu pr\u00f3ximo repaso.</div>\n      </div>\n      <button type=\"button\" onClick=\"{{goRepaso}}\" style=\"border: 0; border-radius: 12px; padding: 10px 16px; background: #7A1F3D; color: #FFFFFF; font: 600 13px 'Times New Roman', Times, serif; cursor: pointer\">Repasar estos temas</button>\n    </div>\n    <template sc-if=\"{{noWeak}}\"><div class=\"pg-empty\">Todav\u00eda no hay puntos d\u00e9biles. Aparecen cuando respondas preguntas en el banco o en el repaso.</div></template>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; margin-top: 14px\">\n      <template sc-for=\"{{weak}}\" as=\"w\">\n        <div style=\"padding: 14px; border-radius: 14px; background: #FFFFFF; border: 1px solid #F0D6DB\">\n          <div style=\"display: flex; justify-content: space-between; align-items: baseline\"><span style=\"font-size: 12px; color: #5A6478\">{{w.subject}}</span><span style=\"font-family: 'Times New Roman', Times, serif; font-size: 22px; color: #C8283C\">{{w.pct}}</span></div>\n          <div style=\"font-weight: 600; margin-top: 2px; color: #1E3250\">{{w.topic}}</div>\n          <div style=\"font-size: 12px; color: #5A6478; margin-top: 4px\">{{w.detail}}</div>\n          <div style=\"height: 6px; border-radius: 3px; background: #F6E3E6; margin-top: 8px\"><div style=\"height: 100%; width: {{w.pct}}; background: #C8283C; border-radius: 3px\"></div></div>\n        </div>\n      </template>\n    </div>\n  </section>\n</div>\n","\nbody{margin:0}\n.pg-card{background:#FFFFFF;border:1px solid #E3E8F0;border-radius:20px;padding:18px 20px;min-width:0}\n.pg-h .pg-tip{opacity:0;transition:opacity .12s;pointer-events:none}\n.pg-h:hover .pg-tip{opacity:1}\n.pg-h:hover .pg-mark{filter:brightness(1.15)}\n.pg-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:6px 12px;font:500 12px 'Times New Roman', Times, serif;cursor:pointer}\n.pg-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.pg-kpi{background:#FFFFFF;border:1px solid #E3E8F0;border-radius:18px;padding:14px 16px;min-width:0}\n.pg-tbl{width:100%;border-collapse:collapse;font-size:13px}\n.pg-tbl th{text-align:left;color:#5A6478;font-weight:600;padding:6px 8px;border-bottom:1px solid #E3E8F0}\n.pg-tbl td{padding:7px 8px;border-bottom:1px solid #F0F2F6}\n.pg-in{border:1px solid #D6DCE6;border-radius:10px;padding:8px 10px;font:14px 'Times New Roman', Times, serif;color:#1E3250;min-height:40px;box-sizing:border-box;min-width:0}\n.pg-empty{padding:18px;text-align:center;color:#5A6478;border:1px dashed #D6DCE6;border-radius:14px;font-size:13px;margin-top:12px}\n",function(DCLogic){

function barPath(x, y, w, h) { var r = Math.min(4, h, w / 2); if (h <= 0) return ""; return "M" + x + " 190 V" + (y + r) + " Q" + x + " " + y + " " + (x + r) + " " + y + " H" + (x + w - r) + " Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + r) + " V190 Z"; }
function arc(cx, cy, r0, r1, a0, a1) {
  function p(r, a) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  var large = a1 - a0 > Math.PI ? 1 : 0, A = p(r1, a0), B = p(r1, a1), C = p(r0, a1), D = p(r0, a0);
  return "M" + A[0].toFixed(2) + " " + A[1].toFixed(2) + " A" + r1 + " " + r1 + " 0 " + large + " 1 " + B[0].toFixed(2) + " " + B[1].toFixed(2) + " L" + C[0].toFixed(2) + " " + C[1].toFixed(2) + " A" + r0 + " " + r0 + " 0 " + large + " 0 " + D[0].toFixed(2) + " " + D[1].toFixed(2) + " Z";
}
var DN = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function hm(min) { min = Math.round(min); if (!min) return "0 min"; var h = Math.floor(min / 60), m = min % 60; return h ? h + " h" + (m ? " " + m + " min" : "") : m + " min"; }
function dayAdd(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function monday(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { mode: "day", sn: "", sd: "", ss: "", err: "" }; }
  renderVals() {
    var self = this, st = this.state, dias = GM.get("stats", { dias: {} }).dias || {}, T = GMX.totals();
    function D(d) { return dias[GM.today(d)] || {}; }
    function sumRange(a, n, k) { var t = 0; for (var i = 0; i < n; i++) t += D(dayAdd(a, i))[k] || 0; return t; }
    var now = new Date(), data;
    if (st.mode === "day") { data = []; for (var i = 6; i >= 0; i--) { var d = dayAdd(now, -i); data.push([i === 0 ? "Hoy" : DN[d.getDay()], (D(d).min || 0) / 60]); } }
    else { var m0 = monday(now); data = []; for (var w = 5; w >= 0; w--) { var a = dayAdd(m0, -7 * w); data.push([a.getDate() + " " + MES[a.getMonth()], sumRange(a, 7, "min") / 60]); } }
    var peak = Math.max.apply(null, data.map(function (d) { return d[1]; }).concat([0])), step = peak <= 2 ? 0.5 : peak <= 4 ? 1 : peak <= 12 ? 2 : peak <= 24 ? 4 : 10, max = Math.max(step * 4, Math.ceil(peak / step) * step);
    var grid = []; for (var v = 0; v <= max + 1e-9; v += step) { var y = 190 - 170 * v / max; grid.push({ y: y, ty: y + 4, t: (v % 1 ? v.toFixed(1) : v) + " h" }); }
    var n = data.length, slot = 410 / n, bw = Math.min(34, slot * 0.5);
    var bars = data.map(function (d, i) {
      var cx = 40 + slot * i + slot / 2, h = 170 * d[1] / max, x = cx - bw / 2, y = 190 - h;
      return { d: barPath(x, y, bw, h), c: i === n - 1 ? "#7A1F3D" : "#1E3250", cx: cx, label: d[0], hx: cx - slot / 2, hw: slot, tip: d[1] === 0 ? "Sin registro" : hm(d[1] * 60), tx: Math.max(0, Math.min(368, cx - 46)), ty: Math.max(0, y - 34), tty: Math.max(0, y - 34) + 17 };
    });
    var ok = T.ok, bad = Math.max(0, T.preg - T.ok), tot = ok + bad, donut = [];
    if (tot) {
      var a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * ok / tot, gap = 0.02;
      if (ok === tot || bad === tot) donut = [{ d: arc(100, 100, 62, 92, a0, a0 + 2 * Math.PI - 0.0001), c: ok ? "#3D78C2" : "#C8283C" }];
      else donut = [{ d: arc(100, 100, 62, 92, a0 + gap, a1 - gap), c: "#3D78C2" }, { d: arc(100, 100, 62, 92, a1 + gap, a0 + 2 * Math.PI - gap), c: "#C8283C" }];
    } else donut = [{ d: arc(100, 100, 62, 92, -Math.PI / 2, 1.5 * Math.PI - 0.0001), c: "#EEF1F6" }];
    // simulacros registrados por ella
    var sims = (GM.get("simulacros", { items: [] }).items || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });
    var lo = 0, hi = 100, lgrid = []; [0, 25, 50, 70, 100].forEach(function (v) { var y = 190 - 170 * v / 100; lgrid.push({ y: y, ty: y + 4, t: v }); });
    var sp = sims.length > 1 ? 380 / (sims.length - 1) : 0;
    var pts = sims.map(function (s, i) { var x = sims.length > 1 ? 60 + i * sp : 250, y = 190 - 170 * s.nota / 100; return { x: x, y: y, label: "S" + (i + 1), tip: s.nombre + ": " + s.nota, tx: Math.max(0, Math.min(338, x - 60)), ty: Math.max(0, y - 36), tty: Math.max(0, y - 36) + 17 }; });
    var lineD = pts.length > 1 ? pts.map(function (p, i) { return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ") : "";
    var goalY = 190 - 170 * 0.7, best = sims.reduce(function (b, s) { return !b || s.nota > b.nota ? s : b; }, null);
    // dominio por presentación y puntos débiles (de tu banco de preguntas)
    var srs = GM.get("srs", {}), byTema = {};
    var subjects = GM.decks().map(function (dk) {
      var qs = dk.preguntas || [], dom = qs.filter(function (q) { var c = srs[q.id]; return c && c.ok > 0 && !c.weak; }).length;
      return { name: dk.nombre, pct: (qs.length ? Math.round(100 * dom / qs.length) : 0) + "%", tip: qs.length ? dom + " de " + qs.length + " preguntas dominadas" : "Aún sin preguntas" };
    });
    GMX.questions().forEach(function (q) { var c = srs[q.id]; if (!c || !c.n) return; var k = q.tema; var b = byTema[k] || (byTema[k] = { tema: k, deck: q.deckName, ok: 0, bad: 0 }); b.ok += c.ok || 0; b.bad += c.bad || 0; });
    var weak = Object.keys(byTema).map(function (k) { return byTema[k]; }).filter(function (b) { return b.ok + b.bad >= 2 && b.bad > 0; })
      .map(function (b) { b.p = Math.round(100 * b.ok / (b.ok + b.bad)); return b; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 6);
    var wk0 = monday(now), thisW = sumRange(wk0, 7, "min"), lastW = sumRange(dayAdd(wk0, -7), 7, "min"), qW = sumRange(wk0, 7, "preg");
    var plan = GM.get("plan", null), acts = plan ? plan.acts || [] : [], doneA = acts.filter(function (a) { return a.status === 2; }).length;
    var diff = thisW - lastW;
    return {
      kpis: [
        { label: "Tiempo de estudio", value: hm(T.min), sub: "con el Pomodoro", subC: "#5A6478" },
        { label: "Esta semana", value: hm(thisW), sub: lastW || thisW ? (diff >= 0 ? "↑ " + hm(diff) + " más que la anterior" : "↓ " + hm(-diff) + " menos que la anterior") : "aún sin registro", subC: diff > 0 ? "#0E8F6A" : "#5A6478" },
        { label: "Preguntas respondidas", value: T.preg, sub: qW + " esta semana", subC: "#5A6478" },
        { label: "Aciertos", value: tot ? Math.round(100 * ok / tot) + "%" : "—", sub: tot ? ok + " de " + tot : "responde preguntas para verlo", subC: "#5A6478" },
        { label: "Actividades del plan", value: doneA + " / " + acts.length, sub: acts.length ? "completadas" : "arma tu plan", subC: "#5A6478" },
        { label: "Racha de estudio", value: T.racha + (T.racha === 1 ? " día" : " días"), sub: "un día sin estudiar no te penaliza", subC: "#5A6478" },
        { label: "Infografías creadas", value: T.infos, sub: T.ppts + (T.ppts === 1 ? " presentación" : " presentaciones"), subC: "#5A6478" },
        { label: "Mejor simulacro", value: best ? best.nota : "—", sub: best ? best.nombre : "regístralos abajo", subC: "#5A6478" }
      ],
      dCls: st.mode === "day" ? "is-on" : "", wCls: st.mode === "week" ? "is-on" : "",
      byDay: function () { self.setState({ mode: "day" }); }, byWeek: function () { self.setState({ mode: "week" }); },
      timeSub: st.mode === "day" ? "Últimos 7 días, minutos de Pomodoro" : "Últimas 6 semanas (desde el lunes)", timeAria: "Gráfico de barras del tiempo de estudio",
      grid: grid, bars: bars, noTime: peak === 0,
      totalQ: tot, donut: donut, okPct: tot ? Math.round(100 * ok / tot) + "%" : "—", donutAria: ok + " correctas y " + bad + " incorrectas",
      legendQ: [{ c: "#3D78C2", t: "Correctas", v: ok + (tot ? " (" + Math.round(100 * ok / tot) + "%)" : "") }, { c: "#C8283C", t: "Incorrectas", v: bad + (tot ? " (" + Math.round(100 * bad / tot) + "%)" : "") }],
      lgrid: lgrid, pts: pts, lineD: lineD, goalY: goalY, goalTY: goalY - 5, lineAria: sims.length + " simulacros registrados",
      hasSims: sims.length > 0, noSims: sims.length === 0,
      simRows: sims.slice().reverse().map(function (s) { var p = s.fecha.split("-"); return { n: s.nombre, date: p[2] + " " + MES[+p[1] - 1], score: s.nota, del: function () { GM.patch("simulacros", { items: [] }, function (d) { d.items = (d.items || []).filter(function (x) { return x.id !== s.id; }); }); } }; }),
      sn: st.sn, sd: st.sd || GM.today(), ss: st.ss, simErr: st.err, hasSimErr: !!st.err,
      setSn: function (e) { self.setState({ sn: e.target.value }); }, setSd: function (e) { self.setState({ sd: e.target.value }); }, setSs: function (e) { self.setState({ ss: e.target.value }); },
      addSim: function () {
        var s2 = self.state, nota = parseFloat(String(s2.ss).replace(",", "."));
        if (isNaN(nota) || nota < 0 || nota > 100) { self.setState({ err: "Escribe una nota entre 0 y 100." }); return; }
        var cnt = (GM.get("simulacros", { items: [] }).items || []).length;
        GM.patch("simulacros", { items: [] }, function (d) { d.items = (d.items || []).concat([{ id: GM.uid(), nombre: (s2.sn.trim() || "Simulacro " + (cnt + 1)).slice(0, 60), fecha: s2.sd || GM.today(), nota: Math.round(nota * 10) / 10 }]); });
        self.setState({ sn: "", ss: "", err: "" });
      },
      subjects: subjects, noSubjects: subjects.length === 0,
      weak: weak.map(function (w) { return { subject: w.deck, topic: w.tema, pct: w.p + "%", detail: w.ok + " de " + (w.ok + w.bad) + " respuestas bien" }; }),
      hasWeak: weak.length > 0, noWeak: weak.length === 0,
      goRepaso: function () { if (self.props.onRepaso) self.props.onRepaso(); }
    };
  }
}


;return Component;});
DC.def("Repaso","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #1E1A22\">\n  <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px\">\n    <div>\n      <h2 style=\"margin: 0; font-family: 'Times New Roman', Times, serif; font-weight: 400; font-size: 30px; color: #1E3250\">Repaso inteligente</h2>\n      <p style=\"margin: 4px 0 0; font-size: 14px; color: #5A6478\">Tus errores vuelven en el momento justo: primero lo que toca hoy y lo que m\u00e1s te cuesta.</p>\n    </div>\n    <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n      <button type=\"button\" class=\"rp-btn\" onClick=\"{{toggleAdd}}\" style=\"background: #FFFFFF; color: #1E3250; border: 1px solid #D6DCE6\">+ Guardar pregunta</button>\n      <button type=\"button\" class=\"rp-btn\" onClick=\"{{startSession}}\" style=\"background: #7A1F3D; color: #FFFFFF\">Repasar ahora ({{dueN}})</button>\n    </div>\n  </div>\n\n  <template sc-if=\"{{showAdd}}\">\n    <div style=\"margin-top: 14px; padding: 16px; border-radius: 16px; background: #F3F6FA; border: 1px solid #D6DCE6; display: grid; gap: 8px\">\n      <input class=\"rp-in\" value=\"{{aQ}}\" onInput=\"{{setQ}}\" placeholder=\"Pregunta\" aria-label=\"Pregunta\">\n      <input class=\"rp-in\" value=\"{{aA}}\" onInput=\"{{setA}}\" placeholder=\"Respuesta correcta\" aria-label=\"Respuesta correcta\">\n      <div style=\"display: flex; gap: 8px; flex-wrap: wrap; align-items: center\">\n        <input class=\"rp-in\" style=\"width: auto; flex: 1 1 200px\" value=\"{{aS}}\" onInput=\"{{setS}}\" list=\"rp-temas\" placeholder=\"Tema (por ejemplo: Normativa)\" aria-label=\"Tema\"><datalist id=\"rp-temas\"><template sc-for=\"{{subjOpts}}\" as=\"o\"><option value=\"{{o.v}}\"></option></template></datalist>\n        <button type=\"button\" class=\"rp-btn\" onClick=\"{{saveQ}}\" style=\"background: #1E3250; color: #FFFFFF\">Guardar en repaso</button>\n      </div>\n    </div>\n  </template>\n\n  <!-- Sesi\u00f3n -->\n  <template sc-if=\"{{inSession}}\">\n    <div style=\"margin-top: 16px; padding: 22px; border-radius: 20px; background: linear-gradient(160deg, #1E3250 0%, #2C4468 100%); color: #FFFFFF\">\n      <div style=\"display: flex; justify-content: space-between; gap: 10px; font-size: 12px; opacity: .85; flex-wrap: wrap\"><span>{{cur.path}}</span><span>Pregunta {{sIdx}} de {{sTotal}} \u00b7 fallada {{cur.errors}} veces \u00b7 acertada {{cur.correct}}</span></div>\n      <div style=\"font-size: 19px; line-height: 1.45; margin-top: 12px; font-weight: 500\">{{cur.q}}</div>\n      <template sc-if=\"{{notShown}}\">\n        <button type=\"button\" class=\"rp-btn\" onClick=\"{{reveal}}\" style=\"margin-top: 16px; background: #FFFFFF; color: #1E3250\">Mostrar respuesta</button>\n      </template>\n      <template sc-if=\"{{shown}}\">\n        <div style=\"margin-top: 14px; padding: 14px; border-radius: 14px; background: rgba(255,255,255,.1)\">\n          <div style=\"font-size: 12px; letter-spacing: .08em; text-transform: uppercase; opacity: .75\">Respuesta</div>\n          <div style=\"font-size: 16px; margin-top: 4px; font-weight: 600\">{{cur.ans}}</div>\n          <template sc-if=\"{{cur.hasExpl}}\"><div style=\"font-size: 14px; margin-top: 8px; opacity: .9; line-height: 1.5\">{{cur.expl}}</div></template>\n        </div>\n        <div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 14px\">\n          <template sc-for=\"{{grades}}\" as=\"g\">\n            <button type=\"button\" class=\"rp-g\" onClick=\"{{g.pick}}\" style=\"background: {{g.bg}}; color: {{g.fg}}\">{{g.label}}<span style=\"font-size: 11.5px; font-weight: 500; opacity: .85\">{{g.when}}</span></button>\n          </template>\n        </div>\n      </template>\n      <button type=\"button\" onClick=\"{{endSession}}\" style=\"margin-top: 14px; border: 0; background: transparent; color: #FFFFFF; opacity: .8; cursor: pointer; font: 500 13px 'Times New Roman', Times, serif; text-decoration: underline\">Terminar sesi\u00f3n</button>\n    </div>\n  </template>\n  <template sc-if=\"{{sessionDone}}\">\n    <div style=\"margin-top: 16px; padding: 18px; border-radius: 18px; background: #EAF5EF; color: #2B5E45; font-weight: 500\">\u00a1Repaso del d\u00eda completo! Lo que marcaste como f\u00e1cil volver\u00e1 en unos d\u00edas; lo dif\u00edcil, ma\u00f1ana.</div>\n  </template>\n\n  <div style=\"display: flex; flex-wrap: wrap; gap: 18px; margin-top: 18px; align-items: flex-start\">\n    <!-- Lista -->\n    <section style=\"flex: 3 1 460px; min-width: 0\">\n      <div style=\"display: flex; gap: 6px; flex-wrap: wrap\">\n        <template sc-for=\"{{filters}}\" as=\"f\"><button type=\"button\" class=\"rp-chip {{f.cls}}\" onClick=\"{{f.pick}}\">{{f.label}}</button></template>\n      </div>\n      <div style=\"display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px\">\n        <template sc-for=\"{{subjChips}}\" as=\"f\"><button type=\"button\" class=\"rp-chip {{f.cls}}\" onClick=\"{{f.pick}}\" style=\"padding: 5px 11px; min-height: 30px; font-size: 12px\">{{f.label}}</button></template>\n      </div>\n      <div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 12px\">\n        <template sc-if=\"{{noRows}}\"><div style=\"padding: 20px; text-align: center; border-radius: 14px; background: #F7F8FB; color: #5A6478; font-size: 14px\">A\u00fan no hay preguntas aqu\u00ed. Cuando respondas preguntas en el Banco, aparecen en tu repaso; tambi\u00e9n puedes agregar las tuyas.</div></template>\n        <template sc-for=\"{{rows}}\" as=\"r\">\n          <div class=\"rp-row\">\n            <div style=\"min-width: 0\">\n              <div style=\"display: flex; gap: 6px; align-items: center; flex-wrap: wrap; font-size: 12px; color: #5A6478\"><span style=\"width: 8px; height: 8px; border-radius: 50%; background: {{r.sc}}\"></span>{{r.path}}<template sc-if=\"{{r.isNew}}\"><span style=\"padding: 1px 7px; border-radius: 99px; background: #FBECEE; color: #9B1D2F; font-weight: 600\">Nuevo \u00b7 {{r.origin}}</span></template></div>\n              <div style=\"font-size: 14px; margin-top: 4px; color: #1E1A22\">{{r.q}}</div>\n              <div style=\"font-size: 12px; color: #5A6478; margin-top: 4px\">Aciertos {{r.correct}} de {{r.attempts}} \u00b7 pr\u00f3ximo repaso: <b style=\"color: {{r.dueC}}\">{{r.next}}</b></div>\n            </div>\n            <div style=\"display: flex; flex-direction: column; gap: 4px; align-items: flex-end\">\n              <button type=\"button\" onClick=\"{{r.cycle}}\" style=\"border: 0; border-radius: 99px; padding: 5px 11px; font: 600 12px 'Times New Roman', Times, serif; cursor: pointer; background: {{r.stBg}}; color: {{r.stFg}}\">{{r.status}}</button>\n              <button type=\"button\" onClick=\"{{r.fav}}\" aria-label=\"Marcador\" style=\"border: 0; background: transparent; cursor: pointer; color: #C8283C; font-size: 16px\">{{r.star}}</button>\n            </div>\n          </div>\n        </template>\n      </div>\n    </section>\n\n    <!-- Estad\u00edsticas -->\n    <aside style=\"flex: 2 1 300px; min-width: 0; padding: 18px; border-radius: 18px; background: #FFFFFF; border: 1px solid #E3E8F0\">\n      <div style=\"font-weight: 600; color: #1E3250\">Temas que m\u00e1s te cuestan</div>\n      <div style=\"font-size: 12px; color: #5A6478; margin-top: 2px\">Porcentaje de respuestas incorrectas por tema \u00b7 pasa el cursor para ver el detalle</div>\n      <div style=\"display: flex; flex-direction: column; gap: 12px; margin-top: 14px\">\n        <template sc-if=\"{{noStats}}\"><div style=\"font-size: 13px; color: #5A6478\">Aqu\u00ed ver\u00e1s en qu\u00e9 temas te equivocas m\u00e1s cuando empieces a repasar.</div></template>\n        <template sc-for=\"{{stats}}\" as=\"s\">\n          <div class=\"rp-bar\">\n            <div style=\"display: flex; justify-content: space-between; font-size: 13px\"><span>{{s.topic}}</span><b style=\"color: #1E3250\">{{s.pct}}</b></div>\n            <div style=\"height: 10px; border-radius: 4px; background: #EEF1F6; margin-top: 5px\"><div style=\"height: 100%; width: {{s.pct}}; background: #C8283C; border-radius: 4px\"></div></div>\n            <span class=\"rp-tip\">{{s.tip}}</span>\n          </div>\n        </template>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 18px; text-align: center\">\n        <template sc-for=\"{{counts}}\" as=\"c\">\n          <div style=\"padding: 10px 6px; border-radius: 12px; background: {{c.bg}}\"><div style=\"font-family: 'Times New Roman', Times, serif; font-size: 24px; color: {{c.fg}}\">{{c.n}}</div><div style=\"font-size: 12px; color: #5A6478\">{{c.label}}</div></div>\n        </template>\n      </div>\n      <div style=\"margin-top: 14px; font-size: 12px; color: #5A6478; line-height: 1.5\">Las preguntas que fallas en el Banco de preguntas llegan aqu\u00ed solas. Tus resultados alimentan \u00abMis puntos d\u00e9biles\u00bb en Mi progreso.</div>\n    </aside>\n  </div>\n</div>\n","\nbody{margin:0}\n.rp-chip{border:1px solid #D6DCE6;background:#FFFFFF;color:#1E3250;border-radius:999px;padding:7px 13px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:34px}\n.rp-chip.is-on{background:#1E3250;color:#FFFFFF;border-color:#1E3250}\n.rp-btn{border:0;border-radius:12px;padding:11px 16px;font:600 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:44px}\n.rp-btn:hover{filter:brightness(1.07)}\n.rp-g{border-radius:14px;padding:10px 8px;cursor:pointer;font:600 14px 'Times New Roman', Times, serif;display:flex;flex-direction:column;align-items:center;gap:2px;border:1.5px solid transparent;min-height:58px}\n.rp-g:hover{transform:translateY(-1px)}\n.rp-row{display:grid;grid-template-columns:1fr auto;gap:10px;padding:12px 14px;border-radius:14px;background:#FFFFFF;border:1px solid #E3E8F0;align-items:center}\n.rp-bar{position:relative}\n.rp-bar:hover .rp-tip{opacity:1}\n.rp-tip{position:absolute;right:0;top:-30px;background:#1E3250;color:#FFFFFF;font-size:12px;padding:4px 8px;border-radius:8px;opacity:0;transition:opacity .12s;pointer-events:none;white-space:nowrap}\n.rp-in{border:1px solid #D6DCE6;border-radius:10px;padding:9px 11px;font:14px 'Times New Roman', Times, serif;color:#1E3250;background:#FFFFFF;min-height:40px;box-sizing:border-box;width:100%}\n",function(DCLogic){

var PAL = ["#C8283C", "#3D78C2", "#B8860B", "#0E8F6A", "#7A4FA0", "#1E3250", "#9B1D2F", "#4F7CAC"];
var ST = { dificil: ["Difícil", "#FBECEE", "#9B1D2F"], pendiente: ["Pendiente", "#FFF4DC", "#8A6408"], dominada: ["Dominada", "#EAF5EF", "#2B5E45"] };
var NEXT = ["dificil", "pendiente", "dominada"];
function colorOf(t) { var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return PAL[h % PAL.length]; }
function statusOf(c) { if (!c) return "pendiente"; if (c.weak) return "dificil"; return (c.ivl || 0) >= 4 ? "dominada" : "pendiente"; }
function dueTxt(c) { if (!c || !c.due) return "hoy"; var ms = c.due - Date.now(); if (ms <= 0) return "ahora"; var a = new Date(); a.setHours(0, 0, 0, 0); var b = new Date(c.due); b.setHours(0, 0, 0, 0); var d = Math.round((b - a) / 86400000); return d <= 0 ? "hoy, en " + GMX.S.waitTxt(ms) : (d === 1 ? "mañana" : "en " + d + " días"); }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { filter: "todas", subj: "Todas", session: null, shown: false, done: false, showAdd: false, aQ: "", aA: "", aS: "" }; }
  list() {
    var srs = GMX.S.all();
    return GMX.questions().filter(function (q) { var c = srs[q.id]; return (c && c.n > 0) || !q.deck; }).map(function (q) {
      var c = srs[q.id] || null;
      return { id: q.id, subject: q.tema, topic: q.deckName, q: q.p, ans: q.r || "(sin respuesta guardada)", status: statusOf(c), correct: c ? (c.ok || 0) : 0, attempts: c ? (c.n || 0) : 0,
        due: c && c.due ? c.due : 0, isDue: !c || !c.due || c.due <= Date.now(), fav: !!(c && c.fav), c: c, deck: q.deck, origin: q.deck ? "" : "Agregada por ti" };
    });
  }
  renderVals() {
    var self = this, st = this.state, all = this.list();
    var due = all.filter(function (q) { return q.isDue && q.status !== "dominada"; }).sort(function (a, b) { return (b.attempts - b.correct) - (a.attempts - a.correct); });
    var subjects = []; all.forEach(function (q) { if (subjects.indexOf(q.subject) < 0) subjects.push(q.subject); });
    var rows = all.filter(function (q) { return (st.filter === "todas" || q.status === st.filter) && (st.subj === "Todas" || q.subject === st.subj); }).map(function (q) {
      var s = ST[q.status];
      return { q: q.q, path: q.subject + (q.topic ? " › " + q.topic : ""), sc: colorOf(q.subject), isNew: !!q.origin, origin: q.origin, correct: q.correct, attempts: q.attempts, next: dueTxt(q.c), dueC: q.isDue ? "#C8283C" : "#5A6478",
        status: s[0], stBg: s[1], stFg: s[2], star: q.fav ? "★" : "☆",
        cycle: function () { var nx = NEXT[(NEXT.indexOf(q.status) + 1) % 3]; GM.patch("srs", {}, function (a) { var c = a[q.id] || { n: 0, ok: 0, bad: 0 }; if (nx === "dificil") { c.weak = true; c.due = Date.now(); } else if (nx === "pendiente") { c.weak = false; c.ivl = Math.min(c.ivl || 1, 3); } else { c.weak = false; c.ivl = Math.max(4, c.ivl || 0); c.due = Date.now() + c.ivl * 86400000; } a[q.id] = c; }); },
        fav: function () { GMX.S.fav(q.id); } };
    });
    var by = {};
    all.forEach(function (q) { var k = q.subject; by[k] = by[k] || { e: 0, n: 0 }; by[k].e += q.attempts - q.correct; by[k].n += q.attempts; });
    var stats = Object.keys(by).filter(function (k) { return by[k].n > 0; }).map(function (k) { var p = Math.round(100 * by[k].e / Math.max(1, by[k].n)); return { topic: k, p: p, pct: p + "%", tip: by[k].e + " errores en " + by[k].n + " intentos" }; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 8);
    var sess = st.session, cur = sess ? all.filter(function (q) { return q.id === sess.ids[sess.idx]; })[0] : null;
    function grade(kind) {
      return function () {
        var id = sess.ids[sess.idx], q = all.filter(function (x) { return x.id === id; })[0];
        GMX.S.grade(id, kind, q ? { tema: q.subject, deck: q.deck } : null);
        var nx = sess.idx + 1;
        if (nx >= sess.ids.length) self.setState({ session: null, shown: false, done: true });
        else self.setState({ session: { ids: sess.ids, idx: nx }, shown: false });
      };
    }
    var counts = [["dificil", "Difíciles"], ["pendiente", "Pendientes"], ["dominada", "Dominadas"]].map(function (k) { return { n: all.filter(function (q) { return q.status === k[0]; }).length, label: k[1], bg: ST[k[0]][1], fg: ST[k[0]][2] }; });
    var curId = cur ? cur.id : "";
    return {
      dueN: due.length, rows: rows, stats: stats, counts: counts, noRows: rows.length === 0, noStats: stats.length === 0,
      filters: [["todas", "Todas"], ["dificil", "Difíciles"], ["pendiente", "Pendientes"], ["dominada", "Dominadas"]].map(function (f) { return { label: f[1], cls: st.filter === f[0] ? "is-on" : "", pick: function () { self.setState({ filter: f[0] }); } }; }),
      subjChips: ["Todas"].concat(subjects).map(function (s) { return { label: s, cls: st.subj === s ? "is-on" : "", pick: function () { self.setState({ subj: s }); } }; }),
      startSession: function () { var ids = due.map(function (q) { return q.id; }); if (!ids.length) { self.setState({ done: true }); return; } self.setState({ session: { ids: ids, idx: 0 }, shown: false, done: false }); },
      endSession: function () { self.setState({ session: null, shown: false }); },
      inSession: !!cur, sessionDone: st.done && !cur, sIdx: sess ? sess.idx + 1 : 0, sTotal: sess ? sess.ids.length : 0,
      cur: cur ? { q: cur.q, ans: cur.ans, expl: "", hasExpl: false, errors: cur.attempts - cur.correct, correct: cur.correct, path: cur.subject + (cur.topic ? " › " + cur.topic : "") } : { q: "", ans: "", expl: "", hasExpl: false, errors: 0, correct: 0, path: "" },
      shown: st.shown, notShown: !st.shown, reveal: function () { self.setState({ shown: true }); },
      grades: cur ? [["again", "Otra vez", "#C8283C", "#FFFFFF"], ["hard", "Difícil", "#FFFFFF", "#9B1D2F"], ["good", "La sabía", "#E6EEF7", "#1E3250"], ["easy", "Fácil", "#EAF5EF", "#2B5E45"]].map(function (g) { return { label: g[1], when: GMX.S.preview(curId, g[0]), bg: g[2], fg: g[3], pick: grade(g[0]) }; }) : [],
      showAdd: st.showAdd, toggleAdd: function () { self.setState({ showAdd: !self.state.showAdd }); },
      aQ: st.aQ, aA: st.aA, setQ: function (e) { self.setState({ aQ: e.target.value }); }, setA: function (e) { self.setState({ aA: e.target.value }); },
      aS: st.aS, setS: function (e) { self.setState({ aS: e.target.value }); },
      subjOpts: subjects.map(function (s) { return { v: s }; }),
      saveQ: function () { var s = self.state; if (!s.aQ.trim()) return; var id = GM.uid();
        GM.patch("propias", { items: [] }, function (p) { p.items = (p.items || []).concat([{ id: id, p: s.aQ.trim().slice(0, 300), r: s.aA.trim().slice(0, 500), tema: (s.aS.trim() || "Mis preguntas").slice(0, 60) }]); });
        self.setState({ aQ: "", aA: "", showAdd: false }); }
    };
  }
}

;return Component;});
DC.def("Resumen","\n\n<div style=\"font-family: 'Times New Roman', Times, serif; color: #2E1A22\">\n  <h1 style=\"margin: 0; font-weight: 400; font-size: 40px; color: #2E1A22\">Ultra resumen</h1>\n  <p style=\"margin: 6px 0 0; font-size: 15px; color: #6E5560\">Lo m\u00ednimo que debes saber de cada tema, para repasar en un minuto. Se crean solos al subir una presentaci\u00f3n, solo con lo que dicen tus diapositivas.</p>\n\n  <template sc-if=\"{{noDecks}}\">\n    <div style=\"margin-top: 20px; padding: 32px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">A\u00fan no tienes presentaciones. Sube una en \u00abPPTs\u00bb y aqu\u00ed podr\u00e1s crear el ultra resumen de cada tema.</div>\n  </template>\n\n  <template sc-if=\"{{hasDecks}}\">\n    <div style=\"display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px\">\n      <template sc-for=\"{{deckChips}}\" as=\"d\"><button type=\"button\" class=\"ur-chip {{d.cls}}\" onClick=\"{{d.pick}}\">{{d.label}}</button></template>\n    </div>\n\n    <template sc-if=\"{{hasBusy}}\"><div style=\"margin-top: 14px; padding: 10px 14px; border-radius: 12px; background: #F8F1EE; font-size: 14px; color: #7A1F3D\">{{busyMsg}}</div></template>\n    <template sc-if=\"{{hasErr}}\"><div style=\"margin-top: 10px; font-size: 14px; color: #B0283F\">{{err}}</div></template>\n    <template sc-if=\"{{noSecs}}\"><div style=\"margin-top: 18px; padding: 28px; text-align: center; border-radius: 20px; background: #F8F1EE; color: #6E5560\">Esta materia a\u00fan no tiene ultra res\u00famenes.</div></template>\n    <template sc-for=\"{{secs}}\" as=\"s\">\n    <section style=\"margin-top: 18px; padding: 18px 20px; border-radius: 20px; background: #F8F1EE\">\n      <div style=\"display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between\">\n        <div style=\"min-width: 0\">\n          <div style=\"font-size: 22px; color: #5C1530\">{{s.deck.name}}</div>\n          <div style=\"font-size: 14px; color: #6E5560; margin-top: 2px\">{{s.deck.status}}</div>\n        </div>\n        <div style=\"display: flex; gap: 8px; flex-wrap: wrap\">\n        <template sc-if=\"{{s.hasAny}}\"><button type=\"button\" class=\"ur-lite\" onClick=\"{{s.openAll}}\">Abrir todos</button><button type=\"button\" class=\"ur-lite\" onClick=\"{{s.closeAll}}\">Minimizar todos</button></template>\n        <template sc-if=\"{{s.deck.canAll}}\"><button type=\"button\" class=\"ur-btn\" onClick=\"{{s.deck.makeAll}}\" disabled=\"{{busyAny}}\">{{s.deck.allLabel}}</button></template>\n        <template sc-if=\"{{s.deck.canDelAll}}\"><button type=\"button\" class=\"ur-lite\" onClick=\"{{s.deck.askAll}}\" style=\"color: #B0283F\">\ud83d\uddd1 Borrar todo este tema</button></template>\n        </div>\n      </div>\n      <template sc-if=\"{{s.deck.askingAll}}\"><div role=\"alertdialog\" style=\"margin-top: 12px; padding: 12px 14px; border-radius: 14px; background: #FFFFFF; border: 1.5px solid #E7C9CF; display: flex; flex-wrap: wrap; gap: 10px; align-items: center\">\n        <span style=\"font-size: 15px; color: #4A1C24; flex: 1 1 240px\">\u00bfBorrar los {{s.deck.nRes}} ultra res\u00famenes de \u00ab{{s.deck.name}}\u00bb? Tus infograf\u00edas, flash cards y preguntas no se tocan.</span>\n        <button type=\"button\" class=\"ur-btn\" onClick=\"{{s.deck.delAll}}\" style=\"background: #B0283F\">S\u00ed, borrar todo</button>\n        <button type=\"button\" class=\"ur-lite\" onClick=\"{{s.deck.cancelAll}}\">No</button>\n      </div></template>\n    </section>\n\n    <div class=\"ur-grid\">\n      <template sc-for=\"{{s.cards}}\" as=\"c\">\n        <article class=\"ur-card\" style=\"border-top: 5px solid {{c.color}}\">\n          <button type=\"button\" onClick=\"{{c.toggle}}\" aria-expanded=\"{{c.openAttr}}\" style=\"display: flex; gap: 8px; align-items: center; justify-content: space-between; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; font-family: inherit; color: inherit; width: 100%\">\n            <span style=\"min-width: 0\"><span style=\"display: block; font-size: 19px; font-weight: 600; color: #2E1A22\">{{c.titulo}}</span><span style=\"font-size: 12px; color: #8A5566\">Diap. {{c.rango}}</span></span>\n            <template sc-if=\"{{c.has}}\"><span style=\"flex-shrink: 0; font-size: 13px; color: #7A1F3D; border: 1px solid #E6D3CE; border-radius: 999px; padding: 4px 10px\">{{c.toggleTxt}}</span></template>\n          </button>\n          <template sc-if=\"{{c.showFull}}\">\n            <p style=\"margin: 0; font-size: 16px; line-height: 1.45; font-weight: 600; color: {{c.color}}\">{{c.idea}}</p>\n            <ul><template sc-for=\"{{c.puntos}}\" as=\"p\"><li>{{p}}</li></template></ul>\n            <template sc-if=\"{{c.hasClave}}\"><div style=\"padding: 10px 12px; border-radius: 12px; background: #FBECEE; color: #5C1530; font-size: 14px; line-height: 1.45\"><strong>En el examen:</strong> {{c.clave}}</div></template>\n            <template sc-if=\"{{c.hasRec}}\"><div style=\"padding: 10px 12px; border-radius: 12px; background: #E6EEF7; color: #1E3250; font-size: 14px; line-height: 1.45\"><strong>Recuerda:</strong> {{c.recuerda}}</div></template>\n            <div style=\"display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px\">\n              <button type=\"button\" class=\"ur-lite\" onClick=\"{{c.copy}}\">Copiar</button>\n              <template sc-if=\"{{c.canMake}}\"><button type=\"button\" class=\"ur-lite\" onClick=\"{{c.make}}\" disabled=\"{{c.busy}}\">Volver a crear</button></template>\n              <template sc-if=\"{{c.notAsk}}\"><button type=\"button\" class=\"ur-lite\" onClick=\"{{c.ask}}\" aria-label=\"Eliminar el ultra resumen {{c.titulo}}\" style=\"color: #9B2C4A; display: inline-flex; align-items: center; gap: 6px\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"></path></svg>Eliminar</button></template>\n            </div>\n            <template sc-if=\"{{c.asking}}\">\n              <div role=\"alert\" style=\"display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #FBECEE; color: #5C1530; font-size: 14px\">\n                <span style=\"flex: 1 1 200px\">\u00bfEliminar este ultra resumen? Las infograf\u00edas, flash cards, mapas y los dem\u00e1s res\u00famenes no se tocan.</span>\n                <button type=\"button\" class=\"ur-lite\" onClick=\"{{c.del}}\" style=\"background: #9B2C4A; color: #FFFFFF; border-color: #9B2C4A\">S\u00ed, eliminar</button>\n                <button type=\"button\" class=\"ur-lite\" onClick=\"{{c.cancel}}\">No</button>\n              </div>\n            </template>\n          </template>\n          <template sc-if=\"{{c.none}}\">\n            <p style=\"margin: 0; font-size: 14px; color: #6E5560\">{{c.sub}}</p>\n            <template sc-if=\"{{c.canMake}}\"><button type=\"button\" class=\"ur-lite\" onClick=\"{{c.make}}\" disabled=\"{{c.busy}}\" style=\"align-self: flex-start\">{{c.makeLabel}}</button></template>\n          </template>\n        </article>\n      </template>\n    </div>\n    <template sc-if=\"{{s.hasRep}}\">\n      <h3 style=\"margin: 22px 0 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #8A5566; font-weight: 600\">Material de repaso \u00b7 {{s.deck.name}}</h3>\n      <div class=\"ur-grid\">\n        <template sc-for=\"{{s.rep}}\" as=\"r\">\n          <article class=\"ur-card\" style=\"border-top: 5px solid #1E3250\">\n            <span style=\"display: block; font-size: 18px; font-weight: 600; color: #2E1A22\">{{r.titulo}}</span><span style=\"font-size: 12px; color: #8A5566\">Fuente: \u00ab{{s.deck.name}}\u00bb \u00b7 diap. {{r.rango}}</span>\n            <template sc-if=\"{{r.hasF}}\"><strong style=\"font-size: 14px; color: #1E3250\">Conceptos fundamentales</strong><ul><template sc-for=\"{{r.fundamentales}}\" as=\"x\"><li>{{x}}</li></template></ul></template>\n            <template sc-if=\"{{r.hasM}}\"><strong style=\"font-size: 14px; color: #1E3250\">Para memorizar</strong><ul><template sc-for=\"{{r.memorizar}}\" as=\"x\"><li><strong>{{x.dato}}:</strong> {{x.valor}}</li></template></ul></template>\n            <template sc-if=\"{{r.hasA}}\"><div style=\"padding: 10px 12px; border-radius: 12px; background: #FBECEE; color: #5C1530; font-size: 14px; line-height: 1.45\"><strong>Alta importancia para el examen</strong><ul style=\"margin: 4px 0 0\"><template sc-for=\"{{r.alta}}\" as=\"x\"><li style=\"font-size: 14px\">{{x}}</li></template></ul></div></template>\n            <template sc-if=\"{{r.hasC}}\"><div style=\"padding: 10px 12px; border-radius: 12px; background: #F3F4F7; border: 1px dashed #8C96A8; color: #2C3646; font-size: 14px; line-height: 1.45\"><strong>Aclaraci\u00f3n complementaria (no est\u00e1 en tus diapositivas):</strong> {{r.complemento}}</div></template>\n          </article>\n        </template>\n      </div>\n    </template>\n    </template>\n  </template>\n  <template sc-if=\"{{hasToast}}\"><div role=\"status\" style=\"margin-top: 14px; padding: 10px 14px; border-radius: 12px; background: #2E1A22; color: #FFFFFF; font-size: 14px\">{{toast}}</div></template>\n</div>\n","\nbody{margin:0}\n.ur-chip{border:1px solid #E6D3CE;background:#FFFFFF;color:#5C1530;border-radius:999px;padding:8px 14px;font:500 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:40px}\n.ur-chip.is-on{background:#7A1F3D;color:#FFFFFF;border-color:#7A1F3D}\n.ur-btn{border:0;border-radius:12px;padding:10px 16px;background:#7A1F3D;color:#FFFFFF;font:600 14px 'Times New Roman', Times, serif;cursor:pointer;min-height:42px}\n.ur-btn:disabled{opacity:.55;cursor:default}\n.ur-lite{border:1px solid #E6D3CE;background:#FFFFFF;color:#7A1F3D;border-radius:10px;padding:6px 12px;font:500 13px 'Times New Roman', Times, serif;cursor:pointer;min-height:34px}\n.ur-grid{display:grid;align-items:start;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:14px;margin-top:14px}\n.ur-card{background:#FFFFFF;border:1px solid #E6D3CE;border-radius:18px;padding:18px 18px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}\n.ur-card ul{margin:2px 0 0;padding-left:18px}\n.ur-card li{margin:3px 0;line-height:1.45;font-size:15px}\n",function(DCLogic){

var COLORS = ["#7A1F3D", "#1E3250", "#C8283C", "#4F7CAC", "#8B1E3F", "#2C4468"];
function key(t) { return t.desde + "-" + t.hasta + "-" + t.titulo; }
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { sel: "", busy: {}, busyMsg: "", err: "", toast: "", small: {} }; }
  componentWillUnmount() { clearTimeout(this._t); }
  say(m) { var self = this; this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(function () { self.setState({ toast: "" }); }, 2600); }
  setBusy(k, on) { var b = Object.assign({}, this.state.busy); if (on) b[k] = true; else delete b[k]; this.setState({ busy: b }); }
  save(dkId, res) {
    var d2 = GM.deck(dkId); if (!d2) return; d2 = GM.clone(d2);
    d2.resumenes = (d2.resumenes || []).filter(function (x) { return key(x) !== key(res); }).concat([res]);
    d2.resDescartados = (d2.resDescartados || []).filter(function (k) { return k !== key(res); });
    GM.putDeck(d2);
  }
  delOne(dkId, t) {
    var d2 = GM.deck(dkId); if (!d2) return; d2 = GM.clone(d2);
    var k = key(t), before = (d2.resumenes || []).length;
    d2.resumenes = (d2.resumenes || []).filter(function (x) { return key(x) !== k; });
    if (d2.resumenes.length === before) return;
    if ((d2.resDescartados || []).indexOf(k) < 0) d2.resDescartados = (d2.resDescartados || []).concat([k]);
    GM.putDeck(d2); this.setState({ delK: "" }); this.say("Ultra resumen eliminado. Lo demás sigue igual.");
  }
  delAll(dkId) {
    var d2 = GM.deck(dkId); if (!d2) return; d2 = GM.clone(d2);
    var n = (d2.resumenes || []).length; if (!n) return;
    var ks = (d2.resumenes || []).map(key), desc = d2.resDescartados || [];
    ks.forEach(function (k) { if (desc.indexOf(k) < 0) desc = desc.concat([k]); });
    (d2.analisis ? d2.analisis.temas : []).forEach(function (t) { if (desc.indexOf(key(t)) < 0) desc = desc.concat([key(t)]); });
    d2.resDescartados = desc; d2.resumenes = [];
    GM.putDeck(d2); this.setState({ askAll: "" }); this.say(n === 1 ? "Ultra resumen borrado." : "Se borraron los " + n + " ultra resúmenes de este tema. Lo demás sigue igual.");
  }
  makeOne(dkId, t) {
    var self = this, k = dkId + "|" + key(t);
    if (this.state.busy[k]) return Promise.resolve();
    this.setBusy(k, true);
    return GMX.makeSummary(GM.deck(dkId), t).then(function (r) { if (r.omitir) { GMX.omitKey(dkId, "resOmitidos", r.key); self.say("Ese tema es solo la presentación o el temario del curso; no lleva ultra resumen."); return; } self.save(dkId, r); }).catch(function (e) { self.setState({ err: (e && e.message) || "No se pudo crear el resumen." }); throw e; }).then(function () { self.setBusy(k, false); }, function (e) { self.setBusy(k, false); throw e; });
  }
  makeAll(dkId) {
    var self = this, dk = GM.deck(dkId); if (!dk || GMX.resStatus().run) return;
    this.setState({ err: "" });
    var start = dk.analisis ? Promise.resolve(dk.analisis) : (this.setState({ busyMsg: "Organizando «" + dk.nombre + "» en temas…" }), GMX.analyze(dk).then(function (an) { var d2 = GM.clone(GM.deck(dkId)); d2.analisis = an; GM.putDeck(d2); return an; }));
    start.then(function (an) {
      var have = {}; (GM.deck(dkId).resumenes || []).forEach(function (x) { have[key(x)] = true; }); (GM.deck(dkId).resDescartados || []).concat(GM.deck(dkId).resOmitidos || []).forEach(function (k) { have[k] = true; });
      var todo = an.temas.filter(function (t) { return !have[key(t)]; }), i = 0, done = 0, stop = false;
      if (!todo.length) { self.setState({ busyMsg: "" }); return; }
      self.setState({ busyMsg: "Creando ultra resúmenes: 0 de " + todo.length + "…" });
      function worker() { if (stop || i >= todo.length) return Promise.resolve(); var t = todo[i++]; return self.makeOne(dkId, t).then(function () { done++; self.setState({ busyMsg: "Creando ultra resúmenes: " + done + " de " + todo.length + "…" }); }, function (e) { if (e && (e.code === "not_granted" || e.code === "no_ai")) stop = true; }).then(worker); }
      return Promise.all([worker(), worker(), worker()]).then(function () { self.setState({ busyMsg: "" }); if (done) { GM.earn(2 * done, 2 * done); self.say(done + (done === 1 ? " ultra resumen listo" : " ultra resúmenes listos") + ". +" + (2 * done) + " neuronitas."); } });
    }).catch(function (e) { self.setState({ busyMsg: "", err: (e && e.message) || "No se pudo organizar la presentación." }); });
  }
  renderVals() {
    var self = this, st = this.state, decks = GM.decks();
    var auto = GMX.resStatus(), busyAny = !!st.busyMsg || Object.keys(st.busy).length > 0 || auto.run;
    /* filtros por materia, sin números: «Investigación 1, 2, 3…» → «Investigación» */
    var cats = {}, catOrder = [];
    decks.forEach(function (d) { var c = GMX.categoria(d.nombre); if (!cats[c.key]) { cats[c.key] = { nombre: c.nombre, decks: [], n: 0 }; catOrder.push(c.key); } cats[c.key].decks.push({ d: d, num: c.num == null ? 0 : c.num }); cats[c.key].n += (d.resumenes || []).length; });
    catOrder.sort(function (a, b) { return cats[a].nombre.localeCompare(cats[b].nombre, "es"); });
    var selCat = cats[st.sel] ? st.sel : catOrder[0];
    var inCat = selCat ? cats[selCat].decks.sort(function (a, b) { return a.num - b.num || (a.d.creado || 0) - (b.d.creado || 0); }).map(function (x) { return x.d; }) : [];
    var secs = inCat.map(function (dk) { return self.deckVals(dk, st, auto, busyAny); }).filter(function (x) { return x.show; });
    return {
      noDecks: !decks.length, hasDecks: decks.length > 0,
      deckChips: catOrder.map(function (k) { var c = cats[k]; return { label: c.nombre + (c.n ? " · " + c.n : ""), cls: k === selCat ? "is-on" : "", pick: function () { self.setState({ sel: k, err: "" }); } }; }),
      secs: secs, noSecs: !secs.length,
      busyAny: busyAny, hasBusy: !!(st.busyMsg || auto.msg), busyMsg: st.busyMsg || auto.msg, hasErr: !!st.err, err: st.err, hasToast: !!st.toast, toast: st.toast
    };
  }
  deckVals(dk, st, auto, busyAny) {
    var self = this;
    var deck = { name: "", status: "", canAll: false, allLabel: "", makeAll: function () {}, canDelAll: false, askingAll: false, nRes: 0 }, cards = [];
    if (dk) {
      var an = dk.analisis, res = dk.resumenes || [], byKey = {}; res.forEach(function (x) { byKey[key(x)] = x; });
      var gone = !!dk.fuenteEliminada, desc = {}; (dk.resDescartados || []).forEach(function (k) { desc[k] = true; });
      var omit = {}; (dk.resOmitidos || []).forEach(function (k) { omit[k] = true; });
      var temas = an ? an.temas.filter(function (t) { return byKey[key(t)] || (!omit[key(t)] && !GMX.isAdmin(t.titulo + " · " + (t.subtemas || []).join(" · "))); }) : [], made = temas.filter(function (t) { return byKey[key(t)]; }).length, nDesc = temas.filter(function (t) { return !byKey[key(t)] && desc[key(t)]; }).length, falta = temas.length - made - nDesc;
      deck = { name: dk.nombre, status: (an ? made + " de " + temas.length + (temas.length === 1 ? " tema con su ultra resumen" : " temas con su ultra resumen") + (nDesc ? " · " + nDesc + (nDesc === 1 ? " eliminado por ti" : " eliminados por ti") : "") : "Esta presentación aún no está organizada en temas. GABMIND lo hace primero y luego crea los resúmenes.") + (gone ? " · El archivo original fue eliminado: se conservan estos resúmenes, pero no se pueden crear nuevos." : ""),
        canAll: !gone && (!an || falta > 0), allLabel: busyAny ? "Creando…" : (!an ? "Organizar y crear resúmenes" : (made ? "Crear los que faltan (" + falta + ")" : "Crear todos (" + falta + ")")),
        makeAll: function () { self.makeAll(dk.id); },
        nRes: res.length, canDelAll: res.length > 0 && st.askAll !== dk.id, askingAll: st.askAll === dk.id && res.length > 0,
        askAll: function () { self.setState({ askAll: dk.id }); }, cancelAll: function () { self.setState({ askAll: "" }); }, delAll: function () { self.delAll(dk.id); } };
      cards = temas.filter(function (t) { return !(gone && !byKey[key(t)] && desc[key(t)]); }).map(function (t, i) {
        var r = byKey[key(t)], k = dk.id + "|" + key(t), busy = !!st.busy[k];
        var small = !!st.small[dk.id + "|" + key(t)];
        var isDesc = !r && desc[key(t)], asking = st.delK === k;
        return { canMake: !gone, asking: asking, notAsk: !asking, ask: function () { self.setState({ delK: k }); }, cancel: function () { self.setState({ delK: "" }); }, del: function () { self.delOne(dk.id, t); },
          titulo: t.titulo, showFull: !!r && !small, toggleTxt: small ? "Abrir ▾" : "Minimizar ▴", openAttr: small ? "false" : "true",
          toggle: function () { if (!r) return; var m = Object.assign({}, self.state.small); var kk = dk.id + "|" + key(t); if (m[kk]) delete m[kk]; else m[kk] = true; self.setState({ small: m }); }, rango: t.desde === t.hasta ? String(t.desde) : t.desde + "–" + t.hasta, color: COLORS[i % COLORS.length],
          has: !!r, none: !r, idea: r ? r.idea : "", puntos: r ? r.puntos : [], clave: r ? r.clave : "", hasClave: !!(r && r.clave), recuerda: r ? r.recuerda : "", hasRec: !!(r && r.recuerda),
          sub: isDesc ? "Eliminaste este ultra resumen. No se volverá a crear solo." : ((t.subtemas || []).join(" · ") || "Aún sin resumen."), busy: busy, makeLabel: busy ? "Creando…" : (isDesc ? "Crear de nuevo" : "Crear ultra resumen"),
          make: function () { self.setState({ err: "" }); self.makeOne(dk.id, t).then(function () { self.say("Ultra resumen listo."); }, function () {}); },
          copy: function () {
            var txt = t.titulo + "\n" + r.idea + "\n" + r.puntos.map(function (p) { return "• " + p; }).join("\n") + (r.clave ? "\nEn el examen: " + r.clave : "") + (r.recuerda ? "\nRecuerda: " + r.recuerda : "");
            try { navigator.clipboard.writeText(txt).then(function () { self.say("Copiado."); }, function () { self.say("No se pudo copiar."); }); } catch (e) { self.say("No se pudo copiar."); }
          } };
      });
    }
    var resN = (dk.resumenes || []).length;
    return {
      id: dk.id, show: resN > 0 || (dk.repaso || []).length > 0 || (!dk.fuenteEliminada && (dk.slides || []).length > 0),
      hasAny: resN > 0,
      openAll: function () { var m = Object.assign({}, self.state.small); Object.keys(m).forEach(function (k) { if (k.indexOf(dk.id + "|") === 0) delete m[k]; }); self.setState({ small: m }); },
      closeAll: function () { var m = Object.assign({}, self.state.small); (dk.analisis ? dk.analisis.temas : []).forEach(function (t) { m[dk.id + "|" + key(t)] = true; }); self.setState({ small: m }); },
      deck: deck, cards: cards,
      hasRep: (dk.repaso || []).length > 0,
      rep: (dk.repaso || []).map(function (r) { return { titulo: r.titulo, rango: r.desde === r.hasta ? String(r.desde) : r.desde + "–" + r.hasta, fundamentales: r.fundamentales || [], hasF: (r.fundamentales || []).length > 0, memorizar: r.memorizar || [], hasM: (r.memorizar || []).length > 0, alta: r.alta || [], hasA: (r.alta || []).length > 0, complemento: r.complemento || "", hasC: !!r.complemento }; })
    };
  }
}

;return Component;});