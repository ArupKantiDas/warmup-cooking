import type { Substitution } from "@/lib/schema";

interface SubstitutionsSectionProps {
  substitutions: Substitution[];
}

const reasonLabels: Record<Substitution["reason"], string> = {
  dietary: "Dietary",
  budget: "Budget",
  pantry: "Pantry",
  time: "Time",
};

export function SubstitutionsSection({
  substitutions,
}: SubstitutionsSectionProps) {
  if (substitutions.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="substitutions-heading">
      <h2 id="substitutions-heading" className="text-xl font-semibold text-walnut">
        Substitutions
      </h2>
      <p className="mt-1 text-sm text-walnut/70">
        Smart swaps based on your diet, budget, pantry, and available time.
      </p>

      <ul className="mt-4 space-y-3">
        {substitutions.map((sub, i) => (
          <li
            key={i}
            className="rounded-xl border border-wheat bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-wheat px-2 py-0.5 text-xs font-medium text-walnut">
                {reasonLabels[sub.reason]}
              </span>
              {sub.estimatedSavings != null && sub.estimatedSavings > 0 && (
                <span className="text-xs text-sage">
                  saves ~${sub.estimatedSavings.toFixed(2)}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm">
              <span className="font-medium">{sub.original}</span>
              {" → "}
              <span className="font-medium text-terracotta">{sub.substitute}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
