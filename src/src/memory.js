
export class NexoraMemory {
  constructor() {
    this.memories = [];
    this.permissionGranted = false;
  }

  grantPermission() {
    this.permissionGranted = true;

    return {
      success: true,
      message: "Memory permission granted."
    };
  }

  revokePermission() {
    this.permissionGranted = false;
    this.memories = [];

    return {
      success: true,
      message: "Memory permission revoked."
    };
  }

  save(key, value) {
    if (!this.permissionGranted) {
      throw new Error("User permission is required.");
    }

    if (!key || value === undefined) {
      throw new Error("A valid key and value are required.");
    }

    this.memories = this.memories.filter(
      memory => memory.key !== key
    );

    this.memories.push({ key, value });

    return { success: true };
  }

  recall(key) {
    if (!this.permissionGranted) {
      throw new Error("Memory permission is required.");
    }

    return this.memories.find(
      memory => memory.key === key
    )?.value ?? null;
  }

  getAll() {
    if (!this.permissionGranted) {
      throw new Error("Memory permission is required.");
    }

    return [...this.memories];
  }
}
