import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { WeatherData, TemperatureUnit } from './types';
import { fetchWeatherData } from './services/weatherService';
import { DEFAULT_LOCATION, MOCK_LOADING_MESSAGES, getTheme } from './constants';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import WeatherDetails from './components/WeatherDetails';
import SearchBar from './components/SearchBar';
import { Loader2, AlertCircle, ToggleRight, ToggleLeft } from 'lucide-react';

import { Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './src/pages/SignIn';
import SignUp from './src/pages/SignUp';
import ProtectedRoute from './src/components/ProtectedRoute';
import Dashboard from './src/pages/Dashboard';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;