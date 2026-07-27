function OrderTable({ order }) {
  const tableStyle = {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    marginBottom: "24px",
    background: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  };

  const cell = {
    padding: "12px 14px",
    fontSize: "14px",
    border: "none",
  };

  const metaRow = {
    background: "#f7f7f7",
    fontWeight: 500,
  };

  const divider = {
    height: "1px",
    background: "#e6e6e6",
  };

  const imgStyle = {
    width: "48px",
    height: "48px",
    objectFit: "contain",
    borderRadius: "8px",
  };

  return (
    <table style={tableStyle}>
      <tbody>
        {/* ORDER HEADER */}
        <tr style={metaRow}>
          <td colSpan={5} style={cell}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span>
                <strong>Order ID :</strong> {order.order_id}
              </span>

              <span>
                <strong>Total Amount :</strong> ₹
                {Number(order.order_total || 0).toLocaleString(
                  "en-IN"
                )}
              </span>
            </div>
          </td>
        </tr>

        {/* Divider */}
        <tr>
          <td colSpan={5} style={{ padding: 0 }}>
            <div style={divider} />
          </td>
        </tr>

        {/* TABLE HEADER */}
        <tr
          style={{
            background: "#fafafa",
            fontWeight: 600,
          }}
        >
          <td style={{ ...cell, width: "40%" }}>
            Product
          </td>

          <td style={{ ...cell, width: "20%" }}>
            Order Date
          </td>

          <td
            style={{
              ...cell,
              width: "10%",
              textAlign: "center",
            }}
          >
            Qty
          </td>

          <td style={{ ...cell, width: "15%" }}>
            Price
          </td>

          <td style={{ ...cell, width: "15%" }}>
            Status
          </td>
        </tr>

        {/* ITEMS */}
        {order.items?.map((item) => (
          <tr key={item.product_id}>
            <td style={cell}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={imgStyle}
                />
                <span>{item.name}</span>
              </div>
            </td>

            <td style={cell}>
              {new Date(order.created_at).toLocaleString(
                "en-IN",
                {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                }
              )}
            </td>

            <td
              style={{
                ...cell,
                textAlign: "center",
              }}
            >
              {item.quantity}
            </td>

            <td style={cell}>
              ₹
              {Number(
                item.total_amount || 0
              ).toLocaleString("en-IN")}
            </td>

            <td style={cell}>
              <span
                style={{
                  color:
                    order.status?.toLowerCase() ===
                    "pending"
                      ? "green"
                      : "orange",
                  fontWeight: 500,
                }}
              >
                {order.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrderTable;