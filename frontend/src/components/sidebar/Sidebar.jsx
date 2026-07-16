import React from "react";
import { TEMPLATES } from "../../templates/templates";
import {
  MessageSquare,
  BarChart2,
  Settings,
  RotateCcw
} from "lucide-react";

export default function Sidebar({
  onTemplateSelect,
  onReset,
  toggleView,
  view
}) {
  return (
    <aside className="sidebar">

      {/* BRAND */}
      <div className="brand" style={{ marginBottom: 18 }}>
        AstraMind
      </div>

      {/* QUICK TEMPLATES */}
      <div>
        <div className="section-title">Quick Templates</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {TEMPLATES.map((t, i) => (
            <button
              key={i}
              className="template-btn"
              onClick={() => onTemplateSelect(t.text)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* FOOTER BUTTONS */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 10
        }}
      >
        {/* CHAT */}
        <button
          className={`btn secondary ${
            view === "chat" ? "active-nav-btn" : ""
          }`}
          onClick={() => toggleView("chat")}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 8 }}
        >
          <MessageSquare size={16} /> Chat
        </button>

        {/* ANALYTICS */}
        <button
          className={`btn secondary ${
            view === "analytics" ? "active-nav-btn" : ""
          }`}
          onClick={() => toggleView("analytics")}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 8 }}
        >
          <BarChart2 size={16} /> Analytics
        </button>

        {/* SETTINGS */}
        <button
          className={`btn secondary ${
            view === "settings" ? "active-nav-btn" : ""
          }`}
          onClick={() => toggleView("settings")}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 8 }}
        >
          <Settings size={16} /> Settings
        </button>

        {/* RESET */}
        <button
          className="btn secondary"
          onClick={onReset}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "var(--red)",
          }}
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
    </aside>
  );
}
