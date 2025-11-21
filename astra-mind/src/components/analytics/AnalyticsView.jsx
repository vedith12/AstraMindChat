import React, { useEffect } from "react";

export default function AnalyticsView({ analytics, setAnalytics }) {

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await fetch("http://localhost:8000/api/analytics");
        const data = await res.json();
        if (data) setAnalytics(data);
      } catch (err) {
        console.log("Analytics Load Error:", err);
      }
    }
    loadAnalytics();
  }, []);

  const topAgent = Object.keys(analytics.agentUsage || {}).reduce(
    (a, b) => (analytics.agentUsage[a] > analytics.agentUsage[b] ? a : b),
    "general"
  );

  return (
    <div style={{ padding: 28 }}>
      <h2 style={{ fontSize: 22, marginBottom: 12 }}>Dashboard</h2>

      <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
        <div
          style={{
            padding: 16,
            background: "var(--panel)",
            borderRadius: 12,
            minWidth: 160,
          }}
        >
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            Total Prompts
          </div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>
            {analytics.totalPrompts}
          </div>
        </div>

        <div
          style={{
            padding: 16,
            background: "var(--panel)",
            borderRadius: 12,
            minWidth: 160,
          }}
        >
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Top Agent</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{topAgent}</div>
        </div>
      </div>

      <div
        style={{
          background: "var(--panel)",
          padding: 16,
          borderRadius: 12,
        }}
      >
        <h3 style={{ marginBottom: 8 }}>Agent Usage</h3>

        {Object.entries(analytics.agentUsage || {}).map(([k, v]) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            <div style={{ textTransform: "capitalize" }}>{k}</div>
            <div>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
