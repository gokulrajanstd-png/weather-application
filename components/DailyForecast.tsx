import React from 'react';
import { DailyForecast as DailyForecastType, TemperatureUnit, Theme } from '../types';
import { formatTemp } from '../constants';
import WeatherIcon from './WeatherIcon';
import { Droplets } from 'lucide-react';

interface Props {
  forecast: DailyForecastType[];
  unit: TemperatureUnit;
  theme: Theme;
}

const DailyForecast: React.FC<Props> = ({ forecast, unit, theme }) => {
  return (
    <div className={`rounded-3xl p-6 shadow-sm border h-full transition-all duration-500 ${theme.panel}`}>
      <h3 className={`text-lg font-bold ${theme.primary} mb-6`}>7-Day Forecast</h3>
      <div className="space-y-6">
        {forecast.map((day, index) => (
          <div key={index} className="flex items-center justify-between group cursor-default hover:bg-white/50 p-2 rounded-xl transition-all duration-300">
            <div className="w-16">
              <p className={`font-semibold ${theme.primary}`}>{day.dayName}</p>
              <p className={`text-xs ${theme.secondary} opacity-80`}>{day.date}</p>
            </div>
            
            <div className="flex items-center space-x-2 flex-1 justify-center">
               <div className="flex flex-col items-center">
                <WeatherIcon type={day.icon} className="w-8 h-8 group-hover:scale-110 transition-transform duration-200" />
                {day.rainChance > 0 && (
                  <div className="flex items-center text-xs text-blue-500 font-medium mt-1">
                    <Droplets className="w-3 h-3 mr-1" />
                    {day.rainChance}%
                  </div>
                )}
               </div>
            </div>

            <div className="flex items-center space-x-4 w-24 justify-end">
              <span className={`${theme.primary} font-bold`}>{formatTemp(day.maxTemp, unit)}</span>
              <span className={`${theme.secondary} font-medium`}>{formatTemp(day.minTemp, unit)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;