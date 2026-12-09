// Salva textos/imagens editados no modo edição (token gerado pelo painel)
import { rpc, send, body, editOk } from "../lib/core.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { ok: false });
  const b = body(req);
  if (!editOk(b.token)) return send(res, 401, { ok: false, error: "Acesso de edição expirado. Abra de novo pelo painel." });
  const set = {};
  for (const [k, v] of Object.entries(b.set || {}).slice(0, 300)) {
    if (!/^[a-z0-9_]{1,40}#[a-z0-9+_]{1,20}$/.test(k)) continue;
    set[k] = v == null ? null : String(v).slice(0, 8000);
  }
  try { await rpc("qq_content_save", { p_set: set }); return send(res, 200, { ok: true }); }
  catch (e) { console.error("content", e.message); return send(res, 500, { ok: false, error: "Não consegui salvar." }); }
}
