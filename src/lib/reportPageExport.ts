import { reportPageTypeLabels } from "@/data/admin/reportPage";
import type {
  ReportPageFormat,
  ReportPageRecord,
  ReportPageType,
} from "@/data/admin/reportPage";
import { formatFileSize } from "@/services/helpers/report.helper";

export interface ReportPageExportInput {
  name: string;
  type: ReportPageType;
  dateRange: string;
  format: ReportPageFormat;
  generatedOn?: string;
}

export interface ReportPageExportResult {
  filename: string;
  size: string;
}

type ExportRow = (string | number)[];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function getExtension(format: ReportPageFormat): string {
  if (format === "Excel") return "xlsx";
  if (format === "CSV") return "csv";
  return "pdf";
}

function getFileName(input: ReportPageExportInput): string {
  return `${slugify(input.name) || "textsense-report"}.${getExtension(input.format)}`;
}

function buildReportRows(input: ReportPageExportInput): ExportRow[] {
  return [
    ["TEXTSENSE Report"],
    ["Report", input.name],
    ["Type", reportPageTypeLabels[input.type]],
    ["Date Range", input.dateRange],
    ["Generated On", input.generatedOn ?? new Date().toLocaleDateString("en-US")],
    ["Output Format", input.format],
    [],
    ["Metric", "Value"],
    ["Total Reports", 48],
    ["Reports This Month", 12],
    ["Scheduled Reports", 6],
    ["Ready to Download", 8],
    [],
    ["Sentiment", "Share", "Count"],
    ["Positive", "68.5%", 849],
    ["Neutral", "19.2%", 238],
    ["Negative", "12.3%", 153],
    [],
    ["Feedback Volume", 1240],
    ["Volume Change", "+12.4%"],
  ];
}

function downloadBlob(blob: Blob, filename: string): void {
  if (typeof document === "undefined") return;

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function buildCsvContent(rows: ExportRow[]): string {
  return rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\r\n");
}

async function exportCsv(
  input: ReportPageExportInput,
): Promise<ReportPageExportResult> {
  const content = buildCsvContent(buildReportRows(input));
  const blob = new Blob([`\uFEFF${content}`], {
    type: "text/csv;charset=utf-8;",
  });
  const filename = getFileName(input);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

async function exportExcel(
  input: ReportPageExportInput,
): Promise<ReportPageExportResult> {
  const { default: writeXlsxFile } = await import("write-excel-file/browser");
  const blob = await writeXlsxFile([
    {
      data: buildReportRows(input),
      sheet: "Report",
      columns: [{ width: 30 }, { width: 46 }],
    },
  ]).toBlob();
  const filename = getFileName(input);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

async function exportPdf(
  input: ReportPageExportInput,
): Promise<ReportPageExportResult> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = 58;

  const addText = (
    text: string,
    size: number,
    options?: {
      bold?: boolean;
      color?: [number, number, number];
      gap?: number;
    },
  ) => {
    if (y + size + 8 > pageHeight - 42) {
      doc.addPage();
      y = 58;
    }

    doc.setFontSize(size);
    doc.setFont("helvetica", options?.bold ? "bold" : "normal");
    doc.setTextColor(...(options?.color ?? [51, 65, 85]));

    const lines = doc.splitTextToSize(text, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * (size + 4) + (options?.gap ?? 6);
  };

  doc.setFillColor(67, 56, 202);
  doc.rect(0, 0, pageWidth, 16, "F");

  addText("TEXTSENSE", 22, { bold: true, color: [17, 24, 39], gap: 2 });
  addText("Reports & Analytics", 11, { color: [100, 116, 139], gap: 16 });
  addText(input.name, 18, { bold: true, color: [17, 24, 39], gap: 5 });
  addText(
    `${reportPageTypeLabels[input.type]} · ${input.dateRange} · ${input.format}`,
    10,
    { color: [100, 116, 139], gap: 18 },
  );

  buildReportRows(input).forEach((row) => {
    if (row.length === 0) {
      y += 8;
      return;
    }

    if (row.length === 1) {
      addText(String(row[0]), 12, { bold: true, gap: 5 });
      return;
    }

    addText(row.map((cell) => String(cell)).join("  ·  "), 10, { gap: 4 });
  });

  const pageCount = doc.getNumberOfPages();

  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `TEXTSENSE · ${input.name} · Page ${page} of ${pageCount}`,
      margin,
      pageHeight - 24,
    );
  }

  const blob = doc.output("blob");
  const filename = getFileName(input);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

export async function exportReportPage(
  input: ReportPageExportInput,
): Promise<ReportPageExportResult> {
  if (input.format === "CSV") return exportCsv(input);
  if (input.format === "Excel") return exportExcel(input);
  return exportPdf(input);
}

export function exportReportsData(reports: ReportPageRecord[]): void {
  const rows: ExportRow[] = [
    [
      "Report Name",
      "Report Type",
      "Date Range",
      "Generated On",
      "Format",
      "Status",
      "Size",
    ],
    ...reports.map((report) => [
      report.name,
      reportPageTypeLabels[report.type],
      report.dateRange,
      report.generatedOn,
      report.format,
      report.status,
      report.size,
    ]),
  ];
  const blob = new Blob([`\uFEFF${buildCsvContent(rows)}`], {
    type: "text/csv;charset=utf-8;",
  });

  downloadBlob(blob, "textsense-reports-data.csv");
}
