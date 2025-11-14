"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RecipeCard from "../components/RecipeCard";
import Navbar from "../components/Navbar";

const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Snack", "Dessert"];

export default function ExplorePage() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://dummyjson.com/recipes?limit=100");
        const data = await res.json();
        setRecipes(data.recipes || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = recipes.filter((recipe) => {
    const nameMatches = recipe.name
      ?.toLowerCase()
      .includes(query.toLowerCase());

    const categoryMatches =
      category === "All" ||
      (Array.isArray(recipe.mealType) &&
        recipe.mealType.some(
          (t) => t.toLowerCase() === category.toLowerCase()
        ));

    return nameMatches && categoryMatches;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

  <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Explore Recipes
              </h1>
              <p className="text-gray-600 text-sm">
                Search by name and filter by meal type.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 border rounded-full px-4 py-2 text-sm bg-white"
                placeholder="Search by recipe name..."
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded-full px-3 py-2 text-sm bg-white w-full sm:w-40"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500 text-sm">
              Loading recipes...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-500 text-sm">
              No recipes found. Try another name or category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filtered.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
