export function getWeatherIcon(code: number, isDay: boolean = true): string {
  // Thunderstorm
  if (code >= 200 && code < 300) return "⛈️";
  
  // Drizzle
  if (code >= 300 && code < 400) return "🌦️";
  
  // Rain
  if (code >= 500 && code < 600) return "🌧️";
  
  // Snow
  if (code >= 600 && code < 700) return "❄️";
  
  // Atmosphere (fog, mist, etc.)
  if (code >= 700 && code < 800) return "🌫️";
  
  // Clear
  if (code === 800) return isDay ? "☀️" : "🌙";
  
  // Clouds
  if (code > 800 && code < 900) return "☁️";
  
  return "🌡️";
}

export function getWeatherDescription(code: number): string {
  const descriptions: Record<number, string> = {
    200: "Thunderstorm with light rain",
    201: "Thunderstorm with rain",
    202: "Thunderstorm with heavy rain",
    300: "Light drizzle",
    500: "Light rain",
    501: "Moderate rain",
    502: "Heavy rain",
    600: "Light snow",
    601: "Snow",
    602: "Heavy snow",
    701: "Mist",
    800: "Clear sky",
    801: "Few clouds",
    802: "Scattered clouds",
    803: "Broken clouds",
    804: "Overcast clouds",
  };
  
  return descriptions[code] || "Unknown";
}
