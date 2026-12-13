
export class NexoraMemory {
  constructor() {
    this.memories = new Map();
    this.permissionGranted = false;
  }

  grantPermission() {
    this.permissionGranted = true;
    return true;
  }

  revokePermission() {
    this.permissionGranted = false;
    this.memories.clear();
    return true;
  }

  save(key, value) {
    if (!this.permissionGranted) {
      throw new Error("Memory permission has not been granted.");
    }

    this.memories.set(key, value);
    return true;
  }

  recall(key) {
    if (!this.permissionGranted) {
      return null;
    }

    return this.memories.get(key) ?? null;
  }

  getAll() {
    if (!this.permissionGranted) {
      return [];
    }

    return Array.from(this.memories.entries());
  }
}
