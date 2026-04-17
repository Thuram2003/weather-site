"use client";

import { useCurrentWeather } from "@/hooks/use-weather";

interface WeatherStatsProps {
  location: string;
}

export function WeatherStats({ location }: WeatherStatsProps) {
  const { data, isLoading } = useCurrentWeather(location);

  if (isLoading || !data) {
    return null;
  }

  const stats = [
    {
      label: "Pressure",
      value: `${data.main.pressure} hPa`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      label: "Visibility",
      value: data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : "N/A",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="glass-strong rounded-2xl shadow-xl p-6 backdrop-blur-xl hover:scale-105 transition-transform duration-300">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/20 rounded-xl text-primary backdrop-blur-sm">
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-muted font-medium text-shadow-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-primary text-shadow-md">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
