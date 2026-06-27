import { z } from "zod";

export const substitutionReasonSchema = z.enum([
  "dietary",
  "budget",
  "pantry",
  "time",
]);

export const mealIngredientSchema = z.object({
  name: z.string(),
  quantity: z.string(),
  fromPantry: z.boolean(),
});

export const mealSlotSchema = z.object({
  name: z.string(),
  description: z.string(),
  prepMinutes: z.number().int().min(0),
  cookMinutes: z.number().int().min(0),
  steps: z.array(z.string()).min(1),
  ingredients: z.array(mealIngredientSchema),
  estimatedCost: z.number().min(0),
});

export const groceryItemSchema = z.object({
  name: z.string(),
  quantity: z.string(),
  category: z.string(),
  estimatedCost: z.number().min(0),
  inPantry: z.boolean(),
});

export const substitutionSchema = z.object({
  original: z.string(),
  substitute: z.string(),
  reason: substitutionReasonSchema,
  estimatedSavings: z.number().min(0).optional(),
});

export const costEstimatesSchema = z.object({
  breakfast: z.number().min(0),
  lunch: z.number().min(0),
  dinner: z.number().min(0),
  groceryTotal: z.number().min(0),
  dailyTotal: z.number().min(0),
});

export const mealPlanSchema = z.object({
  meals: z.object({
    breakfast: mealSlotSchema,
    lunch: mealSlotSchema,
    dinner: mealSlotSchema,
  }),
  groceryList: z.array(groceryItemSchema),
  substitutions: z.array(substitutionSchema),
  costEstimates: costEstimatesSchema,
});

export const dayContextSchema = z.object({
  dayDescription: z.string().min(3).max(500),
  breakfastMinutes: z.number().int().min(5).max(120),
  lunchMinutes: z.number().int().min(5).max(180),
  dinnerMinutes: z.number().int().min(5).max(240),
  dietaryRestrictions: z.string().max(300).optional().default(""),
  allergies: z.string().max(300).optional().default(""),
  cuisinePreferences: z.string().max(300).optional().default(""),
  dailyBudget: z.number().min(5).max(500),
  pantryItems: z.string().max(500).optional().default(""),
  servings: z.number().int().min(1).max(12),
});

export const feasibilityStatusSchema = z.enum([
  "comfortable",
  "within_budget",
  "tight",
  "over_budget",
]);

export const budgetAnalysisSchema = z.object({
  userBudget: z.number(),
  dailyTotal: z.number(),
  mustBuyTotal: z.number(),
  overage: z.number(),
  feasibilityStatus: feasibilityStatusSchema,
  tips: z.array(z.string()),
});

export const planMealsResponseSchema = z.object({
  plan: mealPlanSchema,
  budgetAnalysis: budgetAnalysisSchema,
  generatedAt: z.string(),
  source: z.enum(["gemini", "mock"]),
});

export type SubstitutionReason = z.infer<typeof substitutionReasonSchema>;
export type MealIngredient = z.infer<typeof mealIngredientSchema>;
export type MealSlot = z.infer<typeof mealSlotSchema>;
export type GroceryItem = z.infer<typeof groceryItemSchema>;
export type Substitution = z.infer<typeof substitutionSchema>;
export type CostEstimates = z.infer<typeof costEstimatesSchema>;
export type MealPlan = z.infer<typeof mealPlanSchema>;
export type DayContext = z.infer<typeof dayContextSchema>;
export type FeasibilityStatus = z.infer<typeof feasibilityStatusSchema>;
export type BudgetAnalysis = z.infer<typeof budgetAnalysisSchema>;
export type PlanMealsResponse = z.infer<typeof planMealsResponseSchema>;
