import {
  getTotalExpenses,
  getBudgetStatus,
  getExpenseBreakdown
} from "./expenseFunctions.js";

console.log("\n--- EMPTY EXPENSE TEST ---");

const emptyExpenses = [];

console.log("Total:", getTotalExpenses(emptyExpenses));
console.log("Breakdown:", getExpenseBreakdown(emptyExpenses));
console.log("Budget:", getBudgetStatus(emptyExpenses, 20000));


console.log("\n--- BUDGET EXCEEDED TEST ---");

const highExpenses = [
  { id: 1, category: "shopping", amount: 15000 },
  { id: 2, category: "travel", amount: 7000 }
];

console.log("Budget status:", getBudgetStatus(highExpenses, 20000));
