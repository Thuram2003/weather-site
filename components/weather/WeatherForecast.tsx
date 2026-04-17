"use client";

import { useWeatherForecast } from "@/hooks/use-weather";
import { formatTemperature, formatDate } from "@/lib/utils";

interface WeatherForecastProps {
  location: string;
}

export function WeatherForecast({ location }: WeatherForecastProps) {
  const { data, isLoading, error } = useWeatherForecast(location);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">5-Day Forecast</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-16 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return null;
  }

  const dailyForecasts = data.list.filter((_, index) => index % 8 === 0).slice(0, 5);

  return (
    <div className="weather-card">
      <h3 className="text-2xl font-bold text-primary mb-6 text-shadow-md">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecasts.map((forecast) => (
          <div
            key={forecast.dt}
            className="text-center p-4 rounded-xl glass hover:glass-strong transition-all duration-300 transform hover:scale-105"
          >
            <p className="text-sm font-semibold text-secondary mb-2 text-shadow-sm">
              {formatDate(forecast.dt)}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}
              alt={forecast.weather[0].description}
              className="w-16 h-16 mx-auto drop-shadow-xl"
            />
            <p className="text-3xl font-bold text-primary mb-1 text-shadow-md">
              {formatTemperature(forecast.main.temp)}
            </p>
            <p className="text-xs text-muted capitalize font-medium text-shadow-sm">
              {forecast.weather[0].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
