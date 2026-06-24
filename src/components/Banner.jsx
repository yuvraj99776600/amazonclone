function Banner() {
  return (
    <div
      style={{
        width: "100%",
        height: "280px",
        background: "linear-gradient(135deg, #232F3E 0%, #37475A 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          margin: "0 auto",
          textAlign: "center",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "44px",
            fontWeight: "bold",
            lineHeight: 1.1,
          }}
        >
          Great Deals, Every Day
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "18px",
            color: "#e6e6e6",
            maxWidth: "600px",
          }}
        >
          Shop millions of products — fast, simple, basic.
        </p>
        <div
          style={{
            backgroundColor: "#FFD814",
            color: "#0F1111",
            fontWeight: "bold",
            fontSize: "16px",
            padding: "12px 32px",
            borderRadius: "999px",
            marginTop: "8px",
            display: "inline-block",
          }}
        >
          Shop Now
        </div>
      </div>
    </div>
  );
}

export default Banner;
