// ============================================================================
// RocketCard – rocket summary card with status and expandable details
// ============================================================================

import { useState } from "react";
import { Rocket } from "../types/rocket";
import RocketDetails from "./RocketDetails";

import { ReactComponent as CaretDownLight } from "../assets/icon-caret-down-light.svg";
import { ReactComponent as CaretDownDark } from "../assets/icon-caret-down-dark.svg";
import { ReactComponent as CaretUpLight } from "../assets/icon-caret-up-light.svg";
import { ReactComponent as CaretUpDark } from "../assets/icon-caret-up-dark.svg";

interface RocketCardProps {
  rocket: Rocket;
  isDark: boolean;
}

const CLOSED_HEIGHT = 240; // same closed height as LaunchCard

const RocketCard: React.FC<RocketCardProps> = ({ rocket, isDark }) => {
  const [showDetails, setShowDetails] = useState(false); // controls details visibility
  const [isFooterHover, setIsFooterHover] = useState(false); // footer hover state

  // theme-dependent colors (aligned with LaunchCard)
  const cardBg = isDark ? "#333333" : "#FFFFFF";
  const cardBorder = isDark ? "#3F3F3F" : "#E5E5E5";
  const textPrimary = isDark ? "#F9FAFB" : "#111827";
  const textSecondary = isDark ? "#D4D4D4" : "#6B7280";
  const footerBg = isDark ? "#333333" : "#FFFFFF";
  const footerBgHover = isDark ? "#404040" : "#E5E5E5";
  const dividerColor = isDark ? "#404040" : "#F3F4F6";

  // badge ACTIVE / RETIRED (same style as launch status badge)
  const statusStyles = rocket.active
    ? {
        border: "#4AAF4A",
        text: "#4AAF4A",
        label: "ACTIVE",
      }
    : {
        border: "#E3595C",
        text: "#E3595C",
        label: "RETIRED",
      };

  const mainImage = rocket.flickr_images?.[0] ?? null; // first rocket image as thumb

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
          {/* ACTIVE / RETIRED badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: "12px",
              padding: "4px 6px",
              borderRadius: "4px",
              border: `1px solid ${statusStyles.border}`,
              fontSize: "11px",
              fontWeight: 600,
              color: statusStyles.text,
              letterSpacing: "0.03em",
              lineHeight: "12px",
              textTransform: "uppercase",
            }}
          >
            {statusStyles.label}
          </div>

          {/* optional rocket thumbnail */}
          {mainImage && (
            <div
              style={{
                width: "60px",
                height: "40px",
                borderRadius: "4px",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <img
                src={mainImage}
                alt={rocket.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          )}
        </div>

        {/* name + first flight */}
        <h2
          style={{
            margin: "0 0 8px 0",
            fontSize: "26px",
            fontWeight: 700,
            color: textPrimary,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2, // max 2 lines
            WebkitBoxOrient: "vertical",
          }}
        >
          {rocket.name}
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: textSecondary,
          }}
        >
          <span>First flight: </span>
          <span style={{ color: textPrimary }}>
            {rocket.first_flight || "-"}
          </span>
        </p>
      </div>

      {/* DETAILS (panel styled like LaunchDetails) */}
      {showDetails && (
        <div
          style={{
            borderTop: `1px solid ${dividerColor}`,
          }}
        >
          <RocketDetails rocket={rocket} isDark={isDark} />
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

export default RocketCard;
