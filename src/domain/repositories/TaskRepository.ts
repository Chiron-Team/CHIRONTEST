import { Task } from "../entities/Task";
import { TaskId } from "../value-objects/TaskId";

/**
 * Repository interface (abstraction) for Task persistence.
 * Describes WHAT can be done, never HOW. Implemented in infrastructure/.
 */
export interface TaskRepository {
  nextIdentity(): TaskId;
  save(task: Task): Promise<void>;
  findById(id: TaskId): Promise<Task | null>;
  findAll(): Promise<Task[]>;
}
