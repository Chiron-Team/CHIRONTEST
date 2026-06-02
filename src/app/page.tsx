import { Counter } from "@interfaces/web/components/Counter";

/**
 * Server Component entry point.
 * Renders the Counter UI centered on the viewport.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Counter />
    </main>
  );
}
