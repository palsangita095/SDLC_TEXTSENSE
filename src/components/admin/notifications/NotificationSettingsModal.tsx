"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { NotificationPreferences } from "@/type/type/notification.type";

interface NotificationSettingsModalProps {
  preferences: NotificationPreferences;
  onClose: () => void;
  onSave: (preferences: NotificationPreferences) => void;
}

interface PreferenceOption {
  key: keyof NotificationPreferences;
  label: string;
  description: string;
  icon: string;
  iconClasses: string;
}

const preferenceOptions: PreferenceOption[] = [
  {
    key: "email",
    label: "Email notifications",
    description: "Send a daily summary to your inbox.",
    icon: "fa-regular fa-envelope",
    iconClasses: "bg-[#EAF0FF] text-[#2563EB]",
  },
  {
    key: "push",
    label: "Push notifications",
    description: "Show desktop alerts for new activity.",
    icon: "fa-regular fa-bell",
    iconClasses: "bg-[#EFEDFF] text-[#4338CA]",
  },
  {
    key: "critical",
    label: "Critical alerts",
    description: "Always surface high-priority sentiment spikes.",
    icon: "fa-solid fa-triangle-exclamation",
    iconClasses: "bg-[#FEF2F2] text-[#DC2626]",
  },
  {
    key: "digest",
    label: "Weekly digest",
    description: "Receive a Monday digest of feedback trends.",
    icon: "fa-regular fa-calendar-check",
    iconClasses: "bg-[#ECFDF3] text-[#16A34A]",
  },
];

interface ToggleProps {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}

function Toggle({ checked, label, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-[#4338CA]" : "bg-slate-200"
      }`}>
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${
          checked ? "left-[22px]" : "left-0.5"
        }`}></span>
    </button>
  );
}

export default function NotificationSettingsModal({
  preferences,
  onClose,
  onSave,
}: NotificationSettingsModalProps) {
  const [draft, setDraft] = useState<NotificationPreferences>(preferences);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-settings-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEDFF] text-[#4338CA]">
              <i className="fa-solid fa-gear"></i>
            </div>

            <div>
              <h2
                id="notification-settings-title"
                className="text-lg font-bold text-[#111827]">
                Notification Settings
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Choose how TEXTSENSE keeps you informed.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notification settings"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="px-5 py-5 sm:px-6">
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
            {preferenceOptions.map((option) => (
              <div
                key={option.key}
                className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm ${option.iconClasses}`}>
                    <i className={option.icon}></i>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111827]">
                      {option.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      {option.description}
                    </p>
                  </div>
                </div>

                <Toggle
                  checked={draft[option.key]}
                  label={option.label}
                  onChange={(checked) =>
                    setDraft((current) => ({
                      ...current,
                      [option.key]: checked,
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <p className="mt-3 text-[11px] text-slate-400">
            <i className="fa-solid fa-laptop mr-1.5"></i>
            Preferences are stored securely on this device.
          </p>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onSave(draft)}
            className="flex items-center justify-center rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3]">
            <i className="fa-solid fa-check mr-2"></i>
            Save Preferences
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
