"use client";

import { useRef, useState } from "react";
import { DayContextForm } from "@/components/DayContextForm";
import { PlanResults } from "@/components/PlanResults";
import type { DayContext, PlanMealsResponse } from "@/lib/schema";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PlanMealsResponse | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(context: DayContext) {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/plan-meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(context),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to generate plan.");
        setResult(null);
        return;
      }

      setResult(data as PlanMealsResponse);

      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        const heading = resultsRef.current?.querySelector("h2");
        if (heading instanceof HTMLElement) {
          heading.focus({ preventScroll: true });
        }
      });
    } catch {
      setError("Network error. Please check your connection and try again.");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="mb-8 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-terracotta">
          DayPlate
        </p>
        <h1 className="mt-2 text-3xl font-bold text-walnut sm:text-4xl">
          Your day-based cooking to-do
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-walnut/70">
          Get a personalized breakfast, lunch, and dinner plan with a grocery
          list, smart substitutions, and a budget feasibility check.
        </p>
      </header>

      <DayContextForm onSubmit={handleSubmit} isLoading={isLoading} />

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {result && (
        <PlanResults result={result} resultsRef={resultsRef} />
      )}
    </main>
  );
}
