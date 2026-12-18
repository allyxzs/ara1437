import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
test("health, demo and atlas POST", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1437", porta: 14370 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.summary.galaxies, 10);
    const res = await fetch(`http://127.0.0.1:${port}/api/atlas`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ max_distance_mly: 3, min_diameter_ly: 0 }),
    });
    assert.equal((await res.json()).summary.galaxies, 4);
  } finally { server.close(); }
});
