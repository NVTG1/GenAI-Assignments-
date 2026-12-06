import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

// 1. Read configuration from the .env file
const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL;

// 2. Check whether the required configuration exists
if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing. Check your .env file.");
}

if (!modelName) {
  throw new Error("GEMINI_MODEL is missing. Check your .env file.");
}

// 3. Create the Gemini client
const ai = new GoogleGenAI({ apiKey });

// 4. Send a test message to Gemini
const response = await ai.models.generateContent({
  model: modelName,
  contents: "Say hello in one short sentence."
});

// 5. Extract and display the generated text
const generatedText = response.text;

if (!generatedText || !generatedText.trim()) {
  throw new Error("Gemini returned an empty response.");
}

console.log("Gemini response:", generatedText);
