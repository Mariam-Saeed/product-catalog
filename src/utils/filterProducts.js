const filterProducts = (
  products,
  { searchText, selectedCategory, inStockOnly, selectedSorting },
) =>
  products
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

export default filterProducts;
