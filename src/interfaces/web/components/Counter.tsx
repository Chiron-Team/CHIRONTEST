"use client";

import { useState } from "react";
import { Button } from "@interfaces/web/components/ui/button";

/**
 * Presentation component (interfaces layer).
 * Owns local counter state and renders a centered counter UI.
 * No business logic — purely presentation.
 */
export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        aria-live="polite"
        className="text-8xl font-bold tabular-nums tracking-tight sm:text-9xl"
      >
        {count}
      </div>

      <div className="flex items-center gap-4">
        <Button
          size="lg"
          variant="outline"
          onClick={() => setCount((c) => c - 1)}
          aria-label="Decrement"
        >
          -1
        </Button>
        <Button
          size="lg"
          onClick={() => setCount((c) => c + 1)}
          aria-label="Increment"
        >
          +1
        </Button>
      </div>

      <Button
        size="sm"
        variant="ghost"
        onClick={() => setCount(0)}
        aria-label="Reset"
      >
        Reset
      </Button>
    </div>
  );
}
