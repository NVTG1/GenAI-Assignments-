import { expenses, monthlyBudget } from "./expenseData.js";

// 1. Calculate total expenses
export function getTotalExpenses(expenseList = expenses) {
  return expenseList.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
}

// 2. Calculate expenses for a category
export function getCategoryExpenses(
  category,
  expenseList = expenses
) {
  const normalizedCategory = category.trim().toLowerCase();

  const categoryExpenses = expenseList.filter(
    expense => expense.category === normalizedCategory
  );

  if (categoryExpenses.length === 0) {
    return {
      found: false,
      category: normalizedCategory,
      message: `No recorded expenses found for category "${normalizedCategory}".`
    };
  }

  const total = categoryExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return {
    found: true,
    category: normalizedCategory,
    total
  };
}

// 3. Group expenses by category
export function getExpenseBreakdown(expenseList = expenses) {
  return expenseList.reduce((result, expense) => {
    const category = expense.category;

    if (!result[category]) {
      result[category] = 0;
    }

    result[category] += expense.amount;

    return result;
  }, {});
}

// 4. Calculate remaining budget
export function getBudgetStatus(
  expenseList = expenses,
  budget = monthlyBudget
) {
  const total = getTotalExpenses(expenseList);
  const remaining = budget - total;

  return {
    budget,
    totalExpenses: total,
    remainingBudget: remaining,
    exceeded: remaining < 0
  };
}

// 5. Check whether an additional expense fits the budget
export function checkAdditionalExpense(
  proposedAmount,
  expenseList = expenses,
  budget = monthlyBudget
) {
  const total = getTotalExpenses(expenseList);
  const remaining = budget - total;
  const balanceAfterPurchase = remaining - proposedAmount;

  return {
    proposedAmount,
    remainingBudget: remaining,
    balanceAfterPurchase,
    canAfford: balanceAfterPurchase >= 0,
    exceedsBy: balanceAfterPurchase < 0
      ? Math.abs(balanceAfterPurchase)
      : 0
  };
}