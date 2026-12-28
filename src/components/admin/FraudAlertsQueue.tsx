import React, { useState } from 'react';
import { fraudDetectionService, FraudAlert } from '../../services/fraudDetectionService';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { AlertTriangle, AlertOctagon, ShieldAlert, CheckCircle2, Search, ArrowRight, Eye } from 'lucide-react';

export const FraudAlertsQueue: React.FC = () => {
  const [alerts, setAlerts] = useState<FraudAlert[]>(fraudDetectionService.getAlerts());
  const [selectedAlert, setSelectedAlert] = useState<FraudAlert | null>(null);

  const getSeverityBadge = (severity: FraudAlert['severity']) => {
    switch (severity) {
      case 'CRITICAL': return <Badge variant="danger">Qaltis</Badge>;
      case 'HIGH': return <Badge variant="warning">Yuqori</Badge>;
      case 'MEDIUM': return <Badge variant="info">O‘rta</Badge>;
      default: return <Badge variant="neutral">Past</Badge>;
    }
  };

  const getStatusBadge = (status: FraudAlert['status']) => {
    switch (status) {
      case 'NEW': return <Badge variant="danger">Yangi</Badge>;
      case 'UNDER_INVESTIGATION': return <Badge variant="warning">Tekshirilmoqda</Badge>;
      case 'RESOLVED_VALID': return <Badge variant="success">Hal Qilindi</Badge>;
      case 'DISMISSED_FALSE_POSITIVE': return <Badge variant="neutral">Soxta Ogohlantirish</Badge>;
    }
  };

  const handleUpdateStatus = (status: FraudAlert['status']) => {
    if (selectedAlert) {
      fraudDetectionService.updateAlertStatus(selectedAlert.id, status);
      setAlerts(fraudDetectionService.getAlerts());
      setSelectedAlert(null);
    }
  };

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-bold text-white">Shubhali Harakatlar va Firibgarlik Signallari (Anti-Fraud)</h3>
          </div>
          <p className="text-xs text-gray-400">
            Avtomatlashtirilgan 10 ta qoida asosida aniqlangan probeg burish, takroriy xeshlar va ruxsatsiz tahrirlar
          </p>
        </div>

        <div className="text-xs text-gray-400">
          Faol signallar: <strong className="text-white">{alerts.filter(a => a.status !== 'RESOLVED_VALID' && a.status !== 'DISMISSED_FALSE_POSITIVE').length} ta</strong>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#1a1f2c] text-gray-400 uppercase tracking-wider border-b border-[#272f42]">
            <tr>
              <th className="p-3">Qoida / Sabab</th>
              <th className="p-3">Daraja</th>
              <th className="p-3">Obyekt</th>
              <th className="p-3">Aniqlangan Vaqt</th>
              <th className="p-3">Holati</th>
              <th className="p-3 text-right">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#272f42]/60">
            {alerts.map((alert) => (
              <tr key={alert.id} className="hover:bg-[#1a1f2c]/50 transition">
                <td className="p-3 space-y-0.5">
                  <span className="font-bold text-white block">{alert.ruleName}</span>
                  <span className="text-gray-400 text-[11px] truncate max-w-xs block">{alert.reason}</span>
                </td>
                <td className="p-3">{getSeverityBadge(alert.severity)}</td>
                <td className="p-3 font-medium text-blue-400">{alert.entityName}</td>
                <td className="p-3 text-gray-400 font-mono">{alert.detectedAt}</td>
                <td className="p-3">{getStatusBadge(alert.status)}</td>
                <td className="p-3 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedAlert(alert)}
                    leftIcon={<Eye className="w-3.5 h-3.5" />}
                  >
                    Tekshirish
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Investigation Modal */}
      {selectedAlert && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedAlert(null)}
          title={`Tekshiruv Oynasi: ${selectedAlert.ruleName}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs text-gray-300">
            <div className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Obyekt:</span>
                <strong className="text-white font-medium">{selectedAlert.entityName}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Sabab:</span>
                <span className="text-amber-400 font-medium">{selectedAlert.reason}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Dalil tafsiloti:</span>
                <span className="text-gray-200">{selectedAlert.evidenceSummary}</span>
              </div>
              {selectedAlert.appealNotes && (
                <div className="pt-2 border-t border-[#272f42] text-blue-300">
                  <span>Izoh / Apellyatsiya: </span>
                  <em>{selectedAlert.appealNotes}</em>
                </div>
              )}
            </div>

            <p className="text-[11px] text-gray-500">
              Shubhali signal darhol ayblov degani emas. Har bir holat insoniy tekshiruv va ustaxona izohidan keyin hal qilinadi.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => handleUpdateStatus('UNDER_INVESTIGATION')}
              >
                Jarayonda (Tekshirish)
              </Button>
              <Button
                variant="secondary"
                className="flex-1 text-emerald-400"
                onClick={() => handleUpdateStatus('RESOLVED_VALID')}
              >
                Tasdiqlash & Hal Qilish
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => handleUpdateStatus('DISMISSED_FALSE_POSITIVE')}
              >
                Asossiz deb yopish
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </Card>
  );
};
