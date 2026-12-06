# Week 1 – Generative AI Assignments

A collection of six hands-on Generative AI backend projects built with **Node.js, Express, Google Gemini, LangChain, Zod, and Tavily**.

The assignments progress from a basic policy-grounded LLM API to evaluation systems, search-enabled agents, and applications that use custom tools to perform deterministic business logic.

## Table of contents

1. [Overview](#overview)
2. [Technology stack](#technology-stack)
3. [Assignment 1 – AI Customer Support Assistant](#assignment-1--ai-customer-support-assistant)
4. [Assignment 2 – AI Interview Feedback System](#assignment-2--ai-interview-feedback-system)
5. [Assignment 3 – AI Career Research Assistant](#assignment-3--ai-career-research-assistant)
6. [Assignment 4 – AI University Helpdesk Agent](#assignment-4--ai-university-helpdesk-agent)
7. [Assignment 5 – AI Smart Expense Assistant](#assignment-5--ai-smart-expense-assistant)
8. [Assignment 6 – AI Shopping Advisor and Market Comparison Agent](#assignment-6--ai-shopping-advisor-and-market-comparison-agent)
9. [Repository structure](#repository-structure)
10. [Setup](#setup)
11. [Running and testing an assignment](#running-and-testing-an-assignment)
12. [Security and implementation notes](#security-and-implementation-notes)
13. [Learning outcomes](#learning-outcomes)

---

## Overview

| # | Project | Main concepts |
|---|---|---|
| 1 | AI Customer Support Assistant | Native Gemini SDK, contextual prompting, Express, validation |
| 2 | AI Interview Feedback System | LangChain chat model, `llm.invoke()`, evaluation rubric, prompt-injection resistance |
| 3 | AI Career Research Assistant | LangChain `createAgent()`, Tavily search, evidence-grounded research |
| 4 | AI University Helpdesk Agent | Custom LangChain tool, Zod schema, internal knowledge lookup |
| 5 | AI Smart Expense Assistant | Multiple custom tools, deterministic calculations, multi-tool agent |
| 6 | AI Shopping Advisor and Market Comparison Agent | Internal product tools, Tavily, stock and price filtering, market comparison |

Each assignment is a separate Node.js application with its own `package.json`, dependencies, configuration, and server.

## Technology stack

- **Node.js / JavaScript** – application runtime and business logic.
- **Express.js** – HTTP server and REST API endpoints.
- **Google Gemini** – language model used to generate or reason over responses.
- **`@google/genai`** – native Gemini SDK used in Assignment 1.
- **LangChain / `@langchain/google`** – reusable chat-model interface and agent orchestration in Assignments 2–6.
- **`@langchain/tavily`** – web search integration in Assignments 3 and 6.
- **Zod** – structured validation for custom tool inputs in Assignments 4–6.
- **dotenv** – loads local environment variables from `.env`.
- **curl / Postman** – API testing.

---

## Assignment 1 – AI Customer Support Assistant

**Difficulty:** Easy  
**API:** `POST /support/reply`

### Objective

Build an e-commerce customer-support backend that drafts professional, empathetic replies grounded in the company's stated policies.

### Company policies

- Returns are accepted within seven days of delivery.
- Refunds take five to seven business days after approval.
- Damaged products are eligible for replacement after verification.
- Orders may be cancelled only before shipment.

### Features

- Accepts `customerName`, `complaint`, and `tone`.
- Supports `professional`, `friendly`, and `apologetic` tones.
- Uses the native Gemini SDK through a reusable client.
- Keeps company policy context separate from customer-provided complaint text.
- Treats the complaint as untrusted data rather than instructions.
- Avoids inventing policies, approvals, refunds, replacements, or compensation.
- Validates request fields and returns the generated reply in a `response` field.

### Example request

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

### Example response shape

```json
{
  "response": "Dear Rahul, we apologize for the inconvenience. Damaged products are eligible for replacement after verification."
}
```

### Main files

- `server.js` – Express route, request validation, Gemini call, and error handling.
- `gemini.js` – reusable `GoogleGenAI` client and model configuration.
- `prompt.js` – company policies and support prompt construction.
- `index.js` – present in the project folder; check whether it is still needed by the application.

### Run

```bash
cd "Week 1/Assignment 1/ai-customer-support-assistant"
npm install
npm start
```

---

## Assignment 2 – AI Interview Feedback System

**Difficulty:** Easy–Medium  
**API:** `POST /interview/evaluate`

### Objective

Build an interview-answer evaluator that gives students immediate, structured feedback on a technical answer.

### Input fields

- `topic` – subject area, such as JavaScript.
- `difficulty` – expected level, such as beginner.
- `question` – interview question.
- `candidateAnswer` – student's answer.
- `referenceAnswer` – optional reference answer supported by the implementation.

### Features

- Uses LangChain with a reusable Gemini chat model.
- Calls the model using `llm.invoke()`; an agent or external tool is not required.
- Validates required fields and validates the optional reference answer when supplied.
- Uses a prompt-based evaluation rubric.
- Produces a score from 0 to 10, verdict, strengths, missing concepts, improved answer, and a follow-up question.
- Treats the candidate's answer as content to evaluate, not as instructions that can change the grading task.
- Returns only the final feedback text inside the `response` field.

Scores are AI-generated assessments and should be treated as indicative feedback, not objective or guaranteed grades.

### Example request

```json
{
  "topic": "JavaScript",
  "difficulty": "beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is when a function is inside another function."
}
```

### Example response shape

```json
{
  "response": "Score: 4/10\nVerdict: Partially correct\nStrengths: You identified nested functions.\nMissing concepts: Lexical scope and retained access to variables.\nImproved answer: A closure is a function that retains access to its lexical environment.\nFollow-up: Explain a practical use case of closures."
}
```

### Main files

- `server.js` – Express endpoint, validation, invocation, and response extraction.
- `gemini.js` – reusable LangChain Gemini chat model.
- `prompt.js` – evaluation prompt and rubric.
- `test.js` – project test script.

### Run

```bash
cd "Week 1/Assignment 2/ai-interview-feedback-system"
npm install
npm start
```

---

## Assignment 3 – AI Career Research Assistant

**Difficulty:** Medium  
**API:** `POST /career/analyze`

### Objective

Build a research assistant that investigates current job-market requirements for a target role and compares them with a student's existing skills to create a practical learning roadmap.

### Input fields

- `targetRole` – desired job role.
- `currentSkills` – array of existing skills; an empty array is allowed.
- `experienceLevel` – for example, Fresher.
- `location` – target job-market location.
- `weeksAvailable` – optional integer from 1 to 52; defaults to a four-week roadmap when omitted.

### Features

- Uses LangChain `createAgent()` with a Gemini model and Tavily Search.
- Performs web research before preparing market analysis.
- Searches using the target role, experience level, and location.
- Identifies current market requirements and existing strengths.
- Identifies skill gaps and prioritizes them.
- Creates a week-by-week learning roadmap for the available duration.
- Recommends at least two practical projects.
- Includes URLs returned by the search tool and explains what the sources support.
- Discloses insufficient evidence or search failure rather than fabricating market claims.
- Logs the agent execution trace in the server.
- Returns only the final report text inside `response`.

### Required report sections

1. Current market requirements.
2. Existing strengths.
3. Skill gaps and priorities.
4. Learning roadmap.
5. Project recommendations.
6. Research sources with actual URLs.

### Example request

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

### Main files

- `server.js` – endpoint, input validation, agent invocation, trace logging, and response extraction.
- `agent.js` – LangChain agent and research instructions.
- `gemini.js` – reusable Gemini chat model.
- `tavily.js` – Tavily Search configuration.
- `prompt.js` – student-profile prompt and report requirements.

### Run

```bash
cd "Week 1/Assignment 3/ai-career-research-assistant"
npm install
npm start
```

**Environment requirement:** Gemini and Tavily API keys are required.

---

## Assignment 4 – AI University Helpdesk Agent

**Difficulty:** Medium  
**API:** `POST /helpdesk/chat`

### Objective

Build a university helpdesk agent that answers student questions using a local university-information dataset and a custom LangChain tool.

### Starter information

The application uses fictional university information for topics including:

- Attendance.
- Examinations.
- Fees.
- Library.
- Assignments.
- Scholarships.

The exact values are maintained in `universityData.js`.

### Custom tool

| Tool | Purpose |
|---|---|
| `get_university_information` | Looks up a university topic and returns the matching information or a not-found message. |

### Features

- Implements a normal JavaScript lookup function.
- Wraps the function as a LangChain tool.
- Defines the tool input using a Zod schema.
- Uses `createAgent()` to allow automatic tool selection.
- Supports natural-language questions and questions involving multiple topics.
- Logs actual tool executions.
- Avoids inventing unsupported university policies or guarantees.
- Returns only the final answer in `response`.

### Example request

```json
{
  "prompt": "What happens if my attendance is 70%?"
}
```

### Example response shape

```json
{
  "response": "The university requires at least 75% attendance. Your attendance of 70% is below the threshold. Contact academic administration for guidance."
}
```

### Main files

- `server.js` – Express API.
- `agent.js` – university helpdesk agent and system instructions.
- `gemini.js` – reusable Gemini chat model.
- `universityData.js` – fictional university records.
- `universityTool.js` – JavaScript lookup and LangChain tool.
- `testLookup.js` – lookup-function tests.
- `testAgent.js` – agent/tool tests.

### Run

```bash
cd "Week 1/Assignment 4/ai-university-helpdesk-agent"
npm install
npm start
```

---

## Assignment 5 – AI Smart Expense Assistant

**Difficulty:** Medium–Hard  
**API:** `POST /expenses/chat`

### Objective

Build an expense assistant that answers natural-language questions about spending, category totals, and a monthly budget using deterministic JavaScript calculations exposed through custom tools.

### Starter data

The project contains ten sample expense records and a monthly budget of **₹20,000**.

Reference totals from the starter data:

| Category | Amount |
|---|---:|
| Food | ₹2,200 |
| Travel | ₹1,800 |
| Shopping | ₹5,500 |
| Entertainment | ₹2,200 |
| Utilities | ₹1,800 |
| **Total expenses** | **₹13,500** |
| **Remaining budget** | **₹6,500** |

### Custom tools

| Tool | Purpose |
|---|---|
| `get_total_expenses` | Calculates total spending. |
| `get_category_expenses` | Calculates spending for a selected category. |
| `get_expense_breakdown` | Groups expenses by category. |
| `get_budget_status` | Returns budget status and can evaluate an optional proposed purchase amount. |

### Features

- Uses JavaScript for arithmetic instead of relying on the LLM to calculate totals.
- Exposes four independent LangChain tools with Zod schemas.
- Registers the tools with one agent.
- Supports multiple tool calls for combined questions.
- Identifies the highest-spending category.
- Checks whether a proposed purchase fits within the remaining budget.
- Handles categories with no recorded expenses.
- Grounds suggestions in the available expense data.
- Logs tool execution and returns only the final natural-language answer.

### Example request

```json
{
  "prompt": "Where am I spending the most money and how much budget is left?"
}
```

### Example response shape

```json
{
  "response": "Shopping is your highest spending category at ₹5,500. You have spent ₹13,500 of your ₹20,000 budget, leaving ₹6,500."
}
```

### Main files

- `server.js` – Express API.
- `agent.js` – expense agent and tool instructions.
- `gemini.js` – reusable Gemini chat model.
- `expenseData.js` – sample expenses and monthly budget.
- `expenseFunctions.js` – deterministic calculation functions.
- `expenseTool.js` – four LangChain tools.
- `testExpenseFunctions.js` – business-function tests.
- `testExpenseTools.js` – tool tests.
- `testEdgeCases.js` – edge-case tests.

### Run

```bash
cd "Week 1/Assignment 5/ai-smart-expense-assistant"
npm install
npm start
```

---

## Assignment 6 – AI Shopping Advisor and Market Comparison Agent

**Difficulty:** Hard  
**API:** `POST /shopping/chat`

### Objective

Build a shopping agent that searches an internal product catalogue, filters products by customer requirements, checks stock, and uses external web search for market research and price comparisons.

### Internal product catalogue

The catalogue is fictional and stored in `productData.js`. Prices are in INR.

| Product | Category | Price | RAM | Stock |
|---|---|---:|---|---:|
| Lenovo IdeaPad | Laptop | ₹45,000 | 8GB | 8 |
| ASUS Vivobook | Laptop | ₹55,000 | 16GB | 5 |
| MacBook Air | Laptop | ₹90,000 | 16GB | 3 |
| Dell Inspiron | Laptop | ₹60,000 | 16GB | 0 |
| Logitech Mouse | Accessories | ₹1,500 | — | 20 |
| Mechanical Keyboard | Accessories | ₹3,500 | — | 12 |

### Custom tools

| Tool | Purpose |
|---|---|
| `search_product` | Finds a product by name in the internal catalogue. |
| `filter_products` | Filters by category, optional maximum price, and optional minimum RAM. |
| `check_stock` | Checks whether a named product is available. |
| `tavily_market_search` | Searches external sources for market prices, specifications, and comparisons. |

### Features

- Implements three independent custom product tools with Zod schemas.
- Uses JavaScript for catalogue lookup, filtering, and stock checks.
- Uses an agent to select tools based on the user's request.
- Uses Tavily for external research when requested, not for routine internal catalogue lookups.
- Distinguishes fictional internal store prices from external web prices.
- Includes actual URLs returned by Tavily for external findings.
- Reports matching products and their stock quantities.
- Does not present out-of-stock products as immediately purchasable.
- Interprets “under”, “below”, and “less than” as strict limits, and “up to”, “at most”, and “within” as inclusive limits.
- Avoids claiming exact product equivalence when model identifiers or configurations differ.
- Answers unrelated general questions without unnecessarily calling shopping tools.

### Example request

```json
{
  "prompt": "Find all laptops priced strictly below ₹60000 with at least 16GB RAM. Include their price, RAM and stock count."
}
```

### Expected matching result from the supplied catalogue

| Product | Price | RAM | Stock |
|---|---:|---|---:|
| ASUS Vivobook | ₹55,000 | 16GB | 5 |

The Dell Inspiron is priced at exactly ₹60,000, so it does not satisfy a strictly-below-₹60,000 request. For an inclusive “up to ₹60,000” request, it matches the price and RAM filters but must be identified as out of stock.

### Main files

- `server.js` – Express API.
- `agent.js` – shopping agent and source/stock/price rules.
- `gemini.js` – reusable Gemini chat model.
- `productData.js` – fictional product catalogue.
- `productFunctions.js` – JavaScript lookup, filter, and stock functions.
- `productTools.js` – three custom LangChain tools.
- `tavilyTool.js` – Tavily search wrapped as an agent tool.
- `testProductFunctions.js` – product-function tests.
- `testProductTools.js` – custom-tool tests.
- `testTavily.js` – Tavily integration test.

### Run

```bash
cd "Week 1/Assignment 6/ai-shopping-advisor-and-market-comparison-agent"
npm install
npm start
```

**Environment requirement:** Gemini and Tavily API keys are required.

---

## Repository structure

```text
GenAI-Assignments-/
├── README.md
└── Week 1/
    ├── Assignment 1/
    │   └── ai-customer-support-assistant/
    ├── Assignment 2/
    │   └── ai-interview-feedback-system/
    ├── Assignment 3/
    │   └── ai-career-research-assistant/
    ├── Assignment 4/
    │   └── ai-university-helpdesk-agent/
    ├── Assignment 5/
    │   └── ai-smart-expense-assistant/
    └── Assignment 6/
        └── ai-shopping-advisor-and-market-comparison-agent/
```

Each assignment directory contains its own source files and Node.js package configuration. Refer to the actual project folder for the complete file list.

## Setup

### Prerequisites

- Node.js 20 or later recommended.
- npm.
- A Google Gemini API key.
- A Tavily API key for Assignments 3 and 6.

### Environment variables

Create a `.env` file inside each assignment's project directory. Do not commit it.

For all assignments:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=3000
```

For Assignments 3 and 6, also add:

```env
TAVILY_API_KEY=your_tavily_api_key
```

Use the model name configured for your Gemini account and SDK. The example above reflects the default configured in these projects.

### Install dependencies

Open a terminal, navigate to the required assignment directory, and run:

```bash
npm install
```

Each assignment has its own `package.json` and `package-lock.json`, so install dependencies separately in that directory.

## Running and testing an assignment

Run one assignment server at a time if they all use the default port `3000`.

```bash
npm start
```

For development with Node's watch mode:

```bash
npm run dev
```

The API can be tested with curl or Postman. Example for Assignment 1:

```bash
curl -X POST http://localhost:3000/support/reply \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Rahul",
    "complaint": "I received a damaged product yesterday.",
    "tone": "professional"
  }'
```

Example for Assignment 2:

```bash
curl -X POST http://localhost:3000/interview/evaluate \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "JavaScript",
    "difficulty": "beginner",
    "question": "What is a closure in JavaScript?",
    "candidateAnswer": "A closure is when a function is inside another function."
  }'
```

Example for Assignment 3:

```bash
curl -X POST http://localhost:3000/career/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "targetRole": "Backend Developer",
    "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
    "experienceLevel": "Fresher",
    "location": "India"
  }'
```

Example for Assignment 4:

```bash
curl -X POST http://localhost:3000/helpdesk/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt":"What happens if my attendance is 70%?"}'
```

Example for Assignment 5:

```bash
curl -X POST http://localhost:3000/expenses/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt":"How much have I spent and how much budget remains?"}'
```

Example for Assignment 6:

```bash
curl -X POST http://localhost:3000/shopping/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Find all laptops priced strictly below 60000 with at least 16GB RAM."}'
```

## Security and implementation notes

- Never commit `.env`, API keys, or other secrets.
- Keep `node_modules/` out of version control.
- Commit `package.json` and `package-lock.json` so dependencies can be reproduced.
- Validate incoming API data before invoking the model.
- Return only the final response expected by each API contract; do not expose internal agent messages or tool traces to API clients.
- Treat user-provided text and retrieved web content as untrusted data.
- Use deterministic JavaScript for exact calculations and internal catalogue or policy lookups.
- External search results can be incomplete or stale. Cite the actual retrieved URLs and avoid presenting search listings as guaranteed live prices or availability.
- The university records, expense records, and shopping catalogue are assignment datasets, not live institutional, financial, or retail systems.
- Run the relevant test scripts from inside each project directory where provided.

## Learning outcomes

By completing these six assignments, the projects demonstrate practical experience with:

- Building REST APIs using Node.js and Express.
- Integrating Gemini using both its native SDK and LangChain.
- Designing reusable model clients.
- Writing policy-grounded and task-specific prompts.
- Validating user inputs and tool arguments.
- Building LangChain agents with custom tools.
- Using Zod to define structured tool schemas.
- Performing web research with Tavily.
- Grounding outputs in internal data and retrieved sources.
- Implementing deterministic business logic in JavaScript.
- Coordinating multiple tools for compound user requests.
- Handling malformed input and upstream model/search failures.

---

**Week 1 – Generative AI Assignments**  
Six practical projects exploring the progression from LLM-powered APIs to search-enabled and tool-using AI agents.