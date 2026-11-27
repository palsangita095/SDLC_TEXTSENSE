export interface CategoryStateTableColumn {
  label: string;
  widthClass: string;
  alignRight?: boolean;
}

export const categoryStateTableColumns: CategoryStateTableColumn[] = [
  { label: "Category Name", widthClass: "w-[20%]" },
  { label: "Description", widthClass: "w-[25%]" },
  { label: "Color / Icon", widthClass: "w-[14%]" },
  { label: "Feedback Count", widthClass: "w-[12%]" },
  { label: "Status", widthClass: "w-[11%]" },
  { label: "Last Updated", widthClass: "w-[13%]" },
  { label: "Actions", widthClass: "w-[5%]", alignRight: true },
];

export interface CategorySkeletonRow {
  nameWidthClass: string;
  descriptionWidthClass: string;
}

export const categorySkeletonRows: CategorySkeletonRow[] = [
  { nameWidthClass: "w-36", descriptionWidthClass: "w-52" },
  { nameWidthClass: "w-32", descriptionWidthClass: "w-44" },
  { nameWidthClass: "w-40", descriptionWidthClass: "w-48" },
  { nameWidthClass: "w-36", descriptionWidthClass: "w-40" },
  { nameWidthClass: "w-36", descriptionWidthClass: "w-48" },
  { nameWidthClass: "w-32", descriptionWidthClass: "w-44" },
];

export const categoryStateTotal = 12;
export const emptySearchTerm = "shipp";
export const errorRequestId = "a1f9-3c2e";
