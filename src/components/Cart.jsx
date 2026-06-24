import React from "react";

function Cart({ cartItems = [], onRemove, onChangeQty, onClose }) {
  const items = Array.isArray(cartItems) ? cartItems : [];

  const totalCount = items.reduce((sum, item) => sum + (item.qty || 0), 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 0),
    0
  );

  const pageStyle = {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily:
      "Arial, 'Helvetica Neue', Helvetica, sans-serif",
    color: "#0F1111",
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
    boxSizing: "border-box",
  };

  const yellowButtonStyle = {
    backgroundColor: "#FFD814",
    color: "#0F1111",
    border: "1px solid #FCD200",
    borderRadius: "8px",
    padding: "10px 18px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: 500,
  };

  const secondaryButtonStyle = {
    backgroundColor: "#ffffff",
    color: "#0F1111",
    border: "1px solid #D5D9D9",
    borderRadius: "8px",
    padding: "10px 18px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: 500,
  };

  const qtyButtonStyle = {
    backgroundColor: "#F0F2F2",
    color: "#0F1111",
    border: "1px solid #D5D9D9",
    borderRadius: "6px",
    width: "30px",
    height: "30px",
    fontSize: "16px",
    lineHeight: "1",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const deleteLinkStyle = {
    background: "none",
    border: "none",
    color: "#007185",
    cursor: "pointer",
    fontSize: "13px",
    padding: 0,
  };

  // EMPTY CART
  if (items.length === 0) {
    return (
      <div style={pageStyle}>
        <div style={{ ...cardStyle, textAlign: "center" }}>
          <h1 style={{ fontSize: "26px", margin: "0 0 12px 0" }}>
            Your Amazon Clone Cart is empty
          </h1>
          <p
            style={{
              color: "#565959",
              fontSize: "14px",
              margin: "0 0 24px 0",
            }}
          >
            Check your saved items or continue shopping to fill it up.
          </p>
          <button
            type="button"
            style={yellowButtonStyle}
            onClick={() => onClose && onClose()}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // CART WITH ITEMS
  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderBottom: "1px solid #ddd",
            paddingBottom: "8px",
          }}
        >
          <h1 style={{ fontSize: "28px", margin: 0 }}>Shopping Cart</h1>
          <span style={{ fontSize: "13px", color: "#565959" }}>Price</span>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              borderBottom: "1px solid #ddd",
              padding: "16px 0",
              gap: "16px",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain",
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  marginBottom: "4px",
                }}
              >
                {item.title}
              </div>
              {item.category && (
                <div
                  style={{
                    fontSize: "12px",
                    color: "#565959",
                    marginBottom: "12px",
                  }}
                >
                  {item.category}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    type="button"
                    style={qtyButtonStyle}
                    onClick={() =>
                      onChangeQty && onChangeQty(item.id, item.qty - 1)
                    }
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span style={{ fontSize: "15px", minWidth: "20px", textAlign: "center" }}>
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    style={qtyButtonStyle}
                    onClick={() =>
                      onChangeQty && onChangeQty(item.id, item.qty + 1)
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <span style={{ color: "#ddd" }}>|</span>

                <button
                  type="button"
                  style={deleteLinkStyle}
                  onClick={() => onRemove && onRemove(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>

            <div
              style={{
                fontWeight: "bold",
                fontSize: "16px",
                whiteSpace: "nowrap",
              }}
            >
              {`$${(item.price * item.qty).toFixed(2)}`}
            </div>
          </div>
        ))}

        <div
          style={{
            textAlign: "right",
            fontSize: "18px",
            paddingTop: "16px",
          }}
        >
          Subtotal ({totalCount} item{totalCount === 1 ? "" : "s"}):{" "}
          <span style={{ fontWeight: "bold" }}>
            {`$${totalPrice.toFixed(2)}`}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            style={secondaryButtonStyle}
            onClick={() => onClose && onClose()}
          >
            Continue Shopping
          </button>
          <button
            type="button"
            style={yellowButtonStyle}
            onClick={() => alert("Order placed!")}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
