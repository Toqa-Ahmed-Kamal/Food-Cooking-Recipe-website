"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";


export default function RecipeDetailsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) throw new Error("Recipe not found");
        const data = await res.json();
        setRecipe(data);
      } catch (err) {
        setError(err.message || "Error loading recipe");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-lg font-semibold">No recipe selected</p>
          <Link href="/explore" className="text-green-600 underline text-sm">
            Back to explore
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Loading recipe...</p>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-lg font-semibold">Something went wrong</p>
          <p className="text-sm text-gray-500">{error}</p>
          <Link href="/explore" className="text-green-600 underline text-sm">
            Back to explore
          </Link>
        </div>
      </div>
    );
  }

  const totalMinutes =
    (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
   
  <Navbar />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-bold">{recipe.name}</h1>
            <span className="text-sm text-gray-600">
              ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
            </span>
          </div>

          <div className="grid md:grid-cols-[2fr,1.5fr] gap-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-white rounded-3xl shadow-sm p-5 space-y-3 text-sm text-gray-700">
              <div>
                <span className="font-semibold">Cuisine:</span>{" "}
                {recipe.cuisine}
              </div>
              <div>
                <span className="font-semibold">Servings:</span>{" "}
                {recipe.servings}
              </div>
              <div>
                <span className="font-semibold">Time:</span>{" "}
                {totalMinutes} minutes
              </div>
              <div>
                <span className="font-semibold">Difficulty:</span>{" "}
                {recipe.difficulty}
              </div>
              <div>
                <span className="font-semibold">Meal type:</span>{" "}
                {Array.isArray(recipe.mealType)
                  ? recipe.mealType.join(", ")
                  : ""}
              </div>
              <div>
                <span className="font-semibold">Calories per serving:</span>{" "}
                {recipe.caloriesPerServing}
              </div>
            </div>
          </div>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">
              Ingredients
            </h2>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {Array.isArray(recipe.ingredients) &&
                recipe.ingredients.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
            </ul>
          </section>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">
              Instructions
            </h2>
            <ol className="list-decimal list-inside text-sm text-gray-700 space-y-2">
              {Array.isArray(recipe.instructions) &&
                recipe.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
            </ol>
          </section>

          <div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm text-green-700 hover:underline"
            >
              ← Back to explore
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
