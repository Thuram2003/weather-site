"use client";

import { useState, useEffect } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("weather-favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  const addFavorite = (location: string) => {
    const updated = [...favorites, location];
    setFavorites(updated);
    localStorage.setItem("weather-favorites", JSON.stringify(updated));
  };

  const removeFavorite = (location: string) => {
    const updated = favorites.filter((fav) => fav !== location);
    setFavorites(updated);
    localStorage.setItem("weather-favorites", JSON.stringify(updated));
  };

  return { favorites, addFavorite, removeFavorite };
}
