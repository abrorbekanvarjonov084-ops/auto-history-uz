import React from 'react';
import { RiskWarning, RiskSeverity } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AlertTriangle, AlertOctagon, Info, ShieldAlert, ArrowRight } from 'lucide-react';

interface RiskDiagnosticsCardProps {
  warnings: RiskWarning[];
  onConsultExpert?: () => void;
}

export const RiskDiagnosticsCard: React.FC<RiskDiagnosticsCardProps> = ({ 
  warnings, 
  onConsultExpert 
}) => {
  const getSeverityStyle = (severity: RiskSeverity) => {
    switch (severity) {
      case 'CRITICAL':
        return {
          icon: AlertOctagon,
          badge: 'Qaltis Xavf',
          badgeVar: 'danger' as const,
          border: 'border-red-500/40 bg-red-950/20',
          text: 'text-red-400'
        };
      case 'HIGH_PRIORITY':
        return {
          icon: ShieldAlert,
          badge: 'Yuqori Diqqat',
          badgeVar: 'warning' as const,
          border: 'border-amber-500/40 bg-amber-950/20',
          text: 'text-amber-400'
        };
      case 'CAUTION':
        return {
          icon: AlertTriangle,
          badge: 'Ogohlantirish',
          badgeVar: 'info' as const,
          border: 'border-blue-500/30 bg-blue-950/20',
          text: 'text-blue-400'
        };
      default:
        return {
          icon: Info,
          badge: 'Axborot',
          badgeVar: 'neutral' as const,
          border: 'border-gray-700 bg-gray-900/40',
          text: 'text-gray-300'
        };
    }
  };

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Avtomobil Xavflari va Tashxisi</h3>
          </div>
          <p className="text-xs text-gray-400">
            Avtomatlashtirilgan xavf tahlili va e'tibor qaratilishi zarur bo'lgan holatlar
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400">Aniqlangan holatlar: </span>
          <span className="font-bold text-white">{warnings.length} ta</span>
        </div>
      </div>

      <div className="space-y-4">
        {warnings.map((warn) => {
          const style = getSeverityStyle(warn.severity);
          const Icon = style.icon;
          return (
            <div 
              key={warn.id}
              className={`p-4 rounded-2xl border ${style.border} space-y-3 transition hover:border-gray-500`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${style.text} shrink-0`} />
                  <h4 className="text-sm font-bold text-white">{warn.title}</h4>
                </div>
                <Badge variant={style.badgeVar} size="sm">
                  {style.badge}
                </Badge>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                {warn.description}
              </p>

              <div className="pt-2 border-t border-[#272f42]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-gray-400">
                <div>
                  <span>Manba: </span>
                  <strong className="text-gray-200">{warn.source}</strong> ({warn.sourceDate})
                </div>
                {warn.recommendation && (
                  <div className="text-blue-400 font-medium flex items-center gap-1">
                    <span>Tavsiya: {warn.recommendation}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {onConsultExpert && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/30 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-white">Xavflarni bartaraf qilish uchun tekshiruv kerakmi?</p>
            <p className="text-[11px] text-gray-300">Farg'ona vodiysidagi mustaqil mutaxassis ko'rigiga buyurtma bering</p>
          </div>
          <button
            onClick={onConsultExpert}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shrink-0 transition"
          >
            Ekspert Ko'rigi
          </button>
        </div>
      )}
    </Card>
  );
};
