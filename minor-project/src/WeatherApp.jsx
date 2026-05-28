import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelsLike: 283.42,
    humidity: 87,
    temp: 284.01,
    tempMax: 285.1,
    tempMin: 282.09,
    weather: "broken clouds",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div
      style={{
        textAlign: "center",
      }}
    >
      <h2>Weather App by Kaushal</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
