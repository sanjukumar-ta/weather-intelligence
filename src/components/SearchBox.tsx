import React, { useState } from "react";
import { WeatherIcon } from "./WeatherIcon";

interface SearchBoxProps {
  onSearch: (cityName: string) => void;
  isLoading: boolean;
  id?: string;
}

const QUICK_CITIES = ["New York", "London", "Tokyo", "Sydney", "Paris"];

export const SearchBox: React.FC<SearchBoxProps> = ({ onSearch, isLoading, id = "search-box" }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  const handleQuickClick = (city: string) => {
    if (!isLoading) {
      setQuery(city);
      onSearch(city);
    }
  };

  return (
    <div id={id} className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute left-4 text-slate-400 pointer-events-none">
          <WeatherIcon name="Search" size={20} className="stroke-[2.5]" />
        </div>
        <input
          id="city-search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city... (e.g., San Francisco, Berlin, Tokyo)"
          className="w-full pl-12 pr-28 py-3.5 bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-sm text-slate-800 placeholder-slate-400 font-sans text-base font-medium transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 focus:bg-white hover:border-slate-300 hover:shadow-md"
          disabled={isLoading}
        />
        <button
          id="search-submit-btn"
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute right-2.5 px-5 py-2 bg-slate-900 hover:bg-slate-850 disabled:bg-slate-300 text-white font-sans text-sm font-semibold rounded-xl shadow-sm transition-all duration-200 focus:outline-hidden focus:ring-2 focus:ring-slate-900/40 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] flex items-center gap-1.5"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-1 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                id="search-loading-spinner"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Searching</span>
            </>
          ) : (
            "Search"
          )}
        </button>
      </form>

      {/* Quick city tags */}
      <div id="quick-city-suggestions" className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-slate-400 font-medium">Popular:</span>
        {QUICK_CITIES.map((city) => (
          <button
            key={city}
            id={`quick-city-${city.toLowerCase().replace(" ", "-")}`}
            type="button"
            onClick={() => handleQuickClick(city)}
            disabled={isLoading}
            className="px-3 py-1.5 bg-slate-100 hover:bg-sky-50 hover:text-sky-600 border border-slate-200/40 rounded-full text-slate-600 font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};
