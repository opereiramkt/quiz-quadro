import { rpc, send, painelOk } from "../lib/core.js";
import { STEPS, EDIT_STEPS } from "../lib/steps.js";
export default async function handler(req, res) {
  if (!painelOk(req)) return send(res, 401, { error: "unauthorized" });
  const u = new URL(req.url, "http://x");
  const from = u.searchParams.get("from") || new Date(Date.now() - 7 * 864e5).toISOString();
  const to = u.searchParams.get("to") || new Date().toISOString();
  const answers = u.searchParams.get("answers") === "1";
  try {
    const sessions = (await rpc("qq_sessions", { p_from: from, p_to: to, p_answers: answers })) || [];
    return send(res, 200, { total_steps: STEPS.length, steps: STEPS, edit_steps: EDIT_STEPS, sessions });
  } catch (e) { console.error("painel-sessoes", e.message); return send(res, 500, { error: e.message }); }
}
