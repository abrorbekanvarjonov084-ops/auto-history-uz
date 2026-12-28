import React, { useState } from 'react';
import { Award, CheckCircle2, FileText, Plus, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { DataTable } from '../components/ui/DataTable';
import { ExpertInspectionManager } from '../components/expert/ExpertInspectionManager';

interface ExpertDashboardProps {
  onNavigate: (route: string) => void;
}

export const ExpertDashboard: React.FC<ExpertDashboardProps> = () => {
  const [activeTab, setActiveTab] = useState<'inspections' | 'new_order'>('new_order');

  const inspections = [
    { id: 'EXP-REP-98124', vin: 'Z7T350LC0P1234567', station: 'Farg‘ona Diagnostika', condition: 'A’lo (92/100)', date: '2026-11-15', status: 'Tasdiqlangan' },
    { id: 'EXP-REP-94021', vin: 'XW7ZZZAE0NK889214', station: 'Andijon Expert Markazi', condition: 'Yaxshi (78/100)', date: '2026-10-20', status: 'Tasdiqlangan' },
    { id: 'EXP-REP-91002', vin: '1FACP43N8WF109823', station: 'Namangan Master Ko‘rik', condition: 'A’lo (96/100)', date: '2026-09-02', status: 'Tasdiqlangan' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-950/40 via-[#12151c] to-[#12151c] p-6 sm:p-8 rounded-3xl border border-indigo-500/20">
        <div className="space-y-2">
          <Badge variant="accent">Mustaqil Ekspert Paneli</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Ekspertiza va Ko'rik Markazi</h2>
          <p className="text-sm text-gray-300">
            Avtomobillarni 9-yo'nalishli diagnostikadan o'tkazing va kriptografik imzolangan hisobot tayyorlang.
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={activeTab === 'new_order' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('new_order')}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Yangi Diagnostika
          </Button>
          <Button 
            variant={activeTab === 'inspections' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('inspections')}
            leftIcon={<FileText className="w-4 h-4" />}
          >
            Bayonnomalar Ro'yxati
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">O'tkazilgan Ko'riklar</p>
          <p className="text-3xl font-extrabold text-white">128 ta</p>
          <p className="text-xs text-emerald-400">Barchasi elektron imzolangan</p>
        </Card>
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Sertifikatlangan Ekspert</p>
          <p className="text-3xl font-extrabold text-indigo-400">Faol (#7821)</p>
          <p className="text-xs text-gray-400">Farg'ona, Andijon, Namangan</p>
        </Card>
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Aniqlik Reytingi</p>
          <p className="text-3xl font-extrabold text-emerald-400">99.9%</p>
          <p className="text-xs text-gray-400">Kalibratsiyalangan uskunalar</p>
        </Card>
      </div>

      {activeTab === 'new_order' && (
        <ExpertInspectionManager vin="Z7T350LC0P1234567" />
      )}

      {activeTab === 'inspections' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Tizimdagi So'nggi Ekspertiza Bayonnomalari</h3>
          <DataTable
            columns={[
              { header: 'Bayonnoma ID', accessor: (row: any) => <span className="font-mono text-xs font-bold text-blue-400">{row.id}</span> },
              { header: 'VIN Kod', accessor: (row: any) => <span className="font-mono text-xs text-gray-300">{row.vin}</span> },
              { header: 'Ko\'rik Stansiyasi', accessor: 'station' },
              { header: 'Umumiy Holat', accessor: (row: any) => <Badge variant="success">{row.condition}</Badge> },
              { header: 'Sana', accessor: 'date' },
              { header: 'Holati', accessor: (row: any) => <Badge variant="accent">{row.status}</Badge> }
            ]}
            data={inspections}
            keyExtractor={(row) => row.id}
          />
        </div>
      )}
    </div>
  );
};
