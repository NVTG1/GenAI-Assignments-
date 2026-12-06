import "dotenv/config";
import express from "express";

import { agent } from "./agent.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Shopping chat endpoint
app.post("/shopping/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate the prompt
    if (
      typeof prompt !== "string" ||
      prompt.trim().length === 0
    ) {
      return res.status(400).json({
        error: "Please provide a valid shopping prompt."
      });
    }

    console.log("\n================================");
    console.log("NEW SHOPPING REQUEST");
    console.log("Customer:", prompt);
    console.log("================================");

    // Send the customer's question to the AI agent
    const result = await agent.invoke({
      messages: [
        {
          role: "user",
          content: prompt.trim()
        }
      ]
    });

    // Get the agent's final response
    const messages = result.messages || [];
    const lastMessage = messages[messages.length - 1];

    let response = lastMessage?.content;

    // Handle text content returned as an array of blocks
    if (Array.isArray(response)) {
      response = response
        .filter(block => block.type === "text")
        .map(block => block.text)
        .join("\n");
    }

    if (typeof response !== "string") {
      response = JSON.stringify(response);
    }

    console.log("\nAGENT RESPONSE:");
    console.log(response);
    console.log("================================\n");

    return res.status(200).json({
      response
    });

  } catch (error) {
    console.error("Shopping agent error:", error);

    return res.status(500).json({
      error: "Something went wrong while processing your request."
    });
  }
});

// Handle invalid JSON and other Express errors
app.use((err, req, res, next) => {
  if (err.status === 400 && err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON request body."
    });
  }

  console.error("Express error:", err);

  return res.status(500).json({
    error: "Internal server error."
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Shopping Advisor API running on port ${PORT}`);
});
