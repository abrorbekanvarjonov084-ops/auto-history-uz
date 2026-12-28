import type { Plugin } from 'vite';
import { dictionary, translationKey } from './src/translations.ts';

// Localize known static UI labels without modifying component behavior.
export function localizeJsx(): Plugin {
  return {
    name: 'localize-static-ui',
    enforce: 'pre',
    transform(source, id) {
      if (!id.replace(/\\/g, '/').includes('/src/') || !id.endsWith('.tsx')) return;
      let changed = false;
      const localized = source
        .replace(/>([^<>{}]*?)</g, (match, text: string) => {
          const cleaned = text.replace(/\s+/g, ' ').trim();
          if (!dictionary.has(translationKey(cleaned))) return match;
          changed = true;
          const leading = /^\s/.test(text) ? ' ' : '';
          const trailing = /\s$/.test(text) ? ' ' : '';
          return '>{localizeUiText(' + JSON.stringify(leading + cleaned + trailing) + ')}<';
        })
        .replace(/\b(label|placeholder|title|aria-label|helperText)="([^"\n]+)"/g, (match, name: string, value: string) => {
          if (!dictionary.has(translationKey(value))) return match;
          changed = true;
          return name + '={localizeUiText(' + JSON.stringify(value) + ')}';
        });
      if (!changed) return;
      return { code: "import { translate as localizeUiText } from '/src/translate';\n" + localized, map: null };
    }
  };
}
