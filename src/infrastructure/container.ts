import { TaskPriorityService } from "@domain/services/TaskPriorityService";
import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { CompleteTaskUseCase } from "@application/use-cases/CompleteTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";
import { getInMemoryTaskRepository } from "./persistence/InMemoryTaskRepository";

/**
 * Composition Root.
 * The only place where concrete infrastructure is wired into use cases.
 * Interfaces resolve use cases from here — they never construct
 * repositories or know which implementation is in play.
 */
export interface AppContainer {
  createTask: CreateTaskUseCase;
  completeTask: CompleteTaskUseCase;
  listTasks: ListTasksUseCase;
}

let container: AppContainer | null = null;

export function getContainer(): AppContainer {
  if (!container) {
    const taskRepository = getInMemoryTaskRepository();
    const priorityService = new TaskPriorityService();

    container = {
      createTask: new CreateTaskUseCase(taskRepository),
      completeTask: new CompleteTaskUseCase(taskRepository),
      listTasks: new ListTasksUseCase(taskRepository, priorityService),
    };
  }
  return container;
}
