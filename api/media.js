// Imagens enviadas no modo edição: GET ?id= serve, POST {token, mime, data} grava
import { randomBytes } from "node:crypto";
import { rpc, send, body, editOk } from "../lib/core.js";
export default async function handler(req, res) {
  if (req.method === "POST") {
    const b = body(req);
    if (!editOk(b.token)) return send(res, 401, { ok: false, error: "Acesso de edição expirado." });
    const mime = ["image/webp", "image/jpeg", "image/png", "image/gif"].includes(b.mime) ? b.mime : null;
    const data = typeof b.data === "string" ? b.data.replace(/^data:[^,]+,/, "") : "";
    if (!mime || !data) return send(res, 400, { ok: false, error: "Arquivo inválido." });
    if (data.length > 3000000) return send(res, 400, { ok: false, error: "Imagem grande demais (máx. ~2 MB)." });
    const id = randomBytes(12).toString("hex");
    await rpc("qq_media_put", { p_id: id, p_mime: mime, p_b64: data });
    return send(res, 200, { ok: true, url: "/api/media?id=" + id });
  }
  const id = new URL(req.url, "http://x").searchParams.get("id") || "";
  if (!/^[a-f0-9]{24}$/.test(id)) return send(res, 404, { ok: false });
  const m = await rpc("qq_media_get", { p_id: id }).catch(() => null);
  if (!m) return send(res, 404, { ok: false });
  res.statusCode = 200;
  res.setHeader("Content-Type", m.mime);
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.end(Buffer.from(m.b64, "base64"));
}
