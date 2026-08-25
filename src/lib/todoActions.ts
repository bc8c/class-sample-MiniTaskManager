import type { Todo } from '../types';

export function addTodo(todos: Todo[], title: string): Todo[] {
  const trimmed = title.trim();
  if (trimmed === '') {
    return todos;
  }

  const todo: Todo = {
    id: String(Date.now()),
    title: trimmed,
    done: false,
  };

  return [...todos, todo];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo,
  );
}

export function deleteTodoAt(todos: Todo[], index: number): Todo[] {
  return todos.filter((_, currentIndex) => currentIndex !== index);
}

export function clearDoneTodos(todos: Todo[]): Todo[] {
  return todos.filter((todo) => !todo.done);
}
