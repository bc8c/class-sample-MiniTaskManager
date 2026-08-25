export type Todo = {
  id: string;
  title: string;
  done: boolean;
};

export type Filter = 'all' | 'active' | 'done';

export type Lang = 'ko' | 'en';
