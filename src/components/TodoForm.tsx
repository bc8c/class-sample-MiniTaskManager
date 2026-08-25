import { useState, type FormEvent } from 'react';
import type { Messages } from '../lib/messages';

type Props = {
  t: Messages;
  onAdd: (title: string) => void;
};

export function TodoForm({ t, onAdd }: Props) {
  const [title, setTitle] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onAdd(title);
    setTitle('');
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t.inputPlaceholder}
      />
      <button type="submit">{t.addButton}</button>
    </form>
  );
}
