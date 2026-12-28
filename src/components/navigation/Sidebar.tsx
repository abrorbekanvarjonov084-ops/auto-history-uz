import React from 'react';
import { translate } from '../../translate';
import { 
  Home, 
  Search, 
  FileText, 
  Wrench, 
  Award, 
  ShieldAlert, 
  User, 
  Settings, 
  LogOut, 
  Car, 
  X,
  Sparkles
} from 'lucide-react';
import { soundEngine } from '../../services/soundEngine';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  isOpen,
  onClose
}) => {
  const menuItems = [
    { id: 'landing', label: 'Bosh Sahifa', icon: Home },
    { id: 'search', label: 'VIN Kod orqali qidirish', icon: Search },
    { id: 'buyer', label: 'Xaridor Kabineti', icon: Car },
    { id: 'report', label: 'Avtomobil Hisoboti', icon: FileText },
    { id: 'workshop', label: 'Ustaxona Boshqaruvi', icon: Wrench },
    { id: 'expert', label: 'Ekspert Baholash', icon: Award },
    { id: 'admin', label: 'Super Admin', icon: ShieldAlert },
    { id: 'profile', label: 'Mening Profilim', icon: User },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
  ];

  const handleItemClick = (id: string) => {
    soundEngine.playButtonClick();
    onNavigate(id);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden transition-opacity"
        />
      )}

      <aside className={`fixed top-[68px] left-0 z-50 h-[calc(100vh-68px)] w-72 glass-futuristic border-r border-white/10 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="lg:hidden flex justify-end px-4 py-2">
          <button onClick={onClose} aria-label="Menyuni yopish" className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
          <p className="px-3 text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2 font-mono">Asosiy Modullar</p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                onMouseEnter={() => soundEngine.playHoverTick()}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{translate(item.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Logout */}
        <div className="p-4 border-t border-white/10 bg-black/40">
          <button
            onClick={() => {
              soundEngine.playButtonClick();
              onNavigate('login');
            }}
            onMouseEnter={() => soundEngine.playHoverTick()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Tizimdan chiqish</span>
          </button>
        </div>
      </aside>
    </>
  );
};
