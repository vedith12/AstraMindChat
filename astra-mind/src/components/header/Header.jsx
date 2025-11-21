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

        {/* API Key Field */}
        <div style={{ position: "relative" }}>
          <input
            type={showKey ? "text" : "password"}
            placeholder="Gemini API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            style={{
              padding: "8px 36px 8px 10px",
              borderRadius: 8,
              border: "1px solid rgba(0,0,0,0.06)",
              width: 220,
            }}
          />

          {/* Show/Hide Key Toggle */}
          <span
            onClick={() => setShowKey(!showKey)}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 12,
              opacity: 0.7,
              cursor: "pointer"
            }}
          >
            {showKey ? "Hide" : "Show"}
          </span>
        </div>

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
