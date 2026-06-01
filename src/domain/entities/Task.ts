import { TaskId } from "../value-objects/TaskId";
import { TaskTitle } from "../value-objects/TaskTitle";
import { DomainError } from "../errors/DomainError";

export type TaskStatus = "pending" | "completed";

export interface TaskSnapshot {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: Date;
  completedAt: Date | null;
}

/**
 * Entity: Task
 * Has identity (TaskId) and a lifecycle. Protects its own invariants.
 */
export class Task {
  private readonly id: TaskId;
  private title: TaskTitle;
  private status: TaskStatus;
  private readonly createdAt: Date;
  private completedAt: Date | null;

  private constructor(props: {
    id: TaskId;
    title: TaskTitle;
    status: TaskStatus;
    createdAt: Date;
    completedAt: Date | null;
  }) {
    this.id = props.id;
    this.title = props.title;
    this.status = props.status;
    this.createdAt = props.createdAt;
    this.completedAt = props.completedAt;
  }

  /** Factory for creating a brand new task. */
  static create(params: { id: TaskId; title: TaskTitle; createdAt?: Date }): Task {
    return new Task({
      id: params.id,
      title: params.title,
      status: "pending",
      createdAt: params.createdAt ?? new Date(),
      completedAt: null,
    });
  }

  /** Factory for reconstituting a task from persistence. */
  static rehydrate(snapshot: TaskSnapshot): Task {
    return new Task({
      id: TaskId.fromString(snapshot.id),
      title: TaskTitle.create(snapshot.title),
      status: snapshot.status,
      createdAt: snapshot.createdAt,
      completedAt: snapshot.completedAt,
    });
  }

  complete(now: Date = new Date()): void {
    if (this.status === "completed") {
      throw new DomainError("Task is already completed.");
    }
    this.status = "completed";
    this.completedAt = now;
  }

  rename(title: TaskTitle): void {
    this.title = title;
  }

  isCompleted(): boolean {
    return this.status === "completed";
  }

  getId(): TaskId {
    return this.id;
  }

  toSnapshot(): TaskSnapshot {
    return {
      id: this.id.toString(),
      title: this.title.toString(),
      status: this.status,
      createdAt: this.createdAt,
      completedAt: this.completedAt,
    };
  }
}
