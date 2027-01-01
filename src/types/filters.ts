export type SortOrder = "default" | "low" | "high";

export type Filters = {
  searchText: string;
  selectedCategory: string;
  selectedSorting: SortOrder;
  inStockOnly: boolean;
};
