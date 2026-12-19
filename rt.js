/* Mini runtime for the GABMIND .dc components: templates with {{holes}}, sc-if, sc-for, dc-import. */
var DC = (function () {
  var defs = {}, root = null, rootEl = null, dirty = new Set(), scheduled = false, mounted = [], full = true, nextId = 1;
  var EVT = { onclick: "click", oninput: "input", onchange: "change", onkeydown: "keydown", onblur: "focusout",
    onpointerdown: "pointerdown", onpointermove: "pointermove", onpointerup: "pointerup", onsubmit: "submit", ondragover: "dragover", ondrop: "drop" };

  function DCLogic(props) { this.props = props || {}; this.state = {}; this.__q = []; this.__kids = {}; this.__id = nextId++; this.__parent = null; }
  DCLogic.prototype.setState = function (p) { this.__q.push(p); dirty.add(this); schedule(); };
  DCLogic.prototype.forceUpdate = function () { full = true; schedule(); };

  function schedule() { if (scheduled) return; scheduled = true; Promise.resolve().then(flush); }
  function flush() {
    scheduled = false;
    dirty.forEach(function (c) {
      var q = c.__q; c.__q = [];
      q.forEach(function (p) { Object.assign(c.state, typeof p === "function" ? p(c.state, c.props) : p); });
    });
    var list = Array.from(dirty), whole = full;
    dirty.clear(); full = false;
    if (!whole && root) {
      /* solo cambió el estado propio de algunos componentes: se redibuja nada más ese pedazo, no toda la app */
      var only = list.filter(function (c) {
        if (c.__dead) return false;
        for (var p = c.__parent; p; p = p.__parent) if (list.indexOf(p) >= 0) return false;
        return true;
      });
      var spots = only.map(function (c) { return c === root ? null : rootEl.querySelector('[data-ci="' + c.__id + '"]'); });
      if (only.length && spots.every(Boolean)) { only.forEach(function (c, i) { renderPart(c, spots[i]); }); afterRender(); return; }
    }
    render();
  }

  function def(name, html, css, factory) {
    var t = document.createElement("template"); t.innerHTML = html;
    defs[name] = { tpl: t.content, factory: factory, cls: null };
    if (css) { var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); }
  }
  function cls(name) { var d = defs[name]; if (!d) throw new Error("Falta el componente " + name); if (!d.cls) d.cls = d.factory(DCLogic); return d.cls; }

  function look(scope, path) {
    path = path.trim();
    if (/^-?\d+(\.\d+)?$/.test(path)) return parseFloat(path);
    if (path === "true") return true; if (path === "false") return false; if (path === "null") return null;
    var parts = path.split("."), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  var WHOLE = /^\s*\{\{([^}]*)\}\}\s*$/, ANY = /\{\{([^}]*)\}\}/g;
  function interp(s, scope) { return s.replace(ANY, function (_, p) { var v = look(scope, p); return v == null ? "" : String(v); }); }
  function truthy(v) { return !!v && v !== "false"; }
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  var ctx = null; // { comp, seen: Set, counter }
  function build(node, scope, out) {
    for (var n = node.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) { var tv = n.nodeValue; out.appendChild(document.createTextNode(tv.indexOf("{{") >= 0 ? interp(tv, scope) : tv)); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.tagName.toLowerCase();
      if (tag === "template" && n.hasAttribute("sc-if")) { if (truthy(look(scope, n.getAttribute("sc-if").replace(/[{}]/g, "")))) build(n.content || n, scope, out); continue; }
      if (tag === "template" && n.hasAttribute("sc-for")) {
        var list = look(scope, n.getAttribute("sc-for").replace(/[{}]/g, "")) || [], as = n.getAttribute("as");
        for (var i = 0; i < list.length; i++) { var sc = Object.create(scope); sc[as] = list[i]; build(n.content || n, sc, out); }
        continue;
      }
      if (tag === "dc-import") { buildImport(n, scope, out); continue; }
      var el = n.namespaceURI === "http://www.w3.org/2000/svg" ? document.createElementNS(n.namespaceURI, n.tagName) : document.createElement(tag);
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], nm = at.name, val = at.value;
        if (EVT[nm.toLowerCase()]) { var fn = look(scope, val.replace(/[{}]/g, "")); if (typeof fn === "function") { (el.__h || (el.__h = {}))[EVT[nm.toLowerCase()]] = fn; } continue; }
        if (val.indexOf("{{") < 0) { el.setAttribute(nm, val); continue; }
        var m = WHOLE.exec(val);
        if (m) {
          var v = look(scope, m[1]);
          if (v === false || v == null) continue;
          el.setAttribute(nm, v === true ? "" : String(v));
        } else el.setAttribute(nm, interp(val, scope));
      }
      if (tag === "input" || tag === "textarea" || tag === "select") el.__ctl = true;
      build(n.content || n, scope, el);
      if (tag === "textarea" && el.hasAttribute("value")) el.value = el.getAttribute("value");
      if (tag === "select" && el.hasAttribute("value")) { el.__sel = el.getAttribute("value"); }
      out.appendChild(el);
    }
  }
  function buildImport(n, scope, out) {
    var name = n.getAttribute("name"), props = {};
    for (var a = 0; a < n.attributes.length; a++) {
      var at = n.attributes[a]; if (at.name === "name" || at.name.indexOf("hint-") === 0) continue;
      var m = WHOLE.exec(at.value);
      props[camel(at.name)] = m ? look(scope, m[1]) : (at.value.indexOf("{{") >= 0 ? interp(at.value, scope) : at.value);
    }
    var key = name + "#" + (ctx.counter[name] = (ctx.counter[name] || 0) + 1);
    var parent = ctx.comp, inst = parent.__kids[key];
    if (!inst) { var C = cls(name); inst = new C(props); inst.__name = name; inst.__parent = parent; parent.__kids[key] = inst; mounted.push(inst); }
    inst.props = props;
    var wrap = document.createElement("div"); wrap.className = "dc-c"; wrap.setAttribute("data-c", name); wrap.setAttribute("data-ci", inst.__id);
    renderComp(inst, wrap);
    out.appendChild(wrap);
  }
  function renderComp(inst, into) {
    var saved = ctx; ctx = { comp: inst, counter: {}, prev: inst.__kids };
    var vals; try { vals = inst.renderVals() || {}; } catch (e) { console.error(inst.__name, e); ctx = saved; into.textContent = "Ups, algo falló aquí."; return; }
    var oldKids = inst.__kids;
    build(defs[inst.__name].tpl, vals, into);
    // unmount kids not used in this render
    Object.keys(oldKids).forEach(function (k) {
      var used = ctx.counter[k.split("#")[0]] >= parseInt(k.split("#")[1], 10);
      if (!used) { unmount(oldKids[k]); delete oldKids[k]; }
    });
    ctx = saved;
  }
  function unmount(inst) {
    Object.keys(inst.__kids).forEach(function (k) { unmount(inst.__kids[k]); });
    if (inst.componentWillUnmount) try { inst.componentWillUnmount(); } catch (e) { console.error(e); }
    inst.__dead = true;
  }
  function renderPart(inst, spot) {
    var next = document.createElement("div"); next.className = "dc-c"; next.setAttribute("data-c", inst.__name); next.setAttribute("data-ci", inst.__id);
    renderComp(inst, next);
    morphdom(spot, next, MORPH);
  }
  function afterRender() {
    var ms = mounted; mounted = [];
    ms.forEach(function (c) { if (!c.__dead && c.componentDidMount) try { c.componentDidMount(); } catch (e) { console.error(e); } });
  }
  function render() {
    if (!root) return;
    full = false;
    var next = document.createElement("div"); next.id = rootEl.id;
    renderComp(root, next);
    morphdom(rootEl, next, MORPH);
    afterRender();
  }
  var MORPH = {
      onBeforeElUpdated: function (from, to) {
        from.__h = to.__h;
        if (from.__ctl && to.__ctl && from.tagName !== "SELECT") {
          if (from.type === "file") return false;
          if (from.type === "checkbox" || from.type === "radio") { if (!to.hasAttribute("checked") && from === document.activeElement) to.checked = from.checked; }
          else if (!to.hasAttribute("value")) { to.value = from.value; to.setAttribute("value", from.value); }
        }
        return true;
      },
      onElUpdated: function (el) { if (el.__sel != null) el.value = el.__sel; },
      onNodeAdded: function (el) { if (el.__sel != null) el.value = el.__sel; return el; }
  };
  function mount(name, el, props) {
    rootEl = el;
    var C = cls(name); root = new C(props || {}); root.__name = name; mounted.push(root);
    Object.keys(EVT).forEach(function (k) {
      var type = EVT[k];
      el.addEventListener(type, function (e) {
        var stop = false, prox = null;
        for (var t = e.target; t && t !== el.parentNode; t = t.parentNode) {
          if (t.__h && t.__h[type]) {
            var cur = t;
            prox = new Proxy(e, { get: function (o, p) {
              if (p === "currentTarget") return cur;
              if (p === "stopPropagation") return function () { stop = true; e.stopPropagation(); };
              var v = o[p]; return typeof v === "function" ? v.bind(o) : v; } });
            if (type === "submit") e.preventDefault();
            try { t.__h[type](prox); } catch (err) { console.error(err); }
            if (stop) break;
          }
        }
      }, type === "focusout");
    });
    render();
    return root;
  }
  return { def: def, mount: mount, DCLogic: DCLogic, refresh: function () { full = true; schedule(); }, render: function () { full = true; if (!scheduled) { scheduled = true; Promise.resolve().then(flush); } } };
})();
