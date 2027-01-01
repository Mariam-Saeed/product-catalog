import { useEffect, useState } from "react";
import {
  CatalogEmpty,
  CatalogError,
  CatalogLoading,
} from "./components/CatalogStates";
import ProductGrid from "./components/ProductGrid";
import CatalogFilters from "./components/CatalogFilters";

const URL = "https://dummyjson.com/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSorting, setSelectedSorting] = useState("default");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    async function getData() {
      try {
        setLoading(true);
        setIsError(false);
        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        setProducts(
          result.products.map((product) => {
            return {
              id: product.id,
              title: product.title,
              category: product.category,
              price: product.price,
              inStock: product.stock > 0,
              image: product.thumbnail,
            };
          }),
        );
      } catch (error) {
        console.error(error.message);
        setIsError(true);
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, [retry]);

  const handleResetFilters = () => {
    setSearchText("");
    setSelectedCategory("all");
    setSelectedSorting("default");
    setInStockOnly(false);
  };

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(searchText.trim().toLowerCase()),
    )
    .filter(
      (product) =>
        selectedCategory === "all" || product.category === selectedCategory,
    )
    .filter((product) => !inStockOnly || product.inStock)
    .sort((a, b) =>
      selectedSorting === "high"
        ? b.price - a.price
        : selectedSorting === "low"
          ? a.price - b.price
          : 0,
    );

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
        <CatalogError onRetry={() => setRetry((prev) => prev + 1)} />
      ) : filteredProducts.length === 0 ? (
        <CatalogEmpty />
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </main>
  );
}
