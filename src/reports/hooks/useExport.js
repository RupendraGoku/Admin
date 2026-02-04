import { exportCSV } from "../exporters/csv.exporter";
import { exportExcel } from "../exporters/excel.exporter";
import { exportPDF } from "../exporters/pdf.exporter";

export function useExport() {
  const exportData = (type, filename, rows) => {
    if (type === "csv") exportCSV(filename, rows);
    if (type === "excel") exportExcel(filename, rows);
    if (type === "pdf") exportPDF(filename, rows);
  };

  return { exportData };
}
