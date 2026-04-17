import { useQuery } from "@tanstack/react-query";
import { fetchCurrentWeather, fetchWeatherForecast } from "@/lib/api-client";
import type { WeatherData, ForecastData } from "@/types";

export function useCurrentWeather(location: string) {
  return useQuery<WeatherData>({
    queryKey: ["weather", location],
    queryFn: () => fetchCurrentWeather(location),
    enabled: !!location,
  });
}

export function useWeatherForecast(location: string) {
  return useQuery<ForecastData>({
    queryKey: ["forecast", location],
    queryFn: () => fetchWeatherForecast(location),
    enabled: !!location,
  });
}
