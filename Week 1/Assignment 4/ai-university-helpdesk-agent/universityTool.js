import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { universityInformation } from "./universityData.js";

// Normal JavaScript lookup function
export function getUniversityInformation(topic) {
  const normalizedTopic = topic.trim().toLowerCase();

  const result = universityInformation.find(
    item => item.topic === normalizedTopic
  );

  if (result) {
    return result.information;
  }

  return `Information about "${topic}" is not available in the university records.`;
}

// Wrap the JavaScript function as a LangChain tool
export const universityInformationTool = tool(
  async ({ topic }) => {

    // Log actual tool execution
    console.log("\n--- UNIVERSITY TOOL EXECUTED ---");
    console.log("Requested topic:", topic);

    // Call our existing lookup function
    const result = getUniversityInformation(topic);

    console.log("Tool result:", result);
    console.log("--- END TOOL EXECUTION ---\n");

    return result;
  },
  {
    name: "get_university_information",

    description: `
    Retrieve information from the official university records.

    Input must be the topic the student is asking about.
    Supported topics currently include attendance, examination,
    fees, library, assignments and scholarship.

    You may also search for an unsupported topic.
    If no matching university record exists, the tool will
    return an information-not-available message.

    Always use this tool for university-specific questions.
    Never invent university policies.
  `,

    schema: z.object({
      topic: z.string().describe(
        "The university information category to retrieve."
      )
    })
  }
);
