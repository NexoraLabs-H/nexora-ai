
export class NexoraTasks {
  constructor() {
    this.tasks = new Map();
  }

  register(name, handler) {
    if (!name || typeof handler !== "function") {
      throw new Error("Invalid task registration.");
    }

    this.tasks.set(name, handler);

    return { success: true, task: name };
  }

  async execute(name, input = {}) {
    const task = this.tasks.get(name);

    if (!task) {
      return {
        success: false,
        error: "Task not found."
      };
    }

    try {
      const result = await task(input);

      return {
        success: true,
        task: name,
        result
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  listTasks() {
    return Array.from(this.tasks.keys());
  }
}
