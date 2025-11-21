import React from "react";

export default function Settings({ config, setConfig, apiKey, setApiKey }) {
  return (
    <div style={{ padding: 28 }}>
      <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>
        Settings
      </h2>

      {/* Tone Selector */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 14, fontWeight: 500 }}>Tone</label>
        <select
          value={config.tone}
          onChange={(e) => setConfig({ ...config, tone: e.target.value })}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.1)",
            marginTop: 6
          }}
        >
          <option>Friendly</option>
          <option>Formal</option>
          <option>Casual</option>
          <option>Creative</option>
          <option>Technical</option>
        </select>
      </div>

      {/* Style Selector */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 14, fontWeight: 500 }}>Response Style</label>
        <select
          value={config.style}
          onChange={(e) => setConfig({ ...config, style: e.target.value })}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.1)",
            marginTop: 6
          }}
        >
          <option>Short</option>
          <option>Medium</option>
          <option>Long</option>
          <option>Detailed</option>
        </select>
      </div>

      {/* Online/Offline Mode */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 14, fontWeight: 500 }}>Model Mode</label>
        <select
          value={config.mode}
          onChange={(e) => setConfig({ ...config, mode: e.target.value })}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.1)",
            marginTop: 6
          }}
        >
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
      </div>

      {/* API Key */}
      <div>
        <label style={{ fontSize: 14, fontWeight: 500 }}>Gemini API Key</label>
        <input
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Enter API Key"
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.1)",
            marginTop: 6
          }}
        />
      </div>
    </div>
  );
}
