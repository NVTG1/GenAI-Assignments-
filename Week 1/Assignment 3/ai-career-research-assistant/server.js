import express from "express";
import dotenv from "dotenv";

import { careerAgent } from "./agent.js";
import { createCareerPrompt } from "./prompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// POST /career/analyze
app.post("/career/analyze", async (req, res) => {
  try {
    const {
      targetRole,
      currentSkills,
      experienceLevel,
      location,
      weeksAvailable,
    } = req.body || {};

    // 1. Validate target role
    if (typeof targetRole !== "string" || targetRole.trim() === "") {
      return res.status(400).json({
        error: "Target role is required.",
      });
    }

    // 2. Validate current skills
    if (
      !Array.isArray(currentSkills) ||
      !currentSkills.every(
        (skill) => typeof skill === "string" && skill.trim() !== "",
      )
    ) {
      return res.status(400).json({
        error: "Current skills must be an array of non-empty strings.",
      });
    }

    // 3. Validate experience level
    if (typeof experienceLevel !== "string" || experienceLevel.trim() === "") {
      return res.status(400).json({
        error: "Experience level is required.",
      });
    }

    // 4. Validate location
    if (typeof location !== "string" || location.trim() === "") {
      return res.status(400).json({
        error: "Location is required.",
      });
    }

    // 5. Validate optional weeksAvailable
    if (
      weeksAvailable !== undefined &&
      (!Number.isInteger(weeksAvailable) ||
        weeksAvailable < 1 ||
        weeksAvailable > 52)
    ) {
      return res.status(400).json({
        error: "weeksAvailable must be an integer between 1 and 52.",
      });
    }

    // 6. Prepare clean student details
    const studentProfile = {
      targetRole: targetRole.trim(),
      currentSkills: currentSkills.map((skill) => skill.trim()),
      experienceLevel: experienceLevel.trim(),
      location: location.trim(),
      weeksAvailable,
    };

    // 7. Create the career research prompt
    const prompt = createCareerPrompt(studentProfile);

    console.log("Starting career analysis for:", studentProfile.targetRole);

    // 8. Invoke the LangChain agent
    const result = await careerAgent.invoke({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    console.log("\n--- AGENT EXECUTION TRACE ---");

    for (const message of result.messages || []) {
      const messageType = message.getType?.();

      if (messageType === "tool") {
        console.log("\nTool used:", message.name);
        console.log("Tool result:", message.content);
      }

      if (message.tool_calls?.length) {
        console.log(
          "Tools requested:",
          message.tool_calls.map((tool) => tool.name),
        );
      }
    }

    console.log("\n--- END AGENT TRACE ---\n");

    // 9. Extract the final AI response
    const finalMessage = result.messages?.at(-1);
    let generatedText = finalMessage?.content;

    // Handle both string and array content formats
    if (Array.isArray(generatedText)) {
      generatedText = generatedText
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n");
    }

    if (typeof generatedText !== "string" || generatedText.trim() === "") {
      return res.status(502).json({
        error: "The AI agent could not generate a career analysis.",
      });
    }

    // 10. Return only the final response
    return res.status(200).json({
      response: generatedText.trim(),
    });
  } catch (error) {
    console.error("Career analysis error:", error.message);

    return res.status(502).json({
      error:
        "Career research is currently unavailable. Please try again later. Search may have failed or the AI service may be unavailable.",
    });
  }
});

// Handle invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON request body.",
    });
  }

  return res.status(500).json({
    error: "Internal server error.",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Career Research Assistant running at http://localhost:${PORT}`);
});
