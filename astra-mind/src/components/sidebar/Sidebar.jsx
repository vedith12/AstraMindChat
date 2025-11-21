import React from "react";
import { TEMPLATES } from "../../templates/templates";

export default function Sidebar({ onExport, onReset, toggleView, view }) {
  return (
    <aside className="sidebar">
      <div className="brand">AstraMind</div>

      <div>
        <div className="section-title">Quick Templates</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {TEMPLATES.map((t, i) => (
            <button key={i} className="template-btn" onClick={() => navigator.clipboard?.writeText?.(t.text)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
        <button className="btn secondary" onClick={() => toggleView()}>
          {view === "chat" ? "Analytics" : "Chat"}
        </button>
        <button className="btn secondary" onClick={onReset}>Reset</button>
      </div>
    </aside>
  );
}
