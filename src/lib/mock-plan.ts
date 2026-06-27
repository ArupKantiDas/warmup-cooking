import type { DayContext, MealPlan } from "@/lib/schema";

export function getMockMealPlan(context: DayContext): MealPlan {
  const pantryLower = (context.pantryItems ?? "").toLowerCase();
  const hasEggs = pantryLower.includes("egg");
  const hasRice = pantryLower.includes("rice");
  const hasOats = pantryLower.includes("oat");

  return {
    meals: {
      breakfast: {
        name: hasOats ? "Pantry Oatmeal with Fruit" : "Quick Veggie Scramble",
        description: hasOats
          ? "Warm oats topped with banana — ready in minutes for a busy morning."
          : "Fast protein breakfast using eggs and whatever veg you have.",
        prepMinutes: 5,
        cookMinutes: Math.min(context.breakfastMinutes, 15),
        steps: hasOats
          ? [
              "Simmer oats with water or milk for 5 minutes.",
              "Top with sliced banana and a pinch of cinnamon.",
              "Pack any extras for a mid-morning snack.",
            ]
          : [
              "Beat eggs with salt and pepper.",
              "Sauté diced vegetables for 3 minutes.",
              "Add eggs, scramble until set, serve immediately.",
            ],
        ingredients: hasOats
          ? [
              { name: "Rolled oats", quantity: "1 cup", fromPantry: true },
              { name: "Banana", quantity: "1", fromPantry: false },
            ]
          : [
              {
                name: "Eggs",
                quantity: "3",
                fromPantry: hasEggs,
              },
              { name: "Mixed vegetables", quantity: "1 cup", fromPantry: false },
            ],
        estimatedCost: hasOats ? 1.5 : 3.25,
      },
      lunch: {
        name: hasRice ? "Leftover Rice Bowl" : "Chickpea Wrap",
        description:
          context.lunchMinutes >= 30
            ? "A filling midday meal you can prep ahead."
            : "No-cook assembly — perfect for a short lunch break.",
        prepMinutes: 10,
        cookMinutes: Math.min(context.lunchMinutes - 10, 20),
        steps: hasRice
          ? [
              "Reheat rice with a splash of water.",
              "Top with canned beans, salsa, and shredded lettuce.",
              "Add lime juice and pack for work if needed.",
            ]
          : [
              "Drain and rinse chickpeas.",
              "Fill a wrap with chickpeas, greens, and dressing.",
              "Roll tightly and slice in half.",
            ],
        ingredients: hasRice
          ? [
              { name: "Cooked rice", quantity: "2 cups", fromPantry: true },
              { name: "Black beans", quantity: "1 can", fromPantry: false },
              { name: "Salsa", quantity: "1/2 cup", fromPantry: false },
            ]
          : [
              { name: "Chickpeas", quantity: "1 can", fromPantry: false },
              { name: "Tortilla wraps", quantity: "2", fromPantry: false },
              { name: "Mixed greens", quantity: "2 cups", fromPantry: false },
            ],
        estimatedCost: hasRice ? 4.0 : 5.5,
      },
      dinner: {
        name: "One-Pan Lemon Herb Chicken",
        description:
          "Sheet-pan dinner that minimizes dishes — ideal after a long day.",
        prepMinutes: 15,
        cookMinutes: Math.min(context.dinnerMinutes - 15, 35),
        steps: [
          "Preheat oven to 425°F (220°C).",
          "Season chicken thighs with lemon, garlic, and herbs.",
          "Arrange chicken and chopped potatoes on a sheet pan.",
          "Roast 30–35 minutes until chicken reaches 165°F.",
          "Rest 5 minutes before serving.",
        ],
        ingredients: [
          { name: "Chicken thighs", quantity: "1.5 lb", fromPantry: false },
          { name: "Potatoes", quantity: "1 lb", fromPantry: false },
          { name: "Lemon", quantity: "1", fromPantry: false },
          { name: "Garlic", quantity: "3 cloves", fromPantry: false },
        ],
        estimatedCost: 11.5,
      },
    },
    groceryList: [
      {
        name: "Banana",
        quantity: "2",
        category: "Produce",
        estimatedCost: 0.6,
        inPantry: pantryLower.includes("banana"),
      },
      {
        name: "Mixed vegetables",
        quantity: "1 bag",
        category: "Produce",
        estimatedCost: 3.0,
        inPantry: false,
      },
      {
        name: "Black beans",
        quantity: "1 can",
        category: "Pantry",
        estimatedCost: 1.2,
        inPantry: pantryLower.includes("bean"),
      },
      {
        name: "Chicken thighs",
        quantity: "1.5 lb",
        category: "Meat",
        estimatedCost: 6.5,
        inPantry: false,
      },
      {
        name: "Potatoes",
        quantity: "1 lb",
        category: "Produce",
        estimatedCost: 1.5,
        inPantry: pantryLower.includes("potato"),
      },
      {
        name: "Lemon",
        quantity: "1",
        category: "Produce",
        estimatedCost: 0.75,
        inPantry: false,
      },
    ],
    substitutions: [
      {
        original: "Chicken thighs",
        substitute: "Canned chickpeas + extra potatoes",
        reason: "budget",
        estimatedSavings: 4.0,
      },
      {
        original: "Fresh mixed vegetables",
        substitute: "Frozen vegetable blend",
        reason: "budget",
        estimatedSavings: 1.5,
      },
      {
        original: "One-pan roast",
        substitute: "15-minute stir-fry",
        reason: "time",
      },
    ],
    costEstimates: {
      breakfast: hasOats ? 1.5 : 3.25,
      lunch: hasRice ? 4.0 : 5.5,
      dinner: 11.5,
      groceryTotal: 13.55,
      dailyTotal: 13.55,
    },
  };
}
