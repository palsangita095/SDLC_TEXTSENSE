import {
  reportFormatLabels,
  reportTypeLabels,
} from "@/data/admin/reports";
import {
  formatDateRange,
  formatFileSize,
  formatReportDateTime,
  getReportFileName,
  getSentimentTotals,
} from "@/services/helpers/report.helper";
import type {
  ExportResult,
  ReportExportInput,
  ReportRecord,
  ReportSnapshot,
  ReportType,
} from "@/type/type/report.type";

type ExportRow = (string | number)[];

function hasSection(report: ReportRecord, section: string): boolean {
  return report.sections.includes(section);
}

function buildSummaryRows(report: ReportRecord, snapshot: ReportSnapshot): ExportRow[] {
  const { analytics } = snapshot;
  const sentiment = getSentimentTotals(analytics);

  return [
    ["TEXTSENSE Report"],
    ["Report", report.name],
    ["Type", reportTypeLabels[report.type]],
    ["Date Range", formatDateRange(report.rangeStart, report.rangeEnd)],
    ["Generated At", formatReportDateTime(report.generatedAt)],
    ["Data Source", snapshot.isLive ? "Live API" : "Sample snapshot"],
    [],
    ["Metric", "Value"],
    ["Total Feedback", analytics.total_feedback],
    ["Analyzed Feedback", analytics.total_analyzed],
    ["Pending Analysis", analytics.pending_analysis],
    ["Positive Sentiment", `${sentiment.positivePercent}%`],
    ["Neutral Sentiment", `${sentiment.neutralPercent}%`],
    ["Negative Sentiment", `${sentiment.negativePercent}%`],
    [],
    ["Review Status", "Count"],
    ["Pending", snapshot.feedbackStatusCounts.PENDING],
    ["Reviewed", snapshot.feedbackStatusCounts.REVIEWED],
    ["Needs Attention", snapshot.feedbackStatusCounts.NEEDS_ATTENTION],
  ];
}

function buildSentimentRows(snapshot: ReportSnapshot): ExportRow[] {
  const sentiment = getSentimentTotals(snapshot.analytics);

  return [
    ["Sentiment", "Count", "Share"],
    ["Positive", sentiment.positive, `${sentiment.positivePercent}%`],
    ["Neutral", sentiment.neutral, `${sentiment.neutralPercent}%`],
    ["Negative", sentiment.negative, `${sentiment.negativePercent}%`],
    ["Total", sentiment.total, "100%"],
  ];
}

function buildCategoryRows(snapshot: ReportSnapshot): ExportRow[] {
  return [
    ["Category", "Feedback Count"],
    ...snapshot.analytics.category_distribution.map((item) => [
      item.category__name || "Uncategorized",
      item.count,
    ]),
  ];
}

function buildKeywordRows(snapshot: ReportSnapshot): ExportRow[] {
  return [
    ["Keyword", "Frequency", "Relevance"],
    ...snapshot.analytics.top_keywords.map((item) => [
      item.term,
      item.frequency,
      `${Math.round((item.relevance || 0) * 100)}%`,
    ]),
  ];
}

function buildFeedbackRows(
  input: ReportExportInput,
): ExportRow[] {
  const categoryMap = new Map(
    input.categories.map((category) => [category.id, category.name]),
  );
  const start = new Date(`${input.report.rangeStart}T00:00:00`).getTime();
  const end = new Date(`${input.report.rangeEnd}T23:59:59`).getTime();

  const rows = input.feedbacks
    .filter((feedback) => {
      const createdAt = new Date(feedback.created_at).getTime();
      return (
        Number.isNaN(createdAt) ||
        (createdAt >= start && createdAt <= end)
      );
    })
    .slice(0, 40)
    .map<ExportRow>((feedback) => {
      const catId =
        typeof feedback.category === "number"
          ? feedback.category
          : feedback.category?.id;
      const categoryLabel =
        feedback.category_name ||
        (typeof feedback.category === "object" && feedback.category?.name) ||
        (typeof catId === "number" ? categoryMap.get(catId) : undefined) ||
        (typeof catId === "number" ? `Category #${catId}` : "General");
      return [
        formatReportDateTime(feedback.created_at),
        feedback.title,
        categoryLabel,
        feedback.source || "—",
        feedback.status,
      ];
    });

  return [["Date", "Title", "Category", "Source", "Status"], ...rows];
}

