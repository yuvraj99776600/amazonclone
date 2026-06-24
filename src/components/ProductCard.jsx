import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [hover, setHover] = useState(false);

  const rounded = Math.round(product.rating);
  const stars = "★".repeat(rounded) + "☆".repeat(5 - rounded);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#ffffff",
        border: "1px solid #e3e6e6",
        borderRadius: "10px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        padding: "12px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
          display: "block",
        }}
      />

      <div
        style={{
          fontSize: "12px",
          color: "#888",
          marginTop: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {product.category}
      </div>

      <div
        style={{
          fontSize: "15px",
          fontWeight: "700",
          color: "#0F1111",
          marginTop: "4px",
          lineHeight: "1.3",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          minHeight: "40px",
        }}
      >
        {product.title}
      </div>

      <div style={{ marginTop: "6px", display: "flex", alignItems: "center" }}>
        <span style={{ color: "#FFA41C", fontSize: "15px", letterSpacing: "1px" }}>
          {stars}
        </span>
        <span style={{ color: "#888", fontSize: "13px", marginLeft: "6px" }}>
          {product.rating.toFixed(1)}
        </span>
      </div>

      <div
        style={{
          marginTop: "8px",
          fontSize: "22px",
          fontWeight: "700",
          color: "#0F1111",
        }}
      >
        <span style={{ fontSize: "13px", verticalAlign: "top", marginRight: "1px" }}>
          $
        </span>
        {product.price.toFixed(2)}
      </div>

      <button
        type="button"
        onClick={() => onAddToCart(product)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          marginTop: "auto",
          width: "100%",
          backgroundColor: hover ? "#F7CA00" : "#FFD814",
          color: "#0F1111",
          border: "none",
          borderRadius: "20px",
          padding: "10px 0",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
