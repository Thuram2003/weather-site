"use client";

import { useWeatherContext } from "@/contexts/WeatherContext";
import { WeatherBackground } from "@/components/animations/WeatherBackground";
import { useEffect } from "react";

export function WeatherLayout({ children }: { children: React.ReactNode }) {
  const { weatherCondition, isDay, isDarkBackground } = useWeatherContext();

  // Apply theme class to body
  useEffect(() => {
    document.body.className = isDarkBackground ? "theme-dark" : "theme-light";
  }, [isDarkBackground]);

  return (
    <>
      <WeatherBackground condition={weatherCondition} isDay={isDay} />
      <div className="relative z-10">{children}</div>
    </>
  );
}
