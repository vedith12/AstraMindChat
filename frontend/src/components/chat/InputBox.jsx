import React from "react";
import PromptReviewerPanel from "./PromptReviewerPanel";

export default function InputBox({
  input,
  setInput,
  onSend,
  onGenerate,
  isLoading,
  setConfig,
  config,
  AGENT_MAP,
  groqApiKey
}) {

  return (
    <div className="input-area">

      {/* ---------------------- Agent Selector ---------------------- */}
      <div style={{ display: "flex", flexDirection: "column", marginRight: 10 }}>
        <label
          style={{
            fontSize: 12,
            color: "var(--muted)",
            marginBottom: 4,
            marginLeft: 2
          }}
        >
          Agent
        </label>

        <select
          value={config.selectedAgentId || ""}
          onChange={(e) =>
            setConfig({
              ...config,
              selectedAgentId: e.target.value
            })
          }
          style={{
            padding: "8px 10px",
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.12)",
            background: "var(--panel)",
            color: "var(--muted)",
            minWidth: 130,
            outline: "none"
          }}
        >
          <option value="">Auto</option>

          {Object.values(AGENT_MAP).map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---------------------- Text Input ---------------------- */}
      <textarea
        className="textarea"
        placeholder="Message AstraMind..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
      />

      {/* ---------------------- Buttons ---------------------- */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <button
          className="btn"
          onClick={onGenerate}
          disabled={!input.trim() || isLoading}
        >
          Generate Prompt
        </button>

        <button
          className="btn"
          onClick={onSend}
          disabled={!input.trim() || isLoading}
        >
          Send
        </button>
      </div>

      {/* ---------------------- Prompt Reviewer Side Panel ---------------------- */}
      <PromptReviewerPanel
        draftPrompt={input}
        setDraftPrompt={setInput}
        groqApiKey={groqApiKey}
      />
    </div>
  );
}
