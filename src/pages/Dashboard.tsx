import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { WeatherData, TemperatureUnit } from '../../types';
import { fetchWeatherData } from '../../services/weatherService';
import { updateSinglePreference, getUserPreferences } from '../services/userService';
import { DEFAULT_LOCATION, MOCK_LOADING_MESSAGES, getTheme } from '../../constants';
import CurrentWeather from '../../components/CurrentWeather';
import HourlyForecast from '../../components/HourlyForecast';
import DailyForecast from '../../components/DailyForecast';
import WeatherDetails from '../../components/WeatherDetails';
import SearchBar from '../../components/SearchBar';
import { Loader2, AlertCircle, ToggleRight, ToggleLeft, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import FavoriteLocations from '../components/FavoriteLocations';
import WeatherAlerts, { generateAlertsFromWeather, WeatherAlert } from '../components/WeatherAlerts';
import SuggestedLocations from '../components/SuggestedLocations';

const Dashboard: React.FC = () => {
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [unit, setUnit] = useState<TemperatureUnit>(TemperatureUnit.CELSIUS);
    const [loadingMsg, setLoadingMsg] = useState<string>(MOCK_LOADING_MESSAGES[0]);
    const [currentLocation, setCurrentLocation] = useState<string>(DEFAULT_LOCATION);
    const { logout, user } = useAuth();

    // Determine current theme based on weather data
    const theme = useMemo(() => {
        if (!data) return getTheme('sun'); // Default startup theme
        return getTheme(data.current.icon);
    }, [data]);

    // Generate alerts based on current weather conditions
    const alerts = useMemo(() => {
        if (!data) return [];
        return generateAlertsFromWeather(data);
    }, [data]);

    // Load user preferences on mount
    useEffect(() => {
        const loadPreferences = async () => {
            if (user?.uid) {
                try {
                    const prefs = await getUserPreferences(user.uid);
                    if (prefs?.temperatureUnit) {
                        setUnit(prefs.temperatureUnit === 'fahrenheit'
                            ? TemperatureUnit.FAHRENHEIT
                            : TemperatureUnit.CELSIUS);
                    }
                } catch (err) {
                    console.error('Error loading preferences:', err);
                }
            }
        };
        loadPreferences();
    }, [user?.uid]);

    const loadWeather = useCallback(async (location: string) => {
        setLoading(true);
        setError(null);

        // Rotate loading messages
        const msgInterval = setInterval(() => {
            setLoadingMsg(MOCK_LOADING_MESSAGES[Math.floor(Math.random() * MOCK_LOADING_MESSAGES.length)]);
        }, 1500);

        try {
            const result = await fetchWeatherData(location);
            setData(result);
            setCurrentLocation(result.location?.city || location);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            clearInterval(msgInterval);
            setLoading(false);
        }
    }, []);

    // Initial Load
    useEffect(() => {
        loadWeather(DEFAULT_LOCATION);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleLocate = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                loadWeather(`${latitude},${longitude}`);
            },
            (err) => {
                setError("Unable to retrieve your location.");
                setLoading(false);
            }
        );
    };

    const toggleUnit = async () => {
        const newUnit = unit === TemperatureUnit.CELSIUS
            ? TemperatureUnit.FAHRENHEIT
            : TemperatureUnit.CELSIUS;
        setUnit(newUnit);

        // Persist preference to Firestore
        if (user?.uid) {
            try {
                await updateSinglePreference(
                    user.uid,
                    'temperatureUnit',
                    newUnit === TemperatureUnit.FAHRENHEIT ? 'fahrenheit' : 'celsius'
                );
            } catch (err) {
                console.error('Error saving preference:', err);
            }
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className={`min-h-screen pb-12 transition-all duration-1000 ease-in-out ${theme.gradient}`}>

            {/* Header */}
            <header className={`backdrop-blur-md sticky top-0 z-50 border-b ${theme.panel} transition-all duration-500`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md transition-colors duration-500 ${theme.accent}`}>
                            C
                        </div>
                        <span className={`font-bold text-xl tracking-tight transition-colors duration-500 ${theme.primary}`}>ClearWeather</span>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={toggleUnit}
                            className={`flex items-center space-x-2 text-sm font-medium hover:scale-105 transition-all duration-200 ${theme.secondary}`}
                        >
                            <span>°C</span>
                            {unit === TemperatureUnit.CELSIUS ?
                                <ToggleLeft className="w-8 h-8 opacity-50" /> :
                                <ToggleRight className="w-8 h-8" style={{ color: theme.chart }} />
                            }
                            <span>°F</span>
                        </button>

                        <div className="h-6 w-px bg-gray-300/50 mx-2"></div>

                        <button
                            onClick={handleLogout}
                            className={`flex items-center space-x-2 text-sm font-medium hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all duration-200 ${theme.secondary}`}
                            title="Sign Out"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="hidden sm:inline">Sign Out</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                    <div className="flex-1">
                        <SearchBar
                            onSearch={(term) => loadWeather(term)}
                            onLocate={handleLocate}
                            isLoading={loading}
                            theme={theme}
                        />
                    </div>
                    <FavoriteLocations
                        currentLocation={currentLocation}
                        onSelectLocation={(loc) => loadWeather(loc)}
                        theme={theme}
                    />
                </div>

                {/* Tamil Nadu Suggested Locations */}
                <SuggestedLocations
                    onSelectLocation={(loc) => loadWeather(loc)}
                    theme={theme}
                />

                {error && (
                    <div className="bg-red-50/90 backdrop-blur border border-red-200 rounded-xl p-4 mb-8 flex items-center text-red-700 animate-in fade-in slide-in-from-top-4 shadow-sm">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-96 space-y-4">
                        <Loader2 className={`w-10 h-10 animate-spin ${theme.secondary}`} />
                        <p className={`${theme.secondary} animate-pulse font-medium`}>{loadingMsg}</p>
                    </div>
                ) : data ? (
                    <div className="space-y-6 animate-in fade-in duration-700 slide-in-from-bottom-4">
                        {/* Weather Alerts */}
                        <WeatherAlerts alerts={alerts} theme={theme} />
                        {/* Top Row: Current Weather & Daily Forecast */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <CurrentWeather
                                    data={data.current}
                                    location={data.location}
                                    unit={unit}
                                    lastUpdated={data.lastUpdated}
                                    theme={theme}
                                />
                                <HourlyForecast forecast={data.hourly} unit={unit} theme={theme} />
                                <WeatherDetails data={data.current} theme={theme} />
                            </div>

                            <div className="lg:col-span-1">
                                <DailyForecast forecast={data.daily} unit={unit} theme={theme} />
                            </div>
                        </div>
                    </div>
                ) : null}
            </main>
        </div>
    );
};

export default Dashboard;
