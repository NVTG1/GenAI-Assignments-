import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

console.log(
  "Gemini API key loaded:",
  Boolean(process.env.GEMINI_API_KEY)
);

export const model = new ChatGoogle({
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  temperature: 0
});