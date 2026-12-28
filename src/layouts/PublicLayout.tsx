import React from 'react';
import { Navbar } from '../components/navigation/Navbar';
import { BottomNav } from '../components/navigation/BottomNav';
import { OfflineIndicator } from '../components/pwa/OfflineIndicator';

interface PublicLayoutProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  return (
    <div className="min-h-screen bg-[#090a0f] text-gray-100 flex flex-col">
      <Navbar currentRoute={currentRoute} onNavigate={onNavigate} />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <BottomNav currentRoute={currentRoute} onNavigate={onNavigate} />
      <OfflineIndicator />
    </div>
  );
};
