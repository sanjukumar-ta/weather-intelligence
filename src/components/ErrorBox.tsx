import React from "react";
import { WeatherIcon } from "./WeatherIcon";
import { motion } from "motion/react";

interface ErrorBoxProps {
  message: string;
  onClear?: () => void;
  id?: string;
}

export const ErrorBox: React.FC<ErrorBoxProps> = ({ message, onClear, id = "error-box" }) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-xl mx-auto bg-rose-50/90 backdrop-blur-md border border-rose-200/80 rounded-2xl p-5 shadow-sm flex items-start gap-4 text-left"
    >
      <div className="p-2 bg-rose-100 rounded-xl text-rose-600 shrink-0 mt-0.5">
        <WeatherIcon name="AlertCircle" size={22} className="stroke-[2.5]" />
      </div>
      
      <div className="flex-1 space-y-1.5">
        <h4 id="error-title-text" className="font-bold text-rose-800 text-base">
          Retrieval Failure
        </h4>
        <p id="error-message-text" className="text-sm text-rose-700 font-medium leading-relaxed">
          {message}
        </p>
        <div className="text-xs text-rose-600/80 font-sans space-y-1 pt-1 border-t border-rose-200/40 mt-1">
          <p className="font-semibold">Helpful suggestions:</p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>Verify the spelling of the city (e.g., "New York" instead of "NewYorkk").</li>
            <li>Make sure the city exists or try adding the state/country (e.g., "Paris, FR").</li>
            <li>Check your network connection to the Open-Meteo REST service.</li>
          </ul>
        </div>
      </div>

      {onClear && (
        <button
          id="error-dismiss-btn"
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-150 hover:bg-rose-200/50 px-2.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
        >
          Dismiss
        </button>
      )}
    </motion.div>
  );
};
