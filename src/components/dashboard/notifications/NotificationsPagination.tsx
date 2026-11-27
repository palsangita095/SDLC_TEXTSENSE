"use client";

interface NotificationsPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  showingStart: number;
  showingEnd: number;
  onPageChange: (page: number) => void;
}

export default function NotificationsPagination({
  page,
  totalPages,
  total,
  showingStart,
  showingEnd,
  onPageChange,
}: NotificationsPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div
      id="notificationPagination"
      className="mt-6 flex flex-wrap items-center justify-between pt-2">
      <p className="mb-3 text-xs text-slate-500 sm:mb-0">
        Showing{" "}
        <span id="showingStart" className="font-semibold text-slate-800">
          {showingStart}
        </span>{" "}
        –{" "}
        <span id="showingEnd" className="font-semibold text-slate-800">
          {showingEnd}
        </span>{" "}
        of{" "}
        <span id="totalNotifications" className="font-semibold text-slate-800">
          {total}
        </span>{" "}
        notifications
      </p>

      <div className="flex items-center -mx-1">
        <div className="px-1">
          <button
            type="button"
            id="prevPage"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">
            <i
              className="fa-solid fa-chevron-left text-[10px]"
              aria-hidden="true"></i>
          </button>
        </div>

        <div id="pageNumbers" className="flex items-center">
          {pages.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-current={pageNumber === page ? "page" : undefined}
              aria-label={`Page ${pageNumber}`}
              className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                pageNumber === page
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
              }`}>
              {pageNumber}
            </button>
          ))}
        </div>

        <div className="px-1">
          <button
            type="button"
            id="nextPage"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">
            <i
              className="fa-solid fa-chevron-right text-[10px]"
              aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
