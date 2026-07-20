import React from "react";
import { DailyForecastItem } from "../types";
import { WeatherIcon } from "./WeatherIcon";
import { motion } from "motion/react";

interface ForecastGridProps {
  forecast: DailyForecastItem[];
  id?: string;
}

export const ForecastGrid: React.FC<ForecastGridProps> = ({ forecast, id = "forecast-grid" }) => {
  return (
    <div id={id} className="w-full max-w-5xl mx-auto mt-8 space-y-6">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <WeatherIcon name="Calendar" className="text-slate-500" size={20} />
        <h3 id="forecast-heading-text" className="text-lg font-bold tracking-tight text-slate-800">
          7-Day Weather Intel & Daily Planner
        </h3>
      </div>

      <div
        id="forecast-items-container"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4"
      >
        {forecast.map((item, index) => {
          const { condition } = item;
          const isToday = index === 0;

          return (
            <motion.div
              key={item.date}
              id={`forecast-card-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl p-4 flex flex-col justify-between border transition-all duration-300 ${
                isToday
                  ? "bg-linear-to-b from-sky-500/10 to-blue-500/5 border-sky-200/60 shadow-xs ring-1 ring-sky-500/20"
                  : "bg-white border-slate-200/50 hover:shadow-md hover:border-slate-350"
              }`}
            >
              {isToday && (
                <span id={`forecast-card-today-badge`} className="absolute top-2.5 right-2.5 bg-sky-500 text-[10px] font-extrabold text-white px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                  Today
                </span>
              )}

              {/* Day & Date Headers */}
              <div className="space-y-0.5">
                <p id={`forecast-item-day-${index}`} className="text-sm font-extrabold text-slate-800">
                  {item.dayName}
                </p>
                <p id={`forecast-item-date-${index}`} className="text-xs text-slate-400 font-medium">
                  {item.date}
                </p>
              </div>

              {/* Visual Icon & Status */}
              <div className="my-4 flex items-center justify-between xl:flex-col xl:items-center xl:my-5 gap-2">
                <div className={`p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/10 flex items-center justify-center`}>
                  <WeatherIcon name={condition.iconName} size={36} className={`${condition.textColor}`} />
                </div>
                <div className="text-right xl:text-center">
                  <p id={`forecast-item-condition-label-${index}`} className="text-xs font-bold text-slate-700">
                    {condition.label}
                  </p>
                  {item.precipitation > 0 && (
                    <p id={`forecast-item-precipitation-label-${index}`} className="text-[10px] text-blue-500 font-semibold flex items-center justify-end xl:justify-center gap-0.5 mt-0.5">
                      <WeatherIcon name="Droplets" size={10} />
                      {item.precipitation.toFixed(1)} mm
                    </p>
                  )}
                </div>
              </div>

              {/* Temperature Columns */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-1 text-sm font-sans">
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 block uppercase font-medium">Max</span>
                  <span id={`forecast-item-temp-max-${index}`} className="font-extrabold text-slate-800">
                    {Math.round(item.maxTemp)}°
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-medium">Min</span>
                  <span id={`forecast-item-temp-min-${index}`} className="font-extrabold text-slate-500">
                    {Math.round(item.minTemp)}°
                  </span>
                </div>
              </div>

              {/* Action Planning recommendation */}
              <div
                id={`forecast-item-recommendation-${index}`}
                className={`mt-3.5 pt-2.5 border-t border-dashed border-slate-150 text-[11px] font-medium leading-relaxed ${
                  item.precipitation > 0.5
                    ? "text-blue-600 font-semibold bg-blue-50/50 -mx-4 -mb-4 p-3.5"
                    : "text-slate-500"
                }`}
              >
                {item.recommendation}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
