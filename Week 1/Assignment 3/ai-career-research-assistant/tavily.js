import { TavilySearch } from "@langchain/tavily";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.TAVILY_API_KEY) {
  throw new Error("TAVILY_API_KEY is missing in .env file");
}

export const tavilySearch = new TavilySearch({
  maxResults: 5,
  topic: "general",
  searchDepth: "basic",
  includeAnswer: false,
  includeRawContent: false
});
