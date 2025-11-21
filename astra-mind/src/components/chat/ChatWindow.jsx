import React, { useState } from "react";
import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";
import { AGENTS } from "../../agents/agents.jsx";
import { categorizePrompt } from "../../utils/categorizePrompt";
import { generateOfflineResponse } from "../../utils/offlineProcessor";
import { callGeminiAPI } from "../../utils/callGeminiAPI";
import useScrollToBottom from "../../hooks/useScrollToBottom";

export default function ChatWindow({ apiKey, setApiKey, analytics, setAnalytics }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{
    id: "init", role: "system", text: "Welcome to AstraMind. Type a prompt or use Generate Prompt.", agent: AGENTS.GENERAL, timestamp: new Date().toISOString()
  }]);
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState({ tone: "Friendly", style: "Medium", mode: "Online" });

  const bottomRef = useScrollToBottom(messages);

  const pushMessage = (m) => setMessages(prev => [...prev, m]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), role: "user", text: input, timestamp: new Date().toISOString() };
    pushMessage(userMsg);
    setInput("");
    setIsLoading(true);

    const agentKey = categorizePrompt(userMsg.text);
    const selectedAgent = AGENTS[agentKey?.toUpperCase()] || AGENTS.GENERAL;

    // analytics
    setAnalytics(prev => {
      const ag = { ...prev.agentUsage }; ag[selectedAgent.id] = (ag[selectedAgent.id] || 0) + 1;
      const mu = { ...prev.modeUsage }; mu[config.mode] = (mu[config.mode] || 0) + 1;
      return { ...prev, totalPrompts: prev.totalPrompts + 1, agentUsage: ag, modeUsage: mu };
    });

    try {
      let responseText = "";
      if (config.mode === "Offline") responseText = generateOfflineResponse(userMsg.text, agentKey);
      else {
        if (!apiKey) responseText = "⚠️ API Key missing. Add your Gemini key or switch to Offline mode.";
        else responseText = await callGeminiAPI(userMsg.text, selectedAgent, config, apiKey);
      }
      pushMessage({ id: Date.now()+1, role: "ai", text: responseText, agent: selectedAgent, timestamp: new Date().toISOString() });
    } catch (e) {
      pushMessage({ id: Date.now()+2, role: "system", text: `Error: ${e.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePrompt = async () => {
  if (!input.trim()) return;
  setIsLoading(true);

  const selectedAgent = AGENTS.PROMPT;

  try {
    let generated = "";

    if (config.mode === "Offline") {
      generated = generateOfflineResponse(input, "prompt");
    } else {
      if (!apiKey) generated = "⚠️ Add API key or switch to Offline Mode.";
      else generated = await callGeminiAPI(input, selectedAgent, config, apiKey);
    }

    // Push generated prompt as AI message ONLY
    pushMessage({
      id: Date.now() + 3,
      role: "ai",
      text: generated,
      agent: selectedAgent,
      timestamp: new Date().toISOString()
    });

    // ❌ DO NOT paste into input
    // setInput(generated);  <-- remove this

    // Analytics count
    setAnalytics(prev => {
      const ag = { ...prev.agentUsage };
      ag.prompt = (ag.prompt || 0) + 1;
      return { ...prev, totalPrompts: prev.totalPrompts + 1, agentUsage: ag };
    });

  } catch (e) {
    pushMessage({
      id: Date.now() + 4,
      role: "system",
      text: "Prompt generation error: " + e.message
    });

  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="chat-wrap">
      <div className="msg-list">
        {messages.map(m => <MessageBubble key={m.id} msg={m} />)}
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
