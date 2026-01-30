import { TemperatureUnit, Theme } from './types';

export const DEFAULT_LOCATION = "Chennai, Tamil Nadu";

// Popular Tamil Nadu Locations with coordinates
export const TAMILNADU_LOCATIONS = [
  { name: "Chennai", coords: "13.0827,80.2707", region: "Tamil Nadu" },
  { name: "Coimbatore", coords: "11.0168,76.9558", region: "Tamil Nadu" },
  { name: "Madurai", coords: "9.9252,78.1198", region: "Tamil Nadu" },
  { name: "Tiruchirappalli", coords: "10.7905,78.7047", region: "Tamil Nadu" },
  { name: "Salem", coords: "11.6643,78.1460", region: "Tamil Nadu" },
  { name: "Tirunelveli", coords: "8.7139,77.7567", region: "Tamil Nadu" },
  { name: "Erode", coords: "11.3410,77.7172", region: "Tamil Nadu" },
  { name: "Vellore", coords: "12.9165,79.1325", region: "Tamil Nadu" },
  { name: "Thanjavur", coords: "10.7870,79.1378", region: "Tamil Nadu" },
  { name: "Tiruppur", coords: "11.1085,77.3411", region: "Tamil Nadu" },
  { name: "Dindigul", coords: "10.3624,77.9695", region: "Tamil Nadu" },
  { name: "Kanchipuram", coords: "12.8342,79.7036", region: "Tamil Nadu" },
  { name: "Kumbakonam", coords: "10.9617,79.3881", region: "Tamil Nadu" },
  { name: "Nagercoil", coords: "8.1833,77.4119", region: "Tamil Nadu" },
  { name: "Ooty", coords: "11.4064,76.6932", region: "Tamil Nadu" },
  { name: "Kodaikanal", coords: "10.2381,77.4892", region: "Tamil Nadu" },
  { name: "Mahabalipuram", coords: "12.6269,80.1927", region: "Tamil Nadu" },
  { name: "Rameswaram", coords: "9.2876,79.3129", region: "Tamil Nadu" },
  { name: "Kanyakumari", coords: "8.0883,77.5385", region: "Tamil Nadu" },
  { name: "Pondicherry", coords: "11.9416,79.8083", region: "Puducherry" }
];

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