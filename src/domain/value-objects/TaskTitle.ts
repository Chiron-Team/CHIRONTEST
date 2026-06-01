import { ValidationError } from "../errors/DomainError";

/**
 * Value Object: TaskTitle
 * Immutable. Enforces the business invariants of a task title.
 */
export class TaskTitle {
  static readonly MAX_LENGTH = 120;

  private readonly value: string;

  private constructor(value: string) {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      throw new ValidationError("Task title cannot be empty.");
    }
    if (trimmed.length > TaskTitle.MAX_LENGTH) {
      throw new ValidationError(
        `Task title cannot exceed ${TaskTitle.MAX_LENGTH} characters.`,
      );
    }
    this.value = trimmed;
    Object.freeze(this);
  }

  static create(value: string): TaskTitle {
    return new TaskTitle(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskTitle): boolean {
    return other instanceof TaskTitle && other.value === this.value;
  }
}
