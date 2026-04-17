"use client";

import { useCurrentWeather } from "@/hooks/use-weather";
import { formatTemperature } from "@/lib/utils";
import Link from "next/link";

interface FavoriteCardProps {
  location: string;
  onRemove: () => void;
}

export function FavoriteCard({ location, onRemove }: FavoriteCardProps) {
  const { data, isLoading } = useCurrentWeather(location);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-12 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {data.name}
          </h3>
          <p className="text-sm text-gray-600">{data.sys.country}</p>
        </div>
        <button
          onClick={onRemove}
          className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <svg
            className="w-5 h-5 text-gray-400 hover:text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt={data.weather[0].description}
            className="w-12 h-12"
          />
          <p className="text-3xl font-bold text-gray-900">
            {formatTemperature(data.main.temp)}
          </p>
        </div>
        <Link
          href={`/?location=${location}`}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          View Details →
        </Link>
      </div>

      <p className="text-sm text-gray-600 capitalize mt-2">
        {data.weather[0].description}
      </p>
    </div>
  );
}
