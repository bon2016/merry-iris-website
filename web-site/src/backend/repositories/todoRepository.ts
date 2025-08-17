import { Todo } from "@/backend/domain/todo";

export interface TodoRepository {
  list(): Promise<Todo[]>;
}

export class InMemoryTodoRepository implements TodoRepository {
  async list(): Promise<Todo[]> {
    return [
      { id: "1", title: "Write docs", done: false },
      { id: "2", title: "Ship feature", done: true },
    ];
  }
}


