import { defaultNotificationPreferences } from "@/data/admin/notifications";
import type {
  NotificationPreferences,
  NotificationRecord,
} from "@/type/type/notification.type";

const NOTIFICATIONS_STORAGE_KEY = "textsense-notifications-v1";
const PREFERENCES_STORAGE_KEY = "textsense-notification-preferences-v1";

function isNotificationRecord(value: unknown): value is NotificationRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;

  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.message === "string" &&
    typeof record.category === "string" &&
    typeof record.createdAt === "string" &&
    typeof record.isRead === "boolean" &&
    typeof record.isImportant === "boolean" &&
    typeof record.isArchived === "boolean" &&
    typeof record.isCritical === "boolean" &&
    (record.icon === undefined || typeof record.icon === "string")
  );
}

function readNotifications(): NotificationRecord[] | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    return parsed.filter(isNotificationRecord);
  } catch {
    return null;
  }
}

export function loadStoredNotifications(): NotificationRecord[] {
  return readNotifications() ?? [];
}

export function saveStoredNotifications(
  notifications: NotificationRecord[],
): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      NOTIFICATIONS_STORAGE_KEY,
      JSON.stringify(notifications),
    );
  } catch {
    // Storage can be unavailable in private browsing or when quota is exceeded.
  }
}

export function loadStoredNotificationPreferences(): NotificationPreferences {
  if (typeof window === "undefined") return defaultNotificationPreferences;

  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return defaultNotificationPreferences;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return defaultNotificationPreferences;
    }

    const stored = parsed as Record<string, unknown>;

    return {
      email:
        typeof stored.email === "boolean"
          ? stored.email
          : defaultNotificationPreferences.email,
      push:
        typeof stored.push === "boolean"
          ? stored.push
          : defaultNotificationPreferences.push,
      critical:
        typeof stored.critical === "boolean"
          ? stored.critical
          : defaultNotificationPreferences.critical,
      digest:
        typeof stored.digest === "boolean"
          ? stored.digest
          : defaultNotificationPreferences.digest,
    };
  } catch {
    return defaultNotificationPreferences;
  }
}

export function saveStoredNotificationPreferences(
  preferences: NotificationPreferences,
): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify(preferences),
    );
  } catch {
    // Storage can be unavailable in private browsing or when quota is exceeded.
  }
}
