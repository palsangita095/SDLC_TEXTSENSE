"use client";

import type { ReactNode } from "react";

interface InitialAvatarProps {
  name?: string | null;
  sizeClass?: string;
  textClass?: string;
  className?: string;
  title?: string;
}

const avatarPalettes = [
  "bg-indigo-600 text-white",
  "bg-blue-600 text-white",
  "bg-violet-600 text-white",
  "bg-emerald-600 text-white",
  "bg-sky-600 text-white",
  "bg-amber-600 text-white",
];

export function getDisplayInitial(name?: string | null, fallback = "U"): string {
  const trimmed = (name ?? "").trim();
  if (!trimmed) return fallback;
  const firstAlphaNum = trimmed.match(/[A-Za-z0-9]/);
  return (firstAlphaNum?.[0] ?? trimmed.charAt(0)).toUpperCase();
}

function getPaletteClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return avatarPalettes[hash % avatarPalettes.length];
}

export default function InitialAvatar({
  name,
  sizeClass = "h-10 w-10",
  textClass = "text-sm",
  className = "",
  title,
}: InitialAvatarProps) {
  const label = (name ?? "").trim() || "User";
  const initial = getDisplayInitial(label, "U");
  const palette = getPaletteClass(label);

  return (
    <span
      role="img"
      aria-label={title ?? label}
      title={title ?? label}
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-bold uppercase shadow-xs ring-2 ring-white/80 ${sizeClass} ${textClass} ${palette} ${className}`}
    >
      {initial}
    </span>
  );
}

export function AvatarWithLabel({
  name,
  subtitle,
  children,
}: {
  name: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <InitialAvatar name={name} />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-800">{name}</p>
        {subtitle && (
          <p className="truncate text-xs text-slate-500">{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  );
}
