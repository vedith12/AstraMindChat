import React from "react";

export default function PromptGenerator({ onGenerate, disabled }) {
  return (
    <button className="btn" onClick={onGenerate} disabled={disabled}>
      Generate Prompt
    </button>
  );
}
