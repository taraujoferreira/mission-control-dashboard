// ============================================================================
// FavoritesPage – shows saved launches in a responsive grid (or empty state)
// ============================================================================

import { useEffect, useState } from "react";
import { Launch } from "../types/launch";
import LaunchCard from "../components/LaunchCard";

interface FavoritesPageProps {
  favorites: Launch[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (launch: Launch) => void;
  isDark: boolean;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favorites,
  isFavorite,
  toggleFavorite,
  isDark,
}) => {
  // theme colors
  const heroBg = isDark ? "#121212" : "#FFFFFF";
  const listBg = isDark ? "#2A2A2A" : "#F0F0F0";
  const textMuted = isDark ? "#9CA3AF" : "#4B5563";

  // mobile breakpoint
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= 768;
  });

  // resize listener
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: listBg }}>
      {/* HERO */}
      <section
        style={{
          padding: isMobile ? "32px 16px 24px" : "64px 96px 32px",
          backgroundColor: heroBg,
          height: isMobile ? "auto" : "150px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: isMobile ? "32px" : "40px",
            color: isDark ? "#FFFFFF" : "#000000",
          }}
        >
          Favourites
        </h1>

        <p
          style={{
            marginTop: "16px",
            fontSize: "15px",
            color: textMuted,
          }}
        >
          Your collection of moments that changed space forever.
        </p>
      </section>

      {/* EMPTY STATE */}
      {favorites.length === 0 ? (
        <section
          style={{
            backgroundColor: listBg,
            minHeight: isMobile ? "50vh" : "calc(100vh - 250px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: isMobile ? "0 16px" : "0 96px",
          }}
        >
          <p style={{ fontSize: "14px", color: textMuted, lineHeight: 1.6 }}>
            This space looks empty. <br />
            Time to explore some launches!
          </p>
        </section>
      ) : (
        // GRID
        <section
          style={{
            padding: isMobile ? "24px 16px 40px" : "32px 208px 80px",
            backgroundColor: listBg,
          }}
        >
          <div
            style={{
              width: isMobile ? "100%" : "1024px",
              maxWidth: "100%",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
              columnGap: "16px",
              rowGap: "32px",
              alignItems: "flex-start",
            }}
          >
            {favorites.map((launch) => (
              <LaunchCard
                key={launch.id}
                launch={launch}
                isFavorite={isFavorite(launch.id)}
                onToggleFavorite={toggleFavorite}
                isDark={isDark}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default FavoritesPage;
