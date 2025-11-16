// ============================================================================
// LaunchDetails – detailed info panel for a launch (flight, rocket, region...)
// ============================================================================

import { Launch } from "../types/launch";

interface LaunchDetailsProps {
  launch: Launch;
  isDark: boolean;
}

const LaunchDetails: React.FC<LaunchDetailsProps> = ({ launch, isDark }) => {
  // basic extracted launch info
  const rocketName = launch.rocket?.name ?? "Unknown rocket";
  const rocketImage = launch.rocket?.flickr_images?.[0];
  const detailsText =
    launch.details ?? "No mission details available for this launch.";
  const region = launch.launchpad?.region ?? "Unknown region";

  // media links
  const { article, webcast, wikipedia } = launch.links || {};

  // theme colors
  const panelBg = isDark ? "#292929" : "#F5F5F5";
  const borderColor = isDark ? "#3C3C3C" : "#E5E5E5";
  const labelColor = isDark ? "#E5E5E5" : "#6B7280";
  const valueColor = isDark ? "#F9FAFB" : "#111827";
  const linkColor = isDark ? "#93C5FD" : "#2563EB";

  // row styles
  const rowStyle = {
    padding: "12px 16px",
    borderBottom: `1px solid ${borderColor}`,
  };

  const lastRowStyle = {
    padding: "12px 16px",
  };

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
      {/* Flight number */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Flight number
        </div>
        <div style={{ fontSize: "14px", color: valueColor }}>
          {launch.flight_number ?? "-"}
        </div>
      </div>

      {/* Rocket name */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Rocket name
        </div>
        <div style={{ fontSize: "14px", color: valueColor }}>{rocketName}</div>
      </div>

      {/* Mission details */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Mission details
        </div>
        <div style={{ fontSize: "14px", color: valueColor }}>{detailsText}</div>
      </div>

      {/* Region */}
      <div style={rowStyle}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            marginBottom: "4px",
            color: labelColor,
          }}
        >
          Region
        </div>
        <div style={{ fontSize: "14px", color: valueColor }}>{region}</div>
      </div>

      {/* Rocket image */}
      {rocketImage && (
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
            src={rocketImage}
            alt={rocketName}
            style={{
              width: "100%",
              borderRadius: "8px",
              display: "block",
            }}
          />
        </div>
      )}

      {/* Media links */}
      {(article || webcast || wikipedia) && (
        <div style={lastRowStyle}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 600,
              marginBottom: "8px",
              color: labelColor,
            }}
          >
            Links to media
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              fontSize: "14px",
            }}
          >
            {webcast && (
              <a
                href={webcast}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "underline", color: linkColor }}
              >
                Youtube webcast
              </a>
            )}

            {article && (
              <a
                href={article}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "underline", color: linkColor }}
              >
                Article
              </a>
            )}

            {wikipedia && (
              <a
                href={wikipedia}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "underline", color: linkColor }}
              >
                Wikipedia
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default LaunchDetails;
