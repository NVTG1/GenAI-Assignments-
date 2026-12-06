import { ChatGoogle } from "@langchain/google/node";
import dotenv from "dotenv";

dotenv.config();

// Check whether the Gemini API key exists
if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in .env file");
}

// Create one reusable Gemini model
export const llm = new ChatGoogle({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: 0.2
});