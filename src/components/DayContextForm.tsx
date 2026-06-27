"use client";

import { useState } from "react";
import type { DayContext } from "@/lib/schema";

interface DayContextFormProps {
  onSubmit: (context: DayContext) => void;
  isLoading: boolean;
}

const defaultValues: DayContext = {
  dayDescription: "Busy workday with a gym session in the morning",
  breakfastMinutes: 15,
  lunchMinutes: 30,
  dinnerMinutes: 45,
  dietaryRestrictions: "",
  allergies: "",
  cuisinePreferences: "",
  dailyBudget: 25,
  pantryItems: "eggs, rice, olive oil, salt, pepper",
  servings: 2,
};

export function DayContextForm({ onSubmit, isLoading }: DayContextFormProps) {
  const [form, setForm] = useState<DayContext>(defaultValues);

  function handleChange<K extends keyof DayContext>(
    key: K,
    value: DayContext[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-wheat bg-white p-6 shadow-sm"
      aria-label="Day context for meal planning"
    >
      <h2 className="text-xl font-semibold text-walnut">Tell us about your day</h2>
      <p className="mt-1 text-sm text-walnut/70">
        We&apos;ll match meals to your schedule, pantry, and budget.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="dayDescription" className="block text-sm font-medium">
            What does your day look like?
          </label>
          <textarea
            id="dayDescription"
            required
            rows={2}
            maxLength={500}
            value={form.dayDescription}
            onChange={(e) => handleChange("dayDescription", e.target.value)}
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            placeholder="e.g. WFH day, kids after school, evening meeting until 7pm"
          />
        </div>

        <div>
          <label htmlFor="breakfastMinutes" className="block text-sm font-medium">
            Breakfast time (minutes)
          </label>
          <input
            id="breakfastMinutes"
            type="number"
            min={5}
            max={120}
            required
            value={form.breakfastMinutes}
            onChange={(e) =>
              handleChange("breakfastMinutes", Number(e.target.value))
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div>
          <label htmlFor="lunchMinutes" className="block text-sm font-medium">
            Lunch time (minutes)
          </label>
          <input
            id="lunchMinutes"
            type="number"
            min={5}
            max={180}
            required
            value={form.lunchMinutes}
            onChange={(e) =>
              handleChange("lunchMinutes", Number(e.target.value))
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div>
          <label htmlFor="dinnerMinutes" className="block text-sm font-medium">
            Dinner time (minutes)
          </label>
          <input
            id="dinnerMinutes"
            type="number"
            min={5}
            max={240}
            required
            value={form.dinnerMinutes}
            onChange={(e) =>
              handleChange("dinnerMinutes", Number(e.target.value))
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div>
          <label htmlFor="servings" className="block text-sm font-medium">
            People to feed
          </label>
          <input
            id="servings"
            type="number"
            min={1}
            max={12}
            required
            value={form.servings}
            onChange={(e) => handleChange("servings", Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div>
          <label htmlFor="dailyBudget" className="block text-sm font-medium">
            Daily grocery budget ($)
          </label>
          <input
            id="dailyBudget"
            type="number"
            min={5}
            max={500}
            step={0.5}
            required
            value={form.dailyBudget}
            onChange={(e) =>
              handleChange("dailyBudget", Number(e.target.value))
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div>
          <label htmlFor="dietaryRestrictions" className="block text-sm font-medium">
            Dietary restrictions
          </label>
          <input
            id="dietaryRestrictions"
            type="text"
            maxLength={300}
            value={form.dietaryRestrictions}
            onChange={(e) =>
              handleChange("dietaryRestrictions", e.target.value)
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            placeholder="vegetarian, low-sodium, etc."
          />
        </div>

        <div>
          <label htmlFor="allergies" className="block text-sm font-medium">
            Allergies (strictly avoided)
          </label>
          <input
            id="allergies"
            type="text"
            maxLength={300}
            value={form.allergies}
            onChange={(e) => handleChange("allergies", e.target.value)}
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            placeholder="peanuts, shellfish, etc."
          />
        </div>

        <div>
          <label htmlFor="cuisinePreferences" className="block text-sm font-medium">
            Cuisine preferences
          </label>
          <input
            id="cuisinePreferences"
            type="text"
            maxLength={300}
            value={form.cuisinePreferences}
            onChange={(e) =>
              handleChange("cuisinePreferences", e.target.value)
            }
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            placeholder="Mexican, Mediterranean, comfort food"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pantryItems" className="block text-sm font-medium">
            Pantry items on hand
          </label>
          <input
            id="pantryItems"
            type="text"
            maxLength={500}
            value={form.pantryItems}
            onChange={(e) => handleChange("pantryItems", e.target.value)}
            className="mt-1 w-full rounded-lg border border-wheat px-3 py-2 text-sm focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            placeholder="eggs, rice, pasta, canned beans, olive oil"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-white transition hover:bg-terracotta/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? "Planning your day…" : "Generate cooking to-do"}
      </button>
    </form>
  );
}
