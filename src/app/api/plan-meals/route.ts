import { evaluateBudget } from "@/lib/budget";
import { generateMealPlan, hasGeminiApiKey } from "@/lib/gemini";
import { getMockMealPlan } from "@/lib/mock-plan";
import { dayContextSchema, planMealsResponseSchema } from "@/lib/schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parseResult = dayContextSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid request. Check your inputs and try again." },
        { status: 400 }
      );
    }

    const context = parseResult.data;
    const source = hasGeminiApiKey() ? "gemini" : "mock";

    let plan;
    try {
      plan = source === "gemini"
        ? await generateMealPlan(context)
        : getMockMealPlan(context);
    } catch (err) {
      console.error("Meal plan generation failed:", err);
      return NextResponse.json(
        { error: "Could not generate meal plan. Please try again." },
        { status: 502 }
      );
    }

    const budgetAnalysis = evaluateBudget(plan, context.dailyBudget);

    const response = planMealsResponseSchema.parse({
      plan,
      budgetAnalysis,
      generatedAt: new Date().toISOString(),
      source,
    });

    return NextResponse.json(response);
  } catch (err) {
    console.error("Unexpected API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
