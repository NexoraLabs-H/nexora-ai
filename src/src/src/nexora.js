
import { NexoraEngine } from "./engine.js";
import { NexoraMemory } from "./memory.js";

export class Nexora {
  constructor() {
    this.engine = new NexoraEngine();
    this.memory = new NexoraMemory();
  }

  getStatus() {
    return {
      name: "Nexora AI",
      engine: this.engine.getStatus(),
      memory: "ready"
    };
  }

  enableMemory() {
    return this.memory.grantPermission();
  }

  remember(key, value) {
    return this.memory.save(key, value);
  }

  recall(key) {
    return this.memory.recall(key);
  }

  async respond(message) {
    return this.engine.think(message);
  }
}
