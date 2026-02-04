import { saveAs } from "file-saver";
import { normalizeRows } from "../utils/normalize";

export function exportCSV(filename, rows) {
  const data = normalizeRows(rows);
  if (!data.length) return;

  const headers = Object.keys(data[0]).join(",");
  const csvRows = data.map((r) =>
    Object.values(r).join(",")
  );

  const csv = [headers, ...csvRows].join("\n");
  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  saveAs(blob, `${filename}.csv`);
}
