import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Users, 
  Database, 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  Globe, 
  Activity, 
  Terminal, 
  Layers,
  Award,
  Building2
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { DataTable } from '../components/ui/DataTable';
import { AuditLogViewer } from '../components/admin/AuditLogViewer';
import { FraudAlertsQueue } from '../components/admin/FraudAlertsQueue';
import { SecurityRLSAuditView } from '../components/admin/SecurityRLSAuditView';
import { ExternalIntegrationsSandbox } from '../components/admin/ExternalIntegrationsSandbox';
import { SystemHealthMonitoring } from '../components/admin/SystemHealthMonitoring';
import { IntegrationTestRunner } from '../components/admin/IntegrationTestRunner';

interface AdminDashboardProps {
  onNavigate: (route: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = () => {
  // Standalone Administration Consoles (Prompt 44 + User Preference)
  const [activeConsole, setActiveConsole] = useState<'security' | 'users' | 'integrations' | 'test_runner'>('security');

  const users = [
    { id: '1', name: 'Xaridor', phone: '—', role: 'Xaridor', region: 'Farg‘ona', status: 'Faol' },
    { id: '2', name: 'Anvar Sultonov', phone: '+998 91 987 65 43', role: 'Ustaxona Admin', region: 'Andijon', status: 'Faol' },
    { id: '3', name: 'Dilshodbek T.', phone: '+998 93 555 44 33', role: 'Mustaqil Ekspert', region: 'Namangan', status: 'Faol' },
    { id: '4', name: 'Nodirbek Aliyev', phone: '+998 97 111 22 33', role: 'Mustaqil Ekspert', region: 'Farg‘ona', status: 'Faol' },
  ];

  const pendingWorkshops = [
    { id: 'ws_01', name: "Vodiy Avto Diagnostika Servis", region: "Namangan", docs: "Guvohnoma va Litsenziya", status: "Kutilmoqda" },
    { id: 'ws_02', name: "Qo'qon Master Tuning", region: "Farg'ona", docs: "Kompaniya Nizomi", status: "Kutilmoqda" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-red-950/40 via-[#12151c] to-[#12151c] p-6 sm:p-8 rounded-3xl border border-red-500/20">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="danger">Super Admin Boshqaruv Markazi</Badge>
            <Badge variant="accent">Prompts 41–50 Yakuniy Bosqich</Badge>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">AUTO HISTORY UZ — Platforma Nazorati</h2>
          <p className="text-sm text-gray-300">
            Alohida boshqaruv konsollari: Xavfsizlik va Anti-Fraud, Foydalanuvchilar, Integratsiyalar va 22-modulli sinovlar.
          </p>
        </div>
      </div>

      {/* Standalone Console Switcher Tabs */}
      <div className="flex border-b border-[#272f42] overflow-x-auto gap-2 pb-1">
        <button
          onClick={() => setActiveConsole('security')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeConsole === 'security'
              ? 'border-red-500 text-red-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>1. Xavfsizlik & Anti-Fraud Konsoli</span>
        </button>

        <button
          onClick={() => setActiveConsole('users')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeConsole === 'users'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>2. Foydalanuvchilar & Ustaxonalar</span>
        </button>

        <button
          onClick={() => setActiveConsole('integrations')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeConsole === 'integrations'
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>3. Integratsiyalar & Monitoring</span>
        </button>

        <button
          onClick={() => setActiveConsole('test_runner')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeConsole === 'test_runner'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>4. 22-Modul Sinovlari & Deploy</span>
        </button>
      </div>

      {/* Console 1: Security & Anti-Fraud */}
      {activeConsole === 'security' && (
        <div className="space-y-8 animate-fadeIn">
          <FraudAlertsQueue />
          <SecurityRLSAuditView />
          <AuditLogViewer />
        </div>
      )}

      {/* Console 2: Users & Organization Management */}
      {activeConsole === 'users' && (
        <div className="space-y-8 animate-fadeIn">
          {/* User List */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Ro'yxatdan O'tgan Foydalanuvchilar va Rollar
            </h3>
            <DataTable
              columns={[
                { header: 'F.I.Sh.', accessor: 'name' },
                { header: 'Telefon', accessor: 'phone' },
                { header: 'Tizimdagi Rol', accessor: (row: any) => <Badge variant="accent">{row.role}</Badge> },
                { header: 'Hudud', accessor: 'region' },
                { header: 'Holati', accessor: (row: any) => <Badge variant="success">{row.status}</Badge> }
              ]}
              data={users}
              keyExtractor={(row) => row.id}
            />
          </div>

          {/* Pending Workshop Approvals */}
          <Card variant="glass" className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-400" />
                  Yangi Ustaxonalar Akkreditatsiyasi Navbati
                </h4>
                <p className="text-xs text-gray-400">Hamkor ustaxonalar litsenziyalari va rasmiy arizalarini ko'rib chiqish</p>
              </div>
              <Badge variant="warning">2 Ta Ariza Kutilmoqda</Badge>
            </div>

            <div className="space-y-3">
              {pendingWorkshops.map((ws) => (
                <div key={ws.id} className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <h5 className="font-bold text-white text-sm">{ws.name}</h5>
                    <p className="text-gray-400">{ws.region} viloyati • Hujjatlar: {ws.docs}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="primary" size="sm" onClick={() => alert(`${ws.name} tasdiqlandi va platformaga qo'shildi!`)}>
                      Tasdiqlash
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => alert("Ariza rad etildi.")}>
                      Rad Etish
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Console 3: Integrations & Health */}
      {activeConsole === 'integrations' && (
        <div className="space-y-8 animate-fadeIn">
          <ExternalIntegrationsSandbox />
          <SystemHealthMonitoring />
        </div>
      )}

      {/* Console 4: Full System Integration Test Runner & Release */}
      {activeConsole === 'test_runner' && (
        <div className="space-y-8 animate-fadeIn">
          <IntegrationTestRunner />
        </div>
      )}
    </div>
  );
};
