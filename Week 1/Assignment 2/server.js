
import express from "express";
import dotenv from "dotenv";

import { llm } from "./gemini.js";
import { createEvaluationPrompt } from "./prompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());

// API endpoint
app.post("/interview/evaluate", async (req, res) => {

    try {

        // Extract input fields
        const {
            topic,
            difficulty,
            question,
            candidateAnswer,
            referenceAnswer
        } = req.body || {};

        // Validate topic
        if (
            typeof topic !== "string" ||
            topic.trim() === ""
        ) {
            return res.status(400).json({
                error: "Topic is required and must be a non-empty string."
            });
        }

        // Validate difficulty
        if (
            typeof difficulty !== "string" ||
            difficulty.trim() === ""
        ) {
            return res.status(400).json({
                error: "Difficulty is required and must be a non-empty string."
            });
        }

        // Validate question
        if (
            typeof question !== "string" ||
            question.trim() === ""
        ) {
            return res.status(400).json({
                error: "Question is required and must be a non-empty string."
            });
        }

        // Validate candidate answer
        if (
            typeof candidateAnswer !== "string" ||
            candidateAnswer.trim() === ""
        ) {
            return res.status(400).json({
                error: "Candidate answer is required and must be a non-empty string."
            });
        }

        // Validate optional reference answer
        if (
            referenceAnswer !== undefined &&
            (
                typeof referenceAnswer !== "string" ||
                referenceAnswer.trim() === ""
            )
        ) {
            return res.status(400).json({
                error: "Reference answer must be a non-empty string when provided."
            });
        }

        // Normalize input values
        const cleanTopic = topic.trim();
        const cleanDifficulty = difficulty.trim();
        const cleanQuestion = question.trim();
        const cleanAnswer = candidateAnswer.trim();
        const cleanReferenceAnswer = referenceAnswer?.trim() || "";

        // Construct evaluation prompt
        const prompt = createEvaluationPrompt(
            cleanTopic,
            cleanDifficulty,
            cleanQuestion,
            cleanAnswer,
            cleanReferenceAnswer
        );

        // Invoke Gemini using LangChain
        const result = await llm.invoke(prompt);

        // Extract generated content
        let generatedText = result.content;

        // Handle array-based content responses
        if (Array.isArray(generatedText)) {
            generatedText = generatedText
                .filter(block => block.type === "text")
                .map(block => block.text)
                .join("\n");
        }

        // Check whether valid text was generated
        if (
            typeof generatedText !== "string" ||
            generatedText.trim() === ""
        ) {
            return res.status(502).json({
                error: "Unable to generate interview feedback. Please try again."
            });
        }

        // Return final feedback
        return res.status(200).json({
            response: generatedText.trim()
        });

    } catch (error) {

        // Log error for debugging
        console.error("Interview API error:", error.message);

        // Return generic error to client
        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });

    }

});

// Handle malformed JSON requests
app.use((err, req, res, next) => {

    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            error: "Invalid JSON request body."
        });
    }

    return res.status(500).json({
        error: "Internal server error."
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});