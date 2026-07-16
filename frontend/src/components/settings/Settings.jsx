import React, { useState, useEffect } from "react";

export default function Settings({ config, setConfig, apiKey, setApiKey, groqApiKey, setGroqApiKey }) {
  const [newAgent, setNewAgent] = useState({
    name: "",
    systemPrompt: "",
    color: "#4A90E2",
    icon: "🤖"
  });

  const [existingAgents, setExistingAgents] = useState([]);

  // -----------------------------------------
  // Load custom agents on mount
  // -----------------------------------------
  useEffect(() => {
    fetch("http://localhost:8000/api/agents")
      .then((res) => res.json())
      .then((data) => setExistingAgents(data));
  }, []);

  // -----------------------------------------
  // Create Agent
  // -----------------------------------------
  const createAgent = async () => {
    if (!newAgent.name.trim() || !newAgent.systemPrompt.trim()) {
      alert("Agent Name & System Prompt are required.");
      return;
    }

    await fetch("http://localhost:8000/api/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAgent)
    });

    // Refresh
    const updated = await fetch("http://localhost:8000/api/agents").then((r) =>
      r.json()
    );
    setExistingAgents(updated);

    setNewAgent({
      name: "",
      systemPrompt: "",
      color: "#4A90E2",
      icon: "🤖"
    });
  };

  // -----------------------------------------
  // Delete Agent
  // -----------------------------------------
  const deleteAgent = async (id) => {
    if (!confirm("Delete this agent?")) return;

    await fetch(`http://localhost:8000/api/agents/${id}`, {
      method: "DELETE"
    });

    const updated = await fetch("http://localhost:8000/api/agents").then((r) =>
      r.json()
    );
    setExistingAgents(updated);
  };

  // -----------------------------------------
  // UI
  // -----------------------------------------
  return (
    <div
      className="settings-wrap"
      style={{
        padding: 28,
        height: "100%",
        overflowY: "auto"
      }}
    >
      <h2 className="settings-title" style={{ marginBottom: 20 }}>
        Settings
      </h2>

      {/* ---------------- TONE ---------------- */}
      <div className="settings-card">
        <label className="settings-label">Tone</label>
        <select
          value={config.tone}
          onChange={(e) => setConfig({ ...config, tone: e.target.value })}
          className="settings-input"
        >
          <option>Friendly</option>
          <option>Formal</option>
          <option>Casual</option>
          <option>Creative</option>
          <option>Technical</option>
        </select>
      </div>

      {/* ---------------- STYLE ---------------- */}
      <div className="settings-card">
        <label className="settings-label">Response Style</label>
        <select
          value={config.style}
          onChange={(e) => setConfig({ ...config, style: e.target.value })}
          className="settings-input"
        >
          <option>Short</option>
          <option>Medium</option>
          <option>Long</option>
          <option>Detailed</option>
        </select>
      </div>

      {/* ---------------- MODE ---------------- */}
      <div className="settings-card">
        <label className="settings-label">Model Mode</label>
        <select
          value={config.mode}
          onChange={(e) => setConfig({ ...config, mode: e.target.value })}
          className="settings-input"
        >
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
      </div>

      {/* ---------------- PROVIDER ---------------- */}
      <div className="settings-card">
        <label className="settings-label">LLM Provider</label>
        <select
          value={config.provider || "Gemini"}
          onChange={(e) => setConfig({ ...config, provider: e.target.value })}
          className="settings-input"
        >
          <option value="Gemini">Gemini (Default)</option>
          <option value="Groq">Groq (Llama 3)</option>
        </select>
      </div>

      {/* ---------------- API KEYS ---------------- */}
      <div className="settings-card">
        <label className="settings-label">Gemini API Key</label>
        <input
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Enter Gemini API Key"
          className="settings-input"
          style={{ marginBottom: "1rem" }}
        />
        
        <label className="settings-label">Groq API Key (Fast Prompt Reviewer)</label>
        <input
          value={groqApiKey}
          onChange={(e) => setGroqApiKey(e.target.value)}
          placeholder="Enter Groq API Key"
          className="settings-input"
        />
      </div>

      {/* ------------------------------------------------ */}
      {/*          CUSTOM AGENT CREATOR                    */}
      {/* ------------------------------------------------ */}
      <h3 className="settings-subtitle" style={{ marginTop: 20 }}>
        Create Custom Agent
      </h3>

      <div className="settings-card">
        <input
          className="settings-input"
          placeholder="Agent Name"
          value={newAgent.name}
          onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
        />

        <textarea
          className="settings-input"
          placeholder="System Prompt (AI behavior rules)"
          value={newAgent.systemPrompt}
          onChange={(e) =>
            setNewAgent({ ...newAgent, systemPrompt: e.target.value })
          }
          style={{ height: 80, resize: "vertical" }}
        />

        <label style={{ marginBottom: 6 }}>Color</label>
        <input
          type="color"
          value={newAgent.color}
          onChange={(e) => setNewAgent({ ...newAgent, color: e.target.value })}
          className="settings-input"
          style={{ padding: 4 }}
        />

        <label style={{ marginBottom: 6 }}>Icon (emoji)</label>
        <input
          className="settings-input"
          placeholder="🤖"
          value={newAgent.icon}
          onChange={(e) => setNewAgent({ ...newAgent, icon: e.target.value })}
        />

        <button className="settings-btn" onClick={createAgent}>
          Create Agent
        </button>
      </div>

      {/* ------------------------------------------------ */}
      {/*           LIST OF CUSTOM AGENTS                  */}
      {/* ------------------------------------------------ */}
      <h3 className="settings-subtitle" style={{ marginTop: 20 }}>
        Your Custom Agents
      </h3>

      {existingAgents.length === 0 && (
        <p style={{ opacity: 0.6 }}>No custom agents created yet.</p>
      )}

      {existingAgents.map((a) => (
        <div key={a.id} className="settings-card">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 24 }}>{a.icon}</span>
            <div>
              <div style={{ fontWeight: 600 }}>{a.name}</div>
              <div style={{ fontSize: 12, opacity: 0.6 }}>
                Color: {a.color}
              </div>
            </div>
          </div>

          <button
            className="settings-btn"
            onClick={() => deleteAgent(a.id)}
            style={{
              background: "#ff4d4f",
              marginTop: 12
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
