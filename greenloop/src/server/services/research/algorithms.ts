export function haversineKm(from: { lat: number; lon: number }, to: { lat: number; lon: number }): number {
  const earthKm = 6371;
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = rad(to.lat - from.lat);
  const dLon = rad(to.lon - from.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(from.lat)) * Math.cos(rad(to.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.min(1, Math.sqrt(h)));
}

export type Criterion = { name: string; weight: number; direction: "benefit" | "cost" };

export function topsis(matrix: number[][], criteria: Criterion[]): { closeness: number[]; rank: number[] } {
  const rows = matrix.length;
  const cols = criteria.length;
  const norms = Array.from({ length: cols }, (_, column) =>
    Math.sqrt(matrix.reduce((sum, row) => sum + row[column] ** 2, 0)) || 1,
  );
  const weighted = matrix.map((row) => row.map((value, column) => (value / norms[column]) * criteria[column].weight));
  const best = criteria.map((criterion, column) => {
    const values = weighted.map((row) => row[column]);
    return criterion.direction === "benefit" ? Math.max(...values) : Math.min(...values);
  });
  const worst = criteria.map((criterion, column) => {
    const values = weighted.map((row) => row[column]);
    return criterion.direction === "benefit" ? Math.min(...values) : Math.max(...values);
  });
  const closeness = weighted.map((row) => {
    const toBest = Math.sqrt(row.reduce((sum, value, column) => sum + (value - best[column]) ** 2, 0));
    const toWorst = Math.sqrt(row.reduce((sum, value, column) => sum + (value - worst[column]) ** 2, 0));
    return toWorst / (toBest + toWorst || 1);
  });
  const rank = closeness
    .map((score, index) => ({ score, index }))
    .sort((left, right) => right.score - left.score)
    .map((item) => item.index);
  return { closeness, rank };
}

export function textbookPartnerExample() {
  const names = ["Example A", "Example B", "Example C"];
  const criteria: Criterion[] = [
    { name: "Material fit", weight: 0.5, direction: "benefit" },
    { name: "Distance km", weight: 0.3, direction: "cost" },
    { name: "Verified", weight: 0.2, direction: "benefit" },
  ];
  const matrix = [
    [4, 12, 0],
    [2, 3, 1],
    [3, 8, 1],
  ];
  return { names, criteria, matrix, ...topsis(matrix, criteria) };
}
