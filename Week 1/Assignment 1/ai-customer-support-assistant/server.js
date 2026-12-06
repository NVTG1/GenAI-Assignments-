import express from "express";
import dotenv from "dotenv";

import { geminiClient, modelName } from "./gemini.js";
import { createSupportPrompt } from "./prompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Allowed customer support tones
const allowedTones = [
    "professional",
    "friendly",
    "apologetic"
];

// API endpoint
app.post("/support/reply", async (req, res) => {

    try {

        // Extract fields from the request body
        const { customerName, complaint, tone } = req.body || {};

        // Validate customer name
        if (
            typeof customerName !== "string" ||
            customerName.trim() === ""
        ) {
            return res.status(400).json({
                error: "Customer name is required and must be a non-empty string."
            });
        }

        // Validate complaint
        if (
            typeof complaint !== "string" ||
            complaint.trim() === ""
        ) {
            return res.status(400).json({
                error: "Complaint is required and must be a non-empty string."
            });
        }

        // Validate tone
        if (
            typeof tone !== "string" ||
            !allowedTones.includes(tone.trim().toLowerCase())
        ) {
            return res.status(400).json({
                error: "Invalid tone. Allowed tones are professional, friendly and apologetic."
            });
        }

        // Normalize user input
        const cleanName = customerName.trim();
        const cleanComplaint = complaint.trim();
        const cleanTone = tone.trim().toLowerCase();

        // Construct the prompt
        const prompt = createSupportPrompt(
            cleanName,
            cleanComplaint,
            cleanTone
        );

        // Send prompt to Gemini
        const result = await geminiClient.models.generateContent({
            model: modelName,
            contents: prompt
        });

        // Extract generated text
        const generatedText = result.text;

        // Check whether Gemini generated a valid response
        if (
            typeof generatedText !== "string" ||
            generatedText.trim() === ""
        ) {
            return res.status(502).json({
                error: "Unable to generate a support reply. Please try again."
            });
        }

        // Send only the final generated text
        return res.status(200).json({
            response: generatedText.trim()
        });

    } catch (error) {

        // Log error for debugging
        console.error("Support API error:", error.message);

        // Return generic error to the client
        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });

    }

});

// Handle malformed JSON requests
app.use((err, req, res, next) => {

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            error: "Invalid JSON request body."
        });
    }

    return res.status(500).json({
        error: "Internal server error."
    });

});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
