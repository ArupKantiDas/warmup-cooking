import { GoogleGenAI, Type } from "@google/genai";
import { buildMealPlanPrompt, MEAL_PLAN_SYSTEM_INSTRUCTION } from "@/lib/prompts";
import { mealPlanSchema, type DayContext, type MealPlan } from "@/lib/schema";

const mealSlotSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    prepMinutes: { type: Type.INTEGER },
    cookMinutes: { type: Type.INTEGER },
    steps: { type: Type.ARRAY, items: { type: Type.STRING } },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          quantity: { type: Type.STRING },
          fromPantry: { type: Type.BOOLEAN },
        },
        required: ["name", "quantity", "fromPantry"],
      },
    },
    estimatedCost: { type: Type.NUMBER },
  },
  required: [
    "name",
    "description",
    "prepMinutes",
    "cookMinutes",
    "steps",
    "ingredients",
    "estimatedCost",
  ],
};

const MEAL_PLAN_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    meals: {
      type: Type.OBJECT,
      properties: {
        breakfast: mealSlotSchema,
        lunch: mealSlotSchema,
        dinner: mealSlotSchema,
      },
      required: ["breakfast", "lunch", "dinner"],
    },
    groceryList: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          quantity: { type: Type.STRING },
          category: { type: Type.STRING },
          estimatedCost: { type: Type.NUMBER },
          inPantry: { type: Type.BOOLEAN },
        },
        required: ["name", "quantity", "category", "estimatedCost", "inPantry"],
      },
    },
    substitutions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING },
          substitute: { type: Type.STRING },
          reason: {
            type: Type.STRING,
            enum: ["dietary", "budget", "pantry", "time"],
          },
          estimatedSavings: { type: Type.NUMBER },
        },
        required: ["original", "substitute", "reason"],
      },
    },
    costEstimates: {
      type: Type.OBJECT,
      properties: {
        breakfast: { type: Type.NUMBER },
        lunch: { type: Type.NUMBER },
        dinner: { type: Type.NUMBER },
        groceryTotal: { type: Type.NUMBER },
        dailyTotal: { type: Type.NUMBER },
      },
      required: ["breakfast", "lunch", "dinner", "groceryTotal", "dailyTotal"],
    },
  },
  required: ["meals", "groceryList", "substitutions", "costEstimates"],
};

function getClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export function hasGeminiApiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export async function generateMealPlan(context: DayContext): Promise<MealPlan> {
  const client = getClient();
  if (!client) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const response = await client.models.generateContent({
    model: "gemini-2.5-flash",
    contents: buildMealPlanPrompt(context),
    config: {
      systemInstruction: MEAL_PLAN_SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: MEAL_PLAN_RESPONSE_SCHEMA,
      temperature: 0.7,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Failed to parse Gemini JSON response");
  }

  return mealPlanSchema.parse(parsed);
}
