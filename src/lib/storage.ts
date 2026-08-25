import type { Lang, Todo } from '../types';

const STORAGE_KEY = 'mini-task-manager.todos';
const LANG_KEY = 'mini-task-manager.lang';

export function loadTodos(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    return [];
  }

  try {
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function loadLang(): Lang | null {
  const raw = localStorage.getItem(LANG_KEY);
  if (raw === 'ko' || raw === 'en') {
    return raw;
  }

  return null;
}

export function saveLang(lang: Lang): void {
  localStorage.setItem(LANG_KEY, lang);
}
