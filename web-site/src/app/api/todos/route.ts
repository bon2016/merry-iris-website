import { NextResponse } from "next/server";
import { ListTodosUseCase } from "@/backend/usecases/listTodos";
import { provideTodoRepository } from "@/backend/infrastructure/todoRepositoryMemory";

export async function GET() {
  const repo = provideTodoRepository();
  const usecase = new ListTodosUseCase(repo);
  const todos = await usecase.execute();
  return NextResponse.json(todos);
}


