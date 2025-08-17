import React from "react";
import { TodoList } from "@/components/organisms/TodoList";

type Todo = { id: string; title: string; done?: boolean };

type TodoTemplateProps = {
  title: string;
  items: Todo[];
};

export const TodoTemplate: React.FC<TodoTemplateProps> = ({ title, items }) => {
  return (
    <section className="w-full max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <TodoList items={items} />
    </section>
  );
};

export default TodoTemplate;


