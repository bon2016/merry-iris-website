import { Todo } from "@/frontend/domain/todo";

export async function listTodos(): Promise<Todo[]> {
  const res = await fetch("/api/todos", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch todos");
  const data = (await res.json()) as { id: string; title: string; done: boolean }[];
  return data;
}


