import { useState } from "react";
import {
  Search,
  MapPin,
  Loader2,
  Sunrise,
  Sunset,
  Wind,
  Droplets,
  Eye,
  Gauge,
} from "lucide-react";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";

// Mock weather data
const mockWeatherData = {
  location: "Tokiyo",
  country: "Japan",
  temperature: 25,
  condition: "Clear",
  description: "Perfect weather for outdoor activities",
  high: 28,
  low: 18,
  humidity: 45,
  windSpeed: 8,
  pressure: 1015,
  visibility: 15,
  sunrise: "05:42",
  sunset: "18:30",
  hourly: [
    { time: "12 PM", temp: 24, weather: "Clear" },
    { time: "1 PM", temp: 25, weather: "Clear" },
    { time: "2 PM", temp: 26, weather: "Clear" },
    { time: "3 PM", temp: 27, weather: "Clouds" },
    { time: "4 PM", temp: 28, weather: "Clouds" },
    { time: "5 PM", temp: 26, weather: "Clear" },
    { time: "6 PM", temp: 24, weather: "Clear" },
    { time: "7 PM", temp: 22, weather: "Clear" },
  ],
  weekly: [
    { day: "Sun", date: "15", temp: 24, icon: "☀️" },
    { day: "Mon", date: "16", temp: 26, icon: "🌤️" },
    { day: "Tue", date: "17", temp: 25, icon: "⛅" },
    { day: "Wed", date: "18", temp: 22, icon: "🌧️" },
    { day: "Thu", date: "19", temp: 20, icon: "⛈️" },
    { day: "Fri", date: "20", temp: 23, icon: "🌤️" },
    { day: "Sat", date: "21", temp: 25, icon: "☀️" },
  ],
};

const API_KEY = "984c9250f06536a55e7347133876535d";

// Translation dictionary
const translations = {
  en: {
    searchPlaceholder: "Search location...",
    high: "High",
    low: "Low",
    todayForecast: "Today's Forecast",
    weekForecast: "7 Day Forecast",
    sunMoon: "Sun & Moon",
    sunrise: "Sunrise",
    sunset: "Sunset",
    weatherDetails: "Weather Details",
    wind: "Wind",
    humidity: "Humidity",
    visibility: "Visibility",
    pressure: "Pressure",
    liveMap: "Live Map",
    weatherConditions: {
      Clear: "Clear",
      Clouds: "Cloudy",
      Rain: "Rain",
      Snow: "Snow",
      Thunderstorm: "Thunderstorm",
      Mist: "Mist",
    },
  },
  hi: {
    searchPlaceholder: "स्थान खोजें...",
    high: "अधिकतम",
    low: "न्यूनतम",
    todayForecast: "आज का पूर्वानुमान",
    weekForecast: "7 दिन का पूर्वानुमान",
    sunMoon: "सूर्य और चंद्रमा",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    weatherDetails: "मौसम विवरण",
    wind: "हवा",
    humidity: "आर्द्रता",
    visibility: "दृश्यता",
    pressure: "दबाव",
    liveMap: "लाइव नक्शा",
    weatherConditions: {
      Clear: "साफ़",
      Clouds: "बादल",
      Rain: "बारिश",
      Snow: "बर्फ़",
      Thunderstorm: "तूफ़ान",
      Mist: "कोहरा",
    },
  },
};

