import { useEffect, useState } from "react";
import type { Product } from "../types/product";

const URL = "https://dummyjson.com/products";

type Status = "success" | "loading" | "error";

type ApiProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;
};

type ProductsResponse = {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
};

export default function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function getData() {
      try {
        setStatus("loading");
        const response = await fetch(URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result: ProductsResponse = await response.json();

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
        setStatus("success");
      } catch {
        if (!controller.signal.aborted) {
          setStatus("error");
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

  return { products, status, retryFetch };
}
