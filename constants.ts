import { TemperatureUnit, Theme } from './types';

export const DEFAULT_LOCATION = "New York, NY";

export const MOCK_LOADING_MESSAGES = [
  "Consulting the clouds...",
  "Measuring wind speed...",
  "Analyzing atmospheric pressure...",
  "Checking satellite data...",
  "Predicting the unpredictable..."
];

export const AIR_QUALITY_LABELS: Record<number, string> = {
  1: "Good",
  2: "Fair",
  3: "Moderate",
  4: "Poor",
  5: "Very Poor"
};

export const AIR_QUALITY_COLORS: Record<number, string> = {
  1: "text-emerald-600",
  2: "text-lime-600",
  3: "text-yellow-600",
  4: "text-orange-600",
  5: "text-red-600"
};

export const formatTemp = (temp: number, unit: TemperatureUnit): string => {
  if (unit === TemperatureUnit.FAHRENHEIT) {
    return `${Math.round((temp * 9) / 5 + 32)}°`;
  }
  return `${Math.round(temp)}°`;
};

// Interactive Themes - "More Blueish" Refresh
const DEFAULT_THEME: Theme = {
  gradient: "bg-gradient-to-br from-blue-100 via-slate-50 to-white",
  primary: "text-slate-800",
  secondary: "text-slate-500",
  accent: "bg-blue-600 hover:bg-blue-700",
  chart: "#2563eb",
  panel: "border-blue-100 bg-white/80"
};

export const THEMES: Record<string, Theme> = {
  sun: {
    // Sunny Blue Sky
    gradient: "bg-gradient-to-br from-sky-300 via-blue-100 to-amber-50",
    primary: "text-sky-950",
    secondary: "text-sky-700",
    accent: "bg-sky-500 hover:bg-sky-600",
    chart: "#0ea5e9",
    panel: "border-sky-100 bg-white/60"
  },
  clear: {
    // Deep Clear Blue
    gradient: "bg-gradient-to-br from-blue-400 via-indigo-200 to-slate-100",
    primary: "text-blue-950",
    secondary: "text-blue-800",
    accent: "bg-blue-600 hover:bg-blue-700",
    chart: "#2563eb",
    panel: "border-blue-200 bg-white/60"
  },
  cloud: {
    // Cool Blue-Gray
    gradient: "bg-gradient-to-br from-slate-300 via-blue-200 to-slate-100",
    primary: "text-slate-800",
    secondary: "text-slate-600",
    accent: "bg-slate-600 hover:bg-slate-700",
    chart: "#475569",
    panel: "border-slate-300 bg-white/60"
  },
  'cloud-sun': {
    // Bright Blue with White
    gradient: "bg-gradient-to-br from-sky-200 via-blue-100 to-slate-100",
    primary: "text-slate-800",
    secondary: "text-slate-600",
    accent: "bg-sky-600 hover:bg-sky-700",
    chart: "#0284c7",
    panel: "border-sky-200 bg-white/60"
  },
  rain: {
    // Rainy Blue
    gradient: "bg-gradient-to-br from-blue-300 via-cyan-200 to-slate-200",
    primary: "text-blue-950",
    secondary: "text-blue-800",
    accent: "bg-blue-700 hover:bg-blue-800",
    chart: "#1d4ed8",
    panel: "border-blue-200 bg-white/60"
  },
  snow: {
    // Icy Blue/Purple
    gradient: "bg-gradient-to-br from-indigo-200 via-blue-100 to-white",
    primary: "text-indigo-950",
    secondary: "text-indigo-700",
    accent: "bg-indigo-500 hover:bg-indigo-600",
    chart: "#6366f1",
    panel: "border-indigo-100 bg-white/80"
  },
  storm: {
    // Deep Moody Blue/Indigo
    gradient: "bg-gradient-to-br from-slate-500 via-indigo-400 to-slate-300",
    primary: "text-indigo-950",
    secondary: "text-indigo-900",
    accent: "bg-indigo-800 hover:bg-indigo-900",
    chart: "#4338ca",
    panel: "border-indigo-300 bg-white/50"
  },
  mist: {
    // Misty Pale Blue
    gradient: "bg-gradient-to-br from-slate-200 via-blue-100 to-white",
    primary: "text-slate-700",
    secondary: "text-slate-500",
    accent: "bg-slate-500 hover:bg-slate-600",
    chart: "#64748b",
    panel: "border-slate-200 bg-white/60"
  }
};

export const getTheme = (iconName: string): Theme => {
  const key = iconName?.toLowerCase() || 'sun';
  
  if (THEMES[key]) {
    return THEMES[key];
  }
  
  if (key.includes('sun') || key.includes('clear')) return THEMES.sun;
  if (key.includes('rain') || key.includes('drizzle')) return THEMES.rain;
  if (key.includes('snow')) return THEMES.snow;
  if (key.includes('cloud')) return THEMES.cloud;
  if (key.includes('storm') || key.includes('thunder')) return THEMES.storm;
  
  return DEFAULT_THEME;
};