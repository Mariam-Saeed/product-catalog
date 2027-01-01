import { ChevronDown, Search } from "lucide-react";
import type { Filters, SortOrder } from "../types/filters";

const controlClass =
  "h-11 w-full rounded-sm border border-field bg-white text-base text-ink outline-offset-2 hover:border-pine focus-visible:outline-2 focus-visible:outline-leaf";
const labelClass = "mb-1.5 block text-sm font-medium";
const iconClass =
  "pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-muted";

type CatalogFiltersProps = Filters & {
  categories: string[];
  onResetFilters: () => void;
  onSearchChange: (e: string) => void;
  onCategoryChange: (e: string) => void;
  onSortChange: (e: SortOrder) => void;
  onStockChange: (e: boolean) => void;
};

export default function CatalogFilters({
  categories,
  onResetFilters,
  searchText,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSorting,
  onSortChange,
  inStockOnly,
  onStockChange,
}: CatalogFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Catalog filters"
      className="mb-5 grid grid-cols-1 items-end gap-x-3 gap-y-4 border-b border-line py-5 min-[24rem]:grid-cols-2 sm:mb-6 sm:gap-x-4 sm:py-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:gap-x-5"
    >
      <div className="min-w-0 min-[24rem]:col-span-2 md:col-span-1">
        <label htmlFor="catalog-search" className={labelClass}>
          Search
        </label>
        <div className="relative">
          <Search aria-hidden="true" className={`${iconClass} left-3`} />
          <input
            id="catalog-search"
            type="search"
            aria-label="Search products"
            placeholder="Search products…"
            className={`${controlClass} pr-3 pl-9 placeholder:text-muted`}
            value={searchText}
            onChange={(e) => {
              onSearchChange(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="min-w-0">
        <label htmlFor="catalog-category" className={labelClass}>
          Category
        </label>
        <div className="relative">
          <select
            id="catalog-category"
            className={`${controlClass} appearance-none truncate pr-8 pl-3 capitalize`}
            value={selectedCategory}
            onChange={(e) => {
              onCategoryChange(e.target.value);
            }}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className={`${iconClass} right-3`} />
        </div>
      </div>
      <div className="min-w-0">
        <label htmlFor="catalog-sort" className={labelClass}>
          Sort by
        </label>
        <div className="relative">
          <select
            id="catalog-sort"
            className={`${controlClass} appearance-none truncate pr-8 pl-3`}
            value={selectedSorting}
            onChange={(e) => {
              onSortChange(e.target.value as SortOrder);
            }}
          >
            <option value="default">Default</option>
            <option value="low">Lowest price</option>
            <option value="high">Highest price</option>
          </select>
          <ChevronDown aria-hidden="true" className={`${iconClass} right-3`} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 min-[24rem]:col-span-2 md:col-span-3 lg:col-span-1 lg:gap-x-5">
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 cursor-pointer accent-pine outline-offset-2 focus-visible:outline-2 focus-visible:outline-leaf"
            checked={inStockOnly}
            onChange={(e) => onStockChange(e.target.checked)}
          />
          In stock only
        </label>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-sm px-2 text-sm font-semibold text-pine underline decoration-field underline-offset-4 outline-offset-2 hover:bg-photo hover:decoration-pine focus-visible:outline-2 focus-visible:outline-leaf"
          onClick={onResetFilters}
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
