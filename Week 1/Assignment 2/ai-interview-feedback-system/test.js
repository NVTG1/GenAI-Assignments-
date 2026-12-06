import { llm } from "../gemini.js";

const result = await llm.invoke(
    "Explain JavaScript closures in one sentence."
);

console.log("Complete AI message:");
console.log(result);

console.log("\nGenerated text:");
console.log(result.content);