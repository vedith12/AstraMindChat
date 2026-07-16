export const callGeminiAPI = async (prompt, agent, cfg, apiKey) => {
  const systemInstruction = `${agent?.systemPrompt}\nTone: ${cfg.tone}\nStyle: ${cfg.style}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response.";
  } catch (err) {
    return "⚠️ Error: " + err.message;
  }
};
