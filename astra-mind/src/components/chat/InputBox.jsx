import React from "react";

export default function InputBox({ input, setInput, onSend, onGenerate, isLoading, setConfig, config }) {
  return (
    <div className="input-area">
      <textarea
        className="textarea"
        placeholder="Message AstraMind..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); } }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <button className="btn" onClick={onGenerate} disabled={!input.trim() || isLoading}>Generate Prompt</button>
        <button className="btn" onClick={onSend} disabled={!input.trim() || isLoading}>Send</button>
      </div>
    </div>
  );
}
