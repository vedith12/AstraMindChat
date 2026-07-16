import React, { useState, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";

import { BUILT_IN_AGENTS, mergeCustomAgents } from "../../agents/agents";
import { categorizePrompt } from "../../utils/categorizePrompt";
import { generateOfflineResponse } from "../../utils/offlineProcessor";
import { callLLMAPI } from "../../utils/llmService";
import useScrollToBottom from "../../hooks/useScrollToBottom";

export default function ChatWindow({
  apiKey,
  analytics,
  setAnalytics,
  config,
  setConfig,
  templateText,
  clearTemplate,
  customAgents,
  groqApiKey
}) {
  // Merge built-in + user-made agents
  const AGENT_MAP = mergeCustomAgents(customAgents);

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
    fetch("http://localhost:8000/api/history")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.log("History Load Error:", err));
  }, []);

  const pushMessage = (m) => setMessages((prev) => [...prev, m]);

  // ----------------------------------------------------
  // DETERMINE SELECTED AGENT
  // ----------------------------------------------------
  const getSelectedAgent = (text) => {
    // If user selected an agent manually (dropdown)
    if (config.selectedAgentId) {
      const match = Object.values(AGENT_MAP).find(
        (a) => a.id === config.selectedAgentId
      );
      if (match) return match;
    }

    // Otherwise auto-detect using categorizePrompt
    const autoKey = categorizePrompt(text);
    return AGENT_MAP[autoKey?.toUpperCase()] || AGENT_MAP["GENERAL"];
  };

  // ----------------------------------------------------
  // SEND MESSAGE
  // ----------------------------------------------------
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;
    const userMsg = {
      id: Date.now(),
      role: "user",
      text: userText,
      timestamp: new Date().toISOString(),
    };

    pushMessage(userMsg);
    setInput("");
    setIsLoading(true);

    const selectedAgent = getSelectedAgent(userText);

    // Save user message to DB
    await fetch("http://localhost:8000/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: "user",
        text: userText,
        agent: selectedAgent.name,
      }),
    });

    // Update analytics
    const updatedAnalytics = {
      ...analytics,
      totalPrompts: analytics.totalPrompts + 1,
      agentUsage: {
        ...analytics.agentUsage,
        [selectedAgent.id]:
          (analytics.agentUsage[selectedAgent.id] || 0) + 1,
      },
      modeUsage: {
        ...analytics.modeUsage,
        [config.mode]: analytics.modeUsage[config.mode] + 1,
      },
      providerUsage: {
        ...analytics.providerUsage,
        [config.provider || "Gemini"]: (analytics.providerUsage?.[config.provider || "Gemini"] || 0) + 1,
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
        responseText = generateOfflineResponse(userText, selectedAgent.id);
      } else {
        responseText = await callLLMAPI(
          userText,
          selectedAgent,
          config,
          { apiKey, groqApiKey }
        );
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
  // PROMPT GENERATOR (uses its own agent)
  // ----------------------------------------------------
  const handleGeneratePrompt = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    const selectedAgent = AGENT_MAP["PROMPT"];

    try {
      let generated = "";

      if (config.mode === "Offline") {
        generated = generateOfflineResponse(input, "prompt");
      } else {
        generated = await callLLMAPI(input, selectedAgent, config, { apiKey, groqApiKey });
      }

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
        id: Date.now() + 4,
        role: "system",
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
        config={config}
        setConfig={setConfig}
        AGENT_MAP={AGENT_MAP}
        groqApiKey={groqApiKey}
      />
    </div>
  );
}
