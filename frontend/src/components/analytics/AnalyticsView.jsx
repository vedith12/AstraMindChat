import React from "react";
import { BarChart3, Star, Activity } from "lucide-react";

export default function AnalyticsView({ analytics }) {
  const topAgent = Object.keys(analytics.agentUsage || {}).reduce(
    (a, b) => (analytics.agentUsage[a] > analytics.agentUsage[b] ? a : b),
    "general"
  );

  const total = analytics.totalPrompts || 0;

  const agents = analytics.agentUsage || {};

  // max for bar chart scale
  const maxVal = Math.max(...Object.values(agents), 1);

  const providers = analytics.providerUsage || {};
  const maxProviderVal = Math.max(...Object.values(providers), 1);
  const topProvider = Object.keys(providers).reduce(
    (a, b) => (providers[a] > providers[b] ? a : b),
    "Gemini"
  );

  return (
    <div style={{ padding: 32, maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
      <h2
        style={{
          fontSize: 26,
          fontWeight: 700,
          marginBottom: 24,
          color: "var(--accent)",
        }}
      >
          Analytics Dashboard
      </h2>

      {/* CARDS ROW */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        {/* Total Prompts */}
        <div className="card-analytic">
          <div className="card-icon">
            <BarChart3 size={22} />
          </div>
          <div className="card-label">Total Prompts</div>
          <div className="card-value">{total}</div>
        </div>

        {/* Top Agent */}
        <div className="card-analytic">
          <div className="card-icon">
            <Star size={22} />
          </div>
          <div className="card-label">Top Agent</div>
          <div className="card-value" style={{ textTransform: "capitalize" }}>
            {topAgent}
          </div>
        </div>

        {/* Online Mode Usage */}
        <div className="card-analytic">
          <div className="card-icon">
            <Activity size={22} />
          </div>
          <div className="card-label">Online Usage</div>
          <div className="card-value">
            {analytics.modeUsage?.Online || 0}
          </div>
        </div>

        {/* Top Provider */}
        <div className="card-analytic">
          <div className="card-icon">
            <Activity size={22} />
          </div>
          <div className="card-label">Top Provider</div>
          <div className="card-value">
            {topProvider}
          </div>
        </div>
      </div>

      {/* AGENT DISTRIBUTION SECTION */}
      <div
        style={{
          background: "var(--panel)",
          padding: 22,
          borderRadius: 14,
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>
          Agent Usage Distribution
        </h3>

        {Object.entries(agents).map(([key, val]) => {
          const percentage = (val / maxVal) * 100;

          return (
            <div key={key} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                <span style={{ textTransform: "capitalize" }}>{key}</span>
                <span>{val}</span>
              </div>

              <div
                style={{
                  height: 10,
                  background: "rgba(0,0,0,0.1)",
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${percentage}%`,
                    background: "var(--accent)",
                    height: "100%",
                    borderRadius: 6,
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* PROVIDER DISTRIBUTION SECTION */}
      <div
        style={{
          background: "var(--panel)",
          padding: 22,
          borderRadius: 14,
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
          marginTop: 24,
        }}
      >
        <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>
          Provider Usage Distribution
        </h3>

        {Object.entries(providers).map(([key, val]) => {
          const percentage = (val / maxProviderVal) * 100;

          return (
            <div key={key} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                <span style={{ textTransform: "capitalize" }}>{key}</span>
                <span>{val}</span>
              </div>

              <div
                style={{
                  height: 10,
                  background: "rgba(0,0,0,0.1)",
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${percentage}%`,
                    background: "var(--accent)",
                    height: "100%",
                    borderRadius: 6,
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
