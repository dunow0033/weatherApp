const formatDate = (dtTxt) => {
  const date = new Date(dtTxt.replace(" ", "T"));
  return date.toLocaleDateString("en-US", {
    weekday: "short",   // Mon
    month: "short",     // Mar
    day: "numeric",     // 16
  }) + " · " + date.toLocaleTimeString("en-US", {
    hour: "numeric",    // 12
    minute: "2-digit",  // 00
    hour12: true        // AM/PM
  });
};

const ForecastListScreen = ({ city, forecasts, onSelect, onBack }) => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f4f8",
      fontFamily: "sans-serif",
      padding: "40px 20px"
    }}>
      <div style={{
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "480px",
        overflow: "hidden"
      }}>
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #3b82f6, #2563eb)",
          padding: "24px 28px",
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}>
          <button onClick={onBack} style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            fontSize: "1rem",
            padding: "6px 12px",
            fontWeight: "600"
          }}>← Back</button>
          <div>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>
              5-Day Forecast
            </p>
            <h2 style={{ margin: 0, color: "white", fontSize: "1.4rem" }}>
              🌤️ {city}
            </h2>
          </div>
        </div>

        {/* List */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          maxHeight: "520px",
          overflowY: "auto",
          padding: "12px 16px",
          gap: "8px"
        }}>
          {forecasts.map((item, index) => (
            <div
              key={index}
              onClick={() => onSelect(item)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 18px",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                cursor: "pointer",
                backgroundColor: "white",
                transition: "all 0.15s"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = "#ebf8ff";
                e.currentTarget.style.borderColor = "#90cdf4";
                e.currentTarget.style.transform = "translateX(4px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = "white";
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "0.78rem", color: "#718096" }}>
                  {formatDate(item.dtTxt)}
                </span>
                <span style={{ fontSize: "1rem", fontWeight: "600", color: "#2b6cb0" }}>
                  {item.weatherMain}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{
                  fontSize: "1.2rem",
                  fontWeight: "700",
                  color: "#2d3748"
                }}>
                  {Math.round(item.temp)}°F
                </span>
                <span style={{ color: "#a0aec0", fontSize: "0.9rem" }}>›</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ForecastListScreen;