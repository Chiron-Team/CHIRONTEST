# TEST1

A production-ready boilerplate built with **Next.js (App Router)**, **React**,
**TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Framer Motion**, deployable
to **Vercel** — structured strictly around **Clean Architecture**.

The bundled example is a small Task manager that flows through every layer:
create a task, mark it complete, and list tasks (prioritized by a domain service).

## Tech Stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | Next.js 14 (App Router, RSC)    |
| Language       | TypeScript (strict)             |
| UI             | React + Tailwind CSS + shadcn/ui|
| Animation      | Framer Motion                   |
| Deployment     | Vercel                          |
| Lint / Format  | ESLint + Prettier               |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (infrastructure only)
cp .env.example .env

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script               | Description                       |
| -------------------- | --------------------------------- |
| `npm run dev`        | Start the dev server              |
| `npm run build`      | Production build                  |
| `npm run start`      | Run the production build          |
| `npm run lint`       | ESLint (enforces layer boundaries)|
| `npm run format`     | Prettier write                    |
| `npm run type-check` | TypeScript no-emit check          |

## Clean Architecture Layers

Dependencies point **only inward**:

```
interfaces  ──►  application  ──►  domain
infrastructure ─►  application  ──►  domain
domain imports NOTHING from outside itself
```

### `src/domain/` — Enterprise business rules
Pure TypeScript, zero third-party imports. Protects its own invariants.
- `entities/Task.ts` — entity with identity + lifecycle
- `value-objects/TaskId.ts`, `TaskTitle.ts` — immutable, equality by value
- `repositories/TaskRepository.ts` — repository **interface** (the WHAT)
- `services/TaskPriorityService.ts` — domain service
- `errors/DomainError.ts` — domain exceptions

### `src/application/` — Use cases (orchestration)
Knows WHAT to do, not HOW. Receives dependencies via constructor (DI),
returns DTOs (never raw entities).
- `use-cases/CreateTaskUseCase.ts`, `CompleteTaskUseCase.ts`, `ListTasksUseCase.ts`
  — each exposes a single `execute(dto)` method
- `dtos/TaskDto.ts` — input/output contracts
- `mappers/TaskMapper.ts` — domain → DTO

### `src/infrastructure/` — Implementation details (I/O)
Implements interfaces from inner layers. The only place that reads `process.env`.
- `persistence/InMemoryTaskRepository.ts` — fulfills `TaskRepository`
  (swap for Prisma/Postgres without touching domain or application)
- `config/env.ts` — environment configuration
- `container.ts` — **composition root** (wires concrete deps into use cases)

### `src/interfaces/` — Adapters (entry points)
Thin translators: external input → use case → external response. No business logic.
- `http/TaskController.ts` — HTTP controller (depends only on application contracts)
- `cli/TaskCli.ts` — a second adapter over the **same** use cases
- `web/` — React presentation: shadcn/ui primitives, Framer Motion `TaskBoard`

### `src/app/` — Next.js framework boundary
The outermost glue Next.js requires. The only place allowed to know about both
the infrastructure container and the interface controllers, so it can wire them
together (`composition.ts`). This keeps the inward dependency rule intact inside
the four architecture layers.
- `composition.ts` — resolves the container, injects use cases into controllers
- `page.tsx`, `layout.tsx` — server components
- `api/tasks/...` — route handlers mapping exceptions → HTTP status codes

## Request Flow

```
Browser / API call
   └─► src/app/api/tasks/route.ts        (framework glue)
        └─► TaskController                (interfaces — validates input)
             └─► CreateTaskUseCase.execute (application — orchestrates)
                  └─► Task entity          (domain — enforces invariants)
                  └─► TaskRepository iface  (domain — abstraction)
                       └─► InMemoryTaskRepository (infrastructure — implements)
```

## Layer Contracts

See the `CLAUDE.md` file in the project root and in each `src/*` directory,
plus `architecture.json`, for the machine-readable layer rules. ESLint is
configured to flag forbidden cross-layer imports.

## Deploying to Vercel

Push to a Git repo and import it in Vercel, or:

```bash
npx vercel
```

`vercel.json` already declares the Next.js framework preset.
