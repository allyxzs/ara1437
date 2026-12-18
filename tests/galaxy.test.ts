import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo, familyOf, filterCatalog } from "../src/galaxy.ts";
import { graficoSvg } from "../src/grafico.ts";
test("families", () => {
  assert.equal(familyOf("E0-1"), "elliptical");
  assert.equal(familyOf("SBbc"), "barred spiral");
  assert.equal(familyOf("SA(s)b"), "spiral");
  assert.equal(familyOf("S0 pec"), "lenticular");
  assert.equal(familyOf("Irr"), "irregular");
});
test("demo stats", () => {
  const d = demo();
  assert.equal(d.summary.galaxies, 10);
  assert.equal(d.summary.nearest, "Milky Way");
  assert.equal(d.summary.farthest, "Tadpole");
  assert.equal(d.summary.largest, "Tadpole");
});
test("filter and invalid", () => {
  assert.equal(filterCatalog(3).summary.galaxies, 4);
  assert.throws(() => analyze([]));
  assert.throws(() => analyze([{ name: "x", type: "E1", distance_mly: -1, diameter_ly: 10 }]));
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Andromeda"));
});
