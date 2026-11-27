"use client";

import { useEffect } from "react";
import InitialAvatar from "@/components/common/InitialAvatar";
import { useDashboard } from "./dashboard-context";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ProfileModal({ open, onClose }: ProfileModalProps) {
  const { profile, summary, logout } = useDashboard();

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="ui-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dashboard-profile-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="ui-modal-panel max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3
            id="dashboard-profile-title"
            className="text-lg font-bold text-slate-900">
            Profile
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Close profile">
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="flex items-center border-b border-slate-100 py-5">
          <InitialAvatar
            name={profile.name}
            sizeClass="h-16 w-16"
            textClass="text-2xl"
            title={profile.name}
          />

          <div className="ml-4 min-w-0">
            <p className="truncate text-base font-bold text-slate-900">
              {profile.name}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {profile.role === "REACT_USER" ? "User" : profile.role}
            </p>
            {profile.email && (
              <p className="mt-1 truncate text-xs text-slate-500">
                {profile.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 py-5">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Username
            </p>
            <p className="mt-2 truncate text-sm font-bold text-slate-800">
              {profile.username || profile.name}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Status
            </p>
            <p className="mt-2 text-sm font-bold text-emerald-600">Active</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Feedback Submitted
            </p>
            <p className="mt-2 text-sm font-bold text-slate-800">
              {summary.total_feedback}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Reviewed
            </p>
            <p className="mt-2 text-sm font-bold text-slate-800">
              {summary.reviewed_feedback}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 cursor-pointer rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              void logout();
            }}
            className="flex-1 cursor-pointer rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700">
            <i className="fa-solid fa-right-from-bracket mr-2" aria-hidden="true"></i>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
