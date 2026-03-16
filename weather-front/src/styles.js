const styles = {
  screen: {
    display: "flex", alignItems: "center", justifyContent: "center",
    minHeight: "100vh", backgroundColor: "#f0f4f8", fontFamily: "sans-serif"
  },
  card: {
    backgroundColor: "white", padding: "32px", borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)", display: "flex",
    flexDirection: "column", gap: "16px", width: "320px"
  },
  title: { margin: 0, color: "#1a202c", fontSize: "1.4rem" },
  input: {
    padding: "12px 16px", fontSize: "1rem", border: "1px solid #cbd5e0",
    borderRadius: "8px", outline: "none", color: "#2d3748"
  },
  button: {
    padding: "12px", fontSize: "1rem", backgroundColor: "#3b82f6",
    color: "white", border: "none", borderRadius: "8px",
    cursor: "pointer", fontWeight: "600"
  },
  error: { color: "#e53e3e", margin: 0, fontSize: "0.9rem" },
  toolbar: {
    display: "flex", alignItems: "center", gap: "12px",
    borderBottom: "1px solid #e2e8f0", paddingBottom: "12px"
  },
  toolbarTitle: { margin: 0, fontSize: "1.2rem", color: "#1a202c" },
  backBtn: {
    background: "none", border: "none", cursor: "pointer",
    color: "#3b82f6", fontSize: "0.95rem", fontWeight: "600", padding: 0
  },
  list: { display: "flex", flexDirection: "column", gap: "8px", maxHeight: "500px", overflowY: "auto" },
  listItem: {
    padding: "12px 16px", borderRadius: "8px", border: "1px solid #e2e8f0",
    cursor: "pointer", backgroundColor: "white", transition: "background-color 0.15s"
  },
  listRow: { display: "flex", justifyContent: "space-between", marginBottom: "4px" },
  listDate: { fontSize: "0.8rem", color: "#718096" },
  listMain: { fontSize: "0.9rem", fontWeight: "600", color: "#2b6cb0" },
  listTemp: { fontSize: "1rem", color: "#2d3748" },
  detailBox: { display: "flex", flexDirection: "column", gap: "12px" },
  detailDate: { color: "#718096", fontSize: "0.85rem", margin: 0 },
  detailRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  detailLabel: { color: "#718096", fontSize: "0.95rem" },
  detailValue: { fontWeight: "600", color: "#2d3748", fontSize: "0.95rem" },
};