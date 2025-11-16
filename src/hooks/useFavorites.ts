import { useEffect, useState } from "react";
import { Launch } from "../types/launch";

const STORAGE_KEY = "mission-control-favorites";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Launch[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Launch[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // se o localStorage falhar (modo privado, etc.), simplesmente ignoramos
    }
  }, [favorites]);

  const isFavorite = (id: string) => {
    return favorites.some((f) => f.id === id);
  };

  const toggleFavorite = (launch: Launch) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === launch.id);
      if (exists) {
        return prev.filter((f) => f.id !== launch.id);
      }
      return [...prev, launch];
    });
  };

  return { favorites, isFavorite, toggleFavorite };
};
