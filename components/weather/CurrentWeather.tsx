"use client";

import { useCurrentWeather } from "@/hooks/use-weather";
import { formatTemperature, formatTime } from "@/lib/utils";
import { toast } from "sonner";
import { useEffect } from "react";

interface CurrentWeatherProps {
  location: string;
}

export function CurrentWeather({ location }: CurrentWeatherProps) {
  const { data, isLoading, error } = useCurrentWeather(location);

  useEffect(() => {
    if (error) {
      toast.error("Failed to fetch weather data");
    }
  }, [error]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-16 bg-gray-200 rounded w-1/2"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-red-600">Unable to load weather data</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold text-primary text-shadow-lg">
            {data.name}, {data.sys.country}
          </h2>
          <p className="text-secondary capitalize mt-2 text-lg font-medium text-shadow-md">
            {data.weather[0].description}
          </p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
          alt={data.weather[0].description}
          className="w-28 h-28 drop-shadow-2xl"
        />
      </div>

      <div className="mb-8">
        <p className="text-8xl font-bold text-primary text-shadow-lg">
          {formatTemperature(data.main.temp)}
        </p>
        <p className="text-xl text-secondary mt-2 text-shadow-md">
          Feels like {formatTemperature(data.main.feels_like)}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="weather-stat">
          <p className="text-muted text-sm mb-1 text-shadow-sm">Humidity</p>
          <p className="text-2xl font-bold text-primary text-shadow-md">
            {data.main.humidity}%
          </p>
        </div>
        <div className="weather-stat">
          <p className="text-muted text-sm mb-1 text-shadow-sm">Wind Speed</p>
          <p className="text-2xl font-bold text-primary text-shadow-md">
            {data.wind.speed} m/s
          </p>
        </div>
        <div className="weather-stat">
          <p className="text-muted text-sm mb-1 text-shadow-sm">Sunrise</p>
          <p className="text-xl font-semibold text-primary text-shadow-md">
            {formatTime(data.sys.sunrise)}
          </p>
        </div>
        <div className="weather-stat">
          <p className="text-muted text-sm mb-1 text-shadow-sm">Sunset</p>
          <p className="text-xl font-semibold text-primary text-shadow-md">
            {formatTime(data.sys.sunset)}
          </p>
        </div>
      </div>
    </div>
  );
}
