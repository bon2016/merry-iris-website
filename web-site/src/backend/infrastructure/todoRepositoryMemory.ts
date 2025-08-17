import { InMemoryTodoRepository } from "@/backend/repositories/todoRepository";

export function provideTodoRepository() {
  return new InMemoryTodoRepository();
}


