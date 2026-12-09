// Configuração pública: Pixel, scripts e textos/imagens editados no painel
import { rpc, send } from "../lib/core.js";
export default async function handler(req, res) {
  try {
    const d = (await rpc("qq_get")) || {};
    const s = d.settings || {};
    return send(res, 200, { pixel_id: s.pixel_id || "", head: s.head || "", footer: s.footer || "", content: d.content || {} },
      { "Cache-Control": "public, max-age=0, must-revalidate", "Vercel-CDN-Cache-Control": "max-age=10, stale-while-revalidate=20" });
  } catch (e) {
    console.error("config", e.message);
    return send(res, 200, { pixel_id: "", head: "", footer: "", content: {}, fallback: true });
  }
}
