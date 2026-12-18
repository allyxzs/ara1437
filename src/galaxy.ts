// Galaxy atlas core: Hubble-sequence families, catalog stats, filtering.
export interface Galaxy { name: string; type: string; distance_mly: number; diameter_ly: number; constellation?: string }
export const CATALOG: Galaxy[] = [
  { name: "Milky Way", type: "SBbc", distance_mly: 0, diameter_ly: 105700, constellation: "— (home)" },
  { name: "Large Magellanic Cloud", type: "Irr", distance_mly: 0.163, diameter_ly: 14000, constellation: "Dorado" },
  { name: "Andromeda", type: "SA(s)b", distance_mly: 2.54, diameter_ly: 152000, constellation: "Andromeda" },
  { name: "Triangulum", type: "SA(s)cd", distance_mly: 2.73, diameter_ly: 61000, constellation: "Triangulum" },
  { name: "Centaurus A", type: "S0 pec", distance_mly: 12, diameter_ly: 60000, constellation: "Centaurus" },
  { name: "Pinwheel", type: "SAB(s)cd", distance_mly: 21, diameter_ly: 170000, constellation: "Ursa Major" },
  { name: "Whirlpool", type: "SA(s)bc", distance_mly: 23, diameter_ly: 76000, constellation: "Canes Venatici" },
  { name: "Sombrero", type: "SA(s)a", distance_mly: 29, diameter_ly: 49000, constellation: "Virgo" },
  { name: "Messier 87", type: "E0-1", distance_mly: 53.5, diameter_ly: 132000, constellation: "Virgo" },
  { name: "Tadpole", type: "SB(s)c pec", distance_mly: 420, diameter_ly: 280000, constellation: "Draco" },
];
export function familyOf(type: string): string {
  const t = type.trim();
  if (/^E\d/.test(t)) return "elliptical";
  if (/^Irr|^IB|^Im/.test(t)) return "irregular";
  if (/^S0|^SB0/.test(t)) return "lenticular";
  if (/^SB/.test(t)) return "barred spiral";
  if (/^SAB/.test(t)) return "weakly barred spiral";
  if (/^S/.test(t)) return "spiral";
  return "other";
}
export function analyze(galaxies: Galaxy[]) {
  if (!galaxies.length) throw new Error("at least one galaxy is required");
  for (const g of galaxies) {
    if (!(g.distance_mly >= 0) || !(g.diameter_ly > 0)) throw new Error(`invalid galaxy: ${g.name}`);
  }
  const rows = galaxies.map((g) => ({ ...g, family: familyOf(g.type) }))
    .sort((a, b) => a.distance_mly - b.distance_mly);
  const byFamily: Record<string, number> = {};
  for (const r of rows) byFamily[r.family] = (byFamily[r.family] ?? 0) + 1;
  const largest = [...rows].sort((a, b) => b.diameter_ly - a.diameter_ly)[0];
  const summary = {
    galaxies: rows.length,
    families: Object.keys(byFamily).length,
    nearest: rows[0].name,
    farthest: rows[rows.length - 1].name,
    largest: largest.name,
    mean_distance_mly: Number((rows.reduce((s, r) => s + r.distance_mly, 0) / rows.length).toFixed(3)),
  };
  return { galaxies: rows, by_family: byFamily, summary };
}
export function filterCatalog(maxDistanceMly = Infinity, minDiameterLy = 0) {
  return analyze(CATALOG.filter((g) => g.distance_mly <= maxDistanceMly && g.diameter_ly >= minDiameterLy));
}
export function demo() {
  return { agent: "ara1437", reference_date: "2026-12-18", ...analyze(CATALOG) };
}
