"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  loadStoredReports,
  loadStoredSchedules,
  saveStoredReports,
  saveStoredSchedules,
} from "@/lib/reportStorage";
import type { ReportRecord, ScheduledReport } from "@/type/type/report.type";
import useHasMounted from "./useHasMounted";

const emptyReports: ReportRecord[] = [];
const emptySchedules: ScheduledReport[] = [];

let reportsSnapshot: ReportRecord[] | null = null;
let schedulesSnapshot: ScheduledReport[] | null = null;
const listeners = new Set<() => void>();

function getReports(): ReportRecord[] {
  if (reportsSnapshot === null) {
    reportsSnapshot = loadStoredReports();
  }

  return reportsSnapshot;
}

function getSchedules(): ScheduledReport[] {
  if (schedulesSnapshot === null) {
    schedulesSnapshot = loadStoredSchedules();
  }

  return schedulesSnapshot;
}

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (typeof window === "undefined") {
    return () => listeners.delete(listener);
  }

  const onStorage = () => {
    reportsSnapshot = loadStoredReports();
    schedulesSnapshot = loadStoredSchedules();
    listeners.forEach((current) => current());
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerReports(): ReportRecord[] {
  return emptyReports;
}

function getServerSchedules(): ScheduledReport[] {
  return emptySchedules;
}

export default function useReportLibrary() {
  const reports = useSyncExternalStore(
    subscribe,
    getReports,
    getServerReports,
  );
  const schedules = useSyncExternalStore(
    subscribe,
    getSchedules,
    getServerSchedules,
  );
  const isHydrated = useHasMounted();

  const addReport = useCallback((report: ReportRecord) => {
    const next = [report, ...getReports()].slice(0, 50);
    reportsSnapshot = next;
    saveStoredReports(next);
    emitChange();
  }, []);

  const updateReport = useCallback((report: ReportRecord) => {
    const next = getReports().map((item) =>
      item.id === report.id ? report : item,
    );
    reportsSnapshot = next;
    saveStoredReports(next);
    emitChange();
  }, []);

  const deleteReport = useCallback((id: string) => {
    const next = getReports().filter((report) => report.id !== id);
    reportsSnapshot = next;
    saveStoredReports(next);
    emitChange();
  }, []);

  const addSchedule = useCallback((schedule: ScheduledReport) => {
    const next = [schedule, ...getSchedules()];
    schedulesSnapshot = next;
    saveStoredSchedules(next);
    emitChange();
  }, []);

  const updateSchedule = useCallback((schedule: ScheduledReport) => {
    const next = getSchedules().map((item) =>
      item.id === schedule.id ? schedule : item,
    );
    schedulesSnapshot = next;
    saveStoredSchedules(next);
    emitChange();
  }, []);

  const deleteSchedule = useCallback((id: string) => {
    const next = getSchedules().filter((schedule) => schedule.id !== id);
    schedulesSnapshot = next;
    saveStoredSchedules(next);
    emitChange();
  }, []);

  const toggleSchedule = useCallback((id: string) => {
    const next = getSchedules().map((schedule) =>
      schedule.id === id
        ? {
            ...schedule,
            status:
              schedule.status === "active"
                ? ("paused" as const)
                : ("active" as const),
          }
        : schedule,
    );
    schedulesSnapshot = next;
    saveStoredSchedules(next);
    emitChange();
  }, []);

  return {
    reports,
    schedules,
    isHydrated,
    addReport,
    updateReport,
    deleteReport,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    toggleSchedule,
  };
}
