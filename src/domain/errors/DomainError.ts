/**
 * Base class for all domain-level errors.
 * Domain errors represent violations of business rules / invariants.
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends DomainError {}

export class TaskNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Task with id "${id}" was not found.`);
  }
}
