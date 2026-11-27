"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
} from "react";
import { toast } from "sonner";
import {
  CONTENT_PAGE_SIZE,
  getContentStats,
  sortContentRecords,
} from "@/data/admin/contentManagement";
import useContentLibrary from "@/hooks/useContentLibrary";
import type {
  ContentCategory,
  ContentFormInput,
  ContentRecord,
  ContentSort,
  ContentStatus,
  ContentType,
} from "@/type/type/contentManagement.type";
import ContentBulkActions from "./ContentBulkActions";
import ContentConfirmModal from "./ContentConfirmModal";
import ContentFilters from "./ContentFilters";
import ContentFormModal from "./ContentFormModal";
import ContentPageIntro from "./ContentPageIntro";
import ContentStatsCards from "./ContentStatsCards";
import ContentTable from "./ContentTable";
import ContentTableFooter from "./ContentTableFooter";
import ContentViewModal from "./ContentViewModal";
import DeleteContentModal from "./DeleteContentModal";

interface RowMenuState {
  recordId: number;
  top: number;
  left: number;
}

type BulkAction = "publish" | "archive" | "delete" | null;

const menuItemClasses =
  "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-[#475569] transition hover:bg-slate-100";

export default function ContentManagement() {
  const router = useRouter();
  const { records, createRecord, updateRecord, updateStatuses, deleteRecords } =
    useContentLibrary();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<ContentType | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ContentStatus | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<
    ContentCategory | "all"
  >("all");
  const [authorFilter, setAuthorFilter] = useState("all");
  const [sort, setSort] = useState<ContentSort>("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(CONTENT_PAGE_SIZE);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ContentRecord | null>(null);
  const [viewRecord, setViewRecord] = useState<ContentRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContentRecord | null>(null);
  const [rowMenu, setRowMenu] = useState<RowMenuState | null>(null);
  const [bulkAction, setBulkAction] = useState<BulkAction>(null);

  useEffect(() => {
    if (!rowMenu) return;

    const closeMenu = () => setRowMenu(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("scroll", closeMenu, true);
    window.addEventListener("resize", closeMenu);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", closeMenu, true);
      window.removeEventListener("resize", closeMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [rowMenu]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matching = records.filter((record) => {
      const searchableText = [
        record.title,
        record.subtitle,
        record.content,
        record.author,
        record.category,
        record.type,
        record.status,
      ]
        .join(" ")
        .toLowerCase();

      const searchMatch = !query || searchableText.includes(query);
      const typeMatch = typeFilter === "all" || record.type === typeFilter;
      const statusMatch =
        statusFilter === "all" || record.status === statusFilter;
      const categoryMatch =
        categoryFilter === "all" || record.category === categoryFilter;
      const authorMatch =
        authorFilter === "all" || record.author === authorFilter;

      return (
        searchMatch &&
        typeMatch &&
        statusMatch &&
        categoryMatch &&
        authorMatch
      );
    });

    return sortContentRecords(matching, sort);
  }, [
    authorFilter,
    categoryFilter,
    records,
    search,
    sort,
    statusFilter,
    typeFilter,
  ]);

  const stats = useMemo(() => getContentStats(records), [records]);

  const totalItems = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const pageRows = filteredRecords.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const activeMenuRecord = rowMenu
    ? records.find((record) => record.id === rowMenu.recordId) ?? null
    : null;

  const clearSelection = () => setSelectedIds([]);

  const resetView = () => {
    setPage(1);
    setSelectedIds([]);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    resetView();
  };

  const handleTypeChange = (value: ContentType | "all") => {
    setTypeFilter(value);
    resetView();
  };

  const handleStatusChange = (value: ContentStatus | "all") => {
    setStatusFilter(value);
    resetView();
  };

  const handleCategoryChange = (value: ContentCategory | "all") => {
    setCategoryFilter(value);
    resetView();
  };

  const handleAuthorChange = (value: string) => {
    setAuthorFilter(value);
    resetView();
  };

  const handleSortChange = (value: ContentSort) => {
    setSort(value);
    resetView();
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setStatusFilter("all");
    setCategoryFilter("all");
    setAuthorFilter("all");
    setSort("newest");
    setPage(1);
    setSelectedIds([]);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  const openCreateForm = () => {
    router.push("/admin/articles/create");
  };

  const openEditForm = (record: ContentRecord) => {
    setViewRecord(null);
    setEditingRecord(record);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingRecord(null);
  };

  const handleSave = (input: ContentFormInput) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, input);
      toast.success("Content updated successfully");
    } else {
      createRecord(input);
      setSearch("");
      setTypeFilter("all");
      setStatusFilter("all");
      setCategoryFilter("all");
      setAuthorFilter("all");
      setSort("newest");
      setPage(1);
      setSelectedIds([]);
      toast.success("Content created successfully");
    }

    closeForm();
  };

  const handleToggleRow = (id: number) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((selectedId) => selectedId !== id)
        : [...previous, id],
    );
  };

  const handleToggleAll = () => {
    const pageIds = pageRows.map((record) => record.id);
    const allPageSelected =
      pageIds.length > 0 &&
      pageIds.every((id) => selectedIds.includes(id));

    if (allPageSelected) {
      setSelectedIds((previous) =>
        previous.filter((id) => !pageIds.includes(id)),
      );
      return;
    }

    setSelectedIds((previous) =>
      Array.from(new Set([...previous, ...pageIds])),
    );
  };

  const openRowMenu = (
    event: MouseEvent<HTMLButtonElement>,
    record: ContentRecord,
  ) => {
    event.stopPropagation();

    const rect = event.currentTarget.getBoundingClientRect();
    const menuWidth = 208;
    const menuHeight = 260;
    const spaceBelow = window.innerHeight - rect.bottom;
    const left = Math.max(
      8,
      Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8),
    );
    const top =
      spaceBelow >= menuHeight
        ? rect.bottom + 6
        : Math.max(8, rect.top - menuHeight - 6);

    setRowMenu({ recordId: record.id, top, left });
  };

  const publishRecord = (record: ContentRecord) => {
    updateStatuses([record.id], "Published");
    setRowMenu(null);
    toast.success(`"${record.title}" published`);
  };

  const toggleArchive = (record: ContentRecord) => {
    const isArchived = record.status === "Archived";

    updateStatuses([record.id], isArchived ? "Draft" : "Archived");
    setRowMenu(null);
    toast.success(
      isArchived
        ? `"${record.title}" moved to drafts`
        : `"${record.title}" archived`,
    );
  };

  const requestDelete = (record: ContentRecord) => {
    setDeleteTarget(record);
    setRowMenu(null);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    deleteRecords([deleteTarget.id]);
    setSelectedIds((previous) =>
      previous.filter((id) => id !== deleteTarget.id),
    );
    toast.success(`"${deleteTarget.title}" deleted`);
    setDeleteTarget(null);
  };

  const requestBulkAction = (action: Exclude<BulkAction, null>) => {
    if (selectedIds.length === 0) return;

    setBulkAction(action);
  };

  const confirmBulkAction = () => {
    if (!bulkAction) return;

    const ids = [...selectedIds];
    const count = ids.length;

    if (bulkAction === "publish") {
      updateStatuses(ids, "Published");
      toast.success(
        `${count} ${count === 1 ? "item" : "items"} published`,
      );
    } else if (bulkAction === "archive") {
      updateStatuses(ids, "Archived");
      toast.success(
        `${count} ${count === 1 ? "item" : "items"} archived`,
      );
    } else {
      deleteRecords(ids);
      toast.success(`${count} ${count === 1 ? "item" : "items"} deleted`);
    }

    setSelectedIds([]);
    setBulkAction(null);
  };

  const bulkCount = selectedIds.length;

  const bulkConfig =
    bulkAction === "publish"
      ? {
          title: `Publish ${bulkCount} ${bulkCount === 1 ? "item" : "items"}?`,
          description:
            "Selected content will become visible to your audience.",
          confirmLabel: "Publish",
          icon: "fa-solid fa-upload",
          tone: "primary" as const,
        }
      : bulkAction === "archive"
        ? {
            title: `Archive ${bulkCount} ${bulkCount === 1 ? "item" : "items"}?`,
            description:
              "Archived content is removed from active views but stays available in the library.",
            confirmLabel: "Archive",
            icon: "fa-solid fa-box-archive",
            tone: "primary" as const,
          }
        : {
            title: `Delete ${bulkCount} ${bulkCount === 1 ? "item" : "items"}?`,
            description:
              "This permanently removes the selected content from the library and cannot be undone.",
            confirmLabel: "Delete Content",
            icon: "fa-solid fa-triangle-exclamation",
            tone: "danger" as const,
          };

  return (
    <>
      <ContentPageIntro onAdd={openCreateForm} />

      <ContentStatsCards stats={stats} />

      <section className="overflow-hidden rounded-2xl border border-[#E2E5EC] bg-white shadow-sm">
        <ContentFilters
          search={search}
          type={typeFilter}
          status={statusFilter}
          category={categoryFilter}
          author={authorFilter}
          sort={sort}
          onSearchChange={handleSearchChange}
          onTypeChange={handleTypeChange}
          onStatusChange={handleStatusChange}
          onCategoryChange={handleCategoryChange}
          onAuthorChange={handleAuthorChange}
          onSortChange={handleSortChange}
          onReset={resetFilters}
        />

        {selectedIds.length > 0 && (
          <ContentBulkActions
            selectedCount={selectedIds.length}
            onPublish={() => requestBulkAction("publish")}
            onArchive={() => requestBulkAction("archive")}
            onDelete={() => requestBulkAction("delete")}
            onClear={clearSelection}
          />
        )}

        {totalItems === 0 ? (
          <div className="p-5">
            <div className="rounded-2xl border border-dashed border-[#E2E5EC] bg-[#FAFBFF] px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-[#94A3B8] shadow-sm">
                <i className="fa-regular fa-file-lines"></i>
              </div>

              <h3 className="mt-4 text-sm font-bold text-[#111827]">
                {records.length === 0
                  ? "No content yet"
                  : "No content matches your filters"}
              </h3>

              <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
                {records.length === 0
                  ? "Create your first article, help guide, FAQ, or announcement to start building the content library."
                  : "Try a different search term or reset the filters to see more content."}
              </p>

              <button
                type="button"
                onClick={records.length === 0 ? openCreateForm : resetFilters}
                className="mt-4 inline-flex items-center rounded-xl bg-[#4338CA] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3730A3]">
                <i
                  className={`mr-2 ${
                    records.length === 0
                      ? "fa-solid fa-plus"
                      : "fa-solid fa-rotate-left"
                  }`}></i>
                {records.length === 0 ? "Create Content" : "Reset Filters"}
              </button>
            </div>
          </div>
        ) : (
          <>
            <ContentTable
              rows={pageRows}
              selectedIds={selectedIds}
              activeMenuId={rowMenu?.recordId ?? null}
              onToggleRow={handleToggleRow}
              onToggleAll={handleToggleAll}
              onOpenMenu={openRowMenu}
            />

            <ContentTableFooter
              page={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </>
        )}
      </section>

      {rowMenu && activeMenuRecord && (
        <>
          <div
            className="fixed inset-0 z-[55]"
            onClick={() => setRowMenu(null)}
            aria-hidden="true"></div>

          <div
            role="menu"
            aria-label={`Actions for ${activeMenuRecord.title}`}
            style={{ top: rowMenu.top, left: rowMenu.left }}
            className="fixed z-[60] w-52 rounded-xl border border-[#E2E5EC] bg-white p-1.5 shadow-xl">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setViewRecord(activeMenuRecord);
                setRowMenu(null);
              }}
              className={menuItemClasses}>
              <i className="fa-regular fa-eye mr-2.5 w-4 text-center text-[#94A3B8]"></i>
              View Details
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setRowMenu(null);
                openEditForm(activeMenuRecord);
              }}
              className={menuItemClasses}>
              <i className="fa-solid fa-pen mr-2.5 w-4 text-center text-[#94A3B8]"></i>
              Edit Content
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => publishRecord(activeMenuRecord)}
              className={menuItemClasses}>
              <i className="fa-solid fa-upload mr-2.5 w-4 text-center text-[#94A3B8]"></i>
              Publish
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => toggleArchive(activeMenuRecord)}
              className={menuItemClasses}>
              <i
                className={`mr-2.5 w-4 text-center text-[#94A3B8] ${
                  activeMenuRecord.status === "Archived"
                    ? "fa-solid fa-rotate-left"
                    : "fa-solid fa-box-archive"
                }`}></i>
              {activeMenuRecord.status === "Archived"
                ? "Restore to Draft"
                : "Archive"}
            </button>

            <div className="my-1 border-t border-[#EEF1F6]"></div>

            <button
              type="button"
              role="menuitem"
              onClick={() => requestDelete(activeMenuRecord)}
              className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50">
              <i className="fa-solid fa-trash-can mr-2.5 w-4 text-center"></i>
              Delete Content
            </button>
          </div>
        </>
      )}

      {formOpen && (
        <ContentFormModal
          key={editingRecord?.id ?? "new"}
          record={editingRecord}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}

      {viewRecord && (
        <ContentViewModal
          record={viewRecord}
          onClose={() => setViewRecord(null)}
          onEdit={openEditForm}
        />
      )}

      {deleteTarget && (
        <DeleteContentModal
          record={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}

      {bulkAction && (
        <ContentConfirmModal
          title={bulkConfig.title}
          description={bulkConfig.description}
          confirmLabel={bulkConfig.confirmLabel}
          icon={bulkConfig.icon}
          tone={bulkConfig.tone}
          onClose={() => setBulkAction(null)}
          onConfirm={confirmBulkAction}
        />
      )}
    </>
  );
}
