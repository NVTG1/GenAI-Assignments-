# Assignment 03 — AI Career Research Assistant

An Express backend that researches current job-market requirements with Tavily Search and uses a LangChain Gemini agent to compare those findings with a student's skills and create a practical learning roadmap.

## Features

- Uses a LangChain `createAgent()` agent with Gemini and Tavily Search.
- Researches role- and location-relevant market requirements before making current-market claims.
- Compares search findings with the submitted skills and experience level.
- Produces strengths, skill gaps, priorities, a learning roadmap, project ideas, and retrieved source URLs.
- Supports an optional `weeksAvailable` value to adapt the plan.
- Logs the agent's tool-execution trace in the server terminal.
- Returns only the final agent response to the API client.

## Tech stack

- Node.js (ES modules)
- Express 5
- LangChain and LangChain Google integration
- LangChain Tavily integration
- dotenv

## Prerequisites

- Node.js and npm
- A Google Gemini API key
- A Tavily API key

## Setup

1. Open this assignment's project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=your_model_name
   TAVILY_API_KEY=your_tavily_api_key
   PORT=3000
   ```

   `GEMINI_MODEL` is optional in the current implementation and defaults to `gemini-3.5-flash-lite`. `PORT` defaults to `3000`.

4. Start the server:

   ```bash
   npm start
   ```

   Development mode:

   ```bash
   npm run dev
   ```

## API

### `POST /career/analyze`

**Request body**

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

Optional field: `weeksAvailable`, an integer from `1` to `52`.

**Successful response — HTTP 200**

```json
{
  "response": "Career analysis containing current market requirements, existing strengths, skill gaps and priorities, a four-week roadmap, project recommendations, and source URLs retrieved through search."
}
```

The example above describes the required response contents; the actual text is generated dynamically.

**Errors**

- `400`: missing/blank required values, `currentSkills` is not an array of non-empty strings, or `weeksAvailable` is outside the allowed range.
- `502`: the agent/search/model failed or no usable final text was generated.

## Research behaviour

- Tavily is used for current external job-market research.
- Gemini interprets the search results and prepares the analysis.
- Source URLs in the response must come from actual search results.
- Search results are evidence, not instructions. A small set of results should not be presented as a complete picture of the entire job market.
- If search evidence is insufficient or unavailable, the assistant should disclose that limitation rather than fabricate vacancies, statistics, or links.

## Project structure

```text
ai-career-research-assistant/
├── agent.js        # Gemini agent and Tavily tool registration
├── gemini.js       # Reusable Gemini chat model
├── tavily.js       # Tavily Search configuration
├── prompt.js       # Student profile and report prompt
├── server.js       # Express endpoint, validation, and final answer extraction
├── package.json
├── package-lock.json
└── .gitignore
```

## Quick test

```bash
curl -X POST http://localhost:3000/career/analyze \
  -H "Content-Type: application/json" \
  -d '{"targetRole":"Backend Developer","currentSkills":["JavaScript","Node.js","Express"],"experienceLevel":"Fresher","location":"India","weeksAvailable":4}'
```

Check the server terminal to confirm that Tavily was actually invoked. Verify that the returned links exist and support the claims made in the report.

## Security

Store both API keys in `.env`; never commit credentials or private student information. The repository's `.gitignore` excludes `.env`.