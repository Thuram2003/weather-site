import axios from "axios";

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_WEATHER_API_URL || "https://api.openweathermap.org/data/2.5";

export const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: "metric",
  },
});

export const fetchCurrentWeather = async (location: string) => {
  const response = await weatherApi.get("/weather", {
    params: { q: location },
  });
  return response.data;
};

export const fetchWeatherForecast = async (location: string) => {
  const response = await weatherApi.get("/forecast", {
    params: { q: location },
  });
  return response.data;
};
