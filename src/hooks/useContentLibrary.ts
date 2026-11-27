"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import {
  initialContentRecords,
  slugifyContentTitle,
  todayIsoDate,
} from "@/data/admin/contentManagement";
import { loadContentRecords, saveContentRecords } from "@/lib/contentStorage";
import type {
  ContentFormInput,
  ContentRecord,
  ContentStatus,
} from "@/type/type/contentManagement.type";

let contentSnapshot: ContentRecord[] | null = null;
const listeners = new Set<() => void>();

function getContentRecords(): ContentRecord[] {
  if (contentSnapshot === null) {
    contentSnapshot = loadContentRecords();
  }

  return contentSnapshot;
}

function getServerContentRecords(): ContentRecord[] {
  return initialContentRecords;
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
    contentSnapshot = loadContentRecords();
    listeners.forEach((current) => current());
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function commitRecords(next: ContentRecord[]): void {
  contentSnapshot = next;
  saveContentRecords(next);
  emitChange();
}

function resolvePublishDate(
  status: ContentStatus,
  requestedDate: string,
  existingDate: string | null,
): string | null {
  if (status === "Draft" || status === "Archived") return null;

  if (requestedDate.trim()) return requestedDate;

  if (existingDate) return existingDate;

  return status === "Published" ? todayIsoDate() : null;
}

function buildRecord(
  id: number,
  input: ContentFormInput,
  existing?: ContentRecord,
): ContentRecord {
  return {
    id,
    title: input.title.trim(),
    subtitle: input.subtitle.trim(),
    type: input.type,
    category: input.category,
    author: input.author.trim(),
    authorAvatar: existing?.authorAvatar,
    authorInitials: existing?.authorInitials,
    authorAvatarBg: existing?.authorAvatarBg,
    authorAvatarColor: existing?.authorAvatarColor,
    status: input.status,
    lastUpdated: new Date().toISOString(),
    publishDate: resolvePublishDate(
      input.status,
      input.publishDate,
      existing?.publishDate ?? null,
    ),
    content: input.content.trim(),
    needsReview:
      input.status === "Draft" ? (existing?.needsReview ?? false) : false,
    slug:
      input.slug?.trim() ||
      existing?.slug ||
      slugifyContentTitle(input.title),
    tags: input.tags ?? existing?.tags,
    coverImage: input.coverImage ?? existing?.coverImage,
    publishTime: input.publishTime ?? existing?.publishTime,
    scheduledPublishing:
      input.scheduledPublishing ?? existing?.scheduledPublishing ?? false,
    featured: input.featured ?? existing?.featured ?? false,
    displayOnWebsite:
      input.displayOnWebsite ?? existing?.displayOnWebsite ?? true,
    seoTitle: input.seoTitle ?? existing?.seoTitle,
    metaDescription: input.metaDescription ?? existing?.metaDescription,
    focusKeyword: input.focusKeyword ?? existing?.focusKeyword,
    contentHtml: input.contentHtml ?? existing?.contentHtml,
  };
}

export default function useContentLibrary() {
  const records = useSyncExternalStore(
    subscribe,
    getContentRecords,
    getServerContentRecords,
  );

  useEffect(() => {
    let ignore = false;
    const fetchRemoteArticles = async () => {
      try {
        const response = await API.get(endpoints.content.articles);
        const data = response.data;
        const list = Array.isArray(data)
          ? data
          : data?.results || data?.articles;
        if (Array.isArray(list) && list.length > 0 && !ignore) {
          const mapped: ContentRecord[] = list.map((item: any, idx: number) => ({
            id: item.id || idx + 1,
            title: item.title || "Article",
            subtitle: item.meta_title || "",
            type: "Article",
            category: "AI & Analytics",
            author: "Team",
            status: item.status === "PUBLISHED" ? "Published" : "Draft",
            lastUpdated: item.updated_at || new Date().toISOString(),
            publishDate: item.created_at || null,
            content: item.content || "",
            needsReview: false,
            slug: item.slug || slugifyContentTitle(item.title || "Article"),
            displayOnWebsite: true,
          }));
          commitRecords(mapped);
        }
      } catch {
        // keep fallback
      }
    };
    fetchRemoteArticles();
    return () => {
      ignore = true;
    };
  }, []);

  const createRecord = useCallback((input: ContentFormInput): number => {
    const current = getContentRecords();
    const nextId =
      current.reduce((max, record) => Math.max(max, record.id), 0) + 1;

    commitRecords([buildRecord(nextId, input), ...current]);

    API.post(endpoints.content.articles, {
      title: input.title.trim(),
      content: input.content.trim(),
      meta_title: input.seoTitle || input.title.trim(),
      meta_description: input.metaDescription || "",
      status: input.status === "Published" ? "PUBLISHED" : "DRAFT",
    }).catch(() => {});

    return nextId;
  }, []);

  const updateRecord = useCallback((id: number, input: ContentFormInput) => {
    const record = getContentRecords().find((r) => r.id === id);
    commitRecords(
      getContentRecords().map((r) =>
        r.id === id ? buildRecord(id, input, r) : r,
      ),
    );

    const slug = record?.slug || slugifyContentTitle(input.title);
    API.patch(`${endpoints.content.articles}${encodeURIComponent(slug)}/`, {
      title: input.title.trim(),
      content: input.content.trim(),
      status: input.status === "Published" ? "PUBLISHED" : "DRAFT",
    }).catch(() => {});
  }, []);

  const updateStatuses = useCallback((ids: number[], status: ContentStatus) => {
    const target = new Set(ids);
    const updatedAt = new Date().toISOString();

    commitRecords(
      getContentRecords().map((record) => {
        if (!target.has(record.id)) return record;

        return {
          ...record,
          status,
          lastUpdated: updatedAt,
          publishDate: resolvePublishDate(
            status,
            "",
            record.publishDate,
          ),
          needsReview: status === "Draft" ? (record.needsReview ?? false) : false,
        };
      }),
    );

    ids.forEach((id) => {
      const record = getContentRecords().find((r) => r.id === id);
      if (record?.slug) {
        API.patch(
          `${endpoints.content.articles}${encodeURIComponent(record.slug)}/`,
          {
            status: status === "Published" ? "PUBLISHED" : "DRAFT",
          },
        ).catch(() => {});
      }
    });
  }, []);

  const deleteRecords = useCallback((ids: number[]) => {
    const target = new Set(ids);
    const deletingList = getContentRecords().filter((r) => target.has(r.id));

    commitRecords(
      getContentRecords().filter((record) => !target.has(record.id)),
    );

    deletingList.forEach((record) => {
      if (record.slug) {
        API.delete(
          `${endpoints.content.articles}${encodeURIComponent(record.slug)}/`,
        ).catch(() => {});
      }
    });
  }, []);

  return {
    records,
    createRecord,
    updateRecord,
    updateStatuses,
    deleteRecords,
  };
}
