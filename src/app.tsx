import { useState } from "react";
import {
  CatalogEmpty,
  CatalogError,
  CatalogLoading,
} from "./components/CatalogStates";
import ProductGrid from "./components/ProductGrid";
import CatalogFilters from "./components/CatalogFilters";
import filterProducts from "./utils/filterProducts";
import useProducts from "./hooks/useProducts";

import type { SortOrder } from "./types/filters";

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSorting, setSelectedSorting] = useState<SortOrder>("default");
  const [inStockOnly, setInStockOnly] = useState(false);

  const { products, status, retryFetch } = useProducts();

  const handleResetFilters = () => {
    setSearchText("");
    setSelectedCategory("all");
    setSelectedSorting("default");
    setInStockOnly(false);
  };

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = filterProducts(products, {
    searchText,
    selectedCategory,
    inStockOnly,
    selectedSorting,
  });

  return (
    <main>
      <header className="bg-pine text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-11 lg:px-10 lg:py-14">
          <h1 className="font-serif text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Product catalog
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-8 sm:pb-16 lg:px-10">
        <CatalogFilters
          categories={categories}
          onResetFilters={handleResetFilters}
          searchText={searchText}
          onSearchChange={setSearchText}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedSorting={selectedSorting}
          onSortChange={setSelectedSorting}
          inStockOnly={inStockOnly}
          onStockChange={setInStockOnly}
        />

        {status === "success" && (
          <p
            role="status"
            className="mb-4 text-sm font-medium tabular-nums text-muted sm:mb-5"
          >
            Showing {filteredProducts.length} products
          </p>
        )}
        {status === "loading" ? (
          <CatalogLoading />
        ) : status === "error" ? (
          <CatalogError onRetry={retryFetch} />
        ) : filteredProducts.length === 0 ? (
          <CatalogEmpty />
        ) : (
          <ProductGrid products={filteredProducts} />
        )}
      </div>
    </main>
  );
}
