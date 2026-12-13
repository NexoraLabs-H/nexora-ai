
import { NexoraEngine } from "./engine.js";
import { NexoraMemory } from "./memory.js";
import { NexoraTasks } from "./tasks.js";

export class Nexora {
  constructor() {
    this.engine = new NexoraEngine();
    this.memory = new NexoraMemory();
    this.tasks = new NexoraTasks();
  }

  getStatus() {
    return {
      name: "Nexora AI",
      version: "1.0.0",
      engine: this.engine.getStatus(),
      memory: "ready",
      tasks: this.tasks.listTasks()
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

  registerTask(name, handler) {
    return this.tasks.register(name, handler);
  }

  executeTask(name, input = {}) {
    return this.tasks.execute(name, input);
  }

  async respond(message) {
    return this.engine.think(message);
  }
}
