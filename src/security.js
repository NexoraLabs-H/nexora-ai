
export class NexoraSecurity {
  validateMessage(message) {
    if (typeof message !== "string") {
      return {
        valid: false,
        reason: "Message must be text."
      };
    }

    if (!message.trim()) {
      return {
        valid: false,
        reason: "Message cannot be empty."
      };
    }

    if (message.length > 10000) {
      return {
        valid: false,
        reason: "Message is too long."
      };
    }

    return {
      valid: true
    };
  }

  checkPermission(granted) {
    return {
      allowed: granted === true,
      reason: granted === true
        ? "Permission granted."
        : "User permission required."
    };
  }

  sanitizeText(value) {
    if (typeof value !== "string") {
      return "";
    }

    return value.trim();
  }
}
