"use client";

import { useEffect, type ReactNode } from "react";

interface CategoryModalShellProps {
  children: ReactNode;
  labelledBy: string;
  onClose: () => void;
  closeDisabled?: boolean;
  maxWidthClass?: string;
}

export default function CategoryModalShell({
  children,
  labelledBy,
  onClose,
  closeDisabled = false,
  maxWidthClass = "max-w-md",
}: CategoryModalShellProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !closeDisabled) {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeDisabled, onClose]);

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !closeDisabled) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#0F172A]/60 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative my-auto w-full ${maxWidthClass} overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl`}>
        <button
          type="button"
          onClick={onClose}
          disabled={closeDisabled}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-slate-100 hover:text-[#475569] disabled:cursor-not-allowed disabled:opacity-50">
          <i className="fa-solid fa-xmark"></i>
        </button>

        {children}
      </div>
    </div>
  );
}
