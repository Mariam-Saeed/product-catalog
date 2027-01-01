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

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSorting, setSelectedSorting] = useState("default");
  const [inStockOnly, setInStockOnly] = useState(false);

  const { products, loading, isError, retryFetch } = useProducts();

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
    <main className="mx-auto w-full max-w-[1600px] px-4 pt-3 pb-4 sm:px-6 xl:px-10.5">
      <h1 className="text-4xl leading-[1.15] font-extrabold tracking-tight sm:text-[52px]">
        Product catalog
      </h1>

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

      {!loading && !isError && (
        <p className="mt-6 mb-5.5 text-xl sm:text-2xl">
          Showing {filteredProducts.length} products
        </p>
      )}
      {loading ? (
        <CatalogLoading />
      ) : isError ? (
        <CatalogError onRetry={retryFetch} />
      ) : filteredProducts.length === 0 ? (
        <CatalogEmpty />
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </main>
  );
}
