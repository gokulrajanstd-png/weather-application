import React from 'react';
import { CurrentWeather as CurrentWeatherType, TemperatureUnit, Theme } from '../types';
import { formatTemp } from '../constants';
import WeatherIcon from './WeatherIcon';
import { MapPin, Calendar, Clock } from 'lucide-react';

interface Props {
  data: CurrentWeatherType;
  location: { city: string; region: string; country: string };
  unit: TemperatureUnit;
  lastUpdated: string;
  theme: Theme;
}

const CurrentWeather: React.FC<Props> = ({ data, location, unit, lastUpdated, theme }) => {
  const date = new Date();

  return (
    <div className={`rounded-3xl p-6 md:p-10 shadow-sm border relative overflow-hidden transition-all duration-500 ${theme.panel}`}>
      
      {/* Decorative background element - matches theme chart color but very transparent */}
      <div 
        className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-500"
        style={{ backgroundColor: theme.chart }}
      ></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10">
        <div>
          <div className={`flex items-center space-x-2 ${theme.secondary} mb-1 transition-colors duration-500`}>
            <MapPin className="w-4 h-4" />
            <span className="font-medium tracking-wide text-sm uppercase">{location.city}, {location.country}</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold tracking-tight mt-2 ${theme.primary} transition-colors duration-500`}>
            {formatTemp(data.temp, unit)}
          </h2>
          <p className={`${theme.secondary} mt-2 text-lg capitalize flex items-center gap-2 transition-colors duration-500`}>
            {data.description}
          </p>
        </div>

        <div className="mt-6 md:mt-0 flex flex-col items-start md:items-end text-right">
           <WeatherIcon type={data.icon} className="w-24 h-24 md:w-32 md:h-32 mb-4 drop-shadow-sm" />
           <div className={`flex items-center space-x-4 text-sm ${theme.secondary} opacity-80`}>
             <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
             </div>
             <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Last updated: {lastUpdated}</span>
             </div>
           </div>
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-slate-100/50 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center md:text-left">
              <span className={`${theme.secondary} text-xs font-semibold uppercase opacity-70`}>Feels Like</span>
              <p className={`text-xl font-bold ${theme.primary}`}>{formatTemp(data.feelsLike, unit)}</p>
          </div>
          <div className="text-center md:text-left">
              <span className={`${theme.secondary} text-xs font-semibold uppercase opacity-70`}>Wind</span>
              <p className={`text-xl font-bold ${theme.primary}`}>{data.windSpeed} <span className="text-sm font-normal opacity-60">km/h</span></p>
          </div>
          <div className="text-center md:text-left">
              <span className={`${theme.secondary} text-xs font-semibold uppercase opacity-70`}>Humidity</span>
              <p className={`text-xl font-bold ${theme.primary}`}>{data.humidity}%</p>
          </div>
          <div className="text-center md:text-left">
              <span className={`${theme.secondary} text-xs font-semibold uppercase opacity-70`}>Visibility</span>
              <p className={`text-xl font-bold ${theme.primary}`}>{data.visibility} <span className="text-sm font-normal opacity-60">km</span></p>
          </div>
      </div>
    </div>
  );
};

export default CurrentWeather;