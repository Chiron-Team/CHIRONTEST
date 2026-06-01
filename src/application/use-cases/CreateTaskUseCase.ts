import { Task } from "@domain/entities/Task";
import { TaskTitle } from "@domain/value-objects/TaskTitle";
import { TaskRepository } from "@domain/repositories/TaskRepository";
import { CreateTaskInput, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * Use Case: Create a new task.
 * Receives its dependencies via constructor (DI). Knows WHAT, not HOW.
 */
export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(dto: CreateTaskInput): Promise<TaskDto> {
    const task = Task.create({
      id: this.taskRepository.nextIdentity(),
      title: TaskTitle.create(dto.title),
    });

    await this.taskRepository.save(task);

    return TaskMapper.toDto(task);
  }
}
