import React from "react";

export default function Header({ darkMode, setDarkMode, apiKey, setApiKey }) {
  return (
    <header className="header">
      <div className="left">
        <div style={{ fontWeight: 700 }}>AstraMind</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>Multi-agent assistant</div>
      </div>

      <div className="right">
        <input
          type="password"
          placeholder="Gemini API Key"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          style={{ padding: "8px", borderRadius: 8, border: "1px solid rgba(0,0,0,0.06)" }}
        />
        <button className="btn secondary" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "Light" : "Dark"}</button>
      </div>
    </header>
  );
}
