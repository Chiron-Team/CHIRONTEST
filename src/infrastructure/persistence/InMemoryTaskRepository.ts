import { Task } from "@domain/entities/Task";
import { TaskId } from "@domain/value-objects/TaskId";
import { TaskRepository } from "@domain/repositories/TaskRepository";

/**
 * Infrastructure: in-memory implementation of the TaskRepository interface.
 * Swap this for a real DB adapter (Prisma/Postgres) without touching
 * the application or domain layers.
 *
 * NOTE: persists snapshots (raw data), never leaks ORM/storage types upward.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly store = new Map<string, Task>();

  nextIdentity(): TaskId {
    return TaskId.fromString(globalThis.crypto.randomUUID());
  }

  async save(task: Task): Promise<void> {
    this.store.set(task.getId().toString(), task);
  }

  async findById(id: TaskId): Promise<Task | null> {
    return this.store.get(id.toString()) ?? null;
  }

  async findAll(): Promise<Task[]> {
    return Array.from(this.store.values());
  }
}

/**
 * Module-scoped singleton so the in-memory data survives across
 * requests within a single server process (good enough for the demo).
 */
let singleton: InMemoryTaskRepository | null = null;

export function getInMemoryTaskRepository(): InMemoryTaskRepository {
  if (!singleton) {
    singleton = new InMemoryTaskRepository();
  }
  return singleton;
}
