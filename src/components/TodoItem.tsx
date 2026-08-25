import type { Todo } from '../types';
import type { Messages } from '../lib/messages';

type Props = {
  t: Messages;
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
};

export function TodoItem({ t, todo, onToggle, onDelete }: Props) {
  return (
    <li className={todo.done ? 'item done' : 'item'}>
      <label>
        <input type="checkbox" checked={todo.done} onChange={onToggle} />
        <span>{todo.title}</span>
      </label>
      <button onClick={onDelete}>{t.deleteButton}</button>
    </li>
  );
}
