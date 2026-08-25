import type { Lang } from '../types';

export type Messages = {
  inputPlaceholder: string;
  addButton: string;
  filterAll: string;
  filterActive: string;
  filterDone: string;
  clearDoneButton: string;
  deleteButton: string;
  emptyMessage: string;
  languageLabel: string;
};

export const MESSAGES: Record<Lang, Messages> = {
  ko: {
    inputPlaceholder: '할 일을 입력하세요',
    addButton: '추가',
    filterAll: '전체',
    filterActive: '진행 중',
    filterDone: '완료',
    clearDoneButton: '완료 항목 삭제',
    deleteButton: '삭제',
    emptyMessage: '할 일이 없습니다.',
    languageLabel: '언어 선택',
  },
  en: {
    inputPlaceholder: 'Enter a task',
    addButton: 'Add',
    filterAll: 'All',
    filterActive: 'Active',
    filterDone: 'Done',
    clearDoneButton: 'Clear completed',
    deleteButton: 'Delete',
    emptyMessage: 'No tasks yet.',
    languageLabel: 'Select language',
  },
};

export const LANGUAGES: { value: Lang; label: string }[] = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
];
