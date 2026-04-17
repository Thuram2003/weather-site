"use client";

import { useState, useEffect } from "react";

interface Settings {
  unit: "metric" | "imperial";
  language: string;
  notifications: boolean;
}

const defaultSettings: Settings = {
  unit: "metric",
  language: "en",
  notifications: true,
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    const stored = localStorage.getItem("weather-settings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const updateSettings = (newSettings: Partial<Settings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem("weather-settings", JSON.stringify(updated));
  };

  return { settings, updateSettings };
}
