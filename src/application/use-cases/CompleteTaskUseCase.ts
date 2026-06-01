import { TaskId } from "@domain/value-objects/TaskId";
import { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskNotFoundError } from "@domain/errors/DomainError";
import { CompleteTaskInput, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * Use Case: Mark a task as completed.
 */
export class CompleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(dto: CompleteTaskInput): Promise<TaskDto> {
    const id = TaskId.fromString(dto.id);
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new TaskNotFoundError(dto.id);
    }

    task.complete();
    await this.taskRepository.save(task);

    return TaskMapper.toDto(task);
  }
}
