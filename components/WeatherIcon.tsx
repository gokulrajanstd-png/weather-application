import React from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog, CloudSun } from 'lucide-react';

interface WeatherIconProps {
  type: string;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ type, className = "w-6 h-6" }) => {
  const normalizedType = type.toLowerCase();

  switch (normalizedType) {
    case 'sun':
    case 'clear':
      return <Sun className={`${className} text-yellow-500`} />;
    case 'cloud':
    case 'cloudy':
    case 'overcast':
      return <Cloud className={`${className} text-gray-500`} />;
    case 'rain':
    case 'drizzle':
      return <CloudRain className={`${className} text-blue-400`} />;
    case 'snow':
      return <CloudSnow className={`${className} text-blue-200`} />;
    case 'storm':
    case 'thunder':
      return <CloudLightning className={`${className} text-purple-600`} />;
    case 'mist':
    case 'fog':
      return <CloudFog className={`${className} text-gray-400`} />;
    case 'cloud-sun':
    case 'partly cloudy':
      return <CloudSun className={`${className} text-orange-300`} />;
    default:
      return <Sun className={`${className} text-yellow-500`} />;
  }
};

export default WeatherIcon;