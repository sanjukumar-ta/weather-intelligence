export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  country_code?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface DailyForecastData {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
  precipitation_sum: number[];
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: CurrentWeather;
  daily: DailyForecastData;
}

export interface WeatherConditionInfo {
  label: string;
  iconName: string;
  bgGradient: string; // Tailwind gradient classes
  textColor: string;
}

export interface DailyForecastItem {
  date: string;
  dayName: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  precipitation: number;
  recommendation: string;
  condition: WeatherConditionInfo;
}

export interface WeatherIntelligenceData {
  city: GeocodingResult;
  current: {
    temp: number;
    windspeed: number;
    winddirection: number;
    weatherCode: number;
    isDay: boolean;
    time: string;
    condition: WeatherConditionInfo;
  };
  forecast: DailyForecastItem[];
}
