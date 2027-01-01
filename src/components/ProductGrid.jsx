import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <ul className="grid grid-cols-1 gap-x-4 gap-y-6 min-[24rem]:grid-cols-2 md:grid-cols-3 md:gap-x-6 md:gap-y-8 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
