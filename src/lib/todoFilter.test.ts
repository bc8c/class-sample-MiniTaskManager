import { describe, expect, it } from 'vitest';
import { filterTodos } from './todoFilter';
import type { Todo } from '../types';

const todos: Todo[] = [
  { id: '1', title: '장 보기', done: false },
  { id: '2', title: '설거지', done: true },
  { id: '3', title: '운동하기', done: false },
];

describe('filterTodos', () => {
  it('all이면 모든 항목을 반환한다', () => {
    expect(filterTodos(todos, 'all')).toHaveLength(3);
  });

  it('active면 완료하지 않은 항목만 반환한다', () => {
    const result = filterTodos(todos, 'active');
    expect(result.map((todo) => todo.id)).toEqual(['1', '3']);
  });

  it('done이면 완료한 항목만 반환한다', () => {
    const result = filterTodos(todos, 'done');
    expect(result.map((todo) => todo.id)).toEqual(['2']);
  });
});
