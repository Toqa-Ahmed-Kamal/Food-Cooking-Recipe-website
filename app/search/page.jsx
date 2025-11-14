"use client";

import { useState } from "react";
import RecipeCard from "../components/RecipeCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(
      `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    setRecipes(data.recipes);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Search Recipes</h1>

      <div className="flex gap-2 mb-6">
        <input
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Search for chicken, salad, pasta..."
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
