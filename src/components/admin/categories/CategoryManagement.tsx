"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import Pagination from "@/components/admin/Pagination";
import {
  CATEGORY_PAGE_SIZE,
  mapCategoryRecord,
  sortCategories,
  type CategoryFormInput,
  type CategorySort,
  type CategoryStatus,
  type FeedbackCategory,
} from "@/data/admin/categories";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import {
  clearCategoriesError,
  createCategory,
  deleteCategory,
  fetchAdminAnalytics,
  fetchCategories,
  updateCategory,
} from "@/store/slices/admin.slice";
import CategoryFilterBar from "./CategoryFilterBar";
import CategoryFormModal from "./CategoryFormModal";
import CategoryStatsCards from "./CategoryStatsCards";
import CategoryTable from "./CategoryTable";
import CategoryViewModal from "./CategoryViewModal";
import DeleteCategoryModal from "./DeleteCategoryModal";

interface RowMenuState {
  categoryId: number;
  top: number;
  left: number;
}

const menuItemClasses =
  "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-[#475569] transition hover:bg-slate-100";

export default function CategoryManagement() {
  const dispatch = useAppDispatch();
  const categoryRecords = useAppSeletor((state) => state.admin.categories);
  const isCategoriesLoading = useAppSeletor(
    (state) => state.admin.isCategoriesLoading,
  );
  const isCategorySubmitting = useAppSeletor(
    (state) => state.admin.isCategorySubmitting,
  );
  const isCategoryDeleting = useAppSeletor(
    (state) => state.admin.isCategoryDeleting,
  );
  const categoriesError = useAppSeletor(
    (state) => state.admin.categoriesError,
  );

  const [categoryAppearance, setCategoryAppearance] = useState<
    Record<number, Pick<FeedbackCategory, "icon" | "color">>
  >({});
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CategoryStatus | "all">("all");
  const [sort, setSort] = useState<CategorySort>("most-feedback");
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<FeedbackCategory | null>(null);
  const [viewCategory, setViewCategory] = useState<FeedbackCategory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FeedbackCategory | null>(null);
  const [rowMenu, setRowMenu] = useState<RowMenuState | null>(null);
  const requestedCategoriesRef = useRef(false);

  useEffect(() => {
    if (requestedCategoriesRef.current) return;
    requestedCategoriesRef.current = true;

    dispatch(fetchCategories());
  }, [dispatch]);

  const categories = useMemo(
    () =>
      categoryRecords.map((record) => {
        const category = mapCategoryRecord(record);
        const appearance = categoryAppearance[record.id];

        return appearance ? { ...category, ...appearance } : category;
      }),
    [categoryAppearance, categoryRecords],
  );

  useEffect(() => {
    if (!rowMenu) return;

    const closeMenu = () => setRowMenu(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("resize", closeMenu);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("resize", closeMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [rowMenu]);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matching = categories.filter((category) => {
      const searchableText = [
        category.name,
        category.description,
        category.status,
      ]
        .join(" ")
        .toLowerCase();

      const searchMatch = !query || searchableText.includes(query);
      const statusMatch = status === "all" || category.status === status;

      return searchMatch && statusMatch;
    });

    return sortCategories(matching, sort);
  }, [categories, search, sort, status]);

  const totalItems = filteredCategories.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / CATEGORY_PAGE_SIZE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const pageRows = filteredCategories.slice(
    (currentPage - 1) * CATEGORY_PAGE_SIZE,
    currentPage * CATEGORY_PAGE_SIZE,
  );

  const activeMenuCategory = rowMenu
    ? categories.find((category) => category.id === rowMenu.categoryId) ?? null
    : null;

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
    setSort("most-feedback");
    setPage(1);
  };

  const openCreateForm = () => {
    setEditingCategory(null);
    setViewCategory(null);
    setFormOpen(true);
  };

  const openEditForm = (category: FeedbackCategory) => {
    setViewCategory(null);
    setEditingCategory(category);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingCategory(null);
  };

  const handleSave = async (input: CategoryFormInput) => {
    try {
      if (editingCategory) {
        await dispatch(
          updateCategory({
            id: editingCategory.id,
            payload: {
              name: input.name.trim(),
              description: input.description.trim(),
              active: input.status === "Active",
            },
          }),
        ).unwrap();
        toast.success("Category updated successfully");
      } else {
        await dispatch(
          createCategory({
            name: input.name.trim(),
            description: input.description.trim(),
            active: input.status === "Active",
          }),
        ).unwrap();
        setSearch("");
        setStatus("all");
        setSort("newest");
        setPage(1);
        toast.success("Category created successfully");
      }
      dispatch(fetchAdminAnalytics());
      closeForm();
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to save category");
    }
  };

  const openRowMenu = (
    event: MouseEvent<HTMLButtonElement>,
    category: FeedbackCategory,
  ) => {
    event.stopPropagation();

    const rect = event.currentTarget.getBoundingClientRect();
    const menuWidth = 192;
    const menuHeight = 220;
    const spaceBelow = window.innerHeight - rect.bottom;
    const left = Math.max(
      8,
      Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8),
    );
    const top =
      spaceBelow >= menuHeight
        ? rect.bottom + 6
        : Math.max(8, rect.top - menuHeight - 6);

    setRowMenu({ categoryId: category.id, top, left });
  };

  const toggleStatus = async (category: FeedbackCategory) => {
    const nextActive = category.status !== "Active";
    try {
      await dispatch(
        updateCategory({
          id: category.id,
          payload: { active: nextActive },
        }),
      ).unwrap();
      setRowMenu(null);
      dispatch(fetchAdminAnalytics());
      toast.success(
        `${category.name} is now ${nextActive ? "active" : "inactive"}`,
      );
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to update category status");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      await dispatch(deleteCategory(deleteTarget.id)).unwrap();
      dispatch(fetchAdminAnalytics());
      toast.success(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);

      if (pageRows.length === 1 && currentPage > 1) {
        setPage(currentPage - 1);
      }
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to delete category");
    }
  };

  return (
    <>
      <CategoryStatsCards categories={categories} />

      <section className="overflow-hidden rounded-2xl border border-[#E2E5EC] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#111827]">
              Feedback Categories
            </h2>

            <p className="mt-1 text-sm text-[#64748B]">
              Organize feedback into consistent, easy-to-manage categories.
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#4338CA]">
            <i className="fa-solid fa-layer-group mr-2 text-[10px]"></i>
            {totalItems.toLocaleString()} of{" "}
            {categories.length.toLocaleString()} categories
          </span>
        </div>

        <CategoryFilterBar
          search={search}
          status={status}
          sort={sort}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          onSortChange={(value) => {
            setSort(value);
            setPage(1);
          }}
          onReset={resetFilters}
          onAdd={openCreateForm}
        />

        {totalItems === 0 ? (
          <div className="p-5">
            <div className="rounded-2xl border border-dashed border-[#E2E5EC] bg-[#FAFBFF] px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-[#94A3B8] shadow-sm">
                <i className="fa-solid fa-layer-group"></i>
              </div>

              <h3 className="mt-4 text-sm font-bold text-[#111827]">
                {categories.length === 0
                  ? "No categories yet"
                  : "No categories match your filters"}
              </h3>

              <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
                {categories.length === 0
                  ? "Create your first category to start organizing customer feedback."
                  : "Try a different search term, status, or sort order to see more categories."}
              </p>

              <button
                type="button"
                onClick={categories.length === 0 ? openCreateForm : resetFilters}
                className="mt-4 inline-flex items-center rounded-xl bg-[#4338CA] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3730A3]">
                <i
                  className={`mr-2 ${
                    categories.length === 0
                      ? "fa-solid fa-plus"
                      : "fa-solid fa-rotate-left"
                  }`}></i>
                {categories.length === 0 ? "Add Category" : "Reset Filters"}
              </button>
            </div>
          </div>
        ) : (
          <>
            <CategoryTable
              rows={pageRows}
              activeMenuId={rowMenu?.categoryId ?? null}
              onOpenMenu={openRowMenu}
            />

            <Pagination
              page={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={CATEGORY_PAGE_SIZE}
              onPageChange={setPage}
              itemLabel="categories"
              singularItemLabel="category"
              accent="indigo"
            />
          </>
        )}
      </section>

      {rowMenu &&
        activeMenuCategory &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[998]"
              onClick={() => setRowMenu(null)}
              aria-hidden="true"></div>

            <div
              role="menu"
              aria-label={`Actions for ${activeMenuCategory.name}`}
              style={{ top: rowMenu.top, left: rowMenu.left }}
              className="fixed z-[999] w-48 rounded-xl border border-[#E2E5EC] bg-white p-1.5 shadow-xl">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setViewCategory(activeMenuCategory);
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
                  openEditForm(activeMenuCategory);
                }}
                className={menuItemClasses}>
                <i className="fa-solid fa-pen mr-2.5 w-4 text-center text-[#94A3B8]"></i>
                Edit Category
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => toggleStatus(activeMenuCategory)}
                className={menuItemClasses}>
                <i
                  className={`mr-2.5 w-4 text-center text-[#94A3B8] ${
                    activeMenuCategory.status === "Active"
                      ? "fa-solid fa-toggle-on"
                      : "fa-solid fa-toggle-off"
                  }`}></i>
                {activeMenuCategory.status === "Active"
                  ? "Deactivate"
                  : "Activate"}
              </button>

              <div className="my-1 border-t border-[#EEF1F6]"></div>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setDeleteTarget(activeMenuCategory);
                  setRowMenu(null);
                }}
                className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50">
                <i className="fa-solid fa-trash-can mr-2.5 w-4 text-center"></i>
                Delete Category
              </button>
            </div>
          </>,
          document.body,
        )}

      {formOpen && (
        <CategoryFormModal
          key={editingCategory?.id ?? "new"}
          category={editingCategory}
          categories={categories}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}

      {viewCategory && (
        <CategoryViewModal
          category={viewCategory}
          onClose={() => setViewCategory(null)}
          onEdit={openEditForm}
        />
      )}

      {deleteTarget && (
        <DeleteCategoryModal
          category={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
}
