import React, { useState, useEffect } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Header from "./components/header/Header";
import ChatWindow from "./components/chat/ChatWindow";
import AnalyticsView from "./components/analytics/AnalyticsView";
import Settings from "./components/settings/Settings";

import useLocalStorage from "./hooks/useLocalStorage";
import { exportMessages } from "./utils/exportUtils";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [view, setView] = useState("chat"); // chat | analytics | settings
  const [darkMode, setDarkMode] = useLocalStorage("astra_dark", true);
  const [apiKey, setApiKey] = useLocalStorage("astra_api_key", "");
  const [groqApiKey, setGroqApiKey] = useLocalStorage("astra_groq_api_key", "");

  // Analytics
  const [analytics, setAnalytics] = useLocalStorage("astra_analytics", {
    totalPrompts: 0,
    agentUsage: {
      general: 0,
      code: 0,
      writer: 0,
      math: 0,
      planner: 0,
      prompt: 0,
    },
    modeUsage: { Online: 0, Offline: 0 },
    providerUsage: { Gemini: 0, Groq: 0 },
  });

  // Global Chat Config (Tone, Style, Mode, Selected Agent, LLM Provider)
  const [config, setConfig] = useState({
    tone: "Friendly",
    style: "Medium",
    mode: "Online",
    provider: "Gemini", // Gemini or Groq
    selectedAgentId: "" // <-- IMPORTANT FOR MANUAL AGENT PICKING
  });

  // Template text buffer
  const [templateText, setTemplateText] = useState("");

  // Custom agents from backend
  const [customAgents, setCustomAgents] = useState([]);

  // Load Custom Agents From Backend
  useEffect(() => {
    async function loadAgents() {
      try {
        const res = await fetch("http://localhost:8000/api/agents");
        const data = await res.json();
        setCustomAgents(data);
      } catch (err) {
        console.log("Custom Agent Load Error:", err);
      }
    }
    loadAgents();
  }, []);

  // Dark Mode Toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", !!darkMode);
  }, [darkMode]);

  // Reset entire UI + backend
  const handleReset = async () => {
    try {
      await fetch("http://localhost:8000/api/reset", { method: "DELETE" });
    } catch (e) {
      console.log("Reset endpoint error:", e);
    }

    // Clear frontend data
    localStorage.removeItem("astra_analytics");
    localStorage.removeItem("astra_api_key");
    localStorage.removeItem("astra_groq_api_key");

    window.location.reload();
  };

  return (
    <div className="app">
      {isSidebarOpen && (
        <Sidebar
          onTemplateSelect={setTemplateText}
          onExport={(format, msgs) => exportMessages(msgs, format)}
          onReset={handleReset}
          toggleView={(v) => setView(v)}
          view={view}
        />
      )}

      <div className="main-column">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          apiKey={apiKey}
          setApiKey={setApiKey}
          setView={setView}
        />

        <main className="content-area">

          {/* CHAT VIEW */}
          {view === "chat" && (
            <ChatWindow
              apiKey={apiKey}
              groqApiKey={groqApiKey}
              analytics={analytics}
              setAnalytics={setAnalytics}
              config={config}
              setConfig={setConfig}
              templateText={templateText}
              clearTemplate={() => setTemplateText("")}
              customAgents={customAgents}   // <-- IMPORTANT
            />
          )}

          {/* ANALYTICS VIEW */}
          {view === "analytics" && <AnalyticsView analytics={analytics} />}

          {/* SETTINGS VIEW */}
          {view === "settings" && (
            <Settings
              config={config}
              setConfig={setConfig}
              apiKey={apiKey}
              setApiKey={setApiKey}
              groqApiKey={groqApiKey}
              setGroqApiKey={setGroqApiKey}
              customAgents={customAgents}
              setCustomAgents={setCustomAgents}
            />
          )}
        </main>
      </div>
    </div>
  );
}
