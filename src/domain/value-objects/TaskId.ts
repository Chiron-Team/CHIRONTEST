import { ValidationError } from "../errors/DomainError";

/**
 * Value Object: TaskId
 * Immutable, equality by value. Encapsulates the identity of a Task.
 */
export class TaskId {
  private readonly value: string;

  private constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationError("TaskId cannot be empty.");
    }
    this.value = value;
    Object.freeze(this);
  }

  static fromString(value: string): TaskId {
    return new TaskId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskId): boolean {
    return other instanceof TaskId && other.value === this.value;
  }
}
