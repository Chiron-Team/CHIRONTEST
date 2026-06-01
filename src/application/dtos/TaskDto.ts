/**
 * DTOs: input/output contracts for use cases.
 * Use cases return DTOs, never raw domain entities.
 */
export interface TaskDto {
  id: string;
  title: string;
  status: "pending" | "completed";
  createdAt: string;
  completedAt: string | null;
}

export interface CreateTaskInput {
  title: string;
}

export interface CompleteTaskInput {
  id: string;
}
