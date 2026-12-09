import { send, painelOk, newEditToken } from "../lib/core.js";
export default async function handler(req, res) {
  if (!painelOk(req)) return send(res, 401, { error: "unauthorized" });
  return send(res, 200, { token: newEditToken() });
}
