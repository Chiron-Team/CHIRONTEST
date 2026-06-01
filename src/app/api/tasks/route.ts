import { NextRequest, NextResponse } from "next/server";
import { getTaskController } from "@/app/composition";
import { InvalidInputError } from "@interfaces/http/TaskController";
import { DomainError } from "@domain/errors/DomainError";

/**
 * Route handler = framework glue. It delegates to the controller and
 * maps application/domain exceptions to HTTP status codes.
 */
export async function GET() {
  const controller = getTaskController();
  const tasks = await controller.list();
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const controller = getTaskController();
  try {
    const body = await request.json().catch(() => null);
    const task = await controller.create(body);
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}

function toErrorResponse(error: unknown): NextResponse {
  if (error instanceof InvalidInputError) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (error instanceof DomainError) {
    return NextResponse.json({ error: error.message }, { status: 422 });
  }
  return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
}
