
import { NexoraAIProvider } from "./ai-provider.js";

export class NexoraEngine {
  constructor() {
    this.name = "Nexora AI";
    this.version = "1.0.0";

    this.provider = process.env.OPENAI_API_KEY
      ? new NexoraAIProvider()
      : null;

    this.status = this.provider
      ? "connected"
      : "demo-mode";
  }

  getStatus() {
    return {
      name: this.name,
      version: this.version,
      status: this.status
    };
  }

  async think(message) {
    if (typeof message !== "string" || !message.trim()) {
      throw new Error("Please enter a valid message.");
    }

    if (message.length > 10000) {
      throw new Error("Message is too long.");
    }

    if (this.provider) {
      return await this.provider.generate(message);
    }

    return {
      assistant: "Nexora AI",
      mode: "demonstration",
      message: "Nexora has received your message. Real AI intelligence will be connected when an AI provider is configured.",
      received: message
    };
  }
}
