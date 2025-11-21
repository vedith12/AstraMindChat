import React, { useState, useEffect } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Header from "./components/header/Header";
import ChatWindow from "./components/chat/ChatWindow";
import AnalyticsView from "./components/analytics/AnalyticsView";
import useLocalStorage from "./hooks/useLocalStorage";
import { exportMessages } from "./utils/exportUtils";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [view, setView] = useState("chat");
  const [darkMode, setDarkMode] = useLocalStorage("astra_dark", true);
  const [apiKey, setApiKey] = useLocalStorage("astra_api_key", "");
  const [analytics, setAnalytics] = useLocalStorage("astra_analytics", {
    totalPrompts: 0,
    agentUsage: { general: 0, code: 0, writer: 0, math: 0, planner: 0, prompt: 0 },
    modeUsage: { Online: 0, Offline: 0 }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", !!darkMode);
  }, [darkMode]);

  const handleExport = (messages, format = "txt") => exportMessages(messages, format);

  const handleReset = () => {
    localStorage.removeItem("astra_analytics");
    localStorage.removeItem("astra_api_key");
    window.location.reload();
  };

  return (
    <div className="app">
      {isSidebarOpen && (
        <Sidebar
          onExport={(format, msgs) => handleExport(msgs, format)}
          onReset={handleReset}
          toggleView={() => setView(view === "chat" ? "analytics" : "chat")}
          view={view}
        />
      )}

      <div className="main-column">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          apiKey={apiKey}
          setApiKey={setApiKey}
          view={view}
        />

        <main className="content-area">
          {view === "chat" ? (
            <ChatWindow apiKey={apiKey} setApiKey={setApiKey} analytics={analytics} setAnalytics={setAnalytics} />
          ) : (
            <AnalyticsView analytics={analytics} />
          )}
        </main>
      </div>
    </div>
  );
}
