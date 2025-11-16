// ============================================================================
// LaunchCard – launch summary card with status, favourite toggle and details
// ============================================================================

import { useState } from "react";
import { Launch } from "../types/launch";
import LaunchDetails from "./LaunchDetails";

import { ReactComponent as CaretDownLight } from "../assets/icon-caret-down-light.svg";
import { ReactComponent as CaretDownDark } from "../assets/icon-caret-down-dark.svg";
import { ReactComponent as CaretUpLight } from "../assets/icon-caret-up-light.svg";
import { ReactComponent as CaretUpDark } from "../assets/icon-caret-up-dark.svg";

import { Heart } from "lucide-react";

interface LaunchCardProps {
  launch: Launch;
  isFavorite: boolean;
  onToggleFavorite: (launch: Launch) => void;
  isDark: boolean;
}

const CLOSED_HEIGHT = 240; // fixed height for closed cards

const LaunchCard: React.FC<LaunchCardProps> = ({
  launch,
  isFavorite,
  onToggleFavorite,
  isDark,
}) => {
  const [showDetails, setShowDetails] = useState(false); // controls details visibility
  const [isFooterHover, setIsFooterHover] = useState(false); // footer hover state

  const { name, date_utc, success, upcoming } = launch;

  // resolve status type
  let statusType: "failed" | "successful" | "upcoming" | "unknown" = "unknown";
  if (upcoming) statusType = "upcoming";
  else if (success === true) statusType = "successful";
  else if (success === false) statusType = "failed";

  // label for status badge
  const statusLabel =
    statusType === "failed"
      ? "FAILED"
      : statusType === "successful"
      ? "SUCCESSFUL"
      : statusType === "upcoming"
      ? "UPCOMING"
      : "UNKNOWN";

  // exact badge colors matching Figma
  const statusStyles =
    statusType === "failed"
      ? { border: "#E3595C", text: "#E3595C" }
      : statusType === "successful"
      ? { border: "#4AAF4A", text: "#4AAF4A" }
      : statusType === "upcoming"
      ? { border: "#EA9935", text: "#EA9935" }
      : { border: "#E5E7EB", text: "#6B7280", bg: "rgba(107,114,128,0.04)" };

  // theme-dependent colors
  const cardBg = isDark ? "#333333" : "#FFFFFF";
  const cardBorder = isDark ? "#3F3F3F" : "#E5E5E5";
  const textPrimary = isDark ? "#F9FAFB" : "#111827";
  const textSecondary = isDark ? "#D4D4D4" : "#6B7280";
  const footerBg = isDark ? "#333333" : "#FFFFFF";
  const footerBgHover = isDark ? "#404040" : "#E5E5E5";
  const dividerColor = isDark ? "#404040" : "#F3F4F6";

  return (
    <article
      style={{
        borderRadius: "8px",
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`,
        boxShadow: "0 2px 4px rgba(0,0,0,0.06)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        height: showDetails ? "auto" : `${CLOSED_HEIGHT}px`, // closed = fixed height
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "24px 24px 20px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "28px",
          }}
        >
          {/* status badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "12px",
              padding: "4px 6px",
              borderRadius: "4px",
              border: `1px solid ${statusStyles.border}`,
              backgroundColor: statusStyles.bg,
              fontSize: "11px",
              fontWeight: 600,
              color: statusStyles.text,
              letterSpacing: "0.03em",
              lineHeight: "12px",
              textTransform: "uppercase",
            }}
          >
            {statusLabel}
          </div>

          {/* favourite heart */}
          <button
            type="button"
            onClick={() => onToggleFavorite(launch)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 0,
            }}
            aria-label={
              isFavorite ? "Remove from favourites" : "Add to favourites"
            }
          >
            {isFavorite ? (
              <Heart color="none" fill="red" width={22} height={22} />
            ) : isDark ? (
              <Heart width={22} height={22} color="white" />
            ) : (
              <Heart width={22} height={22} color="black" />
            )}
          </button>
        </div>

        {/* title + date */}
        <h2
          style={{
            margin: "0 0 8px 0",
            fontSize: "26px",
            fontWeight: 700,
            color: textPrimary,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2, // limit to 2 lines
            WebkitBoxOrient: "vertical",
          }}
        >
          {name}
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: textSecondary,
          }}
        >
          <span>Launch date: </span>
          <span style={{ color: textPrimary }}>{date_utc}</span>
        </p>
      </div>

      {/* DETAILS SECTION */}
      {showDetails && (
        <div
          style={{
            borderTop: `1px solid ${dividerColor}`,
          }}
        >
          <LaunchDetails launch={launch} isDark={isDark} />
        </div>
      )}

      {/* FOOTER – MORE/LESS DETAILS */}
      <button
        type="button"
        onClick={() => setShowDetails((prev) => !prev)}
        onMouseEnter={() => setIsFooterHover(true)}
        onMouseLeave={() => setIsFooterHover(false)}
        style={{
          marginTop: "auto",
          border: "none",
          borderTop: `1px solid ${dividerColor}`,
          backgroundColor: isFooterHover ? footerBgHover : footerBg,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "3px",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: "pointer",
          color: isDark ? "#FFFFFF" : "#111827",
        }}
      >
        <span>{showDetails ? "LESS DETAILS" : "MORE DETAILS"}</span>
        {showDetails ? (
          isDark ? (
            <CaretUpDark style={{ width: 10, height: 10 }} />
          ) : (
            <CaretUpLight style={{ width: 10, height: 10 }} />
          )
        ) : isDark ? (
          <CaretDownDark style={{ width: 10, height: 10 }} />
        ) : (
          <CaretDownLight style={{ width: 10, height: 10 }} />
        )}
      </button>
    </article>
  );
};

export default LaunchCard;
