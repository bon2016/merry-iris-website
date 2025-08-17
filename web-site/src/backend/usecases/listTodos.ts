import { Todo } from "@/backend/domain/todo";
import { TodoRepository } from "@/backend/repositories/todoRepository";

export class ListTodosUseCase {
  private readonly repository: TodoRepository;

  constructor(repository: TodoRepository) {
    this.repository = repository;
  }

  async execute(): Promise<Todo[]> {
    return await this.repository.list();
  }
}


