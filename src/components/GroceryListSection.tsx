import type { GroceryItem } from "@/lib/schema";

interface GroceryListSectionProps {
  items: GroceryItem[];
}

export function GroceryListSection({ items }: GroceryListSectionProps) {
  const byCategory = items.reduce<Record<string, GroceryItem[]>>((acc, item) => {
    const cat = item.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const categories = Object.keys(byCategory).sort();

  return (
    <section aria-labelledby="grocery-heading">
      <h2 id="grocery-heading" className="text-xl font-semibold text-walnut">
        Grocery list
      </h2>
      <p className="mt-1 text-sm text-walnut/70">
        Items grouped by aisle. Pantry items are marked — you may not need to buy them.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <div
            key={category}
            className="rounded-2xl border border-wheat bg-white p-4 shadow-sm"
          >
            <h3 className="font-medium text-terracotta">{category}</h3>
            <ul className="mt-3 space-y-2">
              {byCategory[category].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start justify-between gap-2 text-sm"
                >
                  <span className={item.inPantry ? "text-walnut/50 line-through" : ""}>
                    {item.quantity} {item.name}
                  </span>
                  <span className="shrink-0 text-walnut/60">
                    {item.inPantry ? (
                      <span className="rounded bg-sage/15 px-2 py-0.5 text-xs text-sage">
                        in pantry
                      </span>
                    ) : (
                      `$${item.estimatedCost.toFixed(2)}`
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
