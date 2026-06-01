import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { CompleteTaskUseCase } from "@application/use-cases/CompleteTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";
import { TaskDto } from "@application/dtos/TaskDto";

/**
 * HTTP Controller (thin adapter).
 * Validates input → calls a use case → returns serializable output.
 * Holds NO business logic and depends only on application contracts.
 */
export interface TaskControllerDeps {
  createTask: CreateTaskUseCase;
  completeTask: CompleteTaskUseCase;
  listTasks: ListTasksUseCase;
}

export class TaskController {
  constructor(private readonly deps: TaskControllerDeps) {}

  async list(): Promise<TaskDto[]> {
    return this.deps.listTasks.execute();
  }

  async create(body: unknown): Promise<TaskDto> {
    const title = this.requireString(body, "title");
    return this.deps.createTask.execute({ title });
  }

  async complete(id: string): Promise<TaskDto> {
    if (!id || id.trim().length === 0) {
      throw new InvalidInputError("Task id is required.");
    }
    return this.deps.completeTask.execute({ id });
  }

  /** Input (schema) validation only — never business rules. */
  private requireString(body: unknown, field: string): string {
    if (
      typeof body !== "object" ||
      body === null ||
      typeof (body as Record<string, unknown>)[field] !== "string"
    ) {
      throw new InvalidInputError(`Field "${field}" must be a string.`);
    }
    return (body as Record<string, string>)[field];
  }
}

/** Interface-layer input error → mapped to HTTP 400 at the route boundary. */
export class InvalidInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidInputError";
  }
}
