import React, { useState, useEffect } from 'react';
import { AlertTriangle, X, Bell, Thermometer, CloudRain, Wind, Sun, Snowflake } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Alert types with their icons and colors
const ALERT_CONFIG: Record<string, { icon: any; bgColor: string; textColor: string; borderColor: string }> = {
    storm: {
        icon: Wind,
        bgColor: 'bg-purple-50',
        textColor: 'text-purple-700',
        borderColor: 'border-purple-200'
    },
    heatwave: {
        icon: Thermometer,
        bgColor: 'bg-orange-50',
        textColor: 'text-orange-700',
        borderColor: 'border-orange-200'
    },
    rain: {
        icon: CloudRain,
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200'
    },
    snow: {
        icon: Snowflake,
        bgColor: 'bg-cyan-50',
        textColor: 'text-cyan-700',
        borderColor: 'border-cyan-200'
    },
    uv: {
        icon: Sun,
        bgColor: 'bg-yellow-50',
        textColor: 'text-yellow-700',
        borderColor: 'border-yellow-200'
    }
};

export interface WeatherAlert {
    id: string;
    type: 'storm' | 'heatwave' | 'rain' | 'snow' | 'uv';
    severity: 'low' | 'medium' | 'high';
    title: string;
    message: string;
    expiresAt?: Date;
}

interface WeatherAlertsProps {
    alerts: WeatherAlert[];
    theme?: any;
    onDismiss?: (id: string) => void;
}

const WeatherAlerts: React.FC<WeatherAlertsProps> = ({ alerts, theme, onDismiss }) => {
    const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());
    const { userData } = useAuth();

    // Filter alerts based on user preferences
    const userAlertTypes = userData?.alertSettings?.types || ['storm', 'heatwave', 'rain', 'snow', 'uv'];
    const alertsEnabled = userData?.alertSettings?.enabled !== false;

    const visibleAlerts = alerts.filter(
        alert => !dismissedAlerts.has(alert.id) && userAlertTypes.includes(alert.type)
    );

    if (!alertsEnabled || visibleAlerts.length === 0) {
        return null;
    }

    const handleDismiss = (id: string) => {
        setDismissedAlerts(prev => new Set([...prev, id]));
        onDismiss?.(id);
    };

    const getSeverityStyle = (severity: string) => {
        switch (severity) {
            case 'high':
                return 'animate-pulse border-l-4 border-l-red-500';
            case 'medium':
                return 'border-l-4 border-l-yellow-500';
            default:
                return 'border-l-4 border-l-gray-300';
        }
    };

    return (
        <div className="space-y-3 mb-6">
            {visibleAlerts.map(alert => {
                const config = ALERT_CONFIG[alert.type] || ALERT_CONFIG.storm;
                const AlertIcon = config.icon;

                return (
                    <div
                        key={alert.id}
                        className={`
                            ${config.bgColor} ${config.textColor} 
                            ${getSeverityStyle(alert.severity)}
                            border ${config.borderColor} rounded-lg p-4
                            flex items-start justify-between gap-3
                            animate-in fade-in slide-in-from-top-2 duration-300
                            shadow-sm
                        `}
                    >
                        <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-full ${config.bgColor} opacity-80`}>
                                <AlertIcon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold flex items-center gap-2">
                                    {alert.severity === 'high' && (
                                        <AlertTriangle className="w-4 h-4 text-red-500" />
                                    )}
                                    {alert.title}
                                </h4>
                                <p className="text-sm opacity-90 mt-1">{alert.message}</p>
                                {alert.expiresAt && (
                                    <p className="text-xs opacity-70 mt-2">
                                        Expires: {new Date(alert.expiresAt).toLocaleString()}
                                    </p>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => handleDismiss(alert.id)}
                            className={`p-1 rounded-full hover:bg-white/50 transition-colors ${config.textColor}`}
                            title="Dismiss alert"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                );
            })}
        </div>
    );
};

// Helper function to generate alerts from weather data
export const generateAlertsFromWeather = (weatherData: any): WeatherAlert[] => {
    const alerts: WeatherAlert[] = [];
    const current = weatherData?.current;

    if (!current) return alerts;

    // High temperature alert (heatwave)
    if (current.temperature_c >= 35) {
        alerts.push({
            id: 'heat_' + Date.now(),
            type: 'heatwave',
            severity: current.temperature_c >= 40 ? 'high' : 'medium',
            title: 'Heat Warning',
            message: `High temperature of ${current.temperature_c}°C expected. Stay hydrated and avoid prolonged sun exposure.`
        });
    }

    // High UV alert
    if (current.uv >= 8) {
        alerts.push({
            id: 'uv_' + Date.now(),
            type: 'uv',
            severity: current.uv >= 11 ? 'high' : 'medium',
            title: 'High UV Index',
            message: `UV index is ${current.uv}. Use sunscreen and protective clothing.`
        });
    }

    // Rain alert
    if (current.precip_mm > 10) {
        alerts.push({
            id: 'rain_' + Date.now(),
            type: 'rain',
            severity: current.precip_mm > 25 ? 'high' : 'medium',
            title: 'Heavy Rain Expected',
            message: `Precipitation of ${current.precip_mm}mm expected. Carry an umbrella.`
        });
    }

    // High wind alert (storm)
    if (current.wind_kph >= 50) {
        alerts.push({
            id: 'wind_' + Date.now(),
            type: 'storm',
            severity: current.wind_kph >= 75 ? 'high' : 'medium',
            title: 'Strong Wind Warning',
            message: `Wind speeds of ${current.wind_kph} km/h detected. Secure loose objects.`
        });
    }

    // Snow alert (if condition contains snow)
    if (current.condition?.toLowerCase().includes('snow')) {
        alerts.push({
            id: 'snow_' + Date.now(),
            type: 'snow',
            severity: 'medium',
            title: 'Snow Expected',
            message: 'Snowfall expected. Drive carefully and prepare for cold weather.'
        });
    }

    return alerts;
};

export default WeatherAlerts;
