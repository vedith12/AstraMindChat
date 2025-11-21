export const exportMessages = (messages = [], format = "txt") => {
  const content = messages.map(m => `[${m.role?.toUpperCase()}] (${m.agent?.name || "User"}): ${m.text}`).join("\n\n----------------\n\n");
  const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `astramind-export-${Date.now()}.${format}`;
  a.click();
};
