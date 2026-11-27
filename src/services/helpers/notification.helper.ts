import type {
  NotificationRange,
  NotificationRecord,
  NotificationStats,
} from "@/type/type/notification.type";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const fullDateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

function safeDate(value: string | Date): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function startOfDay(date: Date): number {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy.getTime();
}

function isSameDay(first: Date, second: Date): boolean {
  return startOfDay(first) === startOfDay(second);
}

function isToday(value: string | Date, nowMs: number): boolean {
  if (nowMs <= 0) return false;

  const date = safeDate(value);
  if (!date) return false;

  return isSameDay(date, new Date(nowMs));
}

function isYesterday(value: string | Date, nowMs: number): boolean {
  if (nowMs <= 0) return false;

  const date = safeDate(value);
  if (!date) return false;

  const yesterday = new Date(nowMs);
  yesterday.setDate(yesterday.getDate() - 1);

  return isSameDay(date, yesterday);
}

export function formatNotificationTime(
  value: string | Date,
  nowMs: number,
): string {
  if (nowMs <= 0) return "—";

  const date = safeDate(value);
  if (!date) return "—";

  const difference = Math.max(0, nowMs - date.getTime());
  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  if (isToday(date, nowMs)) {
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  }

  if (isYesterday(date, nowMs)) {
    return `Yesterday, ${timeFormatter.format(date)}`;
  }

  return fullDateTimeFormatter.format(date);
}

export function isWithinNotificationRange(
  value: string | Date,
  range: NotificationRange,
  nowMs: number,
): boolean {
  if (range === "all" || nowMs <= 0) return true;

  const date = safeDate(value);
  if (!date) return false;

  const days = range === "7d" ? 7 : 30;
  return date.getTime() >= nowMs - days * 86400000;
}

export function getNotificationStats(
  records: NotificationRecord[],
  nowMs: number,
): NotificationStats {
  const active = records.filter((record) => !record.isArchived);
  const total = active.length;
  const unread = active.filter((record) => !record.isRead).length;
  const critical = active.filter((record) => record.isCritical).length;
  const today = active.filter((record) => isToday(record.createdAt, nowMs)).length;
  const yesterday = active.filter((record) =>
    isYesterday(record.createdAt, nowMs),
  ).length;
  const newToday = active.filter(
    (record) => !record.isRead && isToday(record.createdAt, nowMs),
  ).length;

  const percentage = (value: number): number =>
    total === 0 ? 0 : Math.round((value / total) * 100);

  return {
    total,
    unread,
    newToday,
    critical,
    today,
    yesterday,
    readPercent: percentage(total - unread),
    unreadPercent: percentage(unread),
    criticalPercent: percentage(critical),
    todayPercent: percentage(today),
  };
}

export function createNotificationId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `notification-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
