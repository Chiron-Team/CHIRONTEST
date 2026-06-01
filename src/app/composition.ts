import "server-only";
import { getContainer } from "@infrastructure/container";
import { TaskController } from "@interfaces/http/TaskController";

/**
 * Framework composition glue (Next.js entry boundary).
 *
 * This module sits at the outermost edge of the app — it is the ONLY place
 * permitted to know about both the infrastructure container and the
 * interface controllers, in order to wire them together for Next.js.
 *
 * Controllers themselves depend only on `application/` contracts; the
 * concrete use-case implementations (with infrastructure wired in) are
 * injected here. This preserves the inward dependency rule inside the
 * src/{domain,application,infrastructure,interfaces} layers.
 */
export function getTaskController(): TaskController {
  const container = getContainer();
  return new TaskController({
    createTask: container.createTask,
    completeTask: container.completeTask,
    listTasks: container.listTasks,
  });
}
