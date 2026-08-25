import type { Filter, Todo } from '../types';

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  if (filter === 'active') {
    return todos.filter((todo) => !todo.done);
  }

  if (filter === 'done') {
    return todos.filter((todo) => todo.done);
  }

  return todos;
}
