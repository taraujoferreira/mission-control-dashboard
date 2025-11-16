// ============================================================================
// RocketPage – rockets listing with search and responsive grid
// ============================================================================

import { useEffect, useState, ChangeEvent } from "react";
import { fetchRockets } from "../api/spacex";
import { Rocket } from "../types/rocket";
import RocketCard from "../components/RocketCard";

import { ReactComponent as CloseLight } from "../assets/icon-close-light.svg";
import { ReactComponent as CloseDark } from "../assets/icon-close-dark.svg";
import { ReactComponent as LoadingLight } from "../assets/icon-loading.svg";
import { ReactComponent as LoadingDark } from "../assets/icon-loading-dark.svg";

interface RocketsPageProps {
  isDark: boolean;
}

const RocketsPage: React.FC<RocketsPageProps> = ({ isDark }) => {
  // data + UI state
  const [rockets, setRockets] = useState<Rocket[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // mobile breakpoint
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= 768;
  });

  // listen to window resize
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // fetch rockets on search change
  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchRockets(search);
        if (cancelled) return;
        setRockets(data);
      } catch (e: any) {
        if (!cancelled) setError(e.message ?? "Failed to load rockets");
      }
      if (!cancelled) setLoading(false);
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [search]);

  // search handler
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  // theme colors
  const bg = isDark ? "#2A2A2A" : "#F0F0F0";
  const heroBg = isDark ? "#121212" : "#FFFFFF";
  const textMuted = isDark ? "#9CA3AF" : "#4B5563";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: bg }}>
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
          Rockets
        </h1>

        <p
          style={{
            marginTop: "16px",
            fontSize: "15px",
            color: textMuted,
            maxWidth: "460px",
          }}
        >
          Search and explore SpaceX rockets and their key characteristics.
        </p>
      </section>

      {/* SEARCH BAR */}
      <section
        style={{
          backgroundColor: isDark ? "#2A2A2A" : "#F0F0F0",
          padding: isMobile ? "24px 16px 16px" : "24px 96px 16px",
          borderBottom: `1px solid ${isDark ? "#3C3C3C" : "#E3E3E3"}`,
        }}
      >
        <div
          style={{
            maxWidth: "1024px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "48px",
              position: "relative",
            }}
          >
            <input
              type="text"
              placeholder="Search for rockets"
              value={search}
              onChange={handleSearchChange}
              style={{
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                borderRadius: "8px",
                border: `1px solid ${isDark ? "#3C3C3C" : "#E3E3E3"}`,
                padding: "14px 16px",
                backgroundColor: isDark ? "#343434" : "#FFFFFF",
                color: isDark ? "#9A9A9A" : "#111827",
                fontSize: "14px",
                lineHeight: "20px",
                outline: "none",
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: 0,
                }}
                aria-label="Clear search"
              >
                {isDark ? (
                  <CloseDark style={{ width: 14, height: 14 }} />
                ) : (
                  <CloseLight style={{ width: 14, height: 14 }} />
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ERROR / LOADING / EMPTY / LIST */}
      {error && (
        <section
          style={{
            padding: isMobile ? "48px 16px" : "64px 96px",
            backgroundColor: bg,
            textAlign: "center",
          }}
        >
          <p style={{ color: "red" }}>{error}</p>
        </section>
      )}

      {loading && !error && (
        <section
          style={{
            padding: isMobile ? "48px 16px" : "64px 96px",
            backgroundColor: bg,
            textAlign: "center",
          }}
        >
          {isDark ? (
            <LoadingDark style={{ width: 40, height: 40 }} />
          ) : (
            <LoadingLight style={{ width: 40, height: 40 }} />
          )}
        </section>
      )}

      {!loading && !error && rockets.length === 0 && (
        <section
          style={{
            padding: isMobile ? "48px 16px" : "64px 96px",
            backgroundColor: bg,
            textAlign: "center",
            color: textMuted,
            fontSize: "14px",
          }}
        >
          <div style={{ marginBottom: "6px", fontWeight: 500 }}>
            No rockets found.
          </div>
          <div>Try searching with a different name.</div>
        </section>
      )}

      {!loading && !error && rockets.length > 0 && (
        <section
          style={{
            padding: isMobile ? "24px 16px 40px" : "32px 208px 80px",
            backgroundColor: bg,
          }}
        >
          <div
            style={{
              width: isMobile ? "100%" : "1024px",
              maxWidth: "100%",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : "repeat(3, minmax(0, 1fr))",
              columnGap: "16px",
              rowGap: "32px",
              alignItems: "flex-start",
            }}
          >
            {rockets.map((rocket) => (
              <RocketCard key={rocket.id} rocket={rocket} isDark={isDark} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default RocketsPage;
