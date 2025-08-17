export type Todo = {
  id: string;
  title: string;
  done: boolean;
};

export function createTodo(params: { id: string; title: string; done?: boolean }): Todo {
  return { id: params.id, title: params.title, done: params.done ?? false };
}


