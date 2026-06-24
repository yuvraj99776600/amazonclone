import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  if (!products || products.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          color: "#888",
          fontSize: "18px",
          padding: "60px 20px",
        }}
      >
        No products found.
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "16px",
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
