import "dotenv/config";
import { TavilySearch } from "@langchain/tavily";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

// Tavily's actual search engine
const tavilySearch = new TavilySearch({
  maxResults: 5,
  topic: "general",
  searchDepth: "basic",
  includeAnswer: false,
  includeRawContent: false
});

// Wrap Tavily so we can inspect its real results
export const tavilySearchTool = tool(
  async ({ query }) => {
    console.log("\n--- TAVILY SEARCH EXECUTED ---");
    console.log("Query:", query);

    const results = await tavilySearch.invoke({ query });

    console.log("Actual Tavily results:");
    console.log(JSON.stringify(results, null, 2));
    console.log("--- END TAVILY SEARCH ---\n");

    // Return the actual search results to the agent
    return JSON.stringify(results, null, 2);
  },
  {
    name: "tavily_market_search",
    description:
      "Search the web for current external product prices, specifications, and market comparisons. Returns actual search result titles, URLs, and content. Use these results as the only source for external prices and links.",
    schema: z.object({
      query: z.string().trim().min(1).describe(
        "The product or market information to search for"
      )
    })
  }
);
