import { useState } from 'react';
import type { Filter } from './types';
import { useTodos } from './hooks/useTodos';
import { useLanguage } from './hooks/useLanguage';
import { filterTodos } from './lib/todoFilter';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { TodoForm } from './components/TodoForm';
import { TodoToolbar } from './components/TodoToolbar';
import { TodoList } from './components/TodoList';

export function App() {
  const { todos, add, toggle, remove, clearDone } = useTodos();
  const { lang, setLang, t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <main className="app">
      <header className="header">
        <h1>Mini Task Manager</h1>
        <LanguageSwitcher
          lang={lang}
          label={t.languageLabel}
          onChange={setLang}
        />
      </header>
      <TodoForm t={t} onAdd={add} />
      <TodoToolbar
        t={t}
        filter={filter}
        onFilterChange={setFilter}
        onClearDone={clearDone}
      />
      <TodoList
        t={t}
        todos={filterTodos(todos, filter)}
        onToggle={toggle}
        onDelete={remove}
      />
    </main>
  );
}
