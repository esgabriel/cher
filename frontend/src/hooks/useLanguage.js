import { useState, useEffect } from 'react';

const KEY_LANG = 'ds_lang';

export const useLanguage = () => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(KEY_LANG) || 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.lang = lang;
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(KEY_LANG, lang);
    } catch {}
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'es' : 'en');
  };

  return { lang, setLang, toggleLang };
};