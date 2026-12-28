import React, { useState } from 'react';
import { auditLogger } from '../../services/auditLogger';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ShieldAlert, CheckCircle2, Lock, Key, RefreshCw } from 'lucide-react';

export const AuditLogViewer: React.FC = () => {
  const [events, setEvents] = useState(auditLogger.getEvents());
  const [verification, setVerification] = useState(auditLogger.verifyChainIntegrity());
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setEvents(auditLogger.getEvents());
      setVerification(auditLogger.verifyChainIntegrity());
      setIsVerifying(false);
    }, 600);
  };

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-bold text-white">O'zgarmas Audit Jurnali (Immutable Audit Trail)</h3>
          </div>
          <p className="text-xs text-gray-400">
            Faqat qo'shiladigan (append-only) tizim hodisalari va SHA-256 zanjir yaxlitligi
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant={verification.isValid ? 'success' : 'danger'}>
            {verification.isValid ? 'Zanjir Butunligi: 100% Tasdiqlangan' : 'Zanjir Buzilgan'}
          </Badge>

          <Button
            variant="outline"
            size="sm"
            onClick={handleVerify}
            isLoading={isVerifying}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Yaxlitlikni Tekshirish
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#1a1f2c] text-gray-400 uppercase tracking-wider border-b border-[#272f42]">
            <tr>
              <th className="p-3">Vaqt (UTC)</th>
              <th className="p-3">Harakat (Action)</th>
              <th className="p-3">Foydalanuvchi / Rol</th>
              <th className="p-3">Obyekt</th>
              <th className="p-3">Oldingi Xesh</th>
              <th className="p-3">Blok Xeshi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#272f42]/60 font-mono">
            {events.map((evt) => (
              <tr key={evt.id} className="hover:bg-[#1a1f2c]/50 transition">
                <td className="p-3 whitespace-nowrap text-gray-400 font-sans">{new Date(evt.timestamp).toLocaleString()}</td>
                <td className="p-3 whitespace-nowrap text-blue-400 font-bold">{evt.actionType}</td>
                <td className="p-3 whitespace-nowrap font-sans">
                  <span className="text-white font-medium">{evt.actorId}</span>{' '}
                  <span className="text-gray-500">({evt.actorRole})</span>
                </td>
                <td className="p-3 whitespace-nowrap text-gray-300 font-sans">{evt.entityType}:{evt.entityId}</td>
                <td className="p-3 whitespace-nowrap text-gray-500 truncate max-w-[120px]">{evt.previousHash}</td>
                <td className="p-3 whitespace-nowrap text-emerald-400 font-bold truncate max-w-[140px]">{evt.hash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 bg-[#090a0f] border border-[#272f42] rounded-xl flex items-center justify-between text-xs text-gray-500">
        <span>Tekshirilgan kriptografik bloklar soni: <strong>{verification.checkedBlocks} ta</strong></span>
        <span>Xesh algoritmi: SHA-256 Digest Chain</span>
      </div>
    </Card>
  );
};
