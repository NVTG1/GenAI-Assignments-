import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus
} from "./expenseFunctions.js";

console.log("\n--- TOTAL EXPENSES ---");
console.log(getTotalExpenses());

console.log("\n--- FOOD EXPENSES ---");
console.log(getCategoryExpenses("food"));

console.log("\n--- UNKNOWN CATEGORY ---");
console.log(getCategoryExpenses("rent"));

console.log("\n--- EXPENSE BREAKDOWN ---");
console.log(getExpenseBreakdown());

console.log("\n--- BUDGET STATUS ---");
console.log(getBudgetStatus());
