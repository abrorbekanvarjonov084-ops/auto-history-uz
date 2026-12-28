import React from 'react';
import { TimelineEvent, RiskWarning } from '../../types';
import type { ReportVehicle } from '../../services/vehicleStore';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Shield, Printer, QrCode, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface PrintableVehicleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: ReportVehicle;
  timelineEvents: TimelineEvent[];
  warnings: RiskWarning[];
}

export const PrintableVehicleReportModal: React.FC<PrintableVehicleReportModalProps> = ({
  isOpen,
  onClose,
  vehicle,
  timelineEvents,
  warnings
}) => {
  const reportId = `UZ-REP-2026-${vehicle.plateNumber.replace(/\s+/g, '')}`;
  const printTimestamp = new Date().toLocaleString('uz-UZ');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Rasmiy Avtomobil Tarixi Hisoboti (PDF / Chop etish)"
      maxWidth="xl"
    >
      <div className="space-y-6 text-gray-200" id="printable-report">
        {/* Document Header */}
        <div className="border-b-2 border-blue-500 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-extrabold shadow">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-wide">AUTO HISTORY UZ</h2>
              <p className="text-xs text-blue-400">O'zbekiston Avtomobil Ishonch va Tarix Platformasi</p>
            </div>
          </div>
          <div className="text-right text-xs text-gray-400">
            <p className="font-mono text-white font-bold">Hujjat #{reportId}</p>
            <p>Generatsiya vaqti: {printTimestamp}</p>
          </div>
        </div>

        {/* Vehicle Identity Table */}
        <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42] space-y-2">
          <h3 className="text-xs uppercase font-bold text-gray-400">1. Avtomobil Identifikatsiyasi</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-gray-500 block">Marka / Model:</span>
              <strong className="text-white">{vehicle.make} {vehicle.model} ({vehicle.year})</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Davlat Raqami:</span>
              <strong className="text-white">{vehicle.plateNumber}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Oxirgi Probeg:</span>
              <strong className="text-emerald-400 font-mono">{vehicle.mileage?.toLocaleString() ?? "—"} km</strong>
            </div>
            <div>
              <span className="text-gray-500 block">VIN Kod:</span>
              <strong className="text-blue-400 font-mono">{vehicle.vin}</strong>
            </div>
          </div>
        </div>

        {/* Mandatory Legal Disclosure (Prompt 39) */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 space-y-1">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Muhim Rasmiy Eslatma:</span>
          </div>
          <p className="font-medium italic">
            "Tarixda yozuv yo‘qligi avtomobil hech qachon avariyaga uchramaganini anglatmaydi."
          </p>
          <p className="text-[11px] text-gray-400">
            Ushbu hisobot faqat platforma bilan hamkorlik qiluvchi sertifikatlangan ustaxonalar, akkreditatsiyadan o'tgan ekspertlar va rasmiy manbalardan olingan ma'lumotlar asosida shakllantirilgan.
          </p>
        </div>

        {/* Diagnostic Warnings Summary */}
        <div className="space-y-2">
          <h3 className="text-xs uppercase font-bold text-gray-400">2. Avtomobil Tashxisi va Ogohlantirishlar ({warnings.length} ta)</h3>
          <div className="space-y-2">
            {warnings.map((w, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-[#090a0f] border border-[#272f42] text-xs flex justify-between items-center">
                <span className="font-semibold text-white">{w.title}</span>
                <span className="text-[11px] text-gray-400">{w.source}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Events Table */}
        <div className="space-y-2">
          <h3 className="text-xs uppercase font-bold text-gray-400">3. Tasdiqlangan Xronologik Qaydlar</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#272f42] rounded-lg overflow-hidden">
              <thead className="bg-[#12151c] text-gray-400 border-b border-[#272f42]">
                <tr>
                  <th className="p-2.5">Sana</th>
                  <th className="p-2.5">Hodisa</th>
                  <th className="p-2.5">Manba</th>
                  <th className="p-2.5">Probeg</th>
                  <th className="p-2.5">Daraja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#272f42]">
                {timelineEvents.map((e) => (
                  <tr key={e.id}>
                    <td className="p-2.5 font-mono text-gray-300">{e.date}</td>
                    <td className="p-2.5 text-white font-medium">{e.title}</td>
                    <td className="p-2.5 text-gray-400">{e.source}</td>
                    <td className="p-2.5 font-mono text-emerald-400">{e.mileage ? `${e.mileage.toLocaleString()} km` : '—'}</td>
                    <td className="p-2.5 text-blue-400 font-bold">{e.reliability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Verification Footer & QR Mock */}
        <div className="border-t border-[#272f42] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-white p-1 flex items-center justify-center text-gray-900 shadow">
              <QrCode className="w-10 h-10" />
            </div>
            <div>
              <p className="font-bold text-white">Hisobot Haqiqiyligini Tekshirish</p>
              <p className="text-[11px]">QR kod orqali platformada elektron imzoni tekshiring</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] text-gray-500">SHA-256: 7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069</p>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Yopish
          </Button>
          <Button 
            variant="primary" 
            className="flex-1" 
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Hisobotni Chop Etish / PDF
          </Button>
        </div>
      </div>
    </Modal>
  );
};
