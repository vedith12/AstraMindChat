import React from "react";

export default function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`msg-row ${isUser ? "user" : "ai"}`}>
      {!isUser && <div className="avatar" title={msg.agent?.name || "AI"}>{msg.agent?.name?.slice(0,1) ?? "A"}</div>}

      <div className={`bubble ${isUser ? "user" : "ai"}`}>
        {!isUser && (
          <div className="ai-meta">
            <strong style={{ color: "var(--accent)" }}>{msg.agent?.name ?? "Astra"}</strong>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{new Date(msg.timestamp).toLocaleTimeString()}</span>
          </div>
        )}
        <div>{msg.text}</div>
      </div>

      {isUser && <div className="avatar" style={{ background: "linear-gradient(135deg,#06b6d4,#3b82f6)" }}>U</div>}
    </div>
  );
}
