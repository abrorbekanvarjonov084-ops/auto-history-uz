import { useSyncExternalStore } from 'react';

export type Language = 'uz' | 'ru' | 'en';
const key = 'ahu.language';
const listeners = new Set<() => void>();
function initialLanguage(): Language {
  try {
    const value = localStorage.getItem(key);
    return value === 'ru' || value === 'en' ? value : 'uz';
  } catch { return 'uz'; }
}
let language: Language = initialLanguage();
export function getLanguage() { return language; }
export function setLanguage(next: Language) {
  localStorage.setItem(key, next);
  language = next;
  document.documentElement.lang = next;
  listeners.forEach(listener => listener());
}
export function useLanguage() {
  return useSyncExternalStore(
    listener => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    getLanguage,
    () => 'uz' as Language
  );
}
