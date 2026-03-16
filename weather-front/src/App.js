import { useState } from "react";
import SearchScreen from "./SearchScreen";
import ForecastListScreen from "./ForecastListScreen";
import DetailScreen from "./DetailScreen";

const App = () => {
  const [screen, setScreen] = useState("search");
  const [city, setCity] = useState("");
  const [forecasts, setForecasts] = useState([]);
  const [selected, setSelected] = useState(null);

  const handleSearch = (cityName, data) => {
    setCity(cityName);
    setForecasts(data);
    setScreen("list");
  };

  const handleSelect = (item) => {
    setSelected(item);
    setScreen("detail");
  };

  if (screen === "search") return <SearchScreen onSearch={handleSearch} />;
  if (screen === "list") return (
    <ForecastListScreen
      city={city}
      forecasts={forecasts}
      onSelect={handleSelect}
      onBack={() => setScreen("search")}
    />
  );
  if (screen === "detail") return (
    <DetailScreen
      city={city}
      weather={selected}
      onBack={() => setScreen("list")}
    />
  );
}

export default App;
