import React from "react";
import { TEMPLATES } from "../../templates/templates";

export default function Sidebar({ onTemplateSelect, onExport, onReset, toggleView, view }) {
  return (
    <aside className="sidebar">
      
      <div className="brand">AstraMind</div>

      {/* TEMPLATE SECTION */}
      <div>
        <div className="section-title">Quick Templates</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {TEMPLATES.map((t, i) => (
            <button
              key={i}
              className="template-btn"
              onClick={() => onTemplateSelect(t.text)} // Insert text into textbox
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* FOOTER BUTTONS */}
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>

        {/* CHAT BUTTON */}
        <button
          className={`btn secondary`}
          onClick={() => toggleView("chat")}
          style={{ width: "100%" }}
        >
          Chat
        </button>

        {/* ANALYTICS BUTTON */}
        <button
          className="btn secondary"
          onClick={() => toggleView("analytics")}
          style={{ width: "100%" }}
        >
          Analytics
        </button>

        {/* SETTINGS BUTTON (THIS WAS MISSING) */}
        <button
          className="btn secondary"
          onClick={() => toggleView("settings")}
          style={{ width: "100%" }}
        >
          Settings
        </button>

        {/* RESET BUTTON */}
        <button
          className="btn secondary"
          onClick={onReset}
          style={{ width: "100%" }}
        >
          Reset
        </button>

      </div>
    </aside>
  );
}
