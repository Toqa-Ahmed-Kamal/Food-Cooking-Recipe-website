"use client";

import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);


  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = window.localStorage.getItem("favorites");
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load favorites", e);
      }
    }
  }, []);


  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem("favorites", JSON.stringify(favorites));
      } catch (e) {
        console.error("Failed to save favorites", e);
      }
    }
  }, [favorites]);

  const addToFavorites = (recipe) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === recipe.id)) return prev;
      return [...prev, recipe];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used inside <FavoritesProvider>");
  }
  return ctx;
}
