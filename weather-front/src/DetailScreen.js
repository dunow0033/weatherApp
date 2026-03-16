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

export const DetailScreen = ({ city, weather, onBack }) => {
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
        maxWidth: "420px",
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
              {formatDate(weather.dtTxt)}
            </p>
            <h2 style={{ margin: 0, color: "white", fontSize: "1.4rem" }}>
              🌤️ {city}
            </h2>
          </div>
        </div>

        {/* Big temp display */}
        <div style={{
          background: "linear-gradient(180deg, #ebf8ff, #white)",
          padding: "28px",
          textAlign: "center",
          borderBottom: "1px solid #e2e8f0"
        }}>
          <div style={{ fontSize: "3.5rem", fontWeight: "800", color: "#2b6cb0" }}>
            {Math.round(weather.temp)}°F
          </div>
          <div style={{ fontSize: "1.1rem", color: "#4a5568", marginTop: "4px", textTransform: "capitalize" }}>
            {weather.description}
          </div>
          <div style={{ fontSize: "0.9rem", color: "#718096", marginTop: "4px" }}>
            Feels like {Math.round(weather.feelsLike)}°F
          </div>
        </div>

        {/* Detail rows */}
        <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {[
            { label: "☁️ Condition",         value: weather.weatherMain },
            { label: "💧 Humidity",           value: `${weather.humidity}%` },
            { label: "💨 Wind Speed",         value: `${weather.windSpeed} mph` },
            { label: "👁️ Visibility",         value: `${(weather.visibility / 5280).toFixed(1)} mi` },
            { label: "🌧️ Precip. Chance",     value: `${Math.round(weather.pop * 100)}%` },
          ].map((row, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "14px",
              borderBottom: "1px solid #f0f4f8"
            }}>
              <span style={{ color: "#718096", fontSize: "0.95rem" }}>{row.label}</span>
              <span style={{ fontWeight: "600", color: "#2d3748", fontSize: "0.95rem" }}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DetailScreen;