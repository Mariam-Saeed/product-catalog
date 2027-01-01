import { CircleAlert, PackageSearch } from "lucide-react";

const panelClass =
  "border border-line bg-white px-6 py-12 text-center sm:py-16";
const iconClass = "mx-auto mb-4 size-7 text-leaf";
const headingClass = "font-serif text-2xl leading-tight text-pine sm:text-3xl";
const descriptionClass =
  "mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted sm:text-base";

export function CatalogLoading() {
  return (
    <div>
      <p role="status" className="mb-4 text-sm font-medium text-muted sm:mb-5">
        Loading products…
      </p>
      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-x-4 gap-y-6 motion-safe:animate-pulse min-[24rem]:grid-cols-2 md:grid-cols-3 md:gap-x-6 md:gap-y-8 xl:grid-cols-4"
      >
        {[1, 2, 3, 4].map((placeholder) => (
          <li
            key={placeholder}
            className="min-w-0 border-b border-line md:last:hidden xl:last:block"
          >
            <div className="aspect-4/3 rounded-sm bg-photo" />
            <div className="pt-3 pb-4 sm:pt-4 sm:pb-5">
              <div className="my-0.5 h-3 w-16 rounded-sm bg-line sm:my-1" />
              <div className="mt-2 h-4 w-4/5 rounded-sm bg-line sm:h-5" />
              <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1">
                <div className="h-5 w-12 rounded-sm bg-line sm:h-6" />
                <div className="h-4 w-16 rounded-sm bg-line" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CatalogError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className={panelClass}>
      <div role="alert">
        <CircleAlert
          aria-hidden="true"
          className={iconClass}
          strokeWidth={1.5}
        />
        <h2 className={headingClass}>Couldn’t load products</h2>
      </div>
      <button
        type="button"
        className="mt-5 min-h-11 cursor-pointer rounded-sm bg-pine px-5 text-sm font-semibold text-white outline-offset-2 hover:bg-leaf focus-visible:outline-2 focus-visible:outline-leaf"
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
      <PackageSearch
        aria-hidden="true"
        className={iconClass}
        strokeWidth={1.5}
      />
      <h2 className={headingClass}>No products found</h2>
      <p className={descriptionClass}>
        Try a different search or adjust your filters.
      </p>
    </div>
  );
}
