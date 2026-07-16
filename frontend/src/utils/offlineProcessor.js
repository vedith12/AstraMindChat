import { AGENTS } from "../agents/agents.jsx";

export const generateOfflineResponse = (text, agentKey) => {
  const words = (text || "").split(/\s+/).filter(Boolean).length;
  const chars = (text || "").length;
  const agentName = AGENTS[agentKey?.toUpperCase()]?.name || "AstraMind";
  const base = `[OFFLINE - ${agentName}]\n\n`;

  if (agentKey === "writer") {
    return base + `Word Count: ${words}\nCharacter Count: ${chars}\nEstimated Read Time: ${Math.ceil(words/200)} min\n\nCannot generate creative text offline.`;
  }
  if (agentKey === "code") {
    return base + `Detected code intent. Offline: provide high-level hints only. Connect to internet for full generation.`;
  }
  if (agentKey === "prompt") {
    return base + `Basic prompt template:\n- Task: Describe what you want\n- Output: Specify format (code/explanation/steps)\n- Constraints: limit, language, libraries\n- Example: Provide sample input/output\n\nCombine into one clear instruction.`;
  }
  return base + `I received: ${text?.slice(0, 120)}...`;
};
