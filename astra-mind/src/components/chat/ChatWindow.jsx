import React, { useState, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";
import { AGENTS } from "../../agents/agents.jsx";
import { categorizePrompt } from "../../utils/categorizePrompt";
import { generateOfflineResponse } from "../../utils/offlineProcessor";
import { callGeminiAPI } from "../../utils/callGeminiAPI";
import useScrollToBottom from "../../hooks/useScrollToBottom";

export default function ChatWindow({
  apiKey,
  analytics,
  setAnalytics,
  config,
  setConfig,
  templateText,
  clearTemplate
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const bottomRef = useScrollToBottom(messages);

  // ----------------------------------------------------
  // Load Template Text into Input
  // ----------------------------------------------------
  useEffect(() => {
    if (templateText) {
      setInput(templateText);
      clearTemplate();
    }
  }, [templateText]);

  // ----------------------------------------------------
  // Load Chat History from Backend
  // ----------------------------------------------------
  useEffect(() => {
    async function loadHistory() {
      try {
        const res = await fetch("http://localhost:8000/api/history");
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.log("History Load Error:", err);
      }
    }
    loadHistory();
  }, []);

  const pushMessage = (m) => setMessages((prev) => [...prev, m]);

  // ----------------------------------------------------
  // SEND MESSAGE
  // ----------------------------------------------------
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      text: input,
      timestamp: new Date().toISOString(),
    };

    pushMessage(userMsg);

    // Save input before clearing
    const sentText = input;
    setInput("");
    setIsLoading(true);

    const agentKey = categorizePrompt(sentText);
    const selectedAgent = AGENTS[agentKey?.toUpperCase()] || AGENTS.GENERAL;

    // Save user message to DB
    await fetch("http://localhost:8000/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: "user",
        text: sentText,
        agent: selectedAgent.name,
      }),
    });

    // ANALYTICS UPDATE
    const updatedAnalytics = {
      ...analytics,
      totalPrompts: analytics.totalPrompts + 1,
      agentUsage: {
        ...analytics.agentUsage,
        [selectedAgent.id]: (analytics.agentUsage[selectedAgent.id] || 0) + 1,
      },
      modeUsage: {
        ...analytics.modeUsage,
        [config.mode]: analytics.modeUsage[config.mode] + 1,
      },
    };

    setAnalytics(updatedAnalytics);

    await fetch("http://localhost:8000/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedAnalytics),
    });

    // AI RESPONSE
    try {
      let responseText = "";

      if (config.mode === "Offline") {
        responseText = generateOfflineResponse(sentText, agentKey);
      } else {
        if (!apiKey) {
          responseText = "⚠️ API Key missing.";
        } else {
          responseText = await callGeminiAPI(
            sentText,
            selectedAgent,
            config,
            apiKey
          );
        }
      }

      const aiMsg = {
        id: Date.now() + 1,
        role: "ai",
        text: responseText,
        agent: selectedAgent,
        timestamp: new Date().toISOString(),
      };

      pushMessage(aiMsg);

      // Save AI message to DB
      await fetch("http://localhost:8000/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "ai",
          text: responseText,
          agent: selectedAgent.name,
        }),
      });
    } catch (e) {
      pushMessage({
        id: Date.now() + 2,
        role: "system",
        text: `Error: ${e.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ----------------------------------------------------
  // PROMPT GENERATOR
  // ----------------------------------------------------
  const handleGeneratePrompt = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    const selectedAgent = AGENTS.PROMPT;

    try {
      let generated = "";

      if (config.mode === "Offline") {
        generated = generateOfflineResponse(input, "prompt");
      } else if (!apiKey) {
        generated = "⚠️ Add API key or switch to Offline Mode.";
      } else {
        generated = await callGeminiAPI(
          input,
          selectedAgent,
          config,
          apiKey
        );
      }

      // Show generated prompt as AI message
      pushMessage({
        id: Date.now() + 3,
        role: "ai",
        text: generated,
        agent: selectedAgent,
        timestamp: new Date().toISOString(),
      });

      // Save to backend
      await fetch("http://localhost:8000/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "ai",
          text: generated,
          agent: selectedAgent.name,
        }),
      });

      // Analytics update
      const updatedAnalytics = {
        ...analytics,
        totalPrompts: analytics.totalPrompts + 1,
        agentUsage: {
          ...analytics.agentUsage,
          prompt: (analytics.agentUsage.prompt || 0) + 1,
        },
      };

      setAnalytics(updatedAnalytics);

      await fetch("http://localhost:8000/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedAnalytics),
      });
    } catch (e) {
      pushMessage({
        role: "system",
        id: Date.now() + 4,
        text: "Prompt generation error: " + e.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-wrap">
      <div className="msg-list">
        {messages.map((m) => (
          <MessageBubble key={m.id} msg={m} />
        ))}
        <div ref={bottomRef} />
      </div>

      <InputBox
        input={input}
        setInput={setInput}
        onSend={sendMessage}
        onGenerate={handleGeneratePrompt}
        isLoading={isLoading}
        setConfig={setConfig}
        config={config}
      />
    </div>
  );
}
