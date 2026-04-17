"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useCurrentWeather } from "@/hooks/use-weather";

interface WeatherContextType {
  location: string;
  setLocation: (location: string) => void;
  weatherCondition: string;
  isDay: boolean;
  isDarkBackground: boolean;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const geolocation = useGeolocation();
  const [location, setLocation] = useState<string>("");
  
  // Set location from geolocation when available
  useEffect(() => {
    if (geolocation.city && !location) {
      setLocation(geolocation.city);
    }
  }, [geolocation.city, location]);

  const { data: weatherData } = useCurrentWeather(location);

  const weatherCondition = weatherData?.weather[0]?.main || "Clear";
  const isDay = weatherData 
    ? weatherData.dt > weatherData.sys.sunrise && weatherData.dt < weatherData.sys.sunset 
    : true;

  // Determine if background is dark (for text color adaptation)
  const isDarkBackground = 
    !isDay || 
    weatherCondition.toLowerCase().includes("rain") ||
    weatherCondition.toLowerCase().includes("thunder") ||
    weatherCondition.toLowerCase().includes("storm");

  return (
    <WeatherContext.Provider
      value={{
        location,
        setLocation,
        weatherCondition,
        isDay,
        isDarkBackground,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeatherContext() {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error("useWeatherContext must be used within a WeatherProvider");
  }
  return context;
}
