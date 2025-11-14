"use client";

import Link from "next/link";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import Navbar from "../components/Navbar";


export default function FavoritesPage() {
  const { favorites } = useFavorites();

  const hasFavorites = favorites && favorites.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
     
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              My Favorite Recipes
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              {hasFavorites
                ? `You have ${favorites.length} recipe${
                    favorites.length > 1 ? "s" : ""
                  } saved for later.`
                : "Save your favorite recipes and they will appear here."}
            </p>
          </div>

        
        </div>

       
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
          {hasFavorites ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {favorites.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-3xl">
                ❤️
              </div>
              <h2 className="text-xl font-semibold">
                No favorites added yet
              </h2>
              <p className="text-gray-600 text-sm max-w-md">
                Browse through the recipes on the home page and click
                <span className="font-semibold"> Add to favorites </span>
                on any recipe you like. They will appear here so you can
                find them quickly later.
              </p>
              <Link
                href="/"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 text-white text-sm font-medium shadow-sm hover:bg-green-700 transition"
              >
                <span>Browse recipes</span>
              </Link>
            </div>
          )}
            <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition"
          >
            <span>←</span>
            <span>Back to all recipes</span>
          </Link>
        </div>
        
      </div>
      
    </div>
  );
}
