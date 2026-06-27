# DayPlate — Day-Based Cooking To-Do Micro-App

A personal meal-planning assistant that generates a **Breakfast / Lunch / Dinner plan**, **grocery list**, **substitutions**, and **budget feasibility check** based on your day.

## Chosen vertical

**Personal day-based cooking to-do planner** for home cooks who need a practical, single-day plan — not a generic chat assistant. The app adapts meals to your schedule (time per meal), pantry, dietary needs, and daily grocery budget.

## Approach and decision logic

### Context-aware meal planning
- Meal complexity matches available time (quick breakfast on busy days, batch-friendly lunch for WFH).
- Ingredients are reused across meals to reduce cost and waste.
- Allergies are treated as hard constraints — never suggested in any meal.

### Pantry-first grocery logic
- Pantry items are flagged and excluded from "must buy" spend.
- Grocery list is grouped by category (Produce, Pantry, Meat, etc.).

### Budget feasibility engine (`src/lib/budget.ts`)
Deterministic server-side logic runs after AI generation:

| Condition | Status | Meaning |
|-----------|--------|---------|
| Total ≤ 85% of budget | `comfortable` | Room to spare |
| Total ≤ budget | `within_budget` | Fits the plan |
| Total ≤ 110% of budget | `tight` | Close — tips provided |
| Total > 110% of budget | `over_budget` | Overage calculated + savings tips |

Budget substitutions are ranked by estimated savings when the plan is tight or over budget.

### Substitutions
Each swap includes a reason: `dietary`, `budget`, `pantry`, or `time`.

## How it works end to end

```
User form → POST /api/plan-meals → Gemini (structured JSON) or mock fallback
         → Zod validation → budget.ts → UI (meals, grocery, substitutions, budget)
```

1. User fills in day description, time per meal, diet/allergies, budget, pantry, and servings.
2. Client sends context to `/api/plan-meals`.
3. Server calls **Google Gemini** (`gemini-2.5-flash`) with a structured JSON schema, or returns a **mock plan** if `GEMINI_API_KEY` is not set.
4. Response is validated with Zod; `evaluateBudget()` computes feasibility.
5. UI renders four sections: meal plan, grocery list, substitutions, budget summary.

## Setup

### Prerequisites
- Node.js 18+
- npm
- A [Google AI Studio API key](https://aistudio.google.com/apikey) (optional — demo mode works without one)

### Google Cloud / AI Studio (for live AI)

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/)
2. Enable **Generative Language API** ([API Library](https://console.cloud.google.com/apis/library))
3. Create an API key at [Google AI Studio → API Keys](https://aistudio.google.com/apikey)
4. (Recommended) Restrict the key to Generative Language API in GCP Credentials

### Run locally

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add: GEMINI_API_KEY=your_key_here
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
npm test
```

## Assumptions

- **Pricing**: US grocery price estimates (2024–2025 averages); not live store data.
- **Scope**: Single-day plans only; no accounts or persistence.
- **Language**: English only.
- **AI**: Requires Gemini API for live plans; mock mode available for reviewers without a key.
- **Servings**: 1–12 people; budget is a daily grocery spend target.

## Tech stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- Google Gemini via `@google/genai`
- Zod for request/response validation
- Vitest for budget engine unit tests

## Project structure

```
src/
├── app/              # Pages and API routes
├── components/       # UI sections
├── lib/              # Schema, budget engine, Gemini, prompts, mock
└── types/            # Type re-exports
```
