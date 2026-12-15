/* GABMIND · conexión con Supabase (solo en la versión de GitHub Pages).
   Pide iniciar sesión antes de abrir la app. Solo usa la clave anon/publishable. */
(function () {
  var cfg = window.GM_SUPABASE || {};
  var gate = document.getElementById("gm-auth");
  if (!cfg.url || !cfg.key || !window.supabase) { if (gate) gate.remove(); GM.start(function () { DC.mount("Main", document.getElementById("app")); }); return; }
  var sb = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  window.GMCLOUD = { sb: sb, user: null, bucket: "archivos", maxBytes: 50 * 1024 * 1024 };
  var started = false;

  function startApp(user) {
    window.GMCLOUD.user = user;
    if (gate) gate.style.display = "none";
    if (started) { DC.refresh(); return; }
    started = true;
    GM.start(function () { DC.mount("Main", document.getElementById("app")); });
  }
  function $(id) { return document.getElementById(id); }
  function msg(t, ok) { var m = $("gm-auth-msg"); m.textContent = t || ""; m.style.color = ok ? "#2F6B3A" : "#9B1D2F"; }
  function showGate() {
    if (!gate) return;
    gate.style.display = "grid";
    var mode = "in";
    function paint() {
      $("gm-auth-title").textContent = mode === "in" ? "Inicia sesión" : mode === "up" ? "Crea tu cuenta" : "Recuperar contraseña";
      $("gm-auth-go").textContent = mode === "in" ? "Entrar" : mode === "up" ? "Crear cuenta" : "Enviar enlace";
      $("gm-auth-pass-row").style.display = mode === "reset" ? "none" : "";
      $("gm-auth-alt").textContent = mode === "in" ? "¿Primera vez? Crea tu cuenta" : "Ya tengo cuenta";
      $("gm-auth-forgot").style.display = mode === "in" ? "" : "none";
      $("gm-auth-pass").autocomplete = mode === "up" ? "new-password" : "current-password";
      msg("");
    }
    $("gm-auth-alt").onclick = function () { mode = mode === "in" ? "up" : "in"; paint(); };
    $("gm-auth-forgot").onclick = function () { mode = "reset"; paint(); };
    $("gm-auth-form").onsubmit = function (e) {
      e.preventDefault();
      var email = $("gm-auth-email").value.trim(), pass = $("gm-auth-pass").value, btn = $("gm-auth-go");
      if (!email) return msg("Escribe tu correo.");
      if (mode !== "reset" && pass.length < 8) return msg("La contraseña debe tener al menos 8 caracteres.");
      btn.disabled = true; msg("Un momento…", true);
      var back = location.origin + location.pathname;
      var p = mode === "in" ? sb.auth.signInWithPassword({ email: email, password: pass })
        : mode === "up" ? sb.auth.signUp({ email: email, password: pass, options: { emailRedirectTo: back } })
        : sb.auth.resetPasswordForEmail(email, { redirectTo: back });
      p.then(function (r) {
        btn.disabled = false;
        if (r.error) {
          var t = r.error.message || "";
          if (/invalid login/i.test(t)) return msg("Correo o contraseña incorrectos.");
          if (/not confirmed/i.test(t)) return msg("Primero confirma tu correo: revisa tu bandeja (y spam) y toca el enlace.");
          if (/already registered/i.test(t)) return msg("Ese correo ya tiene cuenta. Inicia sesión.");
          return msg("No se pudo: " + t);
        }
        if (mode === "up" && !r.data.session) return msg("¡Cuenta creada! Te envié un correo: toca el enlace para confirmarla y luego inicia sesión aquí.", true);
        if (mode === "reset") return msg("Te envié un enlace para cambiar tu contraseña.", true);
      }, function () { btn.disabled = false; msg("Sin conexión. Revisa tu internet."); });
    };
    paint();
  }

  sb.auth.onAuthStateChange(function (ev, session) {
    if (ev === "PASSWORD_RECOVERY") {
      var np = window.prompt("Escribe tu nueva contraseña (mínimo 8 caracteres):");
      if (np && np.length >= 8) sb.auth.updateUser({ password: np }).then(function (r) { window.alert(r.error ? "No se pudo cambiar: " + r.error.message : "Contraseña cambiada."); });
    }
    if (session && session.user) startApp(session.user);
    else if (ev === "SIGNED_OUT") location.reload();
  });
  sb.auth.getSession().then(function (r) {
    var s = r.data && r.data.session;
    if (s && s.user) startApp(s.user); else showGate();
  }, function () {
    // sin internet: si había sesión guardada, abrir con lo de este dispositivo
    showGate(); msg("Sin conexión. Conéctate a internet para iniciar sesión.");
  });
  window.GMCLOUD.signOut = function () { return sb.auth.signOut(); };
})();
