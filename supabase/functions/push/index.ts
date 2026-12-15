// GABMIND · envía los avisos de «Procesar y generar todo» al celular y la tablet (Web Push).
// Solo lo llama la base de datos (trigger en public.datos); exige un token secreto que vive en Vault.
import webpush from "npm:web-push@3.6.7";

const HASH = "a975c59f4569b6e683772ade75053a0164bc217df3bd11f0879baf5ec097b504"; // sha256 del token (el token no está aquí)

async function sha256(t: string): Promise<string> {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("Método no permitido", { status: 405 });
  const tok = req.headers.get("x-gm-token") || "";
  if (!tok || (await sha256(tok)) !== HASH) return new Response("Prohibido", { status: 403 });
  let body: any;
  try { body = await req.json(); } catch { return new Response("JSON inválido", { status: 400 }); }
  const { vapid, subs, titulo, texto, tag, url } = body || {};
  if (!vapid?.pub || !vapid?.priv || !Array.isArray(subs)) return new Response("Faltan datos", { status: 400 });
  webpush.setVapidDetails("https://gabriela-02-sv.github.io/Gabmind/", vapid.pub, vapid.priv);
  const payload = JSON.stringify({ titulo: String(titulo || "GABMIND").slice(0, 120), texto: String(texto || "").slice(0, 300), tag: String(tag || "gabmind"), url: String(url || "https://gabriela-02-sv.github.io/Gabmind/") });
  const out = { enviados: 0, vencidos: [] as string[], errores: 0 };
  await Promise.all(subs.slice(0, 20).map(async (s: any) => {
    try { await webpush.sendNotification(s, payload, { TTL: 86400, urgency: "high" }); out.enviados++; }
    catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) out.vencidos.push(String(s?.endpoint || "")); else out.errores++; }
  }));
  return new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json" } });
});
