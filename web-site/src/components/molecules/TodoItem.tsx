import React from "react";

type TodoItemProps = {
  id: string;
  title: string;
  done?: boolean;
};

export const TodoItem: React.FC<TodoItemProps> = ({ id, title, done = false }) => {
  return (
    <li className="flex items-center gap-2">
      <input type="checkbox" checked={done} readOnly aria-label={`todo-${id}`} />
      <span className={done ? "line-through text-gray-500" : ""}>{title}</span>
    </li>
  );
};

export default TodoItem;


