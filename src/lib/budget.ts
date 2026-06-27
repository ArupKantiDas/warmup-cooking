import type {
  BudgetAnalysis,
  FeasibilityStatus,
  GroceryItem,
  MealPlan,
  Substitution,
} from "@/lib/schema";

export function getFeasibilityStatus(
  dailyTotal: number,
  userBudget: number
): FeasibilityStatus {
  if (dailyTotal <= userBudget * 0.85) return "comfortable";
  if (dailyTotal <= userBudget) return "within_budget";
  if (dailyTotal <= userBudget * 1.1) return "tight";
  return "over_budget";
}

export function computeMustBuyTotal(groceryList: GroceryItem[]): number {
  return groceryList
    .filter((item) => !item.inPantry)
    .reduce((sum, item) => sum + item.estimatedCost, 0);
}

function reconcileDailyTotal(plan: MealPlan): number {
  const mealTotal =
    plan.costEstimates.breakfast +
    plan.costEstimates.lunch +
    plan.costEstimates.dinner;
  const groceryBuyTotal = computeMustBuyTotal(plan.groceryList);

  return Math.max(plan.costEstimates.dailyTotal, mealTotal, groceryBuyTotal);
}

function buildBudgetTips(
  status: FeasibilityStatus,
  overage: number,
  substitutions: Substitution[]
): string[] {
  const tips: string[] = [];

  if (status === "comfortable") {
    tips.push("You're comfortably within budget — room for a small treat.");
    return tips;
  }

  if (status === "within_budget") {
    tips.push("Plan fits your budget. Stick to the grocery list to stay on track.");
    return tips;
  }

  const budgetSubs = substitutions
    .filter((s) => s.reason === "budget")
    .sort((a, b) => (b.estimatedSavings ?? 0) - (a.estimatedSavings ?? 0));

  for (const sub of budgetSubs.slice(0, 3)) {
    const savings = sub.estimatedSavings
      ? ` (saves ~$${sub.estimatedSavings.toFixed(2)})`
      : "";
    tips.push(`Swap ${sub.original} → ${sub.substitute}${savings}`);
  }

  if (status === "tight") {
    tips.push(
      `You're close to budget — prioritize pantry items and skip non-essentials.`
    );
  }

  if (status === "over_budget") {
    tips.push(
      `Over budget by $${overage.toFixed(2)}. Choose simpler proteins (eggs, beans, chicken thighs) and reuse ingredients across meals.`
    );
    tips.push(
      "Consider a one-pan dinner and packing lunch from dinner leftovers."
    );
  }

  return tips;
}

export function evaluateBudget(
  plan: MealPlan,
  userBudget: number
): BudgetAnalysis {
  const dailyTotal = reconcileDailyTotal(plan);
  const mustBuyTotal = computeMustBuyTotal(plan.groceryList);
  const overage = Math.max(0, dailyTotal - userBudget);
  const feasibilityStatus = getFeasibilityStatus(dailyTotal, userBudget);
  const tips = buildBudgetTips(
    feasibilityStatus,
    overage,
    plan.substitutions
  );

  return {
    userBudget,
    dailyTotal: Math.round(dailyTotal * 100) / 100,
    mustBuyTotal: Math.round(mustBuyTotal * 100) / 100,
    overage: Math.round(overage * 100) / 100,
    feasibilityStatus,
    tips,
  };
}
