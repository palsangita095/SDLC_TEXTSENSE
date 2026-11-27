import {
  contentCategoryOptions,
  contentStatusOptions,
  contentTypeOptions,
  initialContentRecords,
} from "@/data/admin/contentManagement";
import type { ContentRecord } from "@/type/type/contentManagement.type";

export const CONTENT_STORAGE_KEY = "textsense-content-v1";

function cloneSeed(): ContentRecord[] {
  return initialContentRecords.map((record) => ({ ...record }));
}

function isContentRecord(value: unknown): value is ContentRecord {
  if (!value || typeof value !== "object") return false;

  const record = value as Partial<ContentRecord>;

  return (
    typeof record.id === "number" &&
    typeof record.title === "string" &&
    typeof record.subtitle === "string" &&
    typeof record.type === "string" &&
    contentTypeOptions.includes(record.type as ContentRecord["type"]) &&
    typeof record.category === "string" &&
    contentCategoryOptions.includes(
      record.category as ContentRecord["category"],
    ) &&
    typeof record.author === "string" &&
    typeof record.status === "string" &&
    contentStatusOptions.includes(record.status as ContentRecord["status"]) &&
    typeof record.lastUpdated === "string" &&
    (record.publishDate === null || typeof record.publishDate === "string") &&
    typeof record.content === "string"
  );
}

export function loadContentRecords(): ContentRecord[] {
  if (typeof window === "undefined") return cloneSeed();

  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);

    if (raw === null) return cloneSeed();

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) return cloneSeed();
    if (parsed.length === 0) return [];

    const records = parsed.filter(isContentRecord);

    return records.length > 0 ? records : cloneSeed();
  } catch {
    return cloneSeed();
  }
}

export function saveContentRecords(records: ContentRecord[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(records));
  } catch {
    return;
  }
}
