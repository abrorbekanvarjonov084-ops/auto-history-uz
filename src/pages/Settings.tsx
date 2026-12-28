import React from 'react';
import { useLanguage, setLanguage, type Language } from '../i18nStore';
import { Settings as SettingsIcon, Bell, Lock, Globe, Shield } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const Settings: React.FC = () => {
  const language = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-8 py-12 space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Tizim Sozlamalari</h2>
        <p className="text-sm text-gray-400">Bildirishnomalar, til va maxfiylik sozlamalari</p>
      </div>

      <div className="space-y-4">
        <Card variant="glass" className="p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-400" />
            Til va Mintaqa
          </h3>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-gray-300">Interfeys tili</span>
            <select aria-label="Interfeys tili" value={language} onChange={e => setLanguage(e.target.value as Language)} className="bg-[#090a0f] border border-[#272f42] rounded-xl px-3 py-2 text-sm text-white">
              <option value="uz">O'zbekcha (Latin)</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
          </div>
        </Card>

        <Card variant="glass" className="p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-400" />
            Bildirishnomalar
          </h3>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-gray-300">SMS bildirishnomalarni yoqish</span>
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600 rounded" />
          </div>
        </Card>
      </div>
    </div>
  );
};
