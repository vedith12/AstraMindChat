import React from "react";
import { MessageSquare, Code, PenTool, Calculator, Calendar } from "lucide-react";

export const AGENTS = {
  GENERAL: {
    id: "general",
    name: "Astra Chat",
    icon: <MessageSquare className="icon" />,
    color: "blue",
    bg: ""
  },
  CODE: {
    id: "code",
    name: "DevCore",
    icon: <Code className="icon" />,
    color: "emerald",
    bg: ""
  },
  WRITER: {
    id: "writer",
    name: "Scribe",
    icon: <PenTool className="icon" />,
    color: "purple",
    bg: ""
  },
  MATH: {
    id: "math",
    name: "LogicNode",
    icon: <Calculator className="icon" />,
    color: "orange",
    bg: ""
  },
  PLANNER: {
    id: "planner",
    name: "Strategist",
    icon: <Calendar className="icon" />,
    color: "pink",
    bg: ""
  },
  PROMPT: {
  id: "prompt",
  name: "PromptGenerator",
  icon: <MessageSquare className="w-4 h-4" />,
  color: "text-indigo-500",
  bg: "bg-indigo-100 dark:bg-indigo-900/30",
  systemPrompt:
    "You are PromptGenerator. Rewrite the user's request into the most efficient, complete, structured AI prompt possible. Avoid assumptions unless stated."
}
};