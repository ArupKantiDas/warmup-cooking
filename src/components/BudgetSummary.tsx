import type { BudgetAnalysis, CostEstimates, FeasibilityStatus } from "@/lib/schema";

interface BudgetSummaryProps {
  costs: CostEstimates;
  analysis: BudgetAnalysis;
}

const statusConfig: Record<
  FeasibilityStatus,
  { label: string; icon: string; className: string }
> = {
  comfortable: {
    label: "Comfortably within budget",
    icon: "✓",
    className: "bg-sage/15 text-sage border-sage/30",
  },
  within_budget: {
    label: "Within budget",
    icon: "✓",
    className: "bg-yellow-100 text-yellow-800 border-yellow-300",
  },
  tight: {
    label: "Budget is tight",
    icon: "!",
    className: "bg-orange-100 text-orange-800 border-orange-300",
  },
  over_budget: {
    label: "Over budget",
    icon: "✕",
    className: "bg-red-100 text-red-800 border-red-300",
  },
};

export function BudgetSummary({ costs, analysis }: BudgetSummaryProps) {
  const status = statusConfig[analysis.feasibilityStatus];

  return (
    <section aria-labelledby="budget-heading">
      <h2 id="budget-heading" className="text-xl font-semibold text-walnut">
        Budget check
      </h2>

      <div className="mt-4 rounded-2xl border border-wheat bg-white p-5 shadow-sm">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${status.className}`}
          role="status"
        >
          <span aria-hidden="true">{status.icon}</span>
          <span>{status.label}</span>
        </div>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs text-walnut/60">Your budget</dt>
            <dd className="text-lg font-semibold">
              ${analysis.userBudget.toFixed(2)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-walnut/60">Estimated daily total</dt>
            <dd className="text-lg font-semibold">
              ${analysis.dailyTotal.toFixed(2)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-walnut/60">Must-buy groceries</dt>
            <dd className="text-lg font-semibold">
              ${analysis.mustBuyTotal.toFixed(2)}
            </dd>
          </div>
          {analysis.overage > 0 && (
            <div>
              <dt className="text-xs text-walnut/60">Overage</dt>
              <dd className="text-lg font-semibold text-red-700">
                +${analysis.overage.toFixed(2)}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-5 border-t border-wheat pt-4">
          <h3 className="text-sm font-medium">Per-meal breakdown</h3>
          <ul className="mt-2 flex flex-wrap gap-4 text-sm text-walnut/80">
            <li>Breakfast: ${costs.breakfast.toFixed(2)}</li>
            <li>Lunch: ${costs.lunch.toFixed(2)}</li>
            <li>Dinner: ${costs.dinner.toFixed(2)}</li>
          </ul>
        </div>

        {analysis.tips.length > 0 && (
          <div className="mt-5 border-t border-wheat pt-4">
            <h3 className="text-sm font-medium">Tips</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-walnut/80">
              {analysis.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
