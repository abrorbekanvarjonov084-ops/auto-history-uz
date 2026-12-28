import { getLanguage } from './i18nStore';
import { dictionary, translationKey } from './translations';

export function translate(text: string): string {
  const language = getLanguage();
  if (language === 'uz') return text;
  const entry = dictionary.get(translationKey(text));
  if (!entry) return text;
  const leading = text.match(/^\s*/)?.[0] ?? '';
  const trailing = text.match(/\s*$/)?.[0] ?? '';
  return leading + entry[language] + trailing;
}
