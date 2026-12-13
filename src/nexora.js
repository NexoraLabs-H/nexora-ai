
import { NexoraEngine } from "./engine.js";
import { NexoraMemory } from "./src/memory.js";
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
      status: "running",
      engine: this.engine.status,
      memory: "ready",
      tasks: this.tasks.listTasks()
    };
  }

  enableMemory(permission) {
    if (permission) {
      this.memory.grantPermission();
    } else {
      this.memory.revokePermission();
    }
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

  executeTask(name, input) {
    return this.tasks.execute(name, input);
  }

  async respond(message) {
    return await this.engine.think(message);
  }
}
