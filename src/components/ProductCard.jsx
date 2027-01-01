const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductCard({ product }) {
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
