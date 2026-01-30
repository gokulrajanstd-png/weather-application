import React from 'react';
import { CurrentWeather, Theme } from '../types';
import { Sunrise, Sunset, Wind, Droplets, Sun, Eye, Gauge, Activity } from 'lucide-react';
import { AIR_QUALITY_COLORS, AIR_QUALITY_LABELS } from '../constants';

interface Props {
  data: CurrentWeather;
  theme: Theme;
}

interface DetailCardProps {
  title: string;
  value: string | number;
  sub?: string;
  icon: React.ReactNode;
  colorClass?: string;
  theme: Theme;
}

const DetailCard: React.FC<DetailCardProps> = ({ title, value, sub, icon, colorClass, theme }) => (
  <div className={`p-5 rounded-2xl border flex flex-col justify-between hover:shadow-md transition-all duration-300 ${theme.panel}`}>
    <div className={`flex items-center space-x-2 mb-3 opacity-80 ${theme.secondary}`}>
      {icon}
      <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
    </div>
    <div>
      <div className={`text-2xl font-bold ${colorClass || theme.primary}`}>{value}</div>
      {sub && <div className={`text-sm mt-1 opacity-70 ${theme.secondary}`}>{sub}</div>}
    </div>
  </div>
);

const WeatherDetails: React.FC<Props> = ({ data, theme }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <DetailCard 
        title="UV Index" 
        value={data.uvIndex} 
        sub={data.uvIndex > 5 ? "High Protection" : "Low Protection"}
        icon={<Sun className="w-4 h-4" />}
        colorClass={data.uvIndex > 5 ? "text-orange-500" : undefined}
        theme={theme}
      />
      <DetailCard 
        title="Sunrise & Sunset" 
        value={data.sunrise} 
        sub={`Sunset: ${data.sunset}`}
        icon={<Sunrise className="w-4 h-4" />}
        theme={theme}
      />
      <DetailCard 
        title="Air Quality" 
        value={AIR_QUALITY_LABELS[data.airQuality]} 
        sub={`Index: ${data.airQuality}`}
        icon={<Activity className="w-4 h-4" />}
        colorClass={AIR_QUALITY_COLORS[data.airQuality]}
        theme={theme}
      />
      <DetailCard 
        title="Precipitation" 
        value={`${data.precipitation} mm`} 
        sub="in last 24h"
        icon={<Droplets className="w-4 h-4" />}
        theme={theme}
      />
      <DetailCard 
        title="Pressure" 
        value={`${data.pressure} hPa`} 
        icon={<Gauge className="w-4 h-4" />}
        theme={theme}
      />
       <DetailCard 
        title="Wind Direction" 
        value={data.windDir} 
        icon={<Wind className="w-4 h-4" />}
        theme={theme}
      />
    </div>
  );
};

export default WeatherDetails;