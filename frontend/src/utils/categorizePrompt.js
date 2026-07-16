export const categorizePrompt = (text="") => {
  const lower = text.toLowerCase();
  if (/(prompt|improve.*prompt|generate.*prompt|rewrite.*prompt)/.test(lower)) return "prompt";
  if (/(function|const|var|import|class|def |return |console\.|api|bug|fix|sql|python|javascript|react)/.test(lower)) return "code";
  if (/(write|essay|blog|email|rewrite|grammar|summary|summarize|proofread)/.test(lower)) return "writer";
  if (/(solve|calculate|equation|math|logic|proof|theorem|\d+\s*[\+\-\*\/]\s*\d+)/.test(lower)) return "math";
  if (/(plan|schedule|itinerary|roadmap|steps|to-do|agenda)/.test(lower)) return "planner";
  return "general";
};
