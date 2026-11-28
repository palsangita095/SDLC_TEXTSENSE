"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { NotificationSettings } from "./notificationsData";

interface NotificationSettingsModalProps {
  settings: NotificationSettings;
  onClose: () => void;
  onSave: (settings: NotificationSettings) => void;
}

const preferenceOptions: Array<{
  key: keyof NotificationSettings;
  id: string;
  title: string;
  description: string;
}> = [
  {
    key: "feedbackAlerts",
    id: "feedbackAlertsToggle",
    title: "Feedback Alerts",
    description: "Get notified about new customer feedback",
  },
  {
    key: "aiInsights",
    id: "aiInsightsToggle",
    title: "AI Insights",
    description: "Receive AI analysis and sentiment alerts",
  },
  {
    key: "accountUpdates",
    id: "accountUpdatesToggle",
    title: "Account Updates",
    description: "Receive account and report notifications",
  },
];

export default function NotificationSettingsModal({
  settings,
  onClose,
  onSave,
}: NotificationSettingsModalProps) {
  const [draft, setDraft] = useState<NotificationSettings>(settings);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id="notificationSettingsModal"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notificationSettingsTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3
              id="notificationSettingsTitle"
              className="text-lg font-bold text-slate-900">
              Notification Settings
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Manage your notification preferences
            </p>
          </div>

          <button
            type="button"
            id="closeNotificationSettings"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200">
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="space-y-4">
          {preferenceOptions.map((option) => (
            <label
              key={option.key}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 p-4">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {option.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {option.description}
                </p>
              </div>

              <input
                type="checkbox"
                id={option.id}
                checked={draft[option.key]}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    [option.key]: event.target.checked,
                  }))
                }
                className="h-4 w-4 accent-indigo-600"
              />
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            id="saveNotificationSettings"
            onClick={() => onSave(draft)}
            className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700">
            Save Settings
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
