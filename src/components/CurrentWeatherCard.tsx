import React from "react";
import { WeatherIntelligenceData } from "../types";
import { WeatherIcon } from "./WeatherIcon";
import { getWindDirectionLabel, formatDateLabel } from "../utils";
import { motion } from "motion/react";

interface CurrentWeatherCardProps {
  data: WeatherIntelligenceData;
  id?: string;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data, id = "current-weather-card" }) => {
  const { city, current } = data;
  const condition = current.condition;

  // Format local retrieval time
  const formatTime = (timeStr: string) => {
    try {
      const date = new Date(timeStr);
      return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    } catch {
      return timeStr;
    }
  };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden w-full max-w-2xl mx-auto rounded-3xl border border-slate-200/60 shadow-md bg-linear-to-br ${condition.bgGradient} p-6 md:p-8 flex flex-col justify-between transition-all duration-500`}
    >
      {/* Decorative background glow matching weather gradient */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header section with Location & Date */}
      <div id="current-weather-header" className="flex items-start justify-between gap-4 z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-800">
            <WeatherIcon name="MapPin" size={18} className="text-slate-500 shrink-0" />
            <h2 id="current-city-name" className="text-2xl font-bold tracking-tight text-slate-800">
              {city.name}
            </h2>
            {city.country_code && (
              <span id="current-country-code" className="text-xs bg-slate-800/10 text-slate-700 font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                {city.country_code}
              </span>
            )}
          </div>
          <p id="current-location-detail" className="text-xs text-slate-500 font-medium font-sans">
            {[city.admin1, city.country].filter(Boolean).join(", ")}
          </p>
        </div>
        <div className="text-right space-y-1">
          <p id="current-date-label" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            {formatDateLabel(current.time.split("T")[0])}
          </p>
          <p id="current-time-label" className="text-xs text-slate-400 font-mono">
            Updated at {formatTime(current.time)}
          </p>
        </div>
      </div>

      {/* Main Temperature & Weather Icon Section */}
      <div id="current-weather-body" className="my-8 md:my-10 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
        <div className="flex items-start">
          <span id="current-temperature-val" className="text-7xl md:text-8xl font-black font-sans text-slate-800 tracking-tighter">
            {Math.round(current.temp)}
          </span>
          <span className="text-3xl md:text-4xl font-bold text-slate-500 mt-2 font-sans">°C</span>
        </div>

        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-2">
          <div className={`p-4 rounded-2xl bg-white/45 backdrop-blur-xs border border-white/40 shadow-xs`}>
            <WeatherIcon name={condition.iconName} size={64} className={`${condition.textColor} animate-pulse`} />
          </div>
          <span id="current-condition-label" className="text-xl font-extrabold text-slate-800 tracking-tight mt-1">
            {condition.label}
          </span>
        </div>
      </div>

      {/* Sub metrics footer panel (Windspeed, wind direction, precipitation) */}
      <div
        id="current-weather-footer"
        className="grid grid-cols-2 gap-4 border-t border-slate-200/40 pt-5 mt-2 z-10 font-sans"
      >
        <div id="current-metric-wind" className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/60 text-slate-700">
            <WeatherIcon name="Wind" size={18} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Wind speed</p>
            <p id="current-windspeed-val" className="text-sm font-bold text-slate-800">
              {current.windspeed} km/h{" "}
              <span className="text-xs font-medium text-slate-500">
                ({getWindDirectionLabel(current.winddirection)})
              </span>
            </p>
          </div>
        </div>

        <div id="current-metric-temp-range" className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/60 text-slate-700">
            <WeatherIcon name="Thermometer" size={18} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider font-sans">Coordinates</p>
            <p id="current-coordinates-val" className="text-sm font-mono font-semibold text-slate-800">
              {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
