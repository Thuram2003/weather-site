"use client";

import { useState, useEffect } from "react";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  city: string | null;
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    city: null,
    loading: true,
    error: null,
    permissionDenied: false,
  });

  const requestLocation = async () => {
    setState((prev) => ({ ...prev, loading: true, error: null, permissionDenied: false }));

    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Geolocation not supported",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse geocoding to get city name using OpenWeatherMap
        try {
          const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${apiKey}`
          );
          const data = await response.json();
          
          // Get full location details
          let city = data[0]?.name || "Current Location";
          const state = data[0]?.state;
          const country = data[0]?.country;
          
          // Clean up city name - remove district numbers and Roman numerals
          city = city.replace(/\s+(I{1,3}V?|V|I{1,3}|IX|X|\d+)$/i, '').trim();
          
          // Build full location string for better context
          const fullLocation = state 
            ? `${city}, ${state}, ${country}`
            : `${city}, ${country}`;

          setState({
            latitude,
            longitude,
            city: fullLocation,
            loading: false,
            error: null,
            permissionDenied: false,
          });
        } catch (error) {
          setState({
            latitude,
            longitude,
            city: "Current Location",
            loading: false,
            error: null,
            permissionDenied: false,
          });
        }
      },
      (error) => {
        setState({
          latitude: null,
          longitude: null,
          city: null,
          loading: false,
          error: error.message,
          permissionDenied: error.code === error.PERMISSION_DENIED,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return { ...state, requestLocation };
}
