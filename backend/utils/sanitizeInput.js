const sanitizeInput = (input) => {
    if (input === null || input === undefined) return "";

    if (typeof input !== "string") return input;

    let sanitized = input.trim();

    const blacklistPatterns = [
        /<script.*?>.*?<\/script>/gi,
        /javascript:/gi,
        /on\w+=".*?"/gi,
        /--/g,
        /;/g
    ];

    blacklistPatterns.forEach((pattern) => {
        sanitized = sanitized.replace(pattern, "");
    });

    sanitized = sanitized
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
        .replace(/\\/g, "");

    return sanitized;
};

export default sanitizeInput;