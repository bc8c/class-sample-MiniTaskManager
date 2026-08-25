import { useEffect, useState } from 'react';
import type { Todo } from '../types';
import { loadTodos, saveTodos } from '../lib/storage';
import {
  addTodo,
  clearDoneTodos,
  deleteTodoAt,
  toggleTodo,
} from '../lib/todoActions';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  return {
    todos,
    add: (title: string) => setTodos((prev) => addTodo(prev, title)),
    toggle: (id: string) => setTodos((prev) => toggleTodo(prev, id)),
    remove: (index: number) => setTodos((prev) => deleteTodoAt(prev, index)),
    clearDone: () => setTodos((prev) => clearDoneTodos(prev)),
  };
}
