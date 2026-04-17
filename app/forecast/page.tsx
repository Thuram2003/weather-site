"use client";

import { useWeatherContext } from "@/contexts/WeatherContext";
import { WeatherSearch } from "@/components/weather/WeatherSearch";
import { DetailedForecast } from "@/components/weather/DetailedForecast";

export default function ForecastPage() {
  const { location, setLocation } = useWeatherContext();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Detailed Forecast
        </h1>
        <p className="text-secondary">
          View hourly weather predictions
        </p>
      </header>

      <div className="space-y-6">
        <WeatherSearch onLocationChange={setLocation} />
        <DetailedForecast location={location} />
      </div>
    </div>
  );
}
