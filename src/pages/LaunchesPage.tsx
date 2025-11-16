// ============================================================================
// LaunchesPage – main launches listing with search, filter and infinite scroll
// ============================================================================

import { useEffect, useRef, useState, ChangeEvent } from "react";
import { fetchLaunches, StatusFilter } from "../api/spacex";
import { Launch } from "../types/launch";
import LaunchCard from "../components/LaunchCard";

import { ReactComponent as CloseLight } from "../assets/icon-close-light.svg";
import { ReactComponent as CloseDark } from "../assets/icon-close-dark.svg";
import { ReactComponent as LoadingLight } from "../assets/icon-loading.svg";
import { ReactComponent as LoadingDark } from "../assets/icon-loading-dark.svg";
import { ReactComponent as CaretDownLight } from "../assets/icon-caret-down-light.svg";
import { ReactComponent as CaretDownDark } from "../assets/icon-caret-down-dark.svg";
import { ReactComponent as CaretUpLight } from "../assets/icon-caret-up-light.svg";
import { ReactComponent as CaretUpDark } from "../assets/icon-caret-up-dark.svg";

interface LaunchesPageProps {
  favorites: Launch[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (launch: Launch) => void;
  isDark: boolean;
}

const LaunchesPage: React.FC<LaunchesPageProps> = ({
  favorites, // not used yet but kept for future use / parity
  isFavorite,
  toggleFavorite,
  isDark,
}) => {
  // data + loading state
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [totalLaunches, setTotalLaunches] = useState(0);

  // pagination state
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  // filters state
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");

  // status dropdown UI state
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [hoveredStatus, setHoveredStatus] = useState<StatusFilter | null>(null);

  // sentinel for infinite scroll
  const sentinelRef = useRef<HTMLDivElement | null>(null);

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

  // fetch launches when page/search/status change
  useEffect(() => {
    let cancelled = false;

    const loadLaunches = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchLaunches(page, search, status);
        if (cancelled) return;

        setLaunches((prev) =>
          page === 1 ? data.docs : [...prev, ...data.docs]
        );
        setTotalLaunches(data.totalDocs);
        setHasNextPage(data.hasNextPage);
      } catch (e: any) {
        if (!cancelled) setError(e.message ?? "Erro ao carregar dados");
      }
      if (!cancelled) setLoading(false);
    };

    loadLaunches();
    return () => {
      cancelled = true;
    };
  }, [page, search, status]);

  // infinite scroll observer
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasNextPage && !loading) {
          setPage((p) => p + 1);
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, loading]);

  // search input handler
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
    setLaunches([]);
  };

  // status change handler
  const handleStatusChange = (newStatus: StatusFilter) => {
    setStatus(newStatus);
    setPage(1);
    setLaunches([]);
  };

  // labels for status button
  const statusLabelMap: Record<StatusFilter, string> = {
    all: "Status",
    success: "Successful",
    failure: "Failed",
    upcoming: "Upcoming",
  };

  // options for dropdown
  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "All statuses" },
    { value: "success", label: "Successful" },
    { value: "failure", label: "Failed" },
    { value: "upcoming", label: "Upcoming" },
  ];

  // shared colors
  const textMuted = isDark ? "#9ca3af" : "#6b7280";
  const filterBandBg = isDark ? "#2A2A2A" : "#F0F0F0";
  const listBg = isDark ? "#2A2A2A" : "#F0F0F0";

  // loading flags
  const isInitialLoading =
    loading && page === 1 && launches.length === 0 && !error;
  const isLoadingMore = loading && page > 1;

  return (
    <>
      {/* HERO */}
      <section
        style={{
          height: isMobile ? "auto" : "150px",
          padding: isMobile ? "32px 16px 32px" : "64px 96px 80px",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          gap: isMobile ? "24px" : 0,
          backgroundColor: isDark ? "#121212" : "#ffffff",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: isMobile ? "40px" : "56px",
              margin: 0,
              lineHeight: "1.05",
              color: isDark ? "#ffffff" : "#000000",
            }}
          >
            Making life <br /> Multiplanetary
          </h1>
          <p
            style={{
              maxWidth: "460px",
              marginTop: "20px",
              color: textMuted,
              fontSize: "15px",
            }}
          >
            To revolutionize space technology, with the ultimate goal of
            enabling people to live on other planets.
          </p>
        </div>

        {/* TOTAL LAUNCHES block */}
        <div
          style={{
            width: isMobile ? "100%" : "304px",
            height: "84px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {/* blue vertical line */}
          <div
            style={{
              width: "1px",
              height: "74px",
              paddingTop: "8px",
              paddingBottom: "0px",
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                width: "1px",
                flexGrow: 1,
                backgroundColor: "#2563EB",
                opacity: 1,
              }}
            />
          </div>

          {/* number */}
          <div
            style={{
              width: "138px",
              height: "84px",
              fontFamily:
                '"Helvetica Neue", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              fontWeight: 500,
              fontSize: "84px",
              lineHeight: "84px",
              letterSpacing: "-1.5px",
              textAlign: "right",
              color: "#2563EB",
            }}
          >
            {totalLaunches}
          </div>

          {/* label */}
          <div
            style={{
              width: "117px",
              height: "16px",
              display: "flex",
              alignItems: "flex-end",
              fontFamily:
                '"Helvetica Neue", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "16px",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#777777",
            }}
          >
            TOTAL LAUNCHES
          </div>
        </div>
      </section>

      {/* SEARCH / FILTER BAND */}
      <section
        style={{
          backgroundColor: filterBandBg,
          padding: isMobile ? "24px 16px 16px" : "40px 96px 16px",
          borderBottom: `1px solid ${isDark ? "#3C3C3C" : "#E3E3E3"}`,
        }}
      >
        <div
          style={{
            width: isMobile ? "100%" : "1024px",
            maxWidth: "100%",
            height: isMobile ? "auto" : "48px",
            margin: "0 auto",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            justifyContent: "space-between",
            gap: isMobile ? "12px" : 0,
          }}
        >
          {/* Launches label */}
          <div
            style={{
              width: isMobile ? "100%" : "96px",
              height: isMobile ? "auto" : "48px",
              display: "flex",
              alignItems: "center",
              padding: isMobile ? "0" : "0 8px",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            Launches
          </div>

          {/* Search + Status */}
          <div
            style={{
              width: isMobile ? "100%" : "578px",
              height: isMobile ? "auto" : "48px",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              justifyContent: isMobile ? "flex-start" : "flex-end",
              gap: "8px",
            }}
          >
            {/* Search field */}
            <div
              style={{
                width: isMobile ? "100%" : "471px",
                height: "48px",
                position: "relative",
              }}
            >
              <input
                type="text"
                placeholder="Search for launches"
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

            {/* Status dropdown */}
            <div
              style={{
                width: isMobile ? "100%" : "99px",
                height: "48px",
                position: "relative",
              }}
              tabIndex={0}
              onBlur={() => setIsStatusOpen(false)}
            >
              {/* main button */}
              <button
                type="button"
                onClick={() => setIsStatusOpen((prev) => !prev)}
                style={{
                  width: "100%",
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: "8px",
                  border: `1px solid ${isDark ? "#3C3C3C" : "#E3E3E3"}`,
                  padding: "0 32px 0 15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  cursor: "pointer",
                  backgroundColor: isDark ? "#343434" : "#FFFFFF",
                  color: isDark ? "#9A9A9A" : "#111827",
                }}
              >
                <span>{statusLabelMap[status]}</span>
                {isStatusOpen ? (
                  isDark ? (
                    <CaretUpDark style={{ width: 18, height: 18 }} />
                  ) : (
                    <CaretUpLight style={{ width: 18, height: 18 }} />
                  )
                ) : isDark ? (
                  <CaretDownDark style={{ width: 18, height: 18 }} />
                ) : (
                  <CaretDownLight style={{ width: 18, height: 18 }} />
                )}
              </button>

              {/* options menu */}
              {isStatusOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "52px",
                    right: 0,
                    width: isMobile ? "160px" : "140px",
                    borderRadius: "8px",
                    backgroundColor: isDark ? "#343434" : "#FFFFFF",
                    border: `1px solid ${isDark ? "#3C3C3C" : "#E3E3E3"}`,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                    padding: "8px 0",
                    zIndex: 20,
                  }}
                >
                  {statusOptions.map((opt) => {
                    const isActive = status === opt.value;
                    const isHovered = hoveredStatus === opt.value;

                    return (
                      <div
                        key={opt.value}
                        onMouseEnter={() => setHoveredStatus(opt.value)}
                        onMouseLeave={() => setHoveredStatus(null)}
                        onMouseDown={() => {
                          handleStatusChange(opt.value);
                          setIsStatusOpen(false);
                        }}
                        style={{
                          padding: "8px 0",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "6px",
                          cursor: "pointer",
                        }}
                      >
                        {isHovered && (
                          <div
                            style={{
                              width: "60%",
                              height: "1px",
                              backgroundColor: isDark ? "#FFFFFF" : "#000000",
                            }}
                          />
                        )}

                        <span
                          style={{
                            fontSize: "12px",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: isActive
                              ? isDark
                                ? "#FFFFFF"
                                : "#000000"
                              : isDark
                              ? "#9A9A9A"
                              : "#6B7280",
                            fontWeight: isActive ? 600 : 500,
                          }}
                        >
                          {opt.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ERROR STATE */}
      {error && (
        <div
          style={{
            padding: isMobile ? "48px 16px" : "96px",
            backgroundColor: listBg,
            textAlign: "center",
          }}
        >
          <p style={{ color: "red" }}>{error}</p>
        </div>
      )}

      {/* INITIAL LOADING */}
      {isInitialLoading && !error && (
        <div
          style={{
            padding: isMobile ? "48px 16px" : "96px",
            backgroundColor: listBg,
            textAlign: "center",
          }}
        >
          {isDark ? (
            <LoadingDark style={{ width: 40, height: 40 }} />
          ) : (
            <LoadingLight style={{ width: 40, height: 40 }} />
          )}
        </div>
      )}

      {/* EMPTY STATE */}
      {!isInitialLoading && !error && launches.length === 0 && (
        <div
          style={{
            padding: isMobile ? "48px 16px" : "96px",
            backgroundColor: listBg,
            textAlign: "center",
            color: textMuted,
            fontSize: "14px",
          }}
        >
          <div style={{ marginBottom: "6px", fontWeight: 500 }}>
            Lost in space?
          </div>
          <div>Try searching with different terms.</div>
        </div>
      )}

      {/* GRID + INFINITE SCROLL */}
      {launches.length > 0 && (
        <>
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
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : "repeat(3, minmax(0, 1fr))",
                columnGap: "16px",
                rowGap: "32px",
                alignItems: "flex-start",
              }}
            >
              {launches.map((launch) => (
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

          <div
            ref={sentinelRef}
            style={{
              height: "70px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: listBg,
              paddingBottom: "40px",
            }}
          >
            {isLoadingMore &&
              (isDark ? (
                <LoadingDark style={{ width: 24, height: 24 }} />
              ) : (
                <LoadingLight style={{ width: 24, height: 24 }} />
              ))}
          </div>
        </>
      )}
    </>
  );
};

export default LaunchesPage;
