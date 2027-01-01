import { useEffect, useState } from "react";

const URL = "https://dummyjson.com/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function getData() {
      try {
        setLoading(true);
        setIsError(false);
        const response = await fetch(URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        if (controller.signal.aborted) return;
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
        if (error.name === "AbortError") return;
        setIsError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getData();

    return () => {
      controller.abort();
    };
  }, [retry]);

  const retryFetch = () => {
    setRetry((prev) => prev + 1);
  };

  return { products, loading, isError, retryFetch };
}
