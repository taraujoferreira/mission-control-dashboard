// ============================================================================
// RocketDetails – detailed panel for a rocket (specs, performance, links)
// ============================================================================

import type { CSSProperties } from "react";
import { Rocket } from "../types/rocket";

interface RocketDetailsProps {
  rocket: Rocket;
  isDark: boolean;
}

const RocketDetails: React.FC<RocketDetailsProps> = ({ rocket, isDark }) => {
  // theme colors
  const panelBg = isDark ? "#292929" : "#F5F5F5";
  const borderColor = isDark ? "#3C3C3C" : "#E5E5E5";
  const labelColor = isDark ? "#E5E5E5" : "#6B7280";
  const valueColor = isDark ? "#F9FAFB" : "#111827";
  const linkColor = isDark ? "#93C5FD" : "#2563EB";

  // row styles
  const rowStyle: CSSProperties = {
    padding: "12px 16px",
    borderBottom: `1px solid ${borderColor}`,
  };

  const lastRowStyle: CSSProperties = {
    padding: "12px 16px",
  };

  const mainImage = rocket.flickr_images?.[0] ?? null;

  // specs helpers
  const heightMeters = rocket.height?.meters ?? null;
  const diameterMeters = rocket.diameter?.meters ?? null;
  const massKg = rocket.mass?.kg ?? null;

  const costPerLaunch =
    typeof rocket.cost_per_launch === "number"
      ? `$${rocket.cost_per_launch.toLocaleString()}`
      : "-";

  const successRate =
    typeof rocket.success_rate_pct === "number"
      ? `${rocket.success_rate_pct}%`
      : "-";

  return (
    <section
      style={{
        margin: "0 24px 24px 24px",
        borderRadius: "12px",
        backgroundColor: panelBg,
        border: `1px solid ${borderColor}`,
        overflow: "hidden",
      }}
    >
      {/* Description */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Description
        </div>
        <div
          style={{
            fontSize: "14px",
            color: valueColor,
          }}
        >
          {rocket.description || "No description available for this rocket."}
        </div>
      </div>

      {/* Country & first flight */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Country & First flight
        </div>
        <div
          style={{
            fontSize: "14px",
            color: valueColor,
          }}
        >
          {rocket.country || "-"} •{" "}
          {rocket.first_flight ? rocket.first_flight : "-"}
        </div>
      </div>

      {/* Specs */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Specs
        </div>
        <div
          style={{
            fontSize: "14px",
            color: valueColor,
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span>
            <strong>Height:</strong>{" "}
            {heightMeters !== null ? `${heightMeters} m` : "-"}
          </span>
          <span>
            <strong>Diameter:</strong>{" "}
            {diameterMeters !== null ? `${diameterMeters} m` : "-"}
          </span>
          <span>
            <strong>Mass:</strong>{" "}
            {massKg !== null ? `${massKg.toLocaleString()} kg` : "-"}
          </span>
          <span>
            <strong>Stages:</strong>{" "}
            {typeof rocket.stages === "number" ? rocket.stages : "-"}
          </span>
          <span>
            <strong>Boosters:</strong>{" "}
            {typeof rocket.boosters === "number" ? rocket.boosters : "-"}
          </span>
        </div>
      </div>

      {/* Performance */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Performance
        </div>
        <div
          style={{
            fontSize: "14px",
            color: valueColor,
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span>
            <strong>Cost per launch:</strong> {costPerLaunch}
          </span>
          <span>
            <strong>Success rate:</strong> {successRate}
          </span>
        </div>
      </div>

      {/* Image */}
      {mainImage && (
        <div style={rowStyle}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "8px",
              color: labelColor,
            }}
          >
            Image
          </div>
          <img
            src={mainImage}
            alt={rocket.name}
            style={{
              width: "100%",
              borderRadius: "8px",
              display: "block",
            }}
          />
        </div>
      )}

      {/* Wikipedia link */}
      {rocket.wikipedia && (
        <div style={lastRowStyle}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "8px",
              color: labelColor,
            }}
          >
            More information
          </div>
          <a
            href={rocket.wikipedia}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "underline", color: linkColor }}
          >
            Wikipedia
          </a>
        </div>
      )}
    </section>
  );
};

export default RocketDetails;
