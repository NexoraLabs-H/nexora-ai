
import OpenAI from "openai";

export class NexoraAIProvider {
  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OpenAI API key is missing.");
    }

    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    this.model = process.env.OPENAI_MODEL || "gpt-5.5";
  }

  async generate(message) {
    const response = await this.client.responses.create({
      model: this.model,
      instructions:
        "You are Nexora, a helpful, intelligent and reliable AI assistant.",
      input: message
    });

    return response.output_text;
  }
}
