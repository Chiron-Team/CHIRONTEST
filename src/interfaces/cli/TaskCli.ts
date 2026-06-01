import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";

/**
 * CLI entry point (interfaces layer).
 * A second adapter over the SAME use cases — proving the application core
 * is delivery-mechanism agnostic. Depends only on application contracts.
 */
export interface TaskCliDeps {
  createTask: CreateTaskUseCase;
  listTasks: ListTasksUseCase;
}

export class TaskCli {
  constructor(private readonly deps: TaskCliDeps) {}

  async run(argv: string[]): Promise<string> {
    const [command, ...rest] = argv;

    switch (command) {
      case "add": {
        const title = rest.join(" ").trim();
        if (!title) return 'Usage: add "<title>"';
        const task = await this.deps.createTask.execute({ title });
        return `Created task ${task.id}: ${task.title}`;
      }
      case "list": {
        const tasks = await this.deps.listTasks.execute();
        if (tasks.length === 0) return "No tasks.";
        return tasks
          .map(
            (t) =>
              `[${t.status === "completed" ? "x" : " "}] ${t.id}  ${t.title}`,
          )
          .join("\n");
      }
      default:
        return "Commands: add <title> | list";
    }
  }
}
