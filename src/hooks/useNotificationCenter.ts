"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { defaultNotificationPreferences } from "@/data/admin/notifications";
import {
  loadStoredNotificationPreferences,
  loadStoredNotifications,
  saveStoredNotificationPreferences,
  saveStoredNotifications,
} from "@/lib/notificationStorage";
import type {
  NotificationPreferences,
  NotificationRecord,
} from "@/type/type/notification.type";
import useHasMounted from "./useHasMounted";

const emptyNotifications: NotificationRecord[] = [];
const serverPreferences: NotificationPreferences = {
  ...defaultNotificationPreferences,
};

let notificationsSnapshot: NotificationRecord[] | null = null;
let preferencesSnapshot: NotificationPreferences | null = null;
const listeners = new Set<() => void>();

function getNotifications(): NotificationRecord[] {
  if (notificationsSnapshot === null) {
    notificationsSnapshot = loadStoredNotifications();
  }

  return notificationsSnapshot;
}

function getPreferences(): NotificationPreferences {
  if (preferencesSnapshot === null) {
    preferencesSnapshot = loadStoredNotificationPreferences();
  }

  return preferencesSnapshot;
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
    notificationsSnapshot = loadStoredNotifications();
    preferencesSnapshot = loadStoredNotificationPreferences();
    listeners.forEach((current) => current());
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerNotifications(): NotificationRecord[] {
  return emptyNotifications;
}

function getServerPreferences(): NotificationPreferences {
  return serverPreferences;
}

function commitNotifications(next: NotificationRecord[]): void {
  notificationsSnapshot = next;
  saveStoredNotifications(next);
  emitChange();
}

export default function useNotificationCenter() {
  const notifications = useSyncExternalStore(
    subscribe,
    getNotifications,
    getServerNotifications,
  );
  const preferences = useSyncExternalStore(
    subscribe,
    getPreferences,
    getServerPreferences,
  );
  const isHydrated = useHasMounted();

  useEffect(() => {
    let ignore = false;
    const fetchRemote = async () => {
      try {
        const response = await API.get(endpoints.notifications.list);
        const list = Array.isArray(response.data)
          ? response.data
          : response.data?.notifications || response.data?.results;
        if (Array.isArray(list) && !ignore) {
          const mapped: NotificationRecord[] = list.map((item: Record<string, unknown>) => ({
            id: String(item.id ?? ""),
            title: String(item.title || item.subject || "Notification"),
            message: String(item.message || item.text || ""),
            createdAt: String(item.created_at || new Date().toISOString()),
            isRead: Boolean(item.read_status ?? item.is_read ?? item.read),
            isArchived: Boolean(item.is_archived ?? item.archived),
            category: "Feedback",
            isImportant: Boolean(item.is_important),
            isCritical: Boolean(item.is_critical),
          }));
          commitNotifications(mapped);
        }
      } catch {
        // keep fallback stored notifications
      }
    };

    fetchRemote();
    return () => {
      ignore = true;
    };
  }, []);

  const updateNotification = useCallback(
    (id: string, patch: Partial<Omit<NotificationRecord, "id">>) => {
      commitNotifications(
        getNotifications().map((record) =>
          record.id === id ? { ...record, ...patch } : record,
        ),
      );
    },
    [],
  );

  const markRead = useCallback((ids: string[]) => {
    const target = new Set(ids);

    commitNotifications(
      getNotifications().map((record) =>
        target.has(record.id) ? { ...record, isRead: true } : record,
      ),
    );

    ids.forEach((id) => {
      API.patch(`${endpoints.notifications.details}${id}/read/`).catch(() => {});
    });
  }, []);

  const markAllRead = useCallback(() => {
    commitNotifications(
      getNotifications().map((record) =>
        record.isArchived ? record : { ...record, isRead: true },
      ),
    );
    API.patch(endpoints.notifications.readAll).catch(() => {});
  }, []);

  const archiveNotifications = useCallback((ids: string[]) => {
    const target = new Set(ids);

    commitNotifications(
      getNotifications().map((record) =>
        target.has(record.id)
          ? { ...record, isArchived: true, isRead: true }
          : record,
      ),
    );
  }, []);

  const restoreNotifications = useCallback((ids: string[]) => {
    const target = new Set(ids);

    commitNotifications(
      getNotifications().map((record) =>
        target.has(record.id) ? { ...record, isArchived: false } : record,
      ),
    );
  }, []);

  const deleteNotifications = useCallback((ids: string[]) => {
    const target = new Set(ids);

    commitNotifications(
      getNotifications().filter((record) => !target.has(record.id)),
    );

    ids.forEach((id) => {
      API.delete(`${endpoints.notifications.delete}${id}/delete/`).catch(() => {});
    });
  }, []);

  const savePreferences = useCallback((next: NotificationPreferences) => {
    preferencesSnapshot = next;
    saveStoredNotificationPreferences(next);
    emitChange();
  }, []);

  return {
    notifications,
    preferences,
    isHydrated,
    updateNotification,
    markRead,
    markAllRead,
    archiveNotifications,
    restoreNotifications,
    deleteNotifications,
    savePreferences,
  };
}
