import { Task } from "../entities/Task";

/**
 * Domain Service: logic that does not belong to a single entity.
 * Orders tasks: pending first (oldest first), then completed.
 */
export class TaskPriorityService {
  prioritize(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      const aSnap = a.toSnapshot();
      const bSnap = b.toSnapshot();

      if (aSnap.status !== bSnap.status) {
        return aSnap.status === "pending" ? -1 : 1;
      }
      return aSnap.createdAt.getTime() - bSnap.createdAt.getTime();
    });
  }
}
