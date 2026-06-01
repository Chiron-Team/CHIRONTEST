import { Task } from "@domain/entities/Task";
import { TaskDto } from "../dtos/TaskDto";

/**
 * Maps domain entities to DTOs (domain → DTO).
 */
export class TaskMapper {
  static toDto(task: Task): TaskDto {
    const snapshot = task.toSnapshot();
    return {
      id: snapshot.id,
      title: snapshot.title,
      status: snapshot.status,
      createdAt: snapshot.createdAt.toISOString(),
      completedAt: snapshot.completedAt
        ? snapshot.completedAt.toISOString()
        : null,
    };
  }
}
