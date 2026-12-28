import React, { useState } from 'react';
import { Shield, User, Phone, Lock, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface RegistrationProps {
  onNavigate: (route: string) => void;
}

export const Registration: React.FC<RegistrationProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [region, setRegion] = useState('Farg‘ona');
  const [role, setRole] = useState('buyer');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNavigate('buyer');
    }, 1000);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-blue-600 items-center justify-center text-white shadow-xl shadow-blue-600/30 mb-2">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Ro'yxatdan O'tish</h2>
          <p className="text-xs text-gray-400">AUTO HISTORY UZ platformasiga qo'shiling</p>
        </div>

        <Card variant="glass" className="p-6 sm:p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              label="F.I.Sh."
              leftIcon={<User className="w-4 h-4" />}
              placeholder="Ism Familiya"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Telefon Raqam"
              leftIcon={<Phone className="w-4 h-4" />}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-400">
                Viloyat / Hudud
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-xl bg-[#12151c] border border-[#272f42] text-gray-100 text-sm py-3 px-4 focus:outline-none focus:border-blue-500"
              >
                <option value="Farg‘ona">Farg'ona viloyati</option>
                <option value="Andijon">Andijon viloyati</option>
                <option value="Namangan">Namangan viloyati</option>
                <option value="Toshkent">Toshkent shahri</option>
                <option value="Boshqa">Boshqa hudud</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-400">
                Foydalanuvchi Turi
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl bg-[#12151c] border border-[#272f42] text-gray-100 text-sm py-3 px-4 focus:outline-none focus:border-blue-500"
              >
                <option value="buyer">Avtomobil Xaridori</option>
                <option value="owner">Avtomobil Egasi</option>
                <option value="workshop">Ustaxona Vakili</option>
                <option value="expert">Mustaqil Ekspert</option>
              </select>
            </div>

            <Input
              label="Parol"
              type="password"
              leftIcon={<Lock className="w-4 h-4" />}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Hisob Yaratish
            </Button>
          </form>

          <div className="text-center pt-4 border-t border-[#272f42]">
            <p className="text-xs text-gray-400">
              Hisobingiz bormi?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-blue-400 font-semibold hover:underline"
              >
                Tizimga kirish
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
