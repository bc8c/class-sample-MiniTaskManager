import type { Todo } from '../types';
import type { Messages } from '../lib/messages';
import { TodoItem } from './TodoItem';

type Props = {
  t: Messages;
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (index: number) => void;
};

export function TodoList({ t, todos, onToggle, onDelete }: Props) {
  if (todos.length === 0) {
    return <p className="empty">{t.emptyMessage}</p>;
  }

  return (
    <ul className="list">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          t={t}
          todo={todo}
          onToggle={() => onToggle(todo.id)}
          onDelete={() => onDelete(index)}
        />
      ))}
    </ul>
  );
}
