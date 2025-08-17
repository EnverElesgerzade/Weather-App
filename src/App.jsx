import React, { useState } from "react";

const apiKey = "daab5d7481722ce7a23fdf242e30ed95"; // Buraya öz API açarını yaz

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Zəhmət olmasa şəhər adı daxil edin.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${apiKey}&units=metric&lang=az`
      );

      if (!res.ok) {
        if (res.status === 404) setError("Şəhər tapılmadı.");
        else if (res.status === 401) setError("API açarınız yanlışdır.");
        else setError(`Xəta baş verdi: ${res.status}`);
        setLoading(false);
        return;
      }

      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setError("Şəbəkə xətası. İnternet bağlantınızı yoxlayın.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Weather App</h1>
      <input
        type="text"
        placeholder="Şəhər adı daxil edin"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={handleKeyPress}
        style={styles.input}
      />
      <button onClick={fetchWeather} style={styles.button} disabled={loading}>
        {loading ? "Yüklənir..." : "Axtar"}
      </button>

      {error && <p style={styles.error}>{error}</p>}

      {weather && (
        <div style={styles.result}>
          <h2>{weather.name}</h2>
          <p>🌡 Temperatur: {weather.main.temp}°C</p>
          <p>💧 Rütubət: {weather.main.humidity}%</p>
          <p>🌥 Hava: {weather.weather[0].description}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
    boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
  },
  title: {
    fontSize: "28px",
    marginBottom: "25px",
    fontWeight: "bold",
    textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
  },
  input: {
    width: "70%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
    marginBottom: "15px",
    outline: "none",
    boxShadow: "inset 0 0 5px rgba(0,0,0,0.2)",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#ffdd57",
    color: "#333",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    transition: "all 0.2s ease-in-out",
    marginLeft: "10px",
  },
  buttonHover: {
    backgroundColor: "#ffe680",
  },
  error: {
    marginTop: "20px",
    color: "#ffbaba",
    backgroundColor: "#ff4c4c",
    padding: "10px",
    borderRadius: "8px",
    fontWeight: "bold",
  },
  result: {
    marginTop: "30px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
};


export default App;
