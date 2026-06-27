import type { MealSlot } from "@/lib/schema";

interface MealPlanSectionProps {
  meals: {
    breakfast: MealSlot;
    lunch: MealSlot;
    dinner: MealSlot;
  };
}

function MealCard({ label, meal }: { label: string; meal: MealSlot }) {
  return (
    <article className="rounded-2xl border border-wheat bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">
        {label}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-walnut">{meal.name}</h3>
      <p className="mt-2 text-sm text-walnut/70">{meal.description}</p>
      <p className="mt-3 text-xs text-walnut/60">
        Prep {meal.prepMinutes} min · Cook {meal.cookMinutes} min · ~$
        {meal.estimatedCost.toFixed(2)}
      </p>

      <h4 className="mt-4 text-sm font-medium">To-do steps</h4>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-walnut/80">
        {meal.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      <h4 className="mt-4 text-sm font-medium">Ingredients</h4>
      <ul className="mt-2 space-y-1 text-sm">
        {meal.ingredients.map((ing, i) => (
          <li key={i} className="flex justify-between gap-2">
            <span>
              {ing.quantity} {ing.name}
            </span>
            {ing.fromPantry && (
              <span className="shrink-0 rounded bg-sage/15 px-2 py-0.5 text-xs text-sage">
                pantry
              </span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function MealPlanSection({ meals }: MealPlanSectionProps) {
  return (
    <section aria-labelledby="meal-plan-heading">
      <h2
        id="meal-plan-heading"
        tabIndex={-1}
        className="text-xl font-semibold text-walnut outline-none"
      >
        Today&apos;s meal plan
      </h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <MealCard label="Breakfast" meal={meals.breakfast} />
        <MealCard label="Lunch" meal={meals.lunch} />
        <MealCard label="Dinner" meal={meals.dinner} />
      </div>
    </section>
  );
}
