import { CATALOG } from "./galaxy.ts";
export function graficoSvg(): string {
  const rows = [...CATALOG].sort((a, b) => a.distance_mly - b.distance_mly).slice(0, 8);
  const max = Math.max(...rows.map((r) => Math.log10(r.distance_mly + 1)));
  let bars = "";
  rows.forEach((r, i) => {
    const y = 70 + i * 52;
    const w = Math.round(520 * Math.log10(r.distance_mly + 1) / max);
    bars += `<text x="30" y="${y + 23}" fill="#e9d5ff" font-size="16">${r.name}</text>`;
    bars += `<rect x="300" y="${y}" width="${w}" height="32" rx="10" fill="#c084fc"/>`;
    bars += `<text x="${312 + w}" y="${y + 23}" fill="#fff" font-size="16">${r.distance_mly} Mly · ${r.type}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="520" viewBox="0 0 980 520"><rect width="980" height="520" fill="#070b16"/><text x="30" y="42" fill="#fff" font-size="24" font-weight="bold">ARA 1437 · galaxy distance (log scale)</text>${bars}</svg>\n`;
}
