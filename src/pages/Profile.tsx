import React, { useState } from 'react';
import { getLanguage, setLanguage as saveLanguage, type Language } from '../i18nStore';
import { User, Phone, Globe, Bell, Shield, Trash2, CheckCircle2, Lock, Save, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

interface ProfileProps {
  onNavigate: (route: string) => void;
}

const profileKey = 'ahu.profile';
interface LocalProfile {
  displayName: string; phone: string; email: string; region: string;
  language: Language; smsNotif: boolean; emailNotif: boolean;
}
function loadProfile(): LocalProfile {
  const defaults: LocalProfile = {
    displayName: '', phone: '',
    email: '', region: '',
    language: getLanguage(), smsNotif: true, emailNotif: false
  };
  try {
    const saved = JSON.parse(localStorage.getItem(profileKey) ?? 'null') as Partial<LocalProfile> | null;
    return { ...defaults, ...saved, language: getLanguage() };
  } catch { return defaults; }
}
export const Profile: React.FC<ProfileProps> = () => {
  const [initial] = useState(loadProfile);
  const [region, setRegion] = useState(initial.region);
  const [saveError, setSaveError] = useState('');
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [phone, setPhone] = useState(initial.phone);
  const [email, setEmail] = useState(initial.email);
  const [language, setLanguage] = useState<Language>(initial.language);
  const [smsNotif, setSmsNotif] = useState(initial.smsNotif);
  const [emailNotif, setEmailNotif] = useState(initial.emailNotif);
  const [isSaved, setIsSaved] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(profileKey, JSON.stringify({ displayName, phone, email, region, language, smsNotif, emailNotif }));
      saveLanguage(language);
      setSaveError('');
    } catch { setSaveError("Profilni saqlab bo‘lmadi."); return; }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      {/* Header Profile Summary */}
      <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#12151c] border border-[#272f42] p-6 sm:p-8 rounded-3xl">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-extrabold shadow-2xl shadow-blue-500/30">
          {displayName.charAt(0)}
        </div>
        <div className="text-center sm:text-left space-y-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-2xl font-bold text-white">{displayName}</h2>
          </div>
          <p className="text-xs text-gray-400">{region} • Avtomobil Xaridori</p>
        </div>
      </div>

      {isSaved && (
        <div className="p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-emerald-400 text-sm animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Profil ma'lumotlari muvaffaqiyatli saqlandi!</span>
        </div>
      )}

      {/* Profile Edit Form */}
      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-blue-400" />
          Asosiy Ma'lumotlar va Maxfiylik
        </h3>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="F.I.Sh. (To'liq Ism)"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
            <Input
              label="Telefon Raqam"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Elektron Pochta (Email)"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="space-y-1.5">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-400">
                Afzal Ko'rilgan Til
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full rounded-xl bg-[#12151c] border border-[#272f42] text-gray-100 text-sm py-3 px-4 focus:outline-none focus:border-blue-500"
              >
                <option value="uz">O'zbekcha (Latin)</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          <Input label="Viloyat / Hudud" value={region} onChange={e => setRegion(e.target.value)} required />
          {saveError && <p role="alert" className="text-red-400">{saveError}</p>}
          <div className="pt-4 border-t border-[#272f42] space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-400" />
              Bildirishnoma Sozlamalari
            </h4>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer p-3 rounded-xl bg-[#090a0f] border border-[#272f42]">
                <span className="text-sm text-gray-300">SMS bildirishnomalari (O'zbekiston bo'ylab)</span>
                <input
                  type="checkbox"
                  checked={smsNotif}
                  onChange={(e) => setSmsNotif(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer p-3 rounded-xl bg-[#090a0f] border border-[#272f42]">
                <span className="text-sm text-gray-300">Email orqali hisobot yuborish</span>
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
            </div>
          </div>

          <div className="pt-4">
            <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
              O'zgarishlarni Saqlash
            </Button>
          </div>
        </form>
      </Card>

      {/* Account Security & Privacy Policies */}
      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-400" />
          Maxfiylik va Qonuniy Roziliklar (Consent Management)
        </h3>

        <div className="space-y-3 text-xs text-gray-300">
          <div className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">Foydalanish Shartlari va Maxfiylik Siyosati (v1.2)</p>
              <p className="text-gray-400">Qabul qilingan sana: 2026-01-01</p>
            </div>
            <Badge variant="success">Faol</Badge>
          </div>
          <div className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">Avtomobil tarixini qayta ishlash roziligi</p>
              <p className="text-gray-400">Qabul qilingan sana: 2026-01-01</p>
            </div>
            <Badge variant="success">Faol</Badge>
          </div>
        </div>

        <div className="pt-4 border-t border-[#272f42] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-red-400">Hisobni O'chirish</h4>
            <p className="text-xs text-gray-500">Barcha shaxsiy ma'lumotlarni qonuniy tartibda o'chirishni talab qilish.</p>
          </div>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<Trash2 className="w-4 h-4" />}
            onClick={() => setShowDeleteModal(true)}
          >
            Hisobni O'chirish
          </Button>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Hisobni O'chirishni Tasdiqlash"
        maxWidth="sm"
      >
        <div className="space-y-4 text-sm text-gray-300">
          <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-xl flex items-start gap-3 text-red-400">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>Haqiqatan ham hisobingizni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.</p>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowDeleteModal(false)}>
              Bekor qilish
            </Button>
            <Button variant="danger" className="flex-1" onClick={() => { setShowDeleteModal(false); alert("Hisobni o'chirish so'rovi yuborildi."); }}>
              O'chirish
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
