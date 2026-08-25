import type { Lang } from '../types';
import { LANGUAGES } from '../lib/messages';

type Props = {
  lang: Lang;
  label: string;
  onChange: (lang: Lang) => void;
};

export function LanguageSwitcher({ lang, label, onChange }: Props) {
  return (
    <div className="language" role="group" aria-label={label}>
      {LANGUAGES.map((item) => (
        <button
          key={item.value}
          className={lang === item.value ? 'selected' : ''}
          aria-pressed={lang === item.value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
