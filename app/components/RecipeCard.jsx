"use client";

import Link from "next/link";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeCard({ recipe }) {
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  const isFavorite = favorites.some((item) => item.id === recipe.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(recipe.id);
    } else {
      addToFavorites(recipe);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="h-40 w-full overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.2em] text-green-600 mb-1">
          {recipe.cuisine}
        </p>
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">
          {recipe.name}
        </h3>
        <p className="mt-1 text-xs text-gray-500 line-clamp-2">
          {recipe.description ||
            "A delicious recipe you can cook at home in a few simple steps."}
        </p>

        <div className="mt-2 flex items-center justify-between text-[11px] text-gray-500">
          <span>
            ⏱{" "}
            {(recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0)} min
          </span>
          <span>⭐ {recipe.rating}</span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={toggleFavorite}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-sm hover:bg-green-50 hover:border-green-400 transition"
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <span className={isFavorite ? "text-red-500" : "text-gray-500"}>
              {isFavorite ? "♥" : "♡"}
            </span>
          </button>

  
          <Link
            href={`/details?id=${recipe.id}`}
            className="flex-1 text-center text-[11px] px-3 py-2 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-100 whitespace-nowrap"
          >
            View details
          </Link>
        </div>
      </div>
    </div>
  );
}
