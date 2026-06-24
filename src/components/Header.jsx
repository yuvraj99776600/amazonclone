function Header({ cartCount, onCartClick, query, onSearch, onHome }) {
  return (
    <header
      style={{
        backgroundColor: "#131921",
        color: "#fff",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexWrap: "wrap",
      }}
    >
      {/* LEFT: Logo + Deliver to */}
      <div
        onClick={onHome}
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <span style={{ fontSize: "24px", fontWeight: "bold", color: "#fff", letterSpacing: "0.5px" }}>
            amazon
          </span>
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#FEBD69", marginLeft: "1px" }}>
            .clone
          </span>
        </div>
        <div style={{ lineHeight: 1.1, display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "11px", color: "#ccc" }}>Deliver to</span>
          <span style={{ fontSize: "13px", fontWeight: "bold", color: "#fff" }}>Your Area</span>
        </div>
      </div>

      {/* MIDDLE: Search bar */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          minWidth: "200px",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search Amazon clone"
          style={{
            flex: 1,
            padding: "10px",
            border: "none",
            outline: "none",
            fontSize: "15px",
            borderTopLeftRadius: "4px",
            borderBottomLeftRadius: "4px",
          }}
        />
        <button
          type="button"
          style={{
            backgroundColor: "#FEBD69",
            border: "none",
            padding: "0 16px",
            cursor: "pointer",
            fontWeight: "bold",
            color: "#131921",
            fontSize: "15px",
            borderTopRightRadius: "4px",
            borderBottomRightRadius: "4px",
          }}
        >
          🔍 Search
        </button>
      </div>

      {/* RIGHT: Account / Orders / Cart */}
      <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
        <div style={{ lineHeight: 1.2, cursor: "pointer", display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "12px", color: "#ccc" }}>Hello, sign in</span>
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>Account &amp; Lists</span>
        </div>

        <div style={{ lineHeight: 1.2, cursor: "pointer", display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "12px", color: "#ccc" }}>Returns</span>
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>&amp; Orders</span>
        </div>

        <div
          onClick={onCartClick}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <span style={{ fontSize: "24px", position: "relative" }}>🛒</span>
          <span
            style={{
              color: "#F08804",
              fontWeight: "bold",
              fontSize: "16px",
              minWidth: "16px",
              textAlign: "center",
            }}
          >
            {cartCount}
          </span>
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>Cart</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
