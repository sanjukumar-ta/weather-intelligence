import React from "react";
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  CloudLightning,
  SunDim,
  Wind,
  Droplets,
  Compass,
  Thermometer,
  Search,
  MapPin,
  AlertCircle,
  Calendar,
} from "lucide-react";

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, className = "", size = 24 }) => {
  switch (name) {
    case "Sun":
      return <Sun className={className} size={size} id={`icon-sun-${name}`} />;
    case "Moon":
      return <Moon className={className} size={size} id={`icon-moon-${name}`} />;
    case "Cloud":
      return <Cloud className={className} size={size} id={`icon-cloud-${name}`} />;
    case "CloudSun":
      return <CloudSun className={className} size={size} id={`icon-cloudsun-${name}`} />;
    case "CloudRain":
      return <CloudRain className={className} size={size} id={`icon-cloudrain-${name}`} />;
    case "CloudDrizzle":
      return <CloudDrizzle className={className} size={size} id={`icon-clouddrizzle-${name}`} />;
    case "CloudSnow":
      return <CloudSnow className={className} size={size} id={`icon-cloudsnow-${name}`} />;
    case "CloudFog":
      return <CloudFog className={className} size={size} id={`icon-cloudfog-${name}`} />;
    case "CloudLightning":
      return <CloudLightning className={className} size={size} id={`icon-cloudlightning-${name}`} />;
    case "SunDim":
      return <SunDim className={className} size={size} id={`icon-sundim-${name}`} />;
    case "Wind":
      return <Wind className={className} size={size} id={`icon-wind-${name}`} />;
    case "Droplets":
      return <Droplets className={className} size={size} id={`icon-droplets-${name}`} />;
    case "Compass":
      return <Compass className={className} size={size} id={`icon-compass-${name}`} />;
    case "Thermometer":
      return <Thermometer className={className} size={size} id={`icon-thermometer-${name}`} />;
    case "Search":
      return <Search className={className} size={size} id={`icon-search-${name}`} />;
    case "MapPin":
      return <MapPin className={className} size={size} id={`icon-mappin-${name}`} />;
    case "AlertCircle":
      return <AlertCircle className={className} size={size} id={`icon-alertcircle-${name}`} />;
    case "Calendar":
      return <Calendar className={className} size={size} id={`icon-calendar-${name}`} />;
    default:
      return <SunDim className={className} size={size} id={`icon-default-${name}`} />;
  }
};
