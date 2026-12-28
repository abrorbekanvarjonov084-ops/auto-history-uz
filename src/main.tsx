import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { useLanguage, getLanguage } from './i18nStore';

document.documentElement.lang = getLanguage();
function LocalizedApp() {
  useLanguage();
  return <App />;
}

createRoot(document.getElementById('root')!).render(<LocalizedApp />);

if (import.meta.env.PROD && window.isSecureContext && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(error => {
      console.warn('Service worker ro‘yxatdan o‘tmadi.', error);
    });
  });
}
