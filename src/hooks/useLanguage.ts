import { useEffect, useState } from 'react';
import type { Lang } from '../types';
import { loadLang, saveLang } from '../lib/storage';
import { MESSAGES } from '../lib/messages';

function detectLang(): Lang {
  return navigator.language.startsWith('ko') ? 'ko' : 'en';
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => loadLang() ?? detectLang());

  useEffect(() => {
    saveLang(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return {
    lang,
    setLang,
    t: MESSAGES[lang],
  };
}
