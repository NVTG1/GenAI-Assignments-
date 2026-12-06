import { universityAgent } from "./agent.js";

const result = await universityAgent.invoke({
  messages: [
    {
      role: "user",
      content: "Can I enter the library at 9 PM?"
    }
  ]
});

const finalMessage = result.messages.at(-1);

console.log("\n--- FINAL AGENT RESPONSE ---");

console.log(
  typeof finalMessage.content === "string"
    ? finalMessage.content
    : JSON.stringify(finalMessage.content)
);
