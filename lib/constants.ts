export const APP_NAME = "WeatherApp";
export const APP_DESCRIPTION = "Real-time weather forecast application";

export const WEATHER_UNITS = {
  METRIC: "metric",
  IMPERIAL: "imperial",
} as const;

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
] as const;

export const DEFAULT_LOCATIONS = [
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Sydney",
] as const;

export const WEATHER_CONDITIONS = {
  CLEAR: 800,
  CLOUDS: 801,
  RAIN: 500,
  SNOW: 600,
  THUNDERSTORM: 200,
} as const;
