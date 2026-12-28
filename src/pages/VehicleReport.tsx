import React, { useState } from 'react';
import { Vehicle, TimelineEvent, RiskWarning } from '../types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { VehicleBodyVisualizer, BodyPart } from '../components/automotive/VehicleBodyVisualizer';
import { WorkshopRankingList } from '../components/automotive/WorkshopRankingList';
import { VehicleHistoryTimeline } from '../components/trust/VehicleHistoryTimeline';
import { RiskDiagnosticsCard } from '../components/trust/RiskDiagnosticsCard';
import { ExpertInspectionManager } from '../components/expert/ExpertInspectionManager';
import { PrintableVehicleReportModal } from '../components/trust/PrintableVehicleReportModal';
import { findSelectedVehicle } from '../services/vehicleStore';
import { demoVehicle } from '../services/vehicleDemo';
import { riskEngine } from '../services/riskEngine';
import { 
  ShieldCheck, 
  Car, 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  ArrowLeft, 
  Printer,
  Clock,
  Award,
  Layers
} from 'lucide-react';

interface VehicleReportProps {
  onNavigate: (route: string) => void;
}

export const VehicleReport: React.FC<VehicleReportProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'body' | 'risks' | 'expert'>('timeline');
  const [selectedPart, setSelectedPart] = useState<BodyPart | null>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const record = findSelectedVehicle();
  const vehicle = record?.vehicle;
  const timelineEvents = record?.events ?? [];
  const warnings: RiskWarning[] = vehicle?.id === demoVehicle.id ? riskEngine.evaluateVehicle(demoVehicle, timelineEvents) : [];
  if (!vehicle) return <Card variant="glass" className="m-8 p-6"><p>Avtomobil topilmadi. Ma’lumot mavjud emas.</p><Button onClick={() => onNavigate('search')}>Qidiruvga qaytish</Button></Card>;

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
          onClick={() => onNavigate('buyer')}
        >
          Orqaga qaytish
        </Button>

        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Printer className="w-4 h-4" />}
          onClick={() => setShowPrintModal(true)}
        >
          Rasmiy PDF Hisobotni Ochish
        </Button>
      </div>

      {/* Vehicle Summary Card */}
      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#272f42] pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="success">{record?.isDemo ? "Demo hisobot" : "Avtomobil hisoboti"}</Badge>
              <Badge variant="accent">{vehicle.region ?? 'Hudud aniqlanmagan'}</Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {vehicle.make} {vehicle.model} ({vehicle.year})
            </h2>
            <p className="text-sm font-mono text-gray-400">
              VIN: {vehicle.vin} • Raqam: {vehicle.plateNumber}
            </p>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-center">
            <p className="text-xs uppercase font-semibold text-emerald-400">Ishonch Balli</p>
            <p className="text-3xl font-extrabold text-emerald-400">
              {vehicle.safetyScore ?? '—'} <span className="text-sm text-gray-400">/100</span>
            </p>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42]">
            <p className="text-xs text-gray-400">Yurgan Masofasi (Probeg)</p>
            <p className="text-lg font-bold text-white mt-1">{vehicle.mileage?.toLocaleString() ?? '—'} km</p>
          </div>
          <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42]">
            <p className="text-xs text-gray-400">Dvigatel Hajmi</p>
            <p className="text-lg font-bold text-white mt-1">{vehicle.engineCapacity ?? '—'} ({vehicle.fuelType ?? '—'})</p>
          </div>
          <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42]">
            <p className="text-xs text-gray-400">Avariyalar Soni</p>
            <p className="text-lg font-bold text-emerald-400 mt-1">{vehicle.accidentCount == null ? 'Ma’lumot mavjud emas' : vehicle.accidentCount + ' ta'}</p>
          </div>
          <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42]">
            <p className="text-xs text-gray-400">Ustaxona Xizmatlari</p>
            <p className="text-lg font-bold text-white mt-1">{vehicle.repairCount == null ? 'Ma’lumot mavjud emas' : vehicle.repairCount + ' marta'}</p>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs for Deep Inspection */}
      <div className="flex border-b border-[#272f42] overflow-x-auto gap-2">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeTab === 'timeline'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Xronologik Tarix (Timeline)</span>
        </button>

        <button
          onClick={() => setActiveTab('risks')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeTab === 'risks'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Xavf va Tashxis ({warnings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('body')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeTab === 'body'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Kuzov va Bo'yoq Xaritasi</span>
        </button>

        <button
          onClick={() => setActiveTab('expert')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
            activeTab === 'expert'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Mustaqil Ekspertiza</span>
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'timeline' && (
        <VehicleHistoryTimeline events={timelineEvents} />
      )}

      {activeTab === 'risks' && (
        <RiskDiagnosticsCard 
          warnings={warnings} 
          onConsultExpert={() => setActiveTab('expert')} 
        />
      )}

      {activeTab === 'body' && (
        <div className="space-y-6">
          <VehicleBodyVisualizer showDemo={vehicle.id === demoVehicle.id} onPartSelect={(part) => setSelectedPart(part)} />
          {selectedPart && <Card variant="glass" className="p-6 space-y-2">
            <h3 className="text-lg font-bold text-white">{selectedPart.nameUz}</h3>
            <p>Holati · {selectedPart.status.replace(/_/g, ' ')}</p>
            <p>Sana · {selectedPart.date ?? 'Ma’lumot mavjud emas'}</p>
            <p>Izoh · {selectedPart.notes ?? 'Ma’lumot mavjud emas'}</p>
          </Card>}
          <WorkshopRankingList />
        </div>
      )}

      {activeTab === 'expert' && vehicle.id === demoVehicle.id && (
        <ExpertInspectionManager vin={vehicle.vin} />
      )}

      {activeTab === 'expert' && vehicle.id !== demoVehicle.id && <p>Ekspert xulosasi mavjud emas.</p>}
      {/* Printable Report Modal */}
      <PrintableVehicleReportModal
        isOpen={showPrintModal}
        onClose={() => setShowPrintModal(false)}
        vehicle={vehicle}
        timelineEvents={timelineEvents}
        warnings={warnings}
      />
    </div>
  );
};
