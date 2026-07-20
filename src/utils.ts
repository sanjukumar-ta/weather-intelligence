import { WeatherConditionInfo, DailyForecastItem } from "./types";

/**
 * Maps Open-Meteo WMO weather codes to user-friendly labels, icons, and styling themes
 */
export function getWeatherCondition(code: number, isDay: boolean = true): WeatherConditionInfo {
  // WMO weather codes: https://open-meteo.com/en/docs
  switch (code) {
    case 0: // Clear sky
      return {
        label: isDay ? "Sunny" : "Clear Night",
        iconName: isDay ? "Sun" : "Moon",
        bgGradient: isDay 
          ? "from-amber-50 to-orange-100 dark:from-amber-950/20 dark:to-orange-950/20" 
          : "from-slate-900 to-indigo-950",
        textColor: isDay ? "text-amber-600" : "text-indigo-300",
      };
    case 1: // Mainly clear
    case 2: // Partly cloudy
      return {
        label: "Partly Cloudy",
        iconName: "CloudSun",
        bgGradient: "from-sky-50 to-blue-100 dark:from-sky-950/20 dark:to-blue-950/20",
        textColor: "text-sky-600 dark:text-sky-400",
      };
    case 3: // Overcast
      return {
        label: "Overcast",
        iconName: "Cloud",
        bgGradient: "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900",
        textColor: "text-slate-600 dark:text-slate-400",
      };
    case 45: // Fog
    case 48: // Depositing rime fog
      return {
        label: "Foggy",
        iconName: "CloudFog",
        bgGradient: "from-zinc-100 to-slate-200 dark:from-zinc-800 dark:to-slate-900",
        textColor: "text-zinc-600 dark:text-zinc-400",
      };
    case 51: // Drizzle: Light
    case 53: // Drizzle: Moderate
    case 55: // Drizzle: Dense
      return {
        label: "Drizzle",
        iconName: "CloudDrizzle",
        bgGradient: "from-teal-50 to-cyan-100 dark:from-teal-950/20 dark:to-cyan-950/20",
        textColor: "text-teal-600 dark:text-teal-400",
      };
    case 56: // Freezing drizzle: Light
    case 57: // Freezing drizzle: Dense
    case 66: // Freezing rain: Light
    case 67: // Freezing rain: Heavy
      return {
        label: "Freezing Rain",
        iconName: "CloudSnow",
        bgGradient: "from-indigo-50 to-blue-200 dark:from-indigo-950/20 dark:to-blue-950/20",
        textColor: "text-indigo-600 dark:text-indigo-400",
      };
    case 61: // Rain: Slight
    case 63: // Rain: Moderate
    case 65: // Rain: Heavy
      return {
        label: "Rainy",
        iconName: "CloudRain",
        bgGradient: "from-blue-50 to-indigo-150 dark:from-blue-950/20 dark:to-indigo-950/20",
        textColor: "text-blue-600 dark:text-blue-400",
      };
    case 71: // Snow fall: Slight
    case 73: // Snow fall: Moderate
    case 75: // Snow fall: Heavy
    case 77: // Snow grains
    case 85: // Snow showers: Slight
    case 86: // Snow showers: Heavy
      return {
        label: "Snowy",
        iconName: "CloudSnow",
        bgGradient: "from-rose-50 to-slate-100 dark:from-rose-950/10 dark:to-slate-900",
        textColor: "text-rose-500 dark:text-rose-400",
      };
    case 80: // Rain showers: Slight
    case 81: // Rain showers: Moderate
    case 82: // Rain showers: Violent
      return {
        label: "Rain Showers",
        iconName: "CloudRain",
        bgGradient: "from-blue-100 to-sky-200 dark:from-blue-900/20 dark:to-sky-950/20",
        textColor: "text-blue-700 dark:text-blue-350",
      };
    case 95: // Thunderstorm: Slight or moderate
    case 96: // Thunderstorm with hail: Slight
    case 99: // Thunderstorm with hail: Heavy
      return {
        label: "Thunderstorm",
        iconName: "CloudLightning",
        bgGradient: "from-purple-50 to-violet-150 dark:from-purple-950/20 dark:to-violet-950/20",
        textColor: "text-purple-600 dark:text-purple-400",
      };
    default:
      return {
        label: "Unknown",
        iconName: "SunDim",
        bgGradient: "from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900",
        textColor: "text-slate-500 dark:text-slate-400",
      };
  }
}

/**
 * Generates custom planning advice based on precipitation, temperatures, and weather codes.
 */
export function generatePlanningRecommendation(
  code: number,
  maxTemp: number,
  precipitation: number
): string {
  if (precipitation > 1.0) {
    if (code >= 71 && code <= 86) {
      return "Bundle up! Heavy snow accumulation expected.";
    }
    return "Bring an umbrella! Moderate to heavy rain expected.";
  }
  
  if (precipitation > 0.1) {
    return "Carry a light umbrella or jacket for drizzles.";
  }

  // Temperature based planning
  if (maxTemp >= 32) {
    return "Intense heat! Stay hydrated and seek shade.";
  }
  if (maxTemp >= 25) {
    return "Warm and beautiful. Excellent day for outdoor activity.";
  }
  if (maxTemp < 5) {
    return "Freezing weather. Dress in warm, layered garments.";
  }
  if (maxTemp < 13) {
    return "Chilly day. Grab a warm coat before heading out.";
  }

  // Weather code specific advice
  if (code === 45 || code === 48) {
    return "Dense fog. Drive carefully and plan extra transit time.";
  }
  if (code === 95 || code === 96 || code === 99) {
    return "Thunderstorm hazard. Stay indoors and avoid high trees.";
  }

  return "Mild weather. Great conditions for a walk or run!";
}

/**
 * Helper to get a short day string (e.g. "Mon", "Tue") or "Today"
 */
export function formatDayName(dateStr: string, index: number): string {
  if (index === 0) return "Today";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

/**
 * Formats a raw YYYY-MM-DD date string into "Month DD" (e.g. "Jul 19")
 */
export function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/**
 * Returns wind direction as ordinal directions (e.g. "N", "SW")
 */
export function getWindDirectionLabel(degrees: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(((degrees % 360) / 45)) % 8;
  return directions[index];
}
