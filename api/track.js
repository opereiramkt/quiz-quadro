import { rpc, send, body, str } from "../lib/core.js";
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|headless|lighthouse/i;
export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { ok: false });
  if (BOT.test(String(req.headers["user-agent"] || ""))) return send(res, 200, { ok: true, skipped: "bot" });
  const b = body(req);
  const sid = str(b.sid, 64);
  if (!sid || !/^[a-z0-9]+$/i.test(sid)) return send(res, 400, { ok: false });
  const data = {
    sid, type: ["step", "answer", "checkout"].includes(b.type) ? b.type : "step",
    step_index: Math.max(0, Math.min(99, parseInt(b.step_index, 10) || 0)),
    step_name: str(b.step_name, 60), answer: str(b.answer, 300), variant: /^[a-z0-9_-]{1,40}$/.test(String(b.variant || "")) ? b.variant : null,
    device: str(b.device, 12), referrer: str(b.referrer, 200),
    utm_source: str(b.utm_source, 120), utm_medium: str(b.utm_medium, 120), utm_campaign: str(b.utm_campaign, 200), utm_content: str(b.utm_content, 200), utm_term: str(b.utm_term, 200),
  };
  try { await rpc("qq_track", { p_data: data }); return send(res, 200, { ok: true }); }
  catch (e) { console.error("track", e.message); return send(res, 500, { ok: false }); }
}
