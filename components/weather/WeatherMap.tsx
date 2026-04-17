"use client";

import { useCurrentWeather } from "@/hooks/use-weather";

interface WeatherMapProps {
  location: string;
}

export function WeatherMap({ location }: WeatherMapProps) {
  const { data } = useCurrentWeather(location);

  if (!data) {
    return null;
  }

  const { lat, lon } = data.coord;
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Weather Map</h3>
      <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={`https://tile.openweathermap.org/map/temp_new/5/${Math.floor(lon / 10)}/${Math.floor(lat / 10)}.png?appid=${apiKey}`}
          alt="Weather map"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23f3f4f6' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%239ca3af'%3EMap unavailable%3C/text%3E%3C/svg%3E";
          }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-4">
        Coordinates: {lat.toFixed(2)}°, {lon.toFixed(2)}°
      </p>
    </div>
  );
}
