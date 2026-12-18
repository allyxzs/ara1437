import { createServer } from "node:http";
import { analyze, demo, filterCatalog } from "./galaxy.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 14370;
function json(res: any, code: number, value: unknown) {
  const body = JSON.stringify(value);
  res.writeHead(code, { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
export function makeServer() {
  return createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGE); return;
    }
    if (req.method === "GET" && req.url === "/api/health") return json(res, 200, { ok: true, agente: "ara1437", porta: PORT });
    if (req.method === "GET" && req.url === "/api/demo") return json(res, 200, demo());
    if (req.method === "POST" && req.url === "/api/atlas") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try {
          const payload = JSON.parse(data || "{}");
          const result = Array.isArray(payload.galaxies)
            ? analyze(payload.galaxies)
            : filterCatalog(payload.max_distance_mly ?? Infinity, payload.min_diameter_ly ?? 0);
          json(res, 200, result);
        } catch (e) { json(res, 400, { error: String((e as Error).message ?? e) }); }
      });
      return;
    }
    json(res, 404, { error: "not found" });
  });
}
export function serve() {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1437 on http://127.0.0.1:${PORT}`));
}
