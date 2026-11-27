import { categoryStateTableColumns } from "@/data/admin/categoryStates";

export default function CategoryStateTableHeader() {
  return (
    <div className="flex w-full items-center rounded-xl bg-[#f6f7fc] px-3 py-3 text-sm font-semibold text-[#687994]">
      {categoryStateTableColumns.map((column) => (
        <div
          key={column.label}
          className={`${column.widthClass} ${
            column.alignRight ? "text-right" : ""
          }`}>
          {column.label}
        </div>
      ))}
    </div>
  );
}
