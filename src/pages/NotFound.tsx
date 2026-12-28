import React from 'react';
import { Shield, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface NotFoundProps {
  onNavigate: (route: string) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
        <Shield className="w-8 h-8" />
      </div>
      <div className="space-y-2">
        <h2 className="text-4xl font-extrabold text-white">404</h2>
        <p className="text-lg font-semibold text-gray-300">Sahifa topilmadi</p>
        <p className="text-sm text-gray-500 max-w-sm mx-auto">
          Siz qidirayotgan sahifa mavjud emas yoki boshqa manzilga ko'chirilgan.
        </p>
      </div>
      <Button
        variant="primary"
        leftIcon={<Home className="w-4 h-4" />}
        onClick={() => onNavigate('landing')}
      >
        Bosh Sahifaga Qaytish
      </Button>
    </div>
  );
};