export default function App() {
  const [query, setQuery] = useState("");
  const [weatherData, setWeatherData] = useState(mockWeatherData);
  const [language, setLanguage] = useState("en");
  const [isLocating, setIsLocating] = useState(false);

  const getLiveLocation = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported in your browser.");
      return;
    }

    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if (!window.isSecureContext && !isLocalhost) {
      alert("Live location works only on HTTPS or localhost.");
      return;
    }

    setIsLocating(true);

    try {
      if (navigator.permissions?.query) {
        const permission = await navigator.permissions.query({
          name: "geolocation" as PermissionName,
        });

        if (permission.state === "denied") {
          alert("Location access is blocked. Please allow it in browser settings.");
          return;
        }
      }

      const position = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        })
      );

      const { latitude, longitude } = position.coords;
      await fetchWeatherByCoords(latitude, longitude);
    } catch (error) {
      if (error && typeof error === "object" && "code" in error) {
        const geoError = error as GeolocationPositionError;
        if (geoError.code === geoError.PERMISSION_DENIED) {
          alert("Location permission denied. Please allow access and try again.");
          return;
        }
        if (geoError.code === geoError.TIMEOUT) {
          alert("Location request timed out. Please try again.");
          return;
        }
      }

      alert("Could not get your location.");
      console.error(error);
    } finally {
      setIsLocating(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=${language}`
      );
      const data = await res.json();

      if (!res.ok || Number(data.cod) >= 400) {
        throw new Error(data.message || "Failed to fetch weather for your location.");
      }

      setQuery(data.name);
      updateWeatherData(data);
    } catch (err) {
      console.error(err);
      alert("Unable to load weather for your current location.");
    }
  };

  const fetchWeatherByCity = async (city) => {
    if (!city.trim()) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=${language}`
      );

      const data = await res.json();
      setQuery(data.name);
      updateWeatherData(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateWeatherData = (data) => {
    const hourlyForecast = Array.from({ length: 8 }, (_, i) => ({
      time: `${(new Date().getHours() + i) % 24}:00`,
      temp: Math.round(data.main.temp + Math.sin(i) * 2),
      weather: data.weather[0].main,
    }));

    const weeklyForecast = Array.from({ length: 7 }, (_, i) => ({
      day: new Date(Date.now() + i * 86400000).toLocaleDateString(
        language === "hi" ? "hi-IN" : "en-US",
        { weekday: "short" }
      ),
      date: new Date(Date.now() + i * 86400000).getDate(),
      temp: Math.round(data.main.temp + Math.cos(i) * 3),
      icon: "☀️",
    }));

    setWeatherData({
      location: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      high: Math.round(data.main.temp_max),
      low: Math.round(data.main.temp_min),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility / 1000,
      sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
      sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
      hourly: hourlyForecast,
      weekly: weeklyForecast,
    });
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Rain":
        return "🌧️";
      case "Clouds":
        return "☁️";
      case "Clear":
        return "☀️";
      case "Snow":
        return "❄️";
      case "Thunderstorm":
        return "⛈️";
      default:
        return "🌤️";
    }
  };

  const t = translations[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* HEADER */}
      <div className="px-6 pt-8 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={24} />
              <Input
                type="text"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchWeatherByCity(query)}
                className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 rounded-full"
              />
            </div>

            <Button
              size="icon"
              onClick={getLiveLocation}
              disabled={isLocating}
              aria-label={isLocating ? "Detecting location" : "Use live location"}
              className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 border-white/20"
            >
              {isLocating ? <Loader2 size={20} className="animate-spin" /> : <MapPin size={24} />}
            </Button>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="h-12 bg-white/10 border-white/20 text-white rounded-full px-3"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-6">

              {/* CURRENT WEATHER */}
              <div className="relative rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 p-8">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={24} className="text-white/70" />
                      <span className="text-white/70">
                        {weatherData.location}, {weatherData.country}
                      </span>
                    </div>

                    <p className="text-white/90">
                      {new Date().toLocaleDateString(
                        language === "hi" ? "hi-IN" : "en-US",
                        { weekday: "long", month: "long", day: "numeric" }
                      )}
                    </p>
                  </div>
                  <div className="text-8xl">{getWeatherIcon(weatherData.condition)}</div>
                </div>

                <div className="mb-6">
                  <div className="flex items-start mb-2">
                    <span className="text-8xl lg:text-9xl">{weatherData.temperature}</span>
                    <span className="text-5xl mt-4">°C</span>
                  </div>

                  <p className="text-2xl mb-2">{t.weatherConditions[weatherData.condition] || weatherData.condition}</p>
                  <p className="text-white/70">{weatherData.description}</p>
                </div>

                <div className="flex gap-8">
                  <div>
                    <p className="text-white/70 text-sm">{t.high}</p>
                    <p className="text-2xl">{weatherData.high}°</p>
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">{t.low}</p>
                    <p className="text-2xl">{weatherData.low}°</p>
                  </div>
                </div>
              </div>

              {/* HOURLY FORECAST */}
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="mb-6">{t.todayForecast}</h3>
                <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                  {weatherData.hourly.map((hour, index) => (
                    <div key={index} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10">
                      <span className="text-sm text-white/70">{hour.time}</span>
                      <span className="text-3xl">{getWeatherIcon(hour.weather)}</span>
                      <span className="text-lg">{hour.temp}°</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WEEKLY FORECAST */}
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="mb-6">{t.weekForecast}</h3>
                <div className="grid grid-cols-7 gap-3">
                  {weatherData.weekly.map((day, index) => (
                    <div key={index} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10">
                      <span className="text-sm text-white/70">{day.day}</span>
                      <span className="text-sm text-white/50">{day.date}</span>
                      <span className="text-4xl">{day.icon}</span>
                      <span className="text-lg">{day.temp}°</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* SUN TIMES */}
              <div className="rounded-3xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="mb-6">{t.sunMoon}</h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-full bg-orange-500/20">
                        <Sunrise size={24} className="text-orange-300" />
                      </div>
                      <div>
                        <p className="text-sm text-white/70">{t.sunrise}</p>
                        <p className="text-xl">{weatherData.sunrise}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-full bg-purple-500/20">
                        <Sunset size={24} className="text-purple-300" />
                      </div>
                      <div>
                        <p className="text-sm text-white/70">{t.sunset}</p>
                        <p className="text-xl">{weatherData.sunset}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WEATHER DETAILS */}
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
                <h3 className="mb-6">{t.weatherDetails}</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind size={24} className="text-blue-300" />
                      <span className="text-sm text-white/70">{t.wind}</span>
                    </div>
                    <p className="text-2xl">{weatherData.windSpeed}</p>
                    <p className="text-sm text-white/50">km/h</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets size={24} className="text-cyan-300" />
                      <span className="text-sm text-white/70">{t.humidity}</span>
                    </div>
                    <p className="text-2xl">{weatherData.humidity}</p>
                    <p className="text-sm text-white/50">%</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye size={24} className="text-purple-300" />
                      <span className="text-sm text-white/70">{t.visibility}</span>
                    </div>
                    <p className="text-2xl">{weatherData.visibility}</p>
                    <p className="text-sm text-white/50">km</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge size={24} className="text-pink-300" />
                      <span className="text-sm text-white/70">{t.pressure}</span>
                    </div>
                    <p className="text-2xl">{weatherData.pressure}</p>
                    <p className="text-sm text-white/50">mb</p>
                  </div>
                </div>
              </div>

              {/* MAP */}
              <div
                className="p-4 rounded-3xl bg-white/50 backdrop-blur-xl border border-white/10"
                style={{ height: "375px" }}
              >
                <h3 className="mb-4">{t.liveMap}</h3>
                <div
                  className="rounded-2xl overflow-hidden border border-white/10"
                  style={{ height: "90%" }}
                >
                  <iframe
                    width="100%"
                    height="100%"
                    loading="lazy"
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${weatherData.location}&output=embed`}
                  ></iframe>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
