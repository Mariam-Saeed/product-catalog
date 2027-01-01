import { ChevronDown, Search } from "lucide-react";

const controlClass =
  "h-[52px] w-full rounded-[9px] border border-[#a1a1a1] text-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#204211] xl:text-xl";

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
}) {
  return (
    <div
      role="group"
      aria-label="Catalog filters"
      className="mt-7 grid grid-cols-1 items-center gap-4 sm:grid-cols-2 xl:grid-cols-[1.33fr_1fr_1.04fr_1.1fr] xl:gap-4.5"
    >
      <div className="relative min-w-0">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-5 size-8 -translate-y-1/2 text-[#737373]"
          strokeWidth={1.8}
        />
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products..."
          className={`${controlClass} bg-[#fafafa] pr-4 pl-16.75 placeholder:text-[#626262]`}
          value={searchText}
          onChange={(e) => {
            onSearchChange(e.target.value);
          }}
        />
      </div>
      <div className="relative min-w-0">
        <select
          aria-label="Category"
          className={`${controlClass} capitalize appearance-none truncate bg-white pr-11 pl-5`}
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
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-6 -translate-y-1/2"
        />
      </div>
      <div className="relative min-w-0">
        <select
          aria-label="Sort by"
          className={`${controlClass} capitalize appearance-none truncate bg-white pr-11 pl-5`}
          value={selectedSorting}
          onChange={(e) => {
            onSortChange(e.target.value);
          }}
        >
          <option value="default">Sort by: Default</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-6 -translate-y-1/2"
        />
      </div>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-3 xl:pl-4">
        <label className="flex items-center gap-3.5 whitespace-nowrap text-lg xl:text-xl">
          <input
            type="checkbox"
            className="size-6 shrink-0 accent-[#204211]"
            checked={inStockOnly}
            onChange={(e) => onStockChange(e.target.checked)}
          />
          In stock only
        </label>
        <button
          type="button"
          className="h-13 whitespace-nowrap rounded-[9px] border-2 border-[#204211] px-4 text-lg font-bold text-[#204211] outline-offset-2 focus-visible:outline-2 xl:px-5 xl:text-xl 2xl:px-8"
          onClick={onResetFilters}
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
