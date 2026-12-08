# Assignment 04 — AI University Helpdesk Agent

An Express-based university helpdesk that answers student questions by retrieving information from a small internal university dataset through a custom LangChain tool. It must not use external web search or invent university policies.

## Features

- Uses a Gemini-powered LangChain agent.
- Implements the `get_university_information` custom tool with a Zod input schema.
- Retrieves university facts from the local starter dataset.
- Supports natural-language questions and questions involving multiple supported topics.
- Logs tool execution for verification.
- Returns only the final answer text to the client.

## Tech stack

- Node.js (ES modules)
- Express 5
- LangChain and LangChain Google integration
- Zod
- dotenv

## Prerequisites

- Node.js and npm
- A Google Gemini API key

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

### `GET /`

Health check.

**Example response**

```json
{
  "message": "AI University Helpdesk Agent is running."
}
```

### `POST /helpdesk/chat`

**Request body**

```json
{
  "prompt": "What happens if my attendance is 70%?"
}
```

**Successful response — HTTP 200**

```json
{
  "response": "The university requires at least 75% attendance. Your attendance of 70% is below the threshold. Contact academic administration for guidance."
}
```

**Errors**

- `400`: prompt is missing, blank, or invalid JSON was supplied.
- `502`: the agent failed or returned no usable answer.

## Included university information

The starter dataset contains these fictional policies:

| Topic | Information |
|---|---|
| Attendance | Minimum attendance is 75%. |
| Examination | End-term examinations begin on December 15. |
| Fees | Semester fee payment deadline is December 5. |
| Library | Open from 8 AM to 10 PM. |
| Assignments | Late submissions carry a penalty of 10% per day. |
| Scholarship | Students with a CGPA above 9 are eligible to apply for a merit scholarship. |

These are assignment sample facts, not real university policies. Eligibility to apply does not mean scholarship approval is guaranteed.

## Project structure

```text
ai-university-helpdesk-agent/
├── agent.js            # Agent and custom tool registration
├── gemini.js           # Reusable Gemini chat model
├── universityData.js   # Fictional university starter data
├── universityTool.js   # Lookup function, Zod schema, and tool definition
├── server.js           # Express routes and final answer extraction
├── testLookup.js       # Lookup/tool tests
├── testAgent.js        # Agent behaviour test
├── package.json
├── package-lock.json
└── .gitignore
```

## Quick test

```bash
curl -X POST http://localhost:3000/helpdesk/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Can I enter the library at 9 PM?"}'
```

Try asking about two topics in one prompt, and ask for information not present in the dataset (for example, a hostel Wi-Fi password). Check the terminal logs to verify actual custom-tool execution.

## Important constraints

- Do not add university facts to the system prompt as a shortcut; retrieve them through the custom tool.
- Do not use Tavily or other external search for university policy facts.
- If the tool cannot find a topic, clearly report that the information is unavailable.
- Do not invent penalties, consequences, or guarantees.