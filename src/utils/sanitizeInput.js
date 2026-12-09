export const sanitizeInput = (input) => {
  if (input === null || input === undefined) return "";

  if (typeof input !== "string") return input;

  return input.trim()
    .replace(/<script.*?>.*?<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};