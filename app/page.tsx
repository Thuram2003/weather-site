"use client";

import { WeatherSearch } from "@/components/weather/WeatherSearch";
import { CurrentWeather } from "@/components/weather/CurrentWeather";
import { WeatherForecast } from "@/components/weather/WeatherForecast";
import { WeatherStats } from "@/components/weather/WeatherStats";
import { useWeatherContext } from "@/contexts/WeatherContext";
import { useGeolocation } from "@/hooks/use-geolocation";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { location, setLocation } = useWeatherContext();
  const geolocation = useGeolocation();

  // Show loading state while getting location
  if (geolocation.loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">
              Getting Your Location
            </h2>
            <p className="text-secondary">
              Please allow location access to see your local weather
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show permission denied state
  if (geolocation.permissionDenied) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">
              Location Access Denied
            </h2>
            <p className="text-secondary mb-6">
              We need your location to show local weather. You can enable it in your browser settings or search for a city manually.
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            <Button onClick={geolocation.requestLocation} className="btn-primary">
              Try Again
            </Button>
            <Button variant="outline" onClick={() => setLocation("New York")} className="btn-primary">
              Use Default Location
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-bold text-primary mb-2">
          Weather Forecast
        </h1>
        <p className="text-secondary text-lg">
          Get real-time weather updates for any location
        </p>
        {geolocation.latitude && geolocation.longitude && (
          <p className="text-sm text-muted mt-2">
            📍 {geolocation.latitude.toFixed(4)}°, {geolocation.longitude.toFixed(4)}°
          </p>
        )}
      </header>

      <div className="max-w-4xl mx-auto space-y-6">
        <WeatherSearch onLocationChange={setLocation} />
        {location && (
          <>
            <CurrentWeather location={location} />
            <WeatherStats location={location} />
            <WeatherForecast location={location} />
          </>
        )}
      </div>
    </div>
  );
}
