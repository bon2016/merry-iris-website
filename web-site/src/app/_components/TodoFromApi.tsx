"use client";

import React from "react";
import { Todo } from "@/frontend/domain/todo";
import { listTodos } from "@/frontend/application/todoService";
import { TodoTemplate } from "@/components/templates/TodoTemplate";

export function TodoFromApi() {
  const [todos, setTodos] = React.useState<Todo[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    listTodos()
      .then(setTodos)
      .catch((e) => setError(e instanceof Error ? e.message : "Unknown error"));
  }, []);

  if (error) return <div className="text-red-600">Error: {error}</div>;
  if (!todos) return <div>Loading todos…</div>;

  return <TodoTemplate title="Todos (API)" items={todos} />;
}

export default TodoFromApi;


