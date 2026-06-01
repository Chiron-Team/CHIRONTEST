import { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskPriorityService } from "@domain/services/TaskPriorityService";
import { TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * Use Case: List all tasks, prioritized by the domain service.
 */
export class ListTasksUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly priorityService: TaskPriorityService,
  ) {}

  async execute(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findAll();
    const ordered = this.priorityService.prioritize(tasks);
    return ordered.map(TaskMapper.toDto);
  }
}
