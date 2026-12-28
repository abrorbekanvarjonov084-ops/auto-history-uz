import React from 'react';
import { translate } from '../../translate';
import { Home, Search, Car, Wrench, User } from 'lucide-react';
import { soundEngine } from '../../services/soundEngine';

interface BottomNavProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  const tabs = [
    { id: 'landing', label: 'Bosh sahifa', icon: Home },
    { id: 'search', label: 'Qidirish', icon: Search },
    { id: 'buyer', label: 'Xaridor', icon: Car },
    { id: 'workshop', label: 'Ustaxona', icon: Wrench },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const handleTabClick = (id: string) => {
    soundEngine.playButtonClick();
    onNavigate(id);
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-futuristic border-t border-white/10 px-4 py-2 flex items-center justify-around shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentRoute === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
              isActive 
                ? 'text-cyan-400 font-bold scale-105' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'drop-shadow-[0_0_8px_#22d3ee]' : ''}`} />
            <span className="text-[10px]">{translate(tab.label)}</span>
          </button>
        );
      })}
    </nav>
  );
};
