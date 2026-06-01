import { getTaskController } from "./composition";
import { TaskBoard } from "@interfaces/web/components/TaskBoard";

/**
 * Server Component entry point.
 * Resolves the controller at the framework boundary, calls the use case
 * (via the controller), and hands plain DTOs to the presentation component.
 */
export default async function HomePage() {
  const controller = getTaskController();
  const tasks = await controller.list();

  return (
    <main className="container mx-auto max-w-2xl px-4 py-16">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight">TEST1</h1>
        <p className="mt-2 text-muted-foreground">
          Next.js + TypeScript + Tailwind + shadcn/ui + Framer Motion, wired
          with Clean Architecture.
        </p>
      </header>
      <TaskBoard initialTasks={tasks} />
    </main>
  );
}
