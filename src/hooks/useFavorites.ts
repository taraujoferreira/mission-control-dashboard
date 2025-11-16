// ============================================================================
// useFavorites – handles favorite launches with localStorage persistence
// ============================================================================

import { useEffect, useState } from "react";
import { Launch } from "../types/launch";

const STORAGE_KEY = "mission-control-favorites"; // LS key for favorites

export const useFavorites = () => {
  // load favorites from localStorage (safe parse + SSR guard)
  const [favorites, setFavorites] = useState<Launch[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Launch[]) : [];
    } catch {
      return [];
    }
  });

  // persist favorites when changed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore LS failures (private mode / quota issues)
    }
  }, [favorites]);

  // check if launch is favourited
  const isFavorite = (id: string) => {
    return favorites.some((f) => f.id === id);
  };

  // add/remove favorite launch
  const toggleFavorite = (launch: Launch) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === launch.id);
      return exists
        ? prev.filter((f) => f.id !== launch.id)
        : [...prev, launch];
    });
  };

  return { favorites, isFavorite, toggleFavorite };
};
