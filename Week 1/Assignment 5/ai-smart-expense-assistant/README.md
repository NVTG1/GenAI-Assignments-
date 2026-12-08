# Assignment 05 — AI Smart Expense Assistant

An Express API that answers natural-language questions about a simulated month's spending. A LangChain Gemini agent selects custom tools, while JavaScript functions perform all financial calculations deterministically.

## Features

- Uses one LangChain agent with four custom expense tools.
- Reports total expenses, category totals, category breakdown, and budget status.
- Supports questions that require multiple tool calls.
- Grounds suggestions in the supplied expense records.
- Uses JavaScript—not LLM-generated arithmetic—for financial calculations.
- Returns only the final natural-language answer to the client.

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

### `POST /expenses/chat`

**Request body**

```json
{
  "prompt": "Where am I spending the most money and how much budget is left?"
}
```

**Successful response — HTTP 200**

```json
{
  "response": "Shopping is your highest spending category at INR 5,500. You have spent INR 13,500 of your INR 20,000 budget, leaving INR 6,500. Consider reducing discretionary shopping."
}
```

**Errors**

- `400`: prompt is missing, blank, or invalid JSON was supplied.
- `502`: the agent failed or returned no usable answer.

## Included sample data

All values are in INR and represent one simulated month.

| Category | Total |
|---|---:|
| Food | ₹2,200 |
| Travel | ₹1,800 |
| Shopping | ₹5,500 |
| Entertainment | ₹2,200 |
| Utilities | ₹1,800 |
| **Total expenses** | **₹13,500** |
| **Monthly budget** | **₹20,000** |
| **Remaining budget** | **₹6,500** |

The dataset is stored in `expenseData.js`. It is sample data and is not connected to a bank account or a real user's transactions.

## Custom tools

| Tool | Purpose |
|---|---|
| `get_total_expenses` | Retrieve total expenditure. |
| `get_category_expenses` | Retrieve spending for a specified category. |
| `get_expense_breakdown` | Retrieve spending grouped by category. |
| `get_budget_status` | Retrieve budget, total spending, and remaining balance. |

## Project structure

```text
ai-smart-expense-assistant/
├── agent.js                  # Agent and four tool registrations
├── gemini.js                 # Reusable Gemini chat model
├── expenseData.js            # Sample expense records and monthly budget
├── expenseFunctions.js       # Deterministic JavaScript calculations
├── expenseTool.js            # Zod schemas and LangChain tool definitions
├── server.js                 # Express routes and final answer extraction
├── testExpenseFunctions.js   # Calculation tests
├── testExpenseTools.js       # Tool tests
├── testEdgeCases.js          # Edge-case tests
├── package.json
├── package-lock.json
└── .gitignore
```

## Quick test

```bash
curl -X POST http://localhost:3000/expenses/chat \
  -H "Content-Type: application/json" \
  -d '{"prompt":"How much have I spent on shopping, and how much budget remains?"}'
```

Run the included test files individually with Node when appropriate:

```bash
node testExpenseFunctions.js
node testExpenseTools.js
node testEdgeCases.js
```

Inspect each test file if you need to confirm its exact setup or whether it requires API credentials.

## Important constraints

- Use the tools for all claims about the supplied spending data.
- Do not ask the model to calculate totals.
- Unknown categories should be reported as having no recorded expenses.
- Suggestions should be based on the actual breakdown, not assumptions about the user's finances.
- The optional add-expense bonus is not part of the required read-only functionality.