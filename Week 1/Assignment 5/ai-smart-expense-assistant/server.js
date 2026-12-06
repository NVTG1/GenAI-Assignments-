import express from "express";
import dotenv from "dotenv";
import { expenseAgent } from "./agent.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "AI Smart Expense Assistant is running."
  });
});

// Expense assistant endpoint
app.post("/expenses/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (typeof prompt !== "string" || prompt.trim().length === 0) {
      return res.status(400).json({
        error: "A valid prompt is required."
      });
    }

    // Invoke the LangChain agent
    const result = await expenseAgent.invoke({
      messages: [
        {
          role: "user",
          content: prompt.trim()
        }
      ]
    });

    // Extract the final assistant message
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

    return res.status(200).json({
      response: generatedText.trim()
    });

  } catch (error) {
    console.error("Expense API error:", error.message);

    return res.status(502).json({
      error: "Unable to process your request right now."
    });
  }
});

// Handle invalid JSON
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      error: "Invalid JSON request body."
    });
  }

  next(error);
});

app.listen(PORT, () => {
  console.log(`Expense Assistant running on port ${PORT}`);
});
