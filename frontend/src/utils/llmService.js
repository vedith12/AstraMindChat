import { callGeminiAPI } from "./callGeminiAPI";

/**
 * Main function to call the selected LLM provider
 */
export const callLLMAPI = async (prompt, agent, config, keys) => {
  const { apiKey, groqApiKey } = keys;
  const { provider } = config;

  if (provider === "Groq") {
    if (!groqApiKey) return "⚠️ Error: Groq API Key missing.";
    return await callGroqAPI(prompt, agent, config, groqApiKey);
  }

  // Fallback / Default is Gemini
  if (!apiKey) return "⚠️ Error: Gemini API Key missing.";
  return await callGeminiAPI(prompt, agent, config, apiKey);
};

/**
 * Call Groq API using Llama-3-8b-8192 for high speed and efficiency
 */
export const callGroqAPI = async (prompt, agent, cfg, apiKey) => {
  const systemInstruction = `${agent?.systemPrompt}\nTone: ${cfg.tone}\nStyle: ${cfg.style}`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
      })
    });

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    return data.choices?.[0]?.message?.content ?? "No response.";
  } catch (err) {
    return "⚠️ Groq Error: " + err.message;
  }
};

/**
 * Ultra-fast Prompt Reviewer function using Groq
 */
export const callPromptReviewer = async (draftPrompt, apiKey) => {
  if (!apiKey) return null; // Graceful degradation if no API key

  const systemInstruction = `You are a prompt engineering expert. The user is drafting a prompt. Review it and provide a significantly improved, more detailed, and clearer version of their prompt. 
IMPORTANT: Only output the improved prompt itself. Do not add conversational text like "Here is an improved version:" or "I suggest...". Just the raw improved prompt.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: `Review and improve this draft: "${draftPrompt}"` }
        ],
        temperature: 0.5,
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    
    return data.choices?.[0]?.message?.content?.trim();
  } catch (err) {
    console.error("Prompt Reviewer Error:", err);
    return null;
  }
};
