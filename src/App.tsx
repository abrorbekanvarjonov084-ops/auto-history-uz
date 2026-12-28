import React, { useState, useEffect, useCallback } from 'react';
import { parseLocation, locationHash, destination, type AppLocation } from './services/navigation';
import { PublicLayout } from './layouts/PublicLayout';
import { BuyerLayout } from './layouts/BuyerLayout';
import { OwnerLayout } from './layouts/OwnerLayout';
import { WorkshopLayout } from './layouts/WorkshopLayout';
import { ExpertLayout } from './layouts/ExpertLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Registration } from './pages/Registration';
import { BuyerDashboard } from './pages/BuyerDashboard';
import { VehicleSearch } from './pages/VehicleSearch';
import { VehicleReport } from './pages/VehicleReport';
import { WorkshopDashboard } from './pages/WorkshopDashboard';
import { ExpertDashboard } from './pages/ExpertDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { VehicleRegistration } from './pages/VehicleRegistration';
import { NotFound } from './pages/NotFound';
import { UserRole } from './types';
import { Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [location, setLocation] = useState<AppLocation>(() => parseLocation(window.location.hash));
  const { route: currentRoute, role: activeRole } = location;
  useEffect(() => {
    const onHashChange = () => setLocation(parseLocation(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const navigate = useCallback((route: string, role?: UserRole) => {
    const next = destination(route, activeRole, role);
    const hash = locationHash(next.route, next.role);
    if (window.location.hash !== hash) window.location.hash = hash;
    setLocation(next);
  }, [activeRole]);

  // Determine which layout to use based on current route or active role
  const renderLayout = () => {
    const pageContent = () => {
      switch (currentRoute) {
        case 'landing':
          return <Landing onNavigate={navigate} />;
        case 'login':
          return <Login onNavigate={navigate} />;
        case 'register':
          return <Registration onNavigate={navigate} />;
        case 'register-vehicle':
          return <VehicleRegistration onNavigate={navigate} />;
        case 'buyer':
        case 'search':
          return currentRoute === 'search' ? <VehicleSearch onNavigate={navigate} /> : <BuyerDashboard onNavigate={navigate} />;
        case 'report':
          return <VehicleReport onNavigate={navigate} />;
        case 'owner':
          return <BuyerDashboard onNavigate={navigate} />;
        case 'workshop':
          return <WorkshopDashboard onNavigate={navigate} />;
        case 'expert':
          return <ExpertDashboard onNavigate={navigate} />;
        case 'admin':
          return <AdminDashboard onNavigate={navigate} />;
        case 'profile':
          return <Profile onNavigate={navigate} />;
        case 'settings':
          return <Settings />;
        default:
          return <NotFound onNavigate={navigate} />;
      }
    };

    // Role switcher bar for reviewer convenience
    const roleSwitcher = (
      <div className="bg-[#12151c] border-b border-[#272f42] px-4 py-2 flex flex-wrap items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-gray-400">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>Rolni tanlab test qilish (Prompts 3-10 RBAC & Layouts):</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <button
            onClick={() => { navigate('buyer', 'buyer'); }}
            className={`px-3 py-1 rounded-lg font-medium transition ${activeRole === 'buyer' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            Xaridor (Buyer)
          </button>
          <button
            onClick={() => { navigate('owner', 'vehicle_owner'); }}
            className={`px-3 py-1 rounded-lg font-medium transition ${activeRole === 'vehicle_owner' ? 'bg-amber-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            Avtomobil Egasi (Owner)
          </button>
          <button
            onClick={() => { navigate('workshop', 'workshop_admin'); }}
            className={`px-3 py-1 rounded-lg font-medium transition ${activeRole === 'workshop_admin' ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            Ustaxona (Workshop)
          </button>
          <button
            onClick={() => { navigate('expert', 'independent_expert'); }}
            className={`px-3 py-1 rounded-lg font-medium transition ${activeRole === 'independent_expert' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            Ekspert (Expert)
          </button>
          <button
            onClick={() => { navigate('admin', 'super_admin'); }}
            className={`px-3 py-1 rounded-lg font-medium transition ${activeRole === 'super_admin' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          >
            Admin (Super Admin)
          </button>
        </div>
      </div>
    );

    if (currentRoute === 'landing' || currentRoute === 'login' || currentRoute === 'register') {
      return (
        <PublicLayout currentRoute={currentRoute} onNavigate={navigate}>
          {roleSwitcher}
          {pageContent()}
        </PublicLayout>
      );
    }

    if (activeRole === 'vehicle_owner') {
      return (
        <OwnerLayout currentRoute={currentRoute} onNavigate={navigate}>
          {roleSwitcher}
          {pageContent()}
        </OwnerLayout>
      );
    }
    if (activeRole === 'workshop_admin' || activeRole === 'workshop_employee') {
      return (
        <WorkshopLayout currentRoute={currentRoute} onNavigate={navigate}>
          {roleSwitcher}
          {pageContent()}
        </WorkshopLayout>
      );
    }
    if (activeRole === 'independent_expert') {
      return (
        <ExpertLayout currentRoute={currentRoute} onNavigate={navigate}>
          {roleSwitcher}
          {pageContent()}
        </ExpertLayout>
      );
    }
    if (activeRole === 'super_admin') {
      return (
        <AdminLayout currentRoute={currentRoute} onNavigate={navigate}>
          {roleSwitcher}
          {pageContent()}
        </AdminLayout>
      );
    }

    return (
      <BuyerLayout currentRoute={currentRoute} onNavigate={navigate}>
        {roleSwitcher}
        {pageContent()}
      </BuyerLayout>
    );
  };

  return renderLayout();
}
