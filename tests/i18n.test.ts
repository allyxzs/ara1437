import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
test("trilingual page, same keys", () => {
  for (const t of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1437-lang"]) assert.ok(PAGE.includes(t), t);
  const m = PAGE.match(/const I18N=(\{.*?\});\nlet lang/s);
  assert.ok(m);
  const data = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(data).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(data.en).sort(), Object.keys(data.pt).sort());
  assert.deepEqual(Object.keys(data.en).sort(), Object.keys(data.es).sort());
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(text.includes(other));
  }
});
