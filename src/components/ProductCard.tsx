import type { Product } from "../types/product";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

type ProductCardProps = { product: Product };

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="flex min-w-0 flex-col border-b border-line">
      <div className="aspect-4/3 overflow-hidden rounded-sm bg-photo">
        <img
          src={product.image}
          alt=""
          decoding="async"
          className="h-full w-full object-contain p-2 sm:p-3"
        />
      </div>
      <div className="flex flex-1 flex-col pt-3 pb-4 sm:pt-4 sm:pb-5">
        <p className="text-xs font-medium text-muted capitalize sm:text-sm">
          {product.category}
        </p>
        <h2 className="mt-1 text-base leading-snug font-semibold wrap-break-word sm:text-lg">
          {product.title}
        </h2>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-3">
          <p className="text-base font-semibold tabular-nums text-pine sm:text-lg">
            {currency.format(product.price)}
          </p>
          <span
            className={`text-xs font-medium sm:text-sm ${product.inStock ? "text-leaf" : "text-muted"}`}
          >
            {product.inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </li>
  );
}
