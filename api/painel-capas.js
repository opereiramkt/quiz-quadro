import { send, painelOk } from "../lib/core.js";
// Este funil não usa teste A/B de capas (por enquanto)
export default async function handler(req, res) {
  if (!painelOk(req)) return send(res, 401, { error: "unauthorized" });
  return send(res, 200, { capas: [], ok: true });
}
