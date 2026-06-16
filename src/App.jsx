import { IoSearch } from "react-icons/io5";
import { MdWaterDrop } from "react-icons/md";
import { TiWeatherWindyCloudy } from "react-icons/ti";
import { FaEye } from "react-icons/fa";
import { FaGaugeHigh } from "react-icons/fa6";

import sun from './images/sun.png';
import rain from './images/rain.png';
import snow from './images/snow.png';
import thunder from './images/thunder.png';
import clouds from './images/clouds.png';
import drizzle from './images/drizzle.png';
import atmosphere from './images/mist.png';

import styles from './styles.module.css';
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [enter, setEnter] = useState(false);
  const [data, setData] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const LINK = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  const handleFetch = async () => {
    if (!city.trim()) return;

    try {
      const resp = await fetch(LINK);
      const result = await resp.json();

      if (resp.ok) {
        setData(result);
        setEnter(true);
      } else {
        alert(result.message || "City not found. Please try again.");
        setEnter(false);
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("Network error. Please check your connection.");
      setEnter(false);
    }
  };

  const renderWeatherIcon = () => {
    if (!data) return null;

    const weather = data?.weather?.[0]?.main;

    switch (weather) {
      case "Clear":
        return <img className={styles.imageWeather} src={sun} alt="Clear Sun" />;
      case "Thunderstorm":
        return <img className={styles.imageWeather} src={thunder} alt="Thunderstorm" />;
      case "Rain":
        return <img className={styles.imageWeather} src={rain} alt="Rain" />;
      case "Snow":
        return <img className={styles.imageWeather} src={snow} alt="Snow" />;
      case "Clouds":
        return <img className={styles.imageWeather} src={clouds} alt="Clouds" />;
      case "Drizzle":
        return <img className={styles.imageWeather} src={drizzle} alt="Drizzle" />;
      case "Mist":
      case "Smoke":
      case "Haze":
      case "Dust":
      case "Fog":
      case "Sand":
      case "Ash":
      case "Squall":
      case "Tornado":
        return <img className={styles.imageWeather} src={atmosphere} alt="Atmospheric Weather" />;
      default:
        return <img className={styles.imageWeather} src={sun} alt="Weather" />;
    }
  };

  const getLocalDateTime = () => {
    if (!data || !data.dt || !data.timezone) return "";

    const localDate = new Date((data.dt + data.timezone) * 1000);

    const time = localDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });

    const date = localDate.toLocaleDateString([], {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

    return `${time} | ${date}`;
  };

  const regionNames = new Intl.DisplayNames(['en'], {
    type: 'region',
  });

  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <input
          className={styles.searchBar}
          type="text"
          name="city"
          id="city"
          value={city}
          placeholder="What's the weather like in ... ?"
          onChange={(e) => {
            setEnter(false);
            setCity(e.target.value);
          }}
          onKeyUp={(e) => {
            if (e.key === 'Enter') {
              handleFetch();
            }
          }}
        />
        <button className={styles.searchBtn} onClick={handleFetch}>
          <IoSearch />
        </button>
      </div>

      {enter && data && (
        <>
          <div className={styles.imageWContainer}>
            {renderWeatherIcon()}
          </div>

          <p className={styles.temperature}>{Math.round(data?.main?.temp)}°</p>
          <p className={styles.feelslikeTemp}>Feels like: {Math.round(data?.main?.feels_like)}°</p>
          <p className={styles.city}>
            {data?.name}, {data?.sys?.country ? regionNames.of(data.sys.country) : ""}
          </p>
          <p className={styles.description}>
            {data?.weather?.[0]?.description
              ?.split(" ")
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ")}
          </p>
          <p className={styles.datetime}>{getLocalDateTime()}</p>

          <div className={styles.infoContainer}>
            <div>
              <div className={styles.humidity}>
                <MdWaterDrop className={styles.weatherStatIcon} />
                <div>
                  <p className={styles.bold}>{Math.round(data?.main?.humidity)}%</p>
                  <p>Humidity</p>
                </div>
              </div>
              <div className={styles.windspeed}>
                <TiWeatherWindyCloudy className={styles.weatherStatIcon} />
                <div>
                  <p className={styles.bold}>{Math.round(data?.wind?.speed)} m/s</p>
                  <p>Wind Speed</p>
                </div>
              </div>
            </div>
            <div>
              <div className={styles.pressure}>
                <FaGaugeHigh className={styles.weatherStatIcon} />
                <div>
                  <p className={styles.bold}>{Math.round(data?.main?.pressure)} hPa</p>
                  <p>Pressure</p>
                </div>
              </div>
              <div className={styles.visibility}>
                <FaEye className={styles.weatherStatIcon} />
                <div>
                  <p className={styles.bold}>{(Math.round(data?.visibility) / 1000)} km</p>
                  <p>Visibility</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;