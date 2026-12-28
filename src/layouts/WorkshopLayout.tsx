import React from 'react';
import { Navbar } from '../components/navigation/Navbar';
import { Sidebar } from '../components/navigation/Sidebar';
import { BottomNav } from '../components/navigation/BottomNav';
import { OfflineIndicator } from '../components/pwa/OfflineIndicator';

interface WorkshopLayoutProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  children: React.ReactNode;
}

export const WorkshopLayout: React.FC<WorkshopLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#090a0f] text-gray-100 flex flex-col">
      <Navbar currentRoute={currentRoute} onNavigate={onNavigate} onToggleSidebar={() => setIsSidebarOpen(true)} />
      <Sidebar currentRoute={currentRoute} onNavigate={onNavigate} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 lg:pl-72 flex flex-col pb-20 lg:pb-0">
        <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-4 py-2 text-xs text-emerald-300 font-medium text-center">
          Ustaxona Boshqaruvi • Rasmiy Xizmat Kiritish va Buyurtmalar
        </div>
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8">{children}</main>
      </div>
      <BottomNav currentRoute={currentRoute} onNavigate={onNavigate} />
      <OfflineIndicator />
    </div>
  );
};
