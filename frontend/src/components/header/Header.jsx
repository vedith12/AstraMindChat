import React, { useState } from "react";
import { Sun, Moon, Settings, BarChart2, MessageSquare } from "lucide-react";

export default function Header({
  darkMode,
  setDarkMode,
  apiKey,
  setApiKey,
  setView
}) {
  const [showKey, setShowKey] = useState(false);

  return (
    <header className="header">
      {/* ---------------------------------------- */}
      {/* LEFT SIDE: Brand + Navigation */}
      {/* ---------------------------------------- */}
      <div className="left" style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ fontWeight: 700, fontSize: 18 }}>AstraMind</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          Multi-agent assistant
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: "flex", gap: 8, marginLeft: 20 }}>
          <button
            className="btn secondary"
            onClick={() => setView("chat")}
            style={{ padding: "6px 10px", fontSize: 13 }}
          >
            <MessageSquare size={14} /> Chat
          </button>

          <button
            className="btn secondary"
            onClick={() => setView("analytics")}
            style={{ padding: "6px 10px", fontSize: 13 }}
          >
            <BarChart2 size={14} /> Analytics
          </button>

          <button
            className="btn secondary"
            onClick={() => setView("settings")}
            style={{ padding: "6px 10px", fontSize: 13 }}
          >
            <Settings size={14} /> Settings
          </button>
        </div>
      </div>

      {/* ---------------------------------------- */}
      {/* RIGHT SIDE: API Key + Theme Toggle */}
      {/* ---------------------------------------- */}
      <div className="right" style={{ display: "flex", alignItems: "center", gap: 10 }}>

        {/* API Key removed from header - managed in settings */}

        {/* Theme Toggle */}
        <button
          className="btn secondary"
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            gap: 6
          }}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}
