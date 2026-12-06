import { tool } from "@langchain/core/tools";
import { z } from "zod";

import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
  checkAdditionalExpense
} from "./expenseFunctions.js";

// Helper to log actual tool executions
function logToolExecution(toolName, input, result) {
  console.log("\n--- EXPENSE TOOL EXECUTED ---");
  console.log("Tool:", toolName);
  console.log("Input:", input);
  console.log("Result:", result);
  console.log("--- END TOOL EXECUTION ---\n");
}

// TOOL 1: Total expenses
export const totalExpensesTool = tool(
  async ({}) => {
    const result = {
      currency: "INR",
      totalExpenses: getTotalExpenses()
    };

    logToolExecution("get_total_expenses", {}, result);

    return JSON.stringify(result);
  },
  {
    name: "get_total_expenses",
    description:
      "Calculate the user's total spending across all expense categories. Use when the user asks how much they have spent in total.",
    schema: z.object({})
  }
);

// TOOL 2: Category expenses
export const categoryExpensesTool = tool(
  async ({ category }) => {
    const result = getCategoryExpenses(category);

    const output = {
      currency: "INR",
      ...result
    };

    logToolExecution(
      "get_category_expenses",
      { category },
      output
    );

    return JSON.stringify(output);
  },
  {
    name: "get_category_expenses",
    description:
      "Calculate spending in one specific category, such as food, travel, shopping, entertainment or utilities. Use when the user asks about a particular category.",
    schema: z.object({
      category: z.string().trim().min(1)
        .describe("Expense category to look up, such as food or shopping.")
    })
  }
);

// TOOL 3: Expense breakdown
export const expenseBreakdownTool = tool(
  async ({}) => {
    const result = {
      currency: "INR",
      breakdown: getExpenseBreakdown()
    };

    logToolExecution("get_expense_breakdown", {}, result);

    return JSON.stringify(result);
  },
  {
    name: "get_expense_breakdown",
    description:
      "Retrieve total spending grouped by every expense category. Use when the user asks where their money is going, wants a category comparison, or asks which category has the highest spending.",
    schema: z.object({})
  }
);

// TOOL 4: Budget status
export const budgetStatusTool = tool(
  async ({ proposedAmount }) => {
    const result = proposedAmount === undefined
      ? getBudgetStatus()
      : checkAdditionalExpense(proposedAmount);

    const output = {
      currency: "INR",
      ...result
    };

    logToolExecution(
      "get_budget_status",
      { proposedAmount: proposedAmount ?? null },
      output
    );

    return JSON.stringify(output);
  },
  {
    name: "get_budget_status",
    description:
      "Retrieve the monthly budget, total expenses and remaining balance. If the user asks whether they can afford an additional purchase, provide its proposed amount so the tool can calculate whether it fits within the remaining budget.",
    schema: z.object({
      proposedAmount: z.number().positive().optional()
        .describe("Optional proposed additional expense amount in INR.")
    })
  }
);
