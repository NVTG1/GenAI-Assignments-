# Assignment 01 — AI Customer Support Assistant

An Express backend that uses the native Google Gemini SDK to draft empathetic customer-support replies grounded in a fixed set of company policies.

## Features

- Generates customer-support replies in **professional**, **friendly**, or **apologetic** tone.
- Supplies company return, refund, damaged-product, and cancellation policies as model context.
- Validates request fields before calling Gemini.
- Returns only the generated reply in the `response` field.
- Uses HTTP `400` for invalid input and HTTP `502` when the upstream AI call fails or returns no usable text.

## Tech stack

- Node.js (ES modules)
- Express 5
- Google GenAI SDK (`@google/genai`)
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

3. Create a `.env` file in this directory:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=your_model_name
   PORT=3000
   ```

   `GEMINI_MODEL` is optional in the current implementation; it defaults to `gemini-3.5-flash-lite`. `PORT` is also optional and defaults to `3000`.

4. Start the server:

   ```bash
   npm start
   ```

   For development with automatic restart:

   ```bash
   npm run dev
   ```

The server listens at `http://localhost:3000` unless another `PORT` is configured.

## API

### `POST /support/reply`

Create a support reply.

**Request body**

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

Allowed `tone` values: `professional`, `friendly`, `apologetic`.

**Successful response — HTTP 200**

```json
{
  "response": "Dear Rahul, we apologize for the inconvenience. Damaged products are eligible for replacement after verification. Please share your order details and photographs of the damaged product so we can assist you."
}
```

**Validation error — HTTP 400**

Invalid or missing fields, blank strings, or an unsupported tone produce a `400` response.

**Upstream error — HTTP 502**

A Gemini failure or empty generated answer produces a generic `502` response.

## Company policies supplied to the model

- Returns are accepted within seven days of delivery.
- Refunds take five to seven business days after approval.
- Damaged products are eligible for replacement after verification.
- Orders may be cancelled only before shipment.

The assistant should not invent approvals, compensation, or policies that are not listed above.

## Project structure

```text
ai-customer-support-assistant/
├── gemini.js       # Reusable Gemini client and model configuration
├── prompt.js       # Prompt construction and company policy context
├── server.js       # Express API and request validation
├── index.js        # Standalone Gemini connectivity check
├── package.json
├── package-lock.json
└── .gitignore
```

## Quick test

With the server running:

```bash
curl -X POST http://localhost:3000/support/reply \
  -H "Content-Type: application/json" \
  -d '{"customerName":"Rahul","complaint":"My order arrived damaged.","tone":"apologetic"}'
```

Also test a return requested after 15 days, a refund pending for two days, cancellation after shipment, an empty complaint, and a request for unauthorized compensation.

## Security

Keep API keys in `.env`. Do not commit `.env`, real credentials, or personal customer information. The repository's `.gitignore` excludes `.env`.