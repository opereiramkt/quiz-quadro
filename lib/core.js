// Núcleo do servidor do quiz: banco (Supabase), autenticação do painel e utilidades HTTP.
import { createHmac, timingSafeEqual } from "node:crypto";

export async function rpc(fn, args = {}) {
  const base = process.env.SUPABASE_URL, key = process.env.SUPABASE_KEY, secret = process.env.QQ_DB_SECRET;
  if (!base || !key || !secret) throw new Error("variáveis do banco ausentes");
  const r = await fetch(`${base}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_secret: secret, ...args }),
  });
  const t = await r.text();
  if (!r.ok) throw new Error(`${fn} ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}

export function send(res, code, body, headers = {}) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  for (const [k, v] of Object.entries({ "Cache-Control": "no-store", ...headers })) res.setHeader(k, v);
  res.end(JSON.stringify(body));
}

export function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { return {}; }
}

export const str = (v, n) => (v == null ? null : String(v).slice(0, n));

// Chamadas do painel /adm (QuizTDG): Authorization: Bearer <PAINEL_API_SECRET>
export function painelOk(req) {
  const s = process.env.PAINEL_API_SECRET || "";
  const h = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!s || s.length < 24 || !h) return false;
  const a = Buffer.from(h), b = Buffer.from(s);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Token do modo edição (vale 12h): "exp.assinatura"
const sign = (exp) => createHmac("sha256", process.env.EDIT_SECRET || "x").update(String(exp)).digest("hex").slice(0, 40);
export function newEditToken() { const exp = Date.now() + 12 * 3600e3; return `${exp}.${sign(exp)}`; }
export function editOk(tok) {
  const [exp, sig] = String(tok || "").split(".");
  if (!exp || !sig || Number(exp) < Date.now() || !process.env.EDIT_SECRET) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
