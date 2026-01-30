import React from 'react';
import { HourlyForecast as HourlyForecastType, TemperatureUnit, Theme } from '../types';
import { formatTemp } from '../constants';
import WeatherIcon from './WeatherIcon';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  forecast: HourlyForecastType[];
  unit: TemperatureUnit;
  theme: Theme;
}

const HourlyForecast: React.FC<Props> = ({ forecast, unit, theme }) => {
  // Prepare data for the mini trend chart
  const chartData = forecast.slice(0, 12).map(item => ({
    time: item.time,
    temp: item.temp
  }));

  return (
    <div className={`rounded-3xl p-6 shadow-sm border ${theme.panel} transition-all duration-500`}>
      <h3 className={`text-lg font-bold ${theme.primary} mb-6`}>Hourly Forecast</h3>
      
      {/* Mini Trend Chart */}
      <div className="h-24 w-full mb-4 opacity-60">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={theme.chart} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={theme.chart} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip content={<></>} cursor={{ stroke: theme.chart, strokeWidth: 1 }} />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke={theme.chart} 
              strokeWidth={2} 
              fillOpacity={1} 
              fill="url(#colorTemp)" 
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex overflow-x-auto pb-4 space-x-6 scrollbar-hide snap-x">
        {forecast.slice(0, 24).map((hour, index) => (
          <div key={index} className="flex-shrink-0 flex flex-col items-center space-y-3 snap-center group">
            <span className={`text-sm ${theme.secondary} font-medium`}>{hour.time}</span>
            <WeatherIcon type={hour.icon} className="w-8 h-8 transform group-hover:scale-110 transition-transform duration-300" />
            <span className={`text-lg font-bold ${theme.primary}`}>{formatTemp(hour.temp, unit)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;