function buildRecommendationRows(snapshot: ReportSnapshot): ExportRow[] {
  const sentiment = getSentimentTotals(snapshot.analytics);
  const pending = snapshot.feedbackStatusCounts.PENDING;
  const recommendations: string[] = [];

  if (sentiment.negativePercent >= 20) {
    recommendations.push(
      "Negative sentiment is elevated. Prioritize root-cause analysis for affected categories.",
    );
  } else {
    recommendations.push(
      "Negative sentiment is within a healthy range. Continue monitoring weekly.",
    );
  }

  if (pending > 0) {
    recommendations.push(
      `Review ${pending} pending feedback records to improve analysis coverage.`,
    );
  } else {
    recommendations.push("All feedback has been reviewed and analyzed.");
  }

  const topCategory = [...snapshot.analytics.category_distribution].sort(
    (first, second) => second.count - first.count,
  )[0];

  if (topCategory) {
    recommendations.push(
      `"${topCategory.category__name || "Uncategorized"}" is the highest-volume category with ${topCategory.count} entries.`,
    );
  }

  recommendations.push(
    "Share this report with product, support, and leadership stakeholders.",
  );

  return [["Recommendation"], ...recommendations.map((item) => [item])];
}

function buildRows(
  report: ReportRecord,
  snapshot: ReportSnapshot,
  feedbackInput: ReportExportInput,
): ExportRow[] {
  const rows: ExportRow[] = [];

  if (hasSection(report, "overview")) {
    rows.push(...buildSummaryRows(report, snapshot), []);
  }

  if (hasSection(report, "sentiment")) {
    rows.push(...buildSentimentRows(snapshot), []);
  }

  if (hasSection(report, "categories")) {
    rows.push(...buildCategoryRows(snapshot), []);
  }

  if (hasSection(report, "keywords")) {
    rows.push(...buildKeywordRows(snapshot), []);
  }

  if (hasSection(report, "feedback")) {
    rows.push(...buildFeedbackRows(feedbackInput), []);
  }

  if (hasSection(report, "recommendations")) {
    rows.push(...buildRecommendationRows(snapshot));
  }

  return rows;
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function exportCsv(
  report: ReportRecord,
  snapshot: ReportSnapshot,
  input: ReportExportInput,
): ExportResult {
  const rows = buildRows(report, snapshot, input);
  const content = rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\r\n");
  const blob = new Blob([`\uFEFF${content}`], {
    type: "text/csv;charset=utf-8;",
  });
  const filename = getReportFileName(report);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

async function exportExcel(
  report: ReportRecord,
  snapshot: ReportSnapshot,
  input: ReportExportInput,
): Promise<ExportResult> {
  const { default: writeXlsxFile } = await import("write-excel-file/browser");
  const sheets: {
    data: ExportRow[];
    sheet: string;
    columns?: { width: number }[];
  }[] = [
    {
      data: buildSummaryRows(report, snapshot),
      sheet: "Summary",
      columns: [{ width: 28 }, { width: 46 }],
    },
  ];

  if (hasSection(report, "sentiment")) {
    sheets.push({
      data: buildSentimentRows(snapshot),
      sheet: "Sentiment",
      columns: [{ width: 18 }, { width: 14 }, { width: 14 }],
    });
  }

  if (hasSection(report, "categories")) {
    sheets.push({
      data: buildCategoryRows(snapshot),
      sheet: "Categories",
      columns: [{ width: 30 }, { width: 18 }],
    });
  }

  if (hasSection(report, "keywords")) {
    sheets.push({
      data: buildKeywordRows(snapshot),
      sheet: "Keywords",
      columns: [{ width: 26 }, { width: 14 }, { width: 14 }],
    });
  }

  if (hasSection(report, "feedback")) {
    sheets.push({
      data: buildFeedbackRows(input),
      sheet: "Feedback",
      columns: [
        { width: 24 },
        { width: 34 },
        { width: 18 },
        { width: 16 },
        { width: 20 },
      ],
    });
  }

  if (hasSection(report, "recommendations")) {
    sheets.push({
      data: buildRecommendationRows(snapshot),
      sheet: "Recommendations",
      columns: [{ width: 90 }],
    });
  }

  const blob = await writeXlsxFile(sheets).toBlob();
  const filename = getReportFileName(report);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

async function exportPdf(
  report: ReportRecord,
  snapshot: ReportSnapshot,
  input: ReportExportInput,
): Promise<ExportResult> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = 56;

  const ensureSpace = (height: number) => {
    if (y + height <= pageHeight - 48) return;
    doc.addPage();
    y = 56;
  };

  const addText = (
    text: string,
    options?: { size?: number; style?: "normal" | "bold"; color?: [number, number, number]; gap?: number },
  ) => {
    const size = options?.size ?? 10;
    const gap = options?.gap ?? 6;

    doc.setFontSize(size);
    doc.setFont("helvetica", options?.style ?? "normal");
    doc.setTextColor(...(options?.color ?? [51, 65, 85]));

    const lines = doc.splitTextToSize(text, contentWidth);
    const height = lines.length * (size + 4);

    ensureSpace(height + gap);
    doc.text(lines, margin, y);
    y += height + gap;
  };

  doc.setFillColor(67, 56, 202);
  doc.rect(0, 0, pageWidth, 18, "F");

  addText("TEXTSENSE", { size: 22, style: "bold", color: [17, 24, 39], gap: 2 });
  addText("Analytics Report", { size: 11, color: [100, 116, 139], gap: 18 });
  addText(report.name, { size: 18, style: "bold", color: [17, 24, 39], gap: 4 });
  addText(
    `${reportTypeLabels[report.type]} · ${formatDateRange(report.rangeStart, report.rangeEnd)}`,
    { size: 10, color: [100, 116, 139], gap: 4 },
  );
  addText(
    `Generated ${formatReportDateTime(report.generatedAt)} · ${
      snapshot.isLive ? "Live API" : "Sample snapshot"
    } · ${reportFormatLabels[report.format]}`,
    { size: 9, color: [100, 116, 139], gap: 18 },
  );

  const rows = buildRows(report, snapshot, input);

  rows.forEach((row) => {
    if (row.length === 0) {
      y += 8;
      return;
    }

    if (row.length === 1) {
      addText(String(row[0]), { size: 11, style: "bold", gap: 5 });
      return;
    }

    const line = row.map((cell) => String(cell)).join("  ·  ");
    addText(line, { size: 10, gap: 4 });
  });

  const pageCount = doc.getNumberOfPages();

  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `TEXTSENSE · ${report.name} · Page ${page} of ${pageCount}`,
      margin,
      pageHeight - 24,
    );
  }

  const blob = doc.output("blob");
  const filename = getReportFileName(report);

  downloadBlob(blob, filename);

  return { filename, size: formatFileSize(blob.size) };
}

export async function exportReport(
  input: ReportExportInput,
): Promise<ExportResult> {
  const { report, snapshot } = input;

  if (report.format === "csv") {
    return exportCsv(report, snapshot, input);
  }

  if (report.format === "excel") {
    return exportExcel(report, snapshot, input);
  }

  return exportPdf(report, snapshot, input);
}

export function getDefaultReportName(type: ReportType): string {
  return reportTypeLabels[type];
}

