import express from "express";
import dotenv from "dotenv";

import { universityAgent } from "./agent.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "AI University Helpdesk Agent is running."
  });
});

// Main helpdesk API
app.post("/helpdesk/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (
      typeof prompt !== "string" ||
      prompt.trim().length === 0
    ) {
      return res.status(400).json({
        error: "A valid prompt is required."
      });
    }

    // Invoke the AI agent
    const result = await universityAgent.invoke({
      messages: [
        {
          role: "user",
          content: prompt.trim()
        }
      ]
    });

    // Get the final AI response
    const finalMessage = result.messages?.at(-1);

    let generatedText = finalMessage?.content;

    // Handle text-block responses
    if (Array.isArray(generatedText)) {
      generatedText = generatedText
        .filter(block => block.type === "text")
        .map(block => block.text)
        .join("\n");
    }

    if (
      typeof generatedText !== "string" ||
      generatedText.trim().length === 0
    ) {
      throw new Error("The agent returned an empty response.");
    }

    // Return only the final response to the client
    return res.status(200).json({
      response: generatedText.trim()
    });

  } catch (error) {
    console.error("Helpdesk API error:", error.message);

    return res.status(502).json({
      error: "Unable to process your question right now. Please try again."
    });
  }
});

// Handle malformed JSON
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      error: "Invalid JSON request body."
    });
  }

  next(error);
});

// Start server
app.listen(PORT, () => {
  console.log(`University Helpdesk running on port ${PORT}`);
});
