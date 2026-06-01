import { NextResponse } from "next/server";
import { getTaskController } from "@/app/composition";
import { InvalidInputError } from "@interfaces/http/TaskController";
import { DomainError, TaskNotFoundError } from "@domain/errors/DomainError";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const controller = getTaskController();
  try {
    const task = await controller.complete(params.id);
    return NextResponse.json(task);
  } catch (error) {
    if (error instanceof TaskNotFoundError) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof InvalidInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (error instanceof DomainError) {
      return NextResponse.json({ error: error.message }, { status: 422 });
    }
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
