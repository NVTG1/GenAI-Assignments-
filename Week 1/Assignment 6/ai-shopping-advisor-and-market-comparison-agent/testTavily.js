import "dotenv/config";
import { tavilySearchTool } from "./tavilyTool.js";

async function testTavily() {
  console.log("TEST: TAVILY EXTERNAL SEARCH");

  const result = await tavilySearchTool.invoke({
    query: "ASUS Vivobook 16GB RAM laptop price India"
  });

  console.log("\nSEARCH RESULTS:\n");

  console.log(JSON.stringify(result, null, 2));

  console.log("\nSOURCE LINKS:\n");

  if (result.results) {
    result.results.forEach((item, index) => {
      console.log(`${index + 1}. ${item.title}`);
      console.log(item.url);
    });
  }
}

testTavily().catch(error => {
  console.error("Tavily test failed:", error.message);
});
