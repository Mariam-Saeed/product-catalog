import type { Product } from "../types/product";

const URL = "https://dummyjson.com/products";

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

const fetchProducts = async (signal: AbortSignal): Promise<Product[]> => {
  const response = await fetch(URL, {
    signal,
  });
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result: ProductsResponse = await response.json();

  return result.products.map((product) => {
    return {
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      inStock: product.stock > 0,
      image: product.thumbnail,
    };
  });
};

export default fetchProducts;
