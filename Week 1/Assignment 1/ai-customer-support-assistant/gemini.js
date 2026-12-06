import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Checking whether key exists or not
if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in .env file");
}

// Creating a reusable Gemini client
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export const geminiClient = ai;

export const modelName =
    process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
