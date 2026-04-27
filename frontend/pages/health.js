import { useState } from "react";

import Navbar from "../components/Navbar";
import { generateHealthPlan } from "../services/api";

function DietIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 3v8M5 3v8M5 7h3M13 3v8m0 0 4-4m-4 4-4-4M15 13v8" />
    </svg>
  );
}

function ExerciseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h3v4H4v-4Zm13 0h3v4h-3v-4ZM7 12h10M9 8v8m6-8v8" />
    </svg>
  );
}

function SleepIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 4a8 8 0 1 0 5 13 7 7 0 0 1-5-13Z" />
    </svg>
  );
}

export default function HealthPlanPage() {
  const [form, setForm] = useState({
    age: "",
    weight: "",
    height: "",
    activityLevel: "",
    restrictions: "",
    sleepIssues: ""
  });
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      const payload = {
        age: Number(form.age),
        weight: Number(form.weight),
        height: Number(form.height),
        lifestyle: `${form.activityLevel}; ${form.restrictions}; sleep issues: ${form.sleepIssues}`
      };
      const response = await generateHealthPlan(payload);
      setPlan({ ...response.data.plan, calories: Math.round(Number(form.weight) * 44) });
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to generate health plan");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-3 py-8">
        <h1 className="text-center font-display text-3xl font-bold text-textMain md:text-4xl">Personalized Health Plans</h1>

        <form onSubmit={onSubmit} className="mt-5 rounded-xl bg-card p-5 shadow-lg border border-primary/20">
          <h2 className="text-3xl font-semibold text-accent">Health Questionnaire</h2>
          <div className="mt-3 space-y-3 text-lg text-textMain md:text-xl">
            <label className="block">Age
              <input type="number" required value={form.age} placeholder="Enter your age" onChange={(e) => update("age", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: 25</p>
            </label>
            <label className="block">Weight (kg)
              <input type="number" required value={form.weight} placeholder="Enter your weight in kg" onChange={(e) => update("weight", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: 50</p>
            </label>
            <label className="block">Height (cm)
              <input type="number" required value={form.height} placeholder="Enter your height in cm" onChange={(e) => update("height", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: 170</p>
            </label>
            <label className="block">Activity Level
              <select required value={form.activityLevel} onChange={(e) => update("activityLevel", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain focus:border-accent focus:outline-none transition-all duration-300">
                <option value="" disabled className="bg-background">Select activity level</option>
                <option className="bg-background">Low Activity</option>
                <option className="bg-background">Moderately Active</option>
                <option className="bg-background">Highly Active</option>
              </select>
            </label>
            <label className="block">Dietary Restrictions
              <input value={form.restrictions} placeholder="Mention dietary preferences/restrictions" onChange={(e) => update("restrictions", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: Vegan</p>
            </label>
            <label className="block">Sleep Issues
              <textarea rows={2} value={form.sleepIssues} placeholder="Share any sleep issues" onChange={(e) => update("sleepIssues", e.target.value)} className="mt-1 w-full rounded border border-primary/30 bg-background px-3 py-2 text-lg text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300" />
              <p className="hint-blur mt-1 text-xs text-textSecondary">Example: Trouble sleeping after midnight</p>
            </label>
          </div>
          <button type="submit" className="mt-4 w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 text-lg font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 md:text-xl">Generate Health Plan</button>
          {error && <p className="mt-3 text-lg text-red-500">{error}</p>}
        </form>

        {plan && (
          <section className="mt-6 rounded-xl bg-card p-5 shadow-lg border border-primary/20 text-textMain">
            <h2 className="text-4xl font-bold text-accent md:text-5xl">Your Personalized Health Plan</h2>

            <article className="mt-4">
              <h3 className="flex items-center gap-2 text-2xl font-semibold text-accent md:text-3xl">
                <DietIcon />
                <span>Diet Plan</span>
              </h3>
              <p className="mt-2 text-lg text-textMain md:text-xl">Caloric Intake: {plan.calories} calories</p>
              <p className="mt-2 text-lg font-semibold text-textMain md:text-xl">Macros:</p>
              <ul className="list-disc pl-6 text-lg text-textMain md:text-xl">
                <li>Carbohydrates: 50%</li>
                <li>Proteins: 20%</li>
                <li>Fats: 30%</li>
              </ul>
              <p className="mt-3 text-lg text-textMain md:text-xl">{plan.diet}</p>
            </article>

            <article className="mt-5">
              <h3 className="flex items-center gap-2 text-2xl font-semibold text-accent md:text-3xl">
                <ExerciseIcon />
                <span>Exercise Plan</span>
              </h3>
              <p className="mt-2 text-lg text-textMain md:text-xl">{plan.exercise}</p>
            </article>

            <article className="mt-5">
              <h3 className="flex items-center gap-2 text-2xl font-semibold text-accent md:text-3xl">
                <SleepIcon />
                <span>Sleep Routine</span>
              </h3>
              <p className="mt-2 text-lg text-textMain md:text-xl">{plan.sleep_plan}</p>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}
