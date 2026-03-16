import { useState } from "react";

const SearchScreen = ({ onSearch }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");

    const cleanedInput = input.split(", ")[0].trim();

    try {
      const response = await fetch(
        `https://localhost:7187/api/weather/forecast/${encodeURIComponent(input)}`
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Location not found.");
      } else {
        onSearch(data.city, data.forecasts);
      }
    } catch {
      setError("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      backgroundColor: "#f0f4f8",
      fontFamily: "sans-serif"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "320px"
      }}>
        <h2 style={{ margin: 0, color: "#1a202c", fontSize: "1.4rem" }}>
          🌤️ Weather App
        </h2>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="City name"
          style={{
            padding: "12px 16px",
            fontSize: "1rem",
            border: "1px solid #cbd5e0",
            borderRadius: "8px",
            outline: "none",
            color: "#2d3748"
          }}
        />
        <button onClick={handleSubmit} style={{
          padding: "12px",
          fontSize: "1rem",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600"
        }}>
          {loading ? "Loading..." : "Get Forecast"}
        </button>
        {error && <p style={{ color: "#e53e3e", margin: 0, fontSize: "0.9rem" }}>{error}</p>}
      </div>
    </div>
  );
}

export default SearchScreen;
