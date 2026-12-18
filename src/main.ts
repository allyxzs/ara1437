import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./galaxy.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const cmd = process.argv[2] ?? "demo";
if (cmd === "--version") console.log("ara1437 1.0.0");
else if (cmd === "demo") {
  const d = demo();
  console.log("ARA 1437 — Galaxy Atlas (demo, 2026-12-18)");
  for (const g of d.galaxies) {
    console.log(`- ${g.name.padEnd(24)} ${g.type.padEnd(11)} ${g.family.padEnd(22)} ${String(g.distance_mly).padStart(7)} Mly  ${g.diameter_ly} ly`);
  }
  console.log(`${d.summary.galaxies} galaxies · ${d.summary.families} families · nearest ${d.summary.nearest} · farthest ${d.summary.farthest}`);
} else if (cmd === "atlas") {
  const data = JSON.parse(readFileSync(process.argv[3], "utf-8"));
  console.log(JSON.stringify(analyze(data.galaxies), null, 2));
} else if (cmd === "grafico") {
  const out = process.argv[3];
  if (out) { writeFileSync(out, graficoSvg()); console.log(out); } else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1437 [demo|atlas FILE|grafico [OUT]|serve|--version]"); process.exit(2); }
