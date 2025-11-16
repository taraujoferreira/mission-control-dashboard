// ============================================================================
// App – application shell with routing, navbar and light/dark theme
// ============================================================================

import { useEffect, useState, type CSSProperties } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import LaunchesPage from "./pages/LaunchesPage";
import FavoritesPage from "./pages/FavoritesPage";
import RocketsPage from "./pages/RocketPage";
import { useFavorites } from "./hooks/useFavorites";

import { ReactComponent as LogoLight } from "./assets/icon-logo-light.svg";
import { ReactComponent as LogoDark } from "./assets/icon-logo-dark.svg";
import { ReactComponent as MoonLight } from "./assets/icon-moon.svg";
import { ReactComponent as MoonDark } from "./assets/icon-moon-dark.svg";

const THEME_KEY = "mission-control-theme";

function AppShell() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  // theme state with localStorage + system preference
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
    if (window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // simple mobile breakpoint (<= 768px)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= 768;
  });

  // listen to window resize for responsive layout
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // sync theme with localStorage and document body
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    document.body.style.margin = "0";
    document.body.style.backgroundColor = isDark ? "#111111" : "#F0F0F0";
    document.body.style.color = isDark ? "#f9fafb" : "#111827";
    document.body.style.fontFamily =
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  }, [isDark]);

  const location = useLocation();
  const isLaunches = location.pathname === "/";
  const isFavourites = location.pathname.startsWith("/favorites");

  const toggleTheme = () => setIsDark((prev) => !prev);

  // navbar colors
  const navBg = isDark ? "#121212" : "#ffffff";
  const activeColor = isDark ? "#ffffff" : "#000000";
  const inactiveColor = "#9ca3af";
  const barColor = isDark ? "#ffffff" : "#000000";

  const baseLinkStyle: CSSProperties = {
    textDecoration: "none",
    fontSize: isMobile ? "0.75rem" : "0.85rem",
    letterSpacing: "0.12em",
    padding: "16px 0",
    display: "flex",
    alignItems: "center",
    borderTop: "2px solid transparent",
    transition: "color 0.15s ease, border-top-color 0.15s ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        transition: "background-color 0.2s ease, color 0.2s ease",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          backgroundColor: navBg,
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            padding: isMobile ? "0 16px" : "0 96px",
            height: "56px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "stretch",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            {isDark ? (
              <LogoDark style={{ height: 22 }} />
            ) : (
              <LogoLight style={{ height: 22 }} />
            )}
          </div>

          {/* Nav links + theme toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              gap: isMobile ? "16px" : "32px",
            }}
          >
            {/* LAUNCHES */}
            <Link
              to="/"
              style={{
                ...baseLinkStyle,
                color: isLaunches ? activeColor : inactiveColor,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderTopColor = barColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderTopColor = "transparent";
              }}
            >
              LAUNCHES
            </Link>

            {/* FAVORITES */}
            <Link
              to="/favorites"
              style={{
                ...baseLinkStyle,
                color: isFavourites ? activeColor : inactiveColor,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderTopColor = barColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderTopColor = "transparent";
              }}
            >
              FAVORITES
            </Link>

            {/* ROCKETS */}
            <Link
              to="/rockets"
              style={{
                ...baseLinkStyle,
                color: location.pathname.startsWith("/rockets")
                  ? activeColor
                  : inactiveColor,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderTopColor = barColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderTopColor = "transparent";
              }}
            >
              ROCKETS
            </Link>

            {/* DARK MODE TOGGLE */}
            <button
              onClick={toggleTheme}
              style={{
                cursor: "pointer",
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                paddingLeft: isMobile ? "8px" : "32px",
                paddingRight: 0,
                paddingTop: "16px",
                paddingBottom: "16px",
                color: activeColor,
              }}
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <MoonDark style={{ width: 18, height: 18 }} />
              ) : (
                <MoonLight style={{ width: 18, height: 18 }} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ROUTES */}
      <main
        style={{
          width: "100%",
          backgroundColor: isDark ? "#2A2A2A" : "#F0F0F0",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <LaunchesPage
                favorites={favorites}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
                isDark={isDark}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
                isDark={isDark}
              />
            }
          />
          <Route path="/rockets" element={<RocketsPage isDark={isDark} />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
