
import { NexoraAIProvider } from "./ai-provider.js";

export class NexoraEngine {
  constructor() {
    this.name = "Nexora AI";
    this.version = "1.0.0";
    this.status = "initialized";
    this.provider = null;
  }

  getStatus() {
    return {
      name: this.name,
      version: this.version,
      status: this.status,
      aiProvider: "OpenAI"
    };
  }

  async think(message) {
    if (!message || typeof message !== "string") {
      throw new Error("A valid message is required.");
    }

    if (!this.provider) {
      this.provider = new NexoraAIProvider();
    }

    return await this.provider.generate(message);
  }
}
