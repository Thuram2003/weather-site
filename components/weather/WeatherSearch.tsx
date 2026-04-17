"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

interface WeatherSearchProps {
  onLocationChange: (location: string) => void;
}

interface CityResult {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export function WeatherSearch({ onLocationChange }: WeatherSearchProps) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<CityResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchCities = async () => {
      if (input.length < 2) {
        setSuggestions([]);
        return;
      }

      setLoading(true);
      try {
        const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
        const response = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(input)}&limit=5&appid=${apiKey}`
        );
        const data = await response.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(searchCities, 300);
    return () => clearTimeout(debounce);
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onLocationChange(input.trim());
      toast.success(`Searching weather for ${input.trim()}`);
      setShowSuggestions(false);
    }
  };

  const handleSelectCity = (city: CityResult) => {
    const locationName = city.state 
      ? `${city.name}, ${city.state}, ${city.country}`
      : `${city.name}, ${city.country}`;
    setInput(city.name);
    onLocationChange(city.name);
    toast.success(`Showing weather for ${locationName}`);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative" ref={searchRef}>
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            placeholder="Search for a city..."
            className="search-input w-full"
          />
          
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 dropdown-menu rounded-2xl overflow-hidden z-50 max-h-80 overflow-y-auto">
              {suggestions.map((city, index) => (
                <button
                  key={`${city.name}-${city.lat}-${city.lon}-${index}`}
                  type="button"
                  onClick={() => handleSelectCity(city)}
                  className="w-full px-6 py-4 text-left hover:bg-white/20 active:bg-white/30 transition-all duration-200 border-b border-white/10 last:border-b-0 group"
                >
                  <div className="font-semibold text-lg text-primary group-hover:scale-[1.02] transition-transform">
                    {city.name}
                  </div>
                  <div className="text-sm mt-1 text-secondary">
                    {city.state ? `${city.state}, ` : ""}{city.country}
                  </div>
                </button>
              ))}
            </div>
          )}
          
          {loading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            </div>
          )}
        </div>
        
        <button type="submit" className="btn-primary">
          Search
        </button>
      </div>
    </form>
  );
}
