"use client";

import { useWeatherForecast } from "@/hooks/use-weather";
import { formatTemperature, formatTime } from "@/lib/utils";

interface DetailedForecastProps {
  location: string;
}

export function DetailedForecast({ location }: DetailedForecastProps) {
  const { data, isLoading, error } = useWeatherForecast(location);

  if (isLoading) {
    return (
      <div className="weather-card">
        <div className="animate-pulse space-y-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-20 glass rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="weather-card">
        <p className="text-primary text-shadow-md">Unable to load forecast data</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <h3 className="text-xl font-bold text-primary mb-6 text-shadow-md">
        Hourly Forecast - {data.city.name}, {data.city.country}
      </h3>
      <div className="space-y-3">
        {data.list.slice(0, 16).map((forecast) => (
          <div
            key={forecast.dt}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 rounded-lg glass hover:glass-strong transition-all duration-300 gap-3"
          >
            <div className="flex items-center space-x-3 sm:space-x-4 sm:flex-1">
              <p className="text-sm font-medium text-primary w-16 sm:w-24 text-shadow-sm shrink-0">
                {formatTime(forecast.dt)}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${forecast.weather[0].icon}.png`}
                alt={forecast.weather[0].description}
                className="w-10 h-10 drop-shadow-lg shrink-0"
              />
              <p className="text-sm text-secondary capitalize flex-1 text-shadow-sm min-w-0">
                {forecast.weather[0].description}
              </p>
            </div>
            <div className="flex items-center justify-between sm:justify-end sm:space-x-4 md:space-x-6">
              <div className="text-left sm:text-right">
                <p className="text-xs text-muted text-shadow-sm">Temperature</p>
                <p className="text-base sm:text-lg font-semibold text-primary text-shadow-md">
                  {formatTemperature(forecast.main.temp)}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-muted text-shadow-sm">Humidity</p>
                <p className="text-base sm:text-lg font-semibold text-primary text-shadow-md">
                  {forecast.main.humidity}%
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-muted text-shadow-sm">Wind</p>
                <p className="text-base sm:text-lg font-semibold text-primary text-shadow-md">
                  {forecast.wind.speed} m/s
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
