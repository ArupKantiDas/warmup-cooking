import { describe, expect, it } from "vitest";
import { evaluateBudget, getFeasibilityStatus, computeMustBuyTotal } from "@/lib/budget";
import type { MealPlan } from "@/lib/schema";

const basePlan: MealPlan = {
  meals: {
    breakfast: {
      name: "Oats",
      description: "Quick oats",
      prepMinutes: 5,
      cookMinutes: 5,
      steps: ["Cook oats"],
      ingredients: [{ name: "Oats", quantity: "1 cup", fromPantry: true }],
      estimatedCost: 1,
    },
    lunch: {
      name: "Salad",
      description: "Simple salad",
      prepMinutes: 10,
      cookMinutes: 0,
      steps: ["Mix salad"],
      ingredients: [{ name: "Greens", quantity: "2 cups", fromPantry: false }],
      estimatedCost: 4,
    },
    dinner: {
      name: "Pasta",
      description: "Pasta night",
      prepMinutes: 10,
      cookMinutes: 20,
      steps: ["Boil pasta"],
      ingredients: [{ name: "Pasta", quantity: "1 box", fromPantry: false }],
      estimatedCost: 8,
    },
  },
  groceryList: [
    {
      name: "Greens",
      quantity: "1 bag",
      category: "Produce",
      estimatedCost: 3,
      inPantry: false,
    },
    {
      name: "Pasta",
      quantity: "1 box",
      category: "Pantry",
      estimatedCost: 2,
      inPantry: false,
    },
    {
      name: "Oats",
      quantity: "1 cup",
      category: "Pantry",
      estimatedCost: 1,
      inPantry: true,
    },
  ],
  substitutions: [
    {
      original: "Fresh greens",
      substitute: "Frozen spinach",
      reason: "budget",
      estimatedSavings: 2,
    },
  ],
  costEstimates: {
    breakfast: 1,
    lunch: 4,
    dinner: 8,
    groceryTotal: 5,
    dailyTotal: 13,
  },
};

describe("getFeasibilityStatus", () => {
  it("returns comfortable when well under budget", () => {
    expect(getFeasibilityStatus(10, 20)).toBe("comfortable");
  });

  it("returns within_budget when under but not comfortable", () => {
    expect(getFeasibilityStatus(18, 20)).toBe("within_budget");
  });

  it("returns tight when slightly over budget", () => {
    expect(getFeasibilityStatus(21, 20)).toBe("tight");
  });

  it("returns over_budget when significantly over", () => {
    expect(getFeasibilityStatus(25, 20)).toBe("over_budget");
  });
});

describe("computeMustBuyTotal", () => {
  it("excludes pantry items from must-buy total", () => {
    expect(computeMustBuyTotal(basePlan.groceryList)).toBe(5);
  });
});

describe("evaluateBudget", () => {
  it("computes overage when over budget", () => {
    const analysis = evaluateBudget(basePlan, 10);
    expect(analysis.feasibilityStatus).toBe("over_budget");
    expect(analysis.overage).toBeGreaterThan(0);
    expect(analysis.tips.length).toBeGreaterThan(0);
  });

  it("returns comfortable tips when under budget", () => {
    const analysis = evaluateBudget(basePlan, 50);
    expect(analysis.feasibilityStatus).toBe("comfortable");
    expect(analysis.overage).toBe(0);
  });

  it("includes budget substitution tips when tight or over", () => {
    const analysis = evaluateBudget(basePlan, 12);
    expect(analysis.tips.some((t) => t.includes("Swap"))).toBe(true);
  });
});
