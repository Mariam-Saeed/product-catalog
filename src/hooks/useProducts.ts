import { useQuery } from "@tanstack/react-query";
import fetchProducts from "../api/products";

export default function useProducts() {
  const { data, status, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: ({ signal }) => fetchProducts(signal),
    staleTime: 60_000,
  });

  return {
    products: data ?? [],
    status,
    retryFetch: refetch,
  };
}
