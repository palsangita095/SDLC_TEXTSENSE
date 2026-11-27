"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent } from "react";
import {
  contentStatusStyles,
  contentTypeStyles,
  formatContentDate,
  getAuthorDisplay,
} from "@/data/admin/contentManagement";
import type { ContentRecord } from "@/type/type/contentManagement.type";

interface ContentTableProps {
  rows: ContentRecord[];
  selectedIds: number[];
  activeMenuId: number | null;
  onToggleRow: (id: number) => void;
  onToggleAll: () => void;
  onOpenMenu: (
    event: MouseEvent<HTMLButtonElement>,
    record: ContentRecord,
  ) => void;
}

const headerCellClasses =
  "whitespace-nowrap px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]";

export default function ContentTable({
  rows,
  selectedIds,
  activeMenuId,
  onToggleRow,
  onToggleAll,
  onOpenMenu,
}: ContentTableProps) {
  const selectAllRef = useRef<HTMLInputElement>(null);

  const pageIds = rows.map((record) => record.id);
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
  const somePageSelected = pageIds.some((id) => selectedIds.includes(id));

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate =
        somePageSelected && !allPageSelected;
    }
  }, [allPageSelected, somePageSelected]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1000px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#E2E5EC] bg-[#F8FAFC]">
            <th className="w-12 px-5 py-4">
              <input
                ref={selectAllRef}
                type="checkbox"
                checked={allPageSelected}
                onChange={onToggleAll}
                aria-label="Select all content on this page"
                className="h-4 w-4 cursor-pointer rounded border-[#CBD5E1] accent-[#4338CA]"
              />
            </th>

            <th className={`${headerCellClasses} min-w-[260px]`}>Content</th>
            <th className={`${headerCellClasses} w-[120px]`}>Type</th>
            <th className={`${headerCellClasses} w-[140px]`}>Category</th>
            <th className={`${headerCellClasses} w-[170px]`}>Author</th>
            <th className={`${headerCellClasses} w-[110px]`}>Status</th>
            <th className={`${headerCellClasses} w-[140px]`}>Last Updated</th>
            <th className={`${headerCellClasses} w-[140px]`}>Publish Date</th>
            <th className={`${headerCellClasses} w-16 text-right`}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((record) => {
            const typeStyle = contentTypeStyles[record.type];
            const statusStyle = contentStatusStyles[record.status];
            const author = getAuthorDisplay(record);
            const isSelected = selectedIds.includes(record.id);

            return (
              <tr
                key={record.id}
                className="border-b border-[#EEF1F6] bg-white transition last:border-b-0 hover:bg-[#FAFBFF]">
                <td className="px-5 py-4">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleRow(record.id)}
                    aria-label={`Select ${record.title}`}
                    className="h-4 w-4 cursor-pointer rounded border-[#CBD5E1] accent-[#4338CA]"
                  />
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-start">
                    <span
                      aria-hidden="true"
                      className={`mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EEF1F6] bg-[#F8FAFC] text-sm ${typeStyle.iconText}`}>
                      <i className={typeStyle.icon}></i>
                    </span>

                    <div className="min-w-0">
                      <p className="max-w-[280px] truncate text-sm font-bold text-[#111827]">
                        {record.title}
                      </p>
                      <p className="mt-0.5 max-w-[280px] truncate text-[11px] text-[#94A3B8]">
                        {record.subtitle}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span
                    className={`text-xs font-semibold ${typeStyle.labelText}`}>
                    {record.type}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span className="inline-flex items-center rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
                    {record.category}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <div className="flex items-center">
                    {author.avatar ? (
                      <Image
                        src={author.avatar}
                        alt={record.author}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${author.avatarBg} ${author.avatarColor}`}>
                        {author.initials}
                      </span>
                    )}

                    <span className="ml-2.5 text-sm text-[#475569]">
                      {record.author}
                    </span>
                  </div>
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span
                    className={`text-xs font-semibold ${statusStyle.text}`}>
                    {record.status}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#64748B]">
                  {formatContentDate(record.lastUpdated)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#64748B]">
                  {formatContentDate(record.publishDate)}
                </td>

                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={(event) => onOpenMenu(event, record)}
                    aria-label={`Open actions for ${record.title}`}
                    aria-haspopup="menu"
                    aria-expanded={activeMenuId === record.id}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border text-[#64748B] transition hover:border-[#C7D2FE] hover:bg-indigo-50 hover:text-[#4338CA] ${
                      activeMenuId === record.id
                        ? "border-[#C7D2FE] bg-indigo-50 text-[#4338CA]"
                        : "border-transparent"
                    }`}>
                    <i className="fa-solid fa-ellipsis"></i>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
