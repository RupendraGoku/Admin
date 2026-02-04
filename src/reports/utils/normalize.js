export function normalizeRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return [];

  return rows.map((row) => {
    const flat = {};
    Object.entries(row).forEach(([key, value]) => {
      if (
        typeof value !== "object" ||
        value === null
      ) {
        flat[key] = value;
      }
    });
    return flat;
  });
}
