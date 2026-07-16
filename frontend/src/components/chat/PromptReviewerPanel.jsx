import React, { useState, useEffect } from "react";
import { callPromptReviewer } from "../../utils/llmService";

export default function PromptReviewerPanel({
  draftPrompt,
  setDraftPrompt,
  groqApiKey
}) {
  const [suggestion, setSuggestion] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);

  useEffect(() => {
    // We only review if there is a decent amount of text and API key is present
    if (!groqApiKey || draftPrompt.trim().length < 10) {
      setSuggestion("");
      return;
    }

    const timer = setTimeout(async () => {
      setIsReviewing(true);
      const res = await callPromptReviewer(draftPrompt, groqApiKey);
      if (res && !res.includes("Error")) {
        setSuggestion(res);
      } else {
        setSuggestion("");
      }
      setIsReviewing(false);
    }, 1200); // 1.2s debounce

    return () => clearTimeout(timer);
  }, [draftPrompt, groqApiKey]);

  const hasContent = suggestion || isReviewing;

  return (
    <div className={`reviewer-panel ${!hasContent ? "hidden" : ""}`}>
      {hasContent && (
        <>
          <div className="reviewer-title">
            <span role="img" aria-label="sparkles">✨</span> Prompt Reviewer (Groq)
          </div>
          
          {isReviewing ? (
            <div style={{ fontSize: 13, color: "var(--muted)", fontStyle: "italic" }}>
              Analyzing your prompt...
            </div>
          ) : (
            <>
              <div className="reviewer-suggestion">
                {suggestion}
              </div>
              <button
                className="reviewer-btn"
                onClick={() => {
                  setDraftPrompt(suggestion);
                  setSuggestion("");
                }}
              >
                Use Suggestion
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}
