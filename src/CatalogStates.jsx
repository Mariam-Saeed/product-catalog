import { CircleAlert, PackageSearch } from "lucide-react";

const panelClass =
  "rounded-[10px] border border-[#a1a1a1] bg-white px-4 py-10 text-center sm:px-8 sm:py-14";
const iconClass =
  "mx-auto mb-4 grid size-12 place-items-center rounded-lg bg-[#d8eace] text-[#204211]";
const headingClass = "text-[21px] leading-tight font-bold";
const descriptionClass = "mx-auto mt-2 max-w-md text-[#626262]";

export function CatalogLoading() {
  return (
    <div>
      <p role="status" className="mb-5.5 text-xl sm:text-2xl">
        Loading products…
      </p>
      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-4 motion-safe:animate-pulse sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {[1, 2, 3, 4].map((placeholder) => (
          <li
            key={placeholder}
            className="min-w-0 rounded-[10px] border border-[#a1a1a1] bg-white p-1"
          >
            <div className="aspect-[1.36] rounded-md bg-[#e9e9e9]" />
            <div className="px-3.75 pt-2 pb-3.5">
              <div className="h-6 w-20 rounded-sm bg-[#e9e9e9]" />
              <div className="mt-1 h-5 w-3/4 rounded-sm bg-[#e9e9e9]" />
              <div className="flex items-center justify-between gap-2 pt-3.5">
                <div className="h-6 w-14 rounded-sm bg-[#e9e9e9]" />
                <div className="h-7.5 w-20 rounded-lg bg-[#d8eace]" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CatalogError({ onRetry }) {
  return (
    <div role="alert" className={panelClass}>
      <div aria-hidden="true" className={iconClass}>
        <CircleAlert className="size-6" />
      </div>
      <h2 className={headingClass}>Couldn’t load products</h2>
      <button
        type="button"
        className="mt-5 h-13 rounded-[9px] border-2 border-[#204211] px-4 text-lg font-bold text-[#204211] outline-offset-2 focus-visible:outline-2 xl:px-5 xl:text-xl 2xl:px-8"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}

export function CatalogEmpty() {
  return (
    <div role="status" className={panelClass}>
      <div aria-hidden="true" className={iconClass}>
        <PackageSearch className="size-6" />
      </div>
      <h2 className={headingClass}>No products found</h2>
      <p className={descriptionClass}>
        Try a different search or adjust your filters.
      </p>
    </div>
  );
}
