import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { normalizeRows } from "../utils/normalize";

export function exportExcel(filename, rows) {
  const data = normalizeRows(rows);
  if (!data.length) return;

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Report"
  );

  const buffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  saveAs(
    new Blob([buffer]),
    `${filename}.xlsx`
  );
}
