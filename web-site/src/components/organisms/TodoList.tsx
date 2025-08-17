import React from "react";
import { TodoItem } from "@/components/molecules/TodoItem";

type Todo = { id: string; title: string; done?: boolean };

type TodoListProps = {
  items: Todo[];
};

export const TodoList: React.FC<TodoListProps> = ({ items }) => {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((t) => (
        <TodoItem key={t.id} id={t.id} title={t.title} done={t.done} />)
      )}
    </ul>
  );
};

export default TodoList;


