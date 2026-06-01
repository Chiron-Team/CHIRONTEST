"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Plus } from "lucide-react";
import type { TaskDto } from "@application/dtos/TaskDto";
import { Button } from "@interfaces/web/components/ui/button";
import { Card, CardContent } from "@interfaces/web/components/ui/card";
import { cn } from "@interfaces/web/lib/utils";

interface TaskBoardProps {
  initialTasks: TaskDto[];
}

/**
 * Presentation component (interfaces layer).
 * Talks to the app over HTTP route handlers, renders DTOs.
 * No business logic — purely presentation + I/O orchestration.
 */
export function TaskBoard({ initialTasks }: TaskBoardProps) {
  const [tasks, setTasks] = useState<TaskDto[]>(initialTasks);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function refresh() {
    const res = await fetch("/api/tasks", { cache: "no-store" });
    if (res.ok) setTasks(await res.json());
  }

  function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const value = title.trim();
    if (!value) return;

    startTransition(async () => {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: value }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Failed to create task.");
        return;
      }
      setTitle("");
      await refresh();
    });
  }

  function handleComplete(id: string) {
    startTransition(async () => {
      const res = await fetch(`/api/tasks/${id}/complete`, { method: "POST" });
      if (res.ok) await refresh();
    });
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span className="ml-1">Add</span>
        </Button>
      </form>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <Card>
                <CardContent className="flex items-center justify-between gap-4 p-4">
                  <span
                    className={cn(
                      "text-sm",
                      task.status === "completed" &&
                        "text-muted-foreground line-through",
                    )}
                  >
                    {task.title}
                  </span>
                  {task.status === "pending" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleComplete(task.id)}
                      disabled={isPending}
                    >
                      <Check className="mr-1 h-4 w-4" /> Done
                    </Button>
                  ) : (
                    <span className="text-xs font-medium text-green-600">
                      Completed
                    </span>
                  )}
                </CardContent>
              </Card>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {tasks.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          No tasks yet. Add your first one above.
        </p>
      )}
    </div>
  );
}
