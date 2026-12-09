import { rpc, send, body, painelOk } from "../lib/core.js";
export default async function handler(req, res) {
  if (!painelOk(req)) return send(res, 401, { error: "unauthorized" });
  if (req.method === "POST") {
    const b = body(req);
    await rpc("qq_settings_save", { p_set: { pixel_id: String(b.pixel_id || "").replace(/\D/g, "").slice(0, 20), head: String(b.head || "").slice(0, 100000), footer: String(b.footer || "").slice(0, 100000) } });
    return send(res, 200, { ok: true });
  }
  const s = ((await rpc("qq_get")) || {}).settings || {};
  return send(res, 200, { pixel_id: s.pixel_id || "", head: s.head || "", footer: s.footer || "" });
}
