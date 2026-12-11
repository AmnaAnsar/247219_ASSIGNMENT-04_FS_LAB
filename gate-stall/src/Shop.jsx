export default function Shop() {
  const items = [
    { name: "Coffee", price: 70 },
    { name: "Water", price: 40 },
    { name: "Soda", price: 80 },
  ];

  const styles = {
    page: {
      minHeight: "100vh",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      background: "#eceefb",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      textAlign: "left",
    },
    card: {
      width: "100%",
      maxWidth: "380px",
      boxSizing: "border-box",
      background: "#ffffff",
      borderRadius: "20px",
      padding: "28px",
      boxShadow: "0 12px 32px rgba(49, 46, 129, 0.18)",
    },
    badge: {
      display: "inline-block",
      background: "#e0e3ff",
      color: "#4338ca",
      fontSize: "12px",
      fontWeight: 700,
      padding: "4px 12px",
      borderRadius: "999px",
    },
    heading: {
      margin: "14px 0 18px",
      fontSize: "30px",
      fontWeight: 800,
      color: "#1e1b4b",
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 4px",
      borderTop: "1px solid #e6e8f5",
      fontSize: "17px",
      fontWeight: 600,
      color: "#1e1b4b",
    },
    price: {
      color: "#4f46e5",
      fontWeight: 800,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <span style={styles.badge}>Open</span>
        <h1 style={styles.heading}>Gate Stall</h1>
        {items.map((item) => (
          <div key={item.name} style={styles.row}>
            <span>{item.name}</span>
            <span style={styles.price}>{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
