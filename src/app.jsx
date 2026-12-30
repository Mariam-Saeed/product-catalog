import { ChevronDown, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { CatalogEmpty, CatalogError, CatalogLoading } from "./CatalogStates";

const controlClass =
  "h-[52px] w-full rounded-[9px] border border-[#a1a1a1] text-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#204211] xl:text-xl";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const URL = "https://dummyjson.com/products";

function ProductCard({ product }) {
  return (
    <li className="flex min-w-0 flex-col rounded-[10px] border border-[#a1a1a1] bg-white p-1">
      <img
        src={product.image}
        alt=""
        className="aspect-[1.36] w-full rounded-md bg-[#e9e9e9] object-cover"
      />
      <div className="flex flex-1 flex-col px-3.75 pt-2 pb-3.5">
        <p className="capitalize">{product.category}</p>
        <h2 className="text-[21px] leading-tight font-bold">{product.title}</h2>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3.5">
          <p className="text-2xl font-bold text-[#204211]">
            {currency.format(product.price)}
          </p>
          <span
            className={`rounded-lg px-3.5 py-1 leading-5.5 ${product.inStock ? "bg-[#d8eace] text-[#132d0d]" : "bg-[#e5e5e5]"}`}
          >
            {product.inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </li>
  );
}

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
              setSearchText(e.target.value);
            }}
          />
        </div>
        <div className="relative min-w-0">
          <select
            aria-label="Category"
            className={`${controlClass} capitalize appearance-none truncate bg-white pr-11 pl-5`}
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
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
              setSelectedSorting(e.target.value);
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
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In stock only
          </label>
          <button
            type="button"
            className="h-13 whitespace-nowrap rounded-[9px] border-2 border-[#204211] px-4 text-lg font-bold text-[#204211] outline-offset-2 focus-visible:outline-2 xl:px-5 xl:text-xl 2xl:px-8"
            onClick={handleResetFilters}
          >
            Reset filters
          </button>
        </div>
      </div>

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
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </main>
  );
}
