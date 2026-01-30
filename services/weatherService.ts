import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData } from "../types";

// In a real production app, we would use a dedicated Weather API (like OpenWeatherMap).
// For this specific task, we are leveraging Gemini's ability to generate realistic structured data 
// based on location to simulate a sophisticated backend.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const WEATHER_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    location: {
      type: Type.OBJECT,
      properties: {
        city: { type: Type.STRING },
        region: { type: Type.STRING },
        country: { type: Type.STRING },
      },
      required: ["city", "country"]
    },
    current: {
      type: Type.OBJECT,
      properties: {
        temp: { type: Type.NUMBER, description: "Temperature in Celsius" },
        feelsLike: { type: Type.NUMBER, description: "Feels like temperature in Celsius" },
        condition: { type: Type.STRING, description: "Short condition e.g. Sunny, Cloudy" },
        description: { type: Type.STRING, description: "Longer description" },
        icon: { type: Type.STRING, description: "Icon name: sun, cloud, rain, snow, storm, mist" },
        humidity: { type: Type.NUMBER, description: "Percentage 0-100" },
        windSpeed: { type: Type.NUMBER, description: "km/h" },
        windDir: { type: Type.STRING, description: "Direction e.g. NE" },
        uvIndex: { type: Type.NUMBER, description: "0-11+" },
        visibility: { type: Type.NUMBER, description: "km" },
        pressure: { type: Type.NUMBER, description: "hPa" },
        sunrise: { type: Type.STRING, description: "HH:MM AM" },
        sunset: { type: Type.STRING, description: "HH:MM PM" },
        airQuality: { type: Type.NUMBER, description: "1 (Good) to 5 (Hazardous)" },
        precipitation: { type: Type.NUMBER, description: "mm" },
      },
      required: ["temp", "condition", "icon"]
    },
    hourly: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING, description: "HH:MM" },
          temp: { type: Type.NUMBER },
          condition: { type: Type.STRING },
          icon: { type: Type.STRING },
        }
      }
    },
    daily: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          date: { type: Type.STRING },
          dayName: { type: Type.STRING },
          minTemp: { type: Type.NUMBER },
          maxTemp: { type: Type.NUMBER },
          condition: { type: Type.STRING },
          icon: { type: Type.STRING },
          rainChance: { type: Type.NUMBER }
        }
      }
    },
    lastUpdated: { type: Type.STRING }
  },
  required: ["location", "current", "hourly", "daily"]
};

export const fetchWeatherData = async (locationQuery: string): Promise<WeatherData> => {
  const model = "gemini-3-flash-preview"; 

  try {
    const prompt = `
      Generate a realistic, real-time weather report for: ${locationQuery}.
      Assume the current date is ${new Date().toLocaleDateString()}.
      Provide accurate typical weather for this location at this time of year.
      
      For 'icon', strictly use one of these values based on the condition: 
      ['sun', 'cloud', 'rain', 'snow', 'storm', 'mist', 'cloud-sun'].
      
      Return valid JSON matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: WEATHER_SCHEMA,
        systemInstruction: "You are a precise weather data API. You always return valid JSON."
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as WeatherData;
    }
    throw new Error("Empty response from Weather AI");

  } catch (error) {
    console.error("Failed to fetch weather data:", error);
    throw error;
  }
};