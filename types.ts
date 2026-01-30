export enum TemperatureUnit {
  CELSIUS = 'C',
  FAHRENHEIT = 'F'
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  icon: string;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  minTemp: number;
  maxTemp: number;
  condition: string;
  icon: string;
  rainChance: number;
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  condition: string;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  windDir: string;
  uvIndex: number;
  visibility: number;
  pressure: number;
  sunrise: string;
  sunset: string;
  airQuality: number; // 1-5 scale
  precipitation: number;
}

export interface WeatherData {
  location: {
    city: string;
    region: string;
    country: string;
  };
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  lastUpdated: string;
}

export interface UserSettings {
  unit: TemperatureUnit;
  savedLocations: string[];
}

export interface Theme {
  gradient: string;    // Main app background
  primary: string;     // Dark text
  secondary: string;   // Lighter text/icons
  accent: string;      // Button backgrounds
  chart: string;       // Hex code for charts
  panel: string;       // Panel background/border tint
}
