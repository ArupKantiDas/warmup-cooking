import type { PlanMealsResponse } from "@/lib/schema";
import { BudgetSummary } from "@/components/BudgetSummary";
import { GroceryListSection } from "@/components/GroceryListSection";
import { MealPlanSection } from "@/components/MealPlanSection";
import { SubstitutionsSection } from "@/components/SubstitutionsSection";

interface PlanResultsProps {
  result: PlanMealsResponse;
  resultsRef?: React.RefObject<HTMLDivElement | null>;
}

export function PlanResults({ result, resultsRef }: PlanResultsProps) {
  const { plan, budgetAnalysis, source } = result;

  return (
    <div
      ref={resultsRef}
      className="mt-10 space-y-10"
      aria-live="polite"
      aria-atomic="false"
    >
      {source === "mock" && (
        <div
          role="note"
          className="rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-900"
        >
          Demo mode — add <code className="rounded bg-yellow-100 px-1">GEMINI_API_KEY</code> to{" "}
          <code className="rounded bg-yellow-100 px-1">.env.local</code> for live AI plans.
        </div>
      )}

      <MealPlanSection meals={plan.meals} />
      <GroceryListSection items={plan.groceryList} />
      <SubstitutionsSection substitutions={plan.substitutions} />
      <BudgetSummary costs={plan.costEstimates} analysis={budgetAnalysis} />
    </div>
  );
}
