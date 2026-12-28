import React, { useState } from 'react';
import { Shield, Lock, Phone, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface LoginProps {
  onNavigate: (route: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNavigate('buyer');
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-blue-600 items-center justify-center text-white shadow-xl shadow-blue-600/30 mb-2">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Tizimga Kirish</h2>
          <p className="text-xs text-gray-400">AUTO HISTORY UZ hisobingizga kiring</p>
        </div>

        <Card variant="glass" className="p-6 sm:p-8 space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Telefon Raqam"
              leftIcon={<Phone className="w-4 h-4" />}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Parol"
              type="password"
              leftIcon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
              Kirish
            </Button>
          </form>

          <div className="text-center pt-4 border-t border-[#272f42]">
            <p className="text-xs text-gray-400">
              Hisobingiz yo'qmi?{' '}
              <button
                onClick={() => onNavigate('register')}
                className="text-blue-400 font-semibold hover:underline"
              >
                Ro'yxatdan o'tish
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
