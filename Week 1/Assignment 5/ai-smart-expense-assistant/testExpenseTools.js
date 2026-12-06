import {
  totalExpensesTool,
  categoryExpensesTool,
  expenseBreakdownTool,
  budgetStatusTool
} from "./expenseTool.js";

console.log("\nTEST 1: TOTAL EXPENSES");

console.log(
  await totalExpensesTool.invoke({})
);

console.log("\nTEST 2: FOOD EXPENSES");

console.log(
  await categoryExpensesTool.invoke({
    category: "food"
  })
);

console.log("\nTEST 3: EXPENSE BREAKDOWN");

console.log(
  await expenseBreakdownTool.invoke({})
);

console.log("\nTEST 4: BUDGET STATUS");

console.log(
  await budgetStatusTool.invoke({})
);

console.log("\nTEST 5: PROPOSED PURCHASE");

console.log(
  await budgetStatusTool.invoke({
    proposedAmount: 8000
  })
);

console.log("\nTEST 6: UNKNOWN CATEGORY");

console.log(
  await categoryExpensesTool.invoke({
    category: "rent"
  })
);
