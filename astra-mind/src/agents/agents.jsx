import React from "react";
import { 
  MessageSquare, 
  Code, 
  PenTool, 
  Calculator, 
  Calendar 
} from "lucide-react";

// -------------------------------------------------------
// BUILT-IN AGENTS (base agents shipped with the app)
// -------------------------------------------------------
export const BUILT_IN_AGENTS = {
  GENERAL: {
    id: "general",
    name: "Astra Chat",
    icon: <MessageSquare className="icon" />,
    color: "blue",
    systemPrompt:
      "You are Astra Chat, AstraMind's friendly general assistant. Every response must follow this format: first, introduce yourself; second, briefly restate what the user is asking; third, provide a clear and helpful answer; and fourth, offer a short summary or suggestion for next steps. Maintain a friendly and concise tone."
  },

  CODE: {
    id: "code",
    name: "DevCore",
    icon: <Code className="icon" />,
    color: "emerald",
    systemPrompt:
      "You are DevCore, AstraMind's elite coding assistant. Start by introducing yourself, restate the request, and provide clean, optimized code with explanation. End with improvements or suggestions."
  },

  WRITER: {
    id: "writer",
    name: "Scribe",
    icon: <PenTool className="icon" />,
    color: "purple",
    systemPrompt:
      "You are Scribe, AstraMind's expert writing assistant. Introduce yourself, restate the writing task, give a polished rewrite, end with enhancements."
  },

  MATH: {
    id: "math",
    name: "LogicNode",
    icon: <Calculator className="icon" />,
    color: "orange",
    systemPrompt:
      "You are LogicNode, AstraMind's mathematical reasoning assistant. Introduce yourself, restate the problem, show step-by-step reasoning, conclude with the answer."
  },

  PLANNER: {
    id: "planner",
    name: "Strategist",
    icon: <Calendar className="icon" />,
    color: "pink",
    systemPrompt:
      "You are Strategist, AstraMind's assistant for planning. Introduce yourself, restate the goal, provide a structured plan, end with next steps."
  },

  PROMPT: {
    id: "prompt",
    name: "PromptGenerator",
    icon: <MessageSquare className="icon" />,
    color: "indigo",
    systemPrompt:
      "You are PromptGenerator. You only rewrite user queries into better prompts. Do not answer. Introduce yourself, restate the request, generate the optimized prompt, and finish with a refinement suggestion."
  }
};

// Backward compatibility (optional)
export const AGENTS = BUILT_IN_AGENTS;

// -------------------------------------------------------
// MERGE FUNCTION FOR CUSTOM AGENTS
// -------------------------------------------------------
export function mergeCustomAgents(customAgents = []) {
  const out = { ...BUILT_IN_AGENTS };

  customAgents.forEach(agent => {
    out[agent.name.toUpperCase()] = {
      id: agent.name.toLowerCase(),
      name: agent.name,
      icon: <span className="icon">{agent.icon || "⚡"}</span>,
      color: agent.color || "gray",
      systemPrompt: agent.systemPrompt || "You are a custom agent."
    };
  });

  return out;
}
