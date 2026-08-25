import type { Filter } from '../types';
import type { Messages } from '../lib/messages';

type Props = {
  t: Messages;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearDone: () => void;
};

const FILTERS: { value: Filter; key: keyof Messages }[] = [
  { value: 'all', key: 'filterAll' },
  { value: 'active', key: 'filterActive' },
  { value: 'done', key: 'filterDone' },
];

export function TodoToolbar({
  t,
  filter,
  onFilterChange,
  onClearDone,
}: Props) {
  return (
    <div className="toolbar">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={filter === item.value ? 'selected' : ''}
          onClick={() => onFilterChange(item.value)}
        >
          {t[item.key]}
        </button>
      ))}
      <button onClick={onClearDone}>{t.clearDoneButton}</button>
    </div>
  );
}
