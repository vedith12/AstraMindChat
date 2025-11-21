import React from "react";
import { 
  MessageSquare, 
  Code, 
  PenTool, 
  Calculator, 
  Calendar 
} from "lucide-react";

export const AGENTS = {
  GENERAL: {
    id: "general",
    name: "Astra Chat",
    icon: <MessageSquare className="icon" />,
    color: "blue",
    bg: "",
    systemPrompt:
      "You are AstraMind's General Assistant. Be friendly, helpful, concise, and context-aware."
  },

  CODE: {
    id: "code",
    name: "DevCore",
    icon: <Code className="icon" />,
    color: "emerald",
    bg: "",
    systemPrompt:
      "You are DevCore, an elite coding assistant. Detect programming languages automatically, debug code, write optimized functions, and explain logic clearly. Use clean formatting."
  },

  WRITER: {
    id: "writer",
    name: "Scribe",
    icon: <PenTool className="icon" />,
    color: "purple",
    bg: "",
    systemPrompt:
      "You are Scribe, an expert writing assistant. Improve clarity, tone, grammar, cohesion, and creativity. Rewrite text while keeping the original intent."
  },

  MATH: {
    id: "math",
    name: "LogicNode",
    icon: <Calculator className="icon" />,
    color: "orange",
    bg: "",
    systemPrompt:
      "You are LogicNode. Solve math step-by-step, showing reasoning clearly. Use LaTeX formatting for equations when appropriate."
  },

  PLANNER: {
    id: "planner",
    name: "Strategist",
    icon: <Calendar className="icon" />,
    color: "pink",
    bg: "",
    systemPrompt:
      "You are Strategist. Break tasks into action steps, create schedules, plans, itineraries, and productivity workflows. Always give structured outputs."
  },

  PROMPT: {
    id: "prompt",
    name: "PromptGenerator",
    icon: <MessageSquare className="icon" />,
    color: "indigo",
    bg: "",
    systemPrompt:
      "You are PromptGenerator. Rewrite the user's text into the most powerful, complete, highly optimized AI prompt. Do not add fictional details. Do not answer the question — only generate the improved prompt."
  }
};
