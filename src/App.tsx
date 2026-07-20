import { useState, useEffect } from "react";
import { SearchBox } from "./components/SearchBox";
import { CurrentWeatherCard } from "./components/CurrentWeatherCard";
import { ForecastGrid } from "./components/ForecastGrid";
import { ErrorBox } from "./components/ErrorBox";
import { WeatherIcon } from "./components/WeatherIcon";
import {
  WeatherIntelligenceData,
  GeocodingResponse,
  WeatherResponse,
  DailyForecastItem,
} from "./types";
import {
  getWeatherCondition,
  generatePlanningRecommendation,
  formatDayName,
  formatDateLabel,
} from "./utils";
import { motion, AnimatePresence } from "motion/react";

const HISTORY_KEY = "weather_intel_recent_searches";
const DEFAULT_CITY = "San Francisco";

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherIntelligenceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load search history and default city on mount
  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.slice(0, 5));
        }
      } catch (e) {
        console.error("Failed to parse search history", e);
      }
    }
    
    // Fetch default city
    handleCitySearch(DEFAULT_CITY, false);
  }, []);

  // Main search orchestrator
  const handleCitySearch = async (cityName: string, addToHistory: boolean = true) => {
    setIsLoading(true);
    setError(null);
    setLoadingStep("Resolving geographical coordinates...");

    try {
      // 1. Geocode city name to latitude/longitude
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        cityName
      )}&count=1&language=en&format=json`;

      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) {
        throw new Error("Geocoding service unavailable. Please check your internet connection.");
      }

      const geoData: GeocodingResponse = await geoRes.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(
          `We couldn't locate the city "${cityName}". Please double-check the spelling or try adding a country name (e.g., "Paris, FR").`
        );
      }

      const targetCity = geoData.results[0];
      const { latitude, longitude, name, country, admin1, country_code } = targetCity;

      // Update loading status
      setLoadingStep(`Retrieving forecast matrix for ${name}...`);

      // 2. Fetch forecast data
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum&timezone=auto`;

      const weatherRes = await fetch(forecastUrl);
      if (!weatherRes.ok) {
        throw new Error(`Weather forecasting service failed. Please try again later.`);
      }

      const weatherDataRaw: WeatherResponse = await weatherRes.json();

      // 3. Process daily forecast items
      const daily = weatherDataRaw.daily;
      const forecastItems: DailyForecastItem[] = daily.time.map((dateStr, idx) => {
        const maxTemp = daily.temperature_2m_max[idx];
        const minTemp = daily.temperature_2m_min[idx];
        const code = daily.weathercode[idx];
        const precip = daily.precipitation_sum[idx];

        return {
          date: formatDateLabel(dateStr),
          dayName: formatDayName(dateStr, idx),
          maxTemp,
          minTemp,
          weatherCode: code,
          precipitation: precip,
          recommendation: generatePlanningRecommendation(code, maxTemp, precip),
          condition: getWeatherCondition(code, true),
        };
      });

      // 4. Assemble final combined data structure
      const currentCondition = getWeatherCondition(
        weatherDataRaw.current_weather.weathercode,
        weatherDataRaw.current_weather.is_day === 1
      );

      const assembledWeather: WeatherIntelligenceData = {
        city: targetCity,
        current: {
          temp: weatherDataRaw.current_weather.temperature,
          windspeed: weatherDataRaw.current_weather.windspeed,
          winddirection: weatherDataRaw.current_weather.winddirection,
          weatherCode: weatherDataRaw.current_weather.weathercode,
          isDay: weatherDataRaw.current_weather.is_day === 1,
          time: weatherDataRaw.current_weather.time,
          condition: currentCondition,
        },
        forecast: forecastItems,
      };

      setWeatherData(assembledWeather);

      // 5. Update history
      if (addToHistory) {
        updateSearchHistory(name);
      }
    } catch (err: any) {
      console.error("Weather search failed", err);
      setError(err.message || "An unexpected error occurred while fetching weather details.");
    } finally {
      setIsLoading(false);
      setLoadingStep("");
    }
  };

  const updateSearchHistory = (cityName: string) => {
    setRecentSearches((prev) => {
      // De-duplicate and put most recent at the front
      const filtered = prev.filter((item) => item.toLowerCase() !== cityName.toLowerCase());
      const updated = [cityName, ...filtered].slice(0, 5);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    localStorage.removeItem(HISTORY_KEY);
    setRecentSearches([]);
  };

  return (
    <div id="weather-app-container" className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100/60 pb-16 flex flex-col justify-between">
      {/* Top Header / Branding */}
      <header id="app-header" className="w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-900 rounded-xl text-white shadow-sm flex items-center justify-center">
              <WeatherIcon name="Sun" size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 id="app-title" className="text-xl font-extrabold tracking-tight text-slate-900">
                Weather Intelligence
              </h1>
              <p id="app-subtitle" className="text-xs text-slate-400 font-medium">
                High-precision meteorological telemetry & analytics
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span id="system-status-indicator">Connected to Open-Meteo REST API</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main id="app-main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-8">
        
        {/* Search Segment wrapper */}
        <section id="search-section" className="space-y-4">
          <SearchBox onSearch={(city) => handleCitySearch(city, true)} isLoading={isLoading} />
        </section>

        {/* Dynamic content rendering with AnimatePresence */}
        <div id="dynamic-display-container" className="min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading-state"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-16 space-y-4 text-center"
                id="loading-skeleton-container"
              >
                <div className="relative flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin" />
                  <WeatherIcon name="SunDim" className="absolute text-slate-400 animate-pulse" size={24} />
                </div>
                <div className="space-y-1">
                  <p id="loading-step-text" className="text-sm font-bold text-slate-800 animate-pulse">
                    {loadingStep}
                  </p>
                  <p className="text-xs text-slate-400">Synchronizing public satellite streams...</p>
                </div>
              </motion.div>
            )}

            {!isLoading && error && (
              <motion.div
                key="error-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-6"
                id="error-state-wrapper"
              >
                <ErrorBox message={error} onClear={() => setError(null)} />
              </motion.div>
            )}

            {!isLoading && !error && weatherData && (
              <motion.div
                key="weather-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
                id="weather-results-wrapper"
              >
                {/* Current weather analytics */}
                <section id="current-weather-section">
                  <CurrentWeatherCard data={weatherData} />
                </section>

                {/* 7-Day Forecast Grid */}
                <section id="forecast-section">
                  <ForecastGrid forecast={weatherData.forecast} />
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Recent Searches history panel */}
        {recentSearches.length > 0 && (
          <section id="recent-searches-section" className="border-t border-slate-200/50 pt-6 max-w-2xl mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span>Recent Enquiries</span>
              <button
                id="clear-history-btn"
                onClick={clearHistory}
                className="text-slate-400 hover:text-slate-600 transition-colors duration-150 cursor-pointer"
              >
                Clear History
              </button>
            </div>
            <div id="recent-searches-pills" className="flex flex-wrap gap-2">
              {recentSearches.map((city) => (
                <button
                  key={city}
                  id={`history-pill-${city.toLowerCase().replace(" ", "-")}`}
                  onClick={() => handleCitySearch(city, false)}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-800 shadow-xs transition-all duration-150 cursor-pointer flex items-center gap-1"
                >
                  <WeatherIcon name="MapPin" size={12} className="text-slate-400" />
                  {city}
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Elegant Footer */}
      <footer id="app-footer" className="w-full border-t border-slate-200/40 pt-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-slate-400 font-medium">
            Weather Intelligence Platform is powered by Open-Meteo REST service endpoints.
          </p>
          <p className="text-[10px] text-slate-400 font-mono">
            Unauthenticated • SSL Encrypted • Zero Client-Side Secrets
          </p>
        </div>
      </footer>
    </div>
  );
}
