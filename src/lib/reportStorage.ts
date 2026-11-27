import { createSeedReports, createSeedSchedules } from "@/data/admin/reports";
import type { ReportRecord, ScheduledReport } from "@/type/type/report.type";

const REPORTS_STORAGE_KEY = "textsense-reports-v1";
const SCHEDULES_STORAGE_KEY = "textsense-report-schedules-v1";

function isReportRecord(value: unknown): value is ReportRecord {
  if (!value || typeof value !== "object") return false;
  const report = value as Record<string, unknown>;

  return (
    typeof report.id === "string" &&
    typeof report.name === "string" &&
    typeof report.type === "string" &&
    typeof report.format === "string" &&
    typeof report.status === "string" &&
    typeof report.rangeStart === "string" &&
    typeof report.rangeEnd === "string" &&
    typeof report.generatedAt === "string" &&
    Array.isArray(report.sections)
  );
}

function isScheduledReport(value: unknown): value is ScheduledReport {
  if (!value || typeof value !== "object") return false;
  const schedule = value as Record<string, unknown>;

  return (
    typeof schedule.id === "string" &&
    typeof schedule.name === "string" &&
    typeof schedule.type === "string" &&
    typeof schedule.format === "string" &&
    typeof schedule.frequency === "string" &&
    typeof schedule.recipients === "string" &&
    typeof schedule.nextRun === "string" &&
    typeof schedule.status === "string" &&
    Array.isArray(schedule.sections)
  );
}

function readArray<T>(
  key: string,
  guard: (value: unknown) => value is T,
): T[] | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    return parsed.filter(guard);
  } catch {
    return null;
  }
}

export function loadStoredReports(): ReportRecord[] {
  return readArray(REPORTS_STORAGE_KEY, isReportRecord) ?? createSeedReports();
}

export function saveStoredReports(reports: ReportRecord[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
  } catch {
    // Storage can be unavailable in private browsing or when quota is exceeded.
  }
}

export function loadStoredSchedules(): ScheduledReport[] {
  return (
    readArray(SCHEDULES_STORAGE_KEY, isScheduledReport) ?? createSeedSchedules()
  );
}

export function saveStoredSchedules(schedules: ScheduledReport[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      SCHEDULES_STORAGE_KEY,
      JSON.stringify(schedules),
    );
  } catch {
    // Storage can be unavailable in private browsing or when quota is exceeded.
  }
}
