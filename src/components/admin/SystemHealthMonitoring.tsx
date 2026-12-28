import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Activity, Bell, Server, Database, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

export const SystemHealthMonitoring: React.FC = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const metrics = [
    { title: 'API O‘rtacha Javob Vaqti', value: '28 ms', status: 'A’lo', icon: Activity, textCol: 'text-emerald-400' },
    { title: 'PostgreSQL Ulanish Havzasi (Pool)', value: '12 / 50', status: 'Normal', icon: Database, textCol: 'text-blue-400' },
    { title: 'Xatoliklar Darajasi (Error Rate)', value: '0.01%', status: 'Minimal', icon: AlertTriangle, textCol: 'text-emerald-400' },
    { title: 'Tizim Barqarorligi (Uptime)', value: '99.98%', status: '90 kun', icon: Server, textCol: 'text-emerald-400' },
  ];

  const notificationLogs = [
    { id: 'notif_1', type: 'SMS (O‘zbekiston)', recipient: '+998 90 *** 45 67', event: "Buyurtma tasdiqlandi (#ORD-9021)", status: 'Yetkazildi', time: '10 daqiqa oldin' },
    { id: 'notif_2', type: 'In-App', recipient: 'Xaridor', event: "Yangi avtomobil ro‘yxatga olindi", status: 'O‘qildi', time: '25 daqiqa oldin' },
    { id: 'notif_3', type: 'Security Alert', recipient: 'Super Admin', event: "Probeg mos kelmasligi aniqlandi (#frd_001)", status: 'Yuborildi', time: '1 soat oldin' },
    { id: 'notif_4', type: 'SMS (O‘zbekiston)', recipient: '+998 91 *** 65 43', event: "Ekspert tayinlandi (#EXP-7821)", status: 'Yetkazildi', time: '3 soat oldin' },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <Card key={idx} variant="glass" className="p-5 space-y-2">
              <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
                <span>{m.title}</span>
                <Icon className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex items-baseline justify-between">
                <span className={`text-2xl font-extrabold ${m.textCol}`}>{m.value}</span>
                <Badge variant="success" size="sm">{m.status}</Badge>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Notification Dispatch Log */}
      <Card variant="glass" className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white">Xabarnomalar va SMS Shlyuzi Jurnali</h3>
            </div>
            <p className="text-xs text-gray-400">
              In-app, SMS va tizim xavfsizlik ogohlantirishlarining yetkazilish statistikasi
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            isLoading={isRefreshing}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Yangilash
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1a1f2c] text-gray-400 uppercase tracking-wider border-b border-[#272f42]">
              <tr>
                <th className="p-3">Kanal</th>
                <th className="p-3">Qabul qiluvchi</th>
                <th className="p-3">Hodisa</th>
                <th className="p-3">Holati</th>
                <th className="p-3">Vaqt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#272f42]/60">
              {notificationLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#1a1f2c]/50 transition">
                  <td className="p-3 font-semibold text-blue-400">{log.type}</td>
                  <td className="p-3 font-mono text-white">{log.recipient}</td>
                  <td className="p-3 text-gray-300">{log.event}</td>
                  <td className="p-3">
                    <Badge variant="success" size="sm">{log.status}</Badge>
                  </td>
                  <td className="p-3 text-gray-400">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
