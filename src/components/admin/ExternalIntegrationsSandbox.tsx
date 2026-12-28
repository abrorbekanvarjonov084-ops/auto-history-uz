import React, { useState } from 'react';
import { governmentDataService, IntegrationStatus, GovernmentVehicleRecord } from '../../services/governmentDataService';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Globe, Building2, ShieldCheck, RefreshCw, Send, CheckCircle2, AlertTriangle, Database } from 'lucide-react';

export const ExternalIntegrationsSandbox: React.FC = () => {
  const [govStatus, setGovStatus] = useState<IntegrationStatus>(governmentDataService.getStatus());
  const [vinQuery, setVinQuery] = useState('Z7T350LC0P1234567');
  const [queryResult, setQueryResult] = useState<{ success: boolean; data?: GovernmentVehicleRecord; message?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Insurance partner webhook simulation
  const [claimVin, setClaimVin] = useState('40 A 777 BA');
  const [claimAmount, setClaimAmount] = useState('4,500,000');
  const [webhookStatus, setWebhookStatus] = useState<string | null>(null);

  const handleGovStatusChange = (status: IntegrationStatus) => {
    governmentDataService.setStatus(status);
    setGovStatus(status);
  };

  const handleQueryGov = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setQueryResult(null);
    setTimeout(async () => {
      const res = await governmentDataService.fetchVehicleData(vinQuery);
      setQueryResult(res);
      setIsLoading(false);
    }, 600);
  };

  const handleSimulateWebhook = () => {
    setWebhookStatus("Yuklanmoqda...");
    setTimeout(() => {
      setWebhookStatus(`HMAC-SHA256 Imzo tasdiqlandi. Sug'urta da'vosi (${claimAmount} so'm) bazaga bog'landi.`);
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Government Integration Sandbox */}
      <Card variant="glass" className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-white">Davlat Axborot Tizimi Integratsiyasi (Sandbox)</h3>
            </div>
            <p className="text-xs text-gray-400">
              my.gov.uz va YHXX shlyuzi orqali avtomobil texnik pasporti va taqiqlarini tekshirish
            </p>
          </div>

          {/* Interactive Connection Status Toggles */}
          <div className="flex items-center gap-1.5 bg-[#090a0f] p-1.5 rounded-xl border border-[#272f42]">
            <button
              onClick={() => handleGovStatusChange('CONNECTED')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                govStatus === 'CONNECTED' ? 'bg-emerald-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              Bog'langan (Online)
            </button>
            <button
              onClick={() => handleGovStatusChange('SIMULATING')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                govStatus === 'SIMULATING' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              Simulyator (Demo)
            </button>
            <button
              onClick={() => handleGovStatusChange('UNAVAILABLE')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                govStatus === 'UNAVAILABLE' ? 'bg-amber-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              Oflayn Fallback
            </button>
          </div>
        </div>

        {/* VIN Query Tester */}
        <form onSubmit={handleQueryGov} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              value={vinQuery}
              onChange={(e) => setVinQuery(e.target.value)}
              placeholder="VIN kodni kiriting"
              className="font-mono uppercase"
            />
          </div>
          <Button type="submit" variant="primary" isLoading={isLoading} leftIcon={<Send className="w-4 h-4" />}>
            So'rov Yuborish
          </Button>
        </form>

        {queryResult && (
          <div className={`p-4 rounded-xl border ${queryResult.success ? 'bg-blue-950/20 border-blue-500/30' : 'bg-amber-950/20 border-amber-500/30'} space-y-3`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold ${queryResult.success ? 'text-blue-400' : 'text-amber-400'}`}>
                {queryResult.message}
              </span>
              {queryResult.data?.isSandboxDemo && (
                <Badge variant="accent" size="sm">SANDBOX / DEMO</Badge>
              )}
            </div>

            {queryResult.data && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#090a0f] p-3 rounded-lg border border-[#272f42]">
                <div>
                  <span className="text-gray-400 block">Marka:</span>
                  <span className="font-bold text-white">{queryResult.data.make} {queryResult.data.model}</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Davlat Raqami:</span>
                  <span className="font-bold text-white">{queryResult.data.plateNumber}</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Taqiq Holati:</span>
                  <span className="font-bold text-emerald-400">Cheklovlar yo'q (Toza)</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Manba / Vaqt:</span>
                  <span className="text-gray-300">{queryResult.data.source}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Insurance Partners Integration Sandbox */}
      <Card variant="glass" className="p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Sug'urta Kompaniyalari Vebhuk Shlyuzi (Prompt 46)</h3>
            </div>
            <p className="text-xs text-gray-400">
              Imzolangan vebhuklar (HMAC-SHA256) orqali sug'urta to'lovlari va hodisalarni qabul qilish
            </p>
          </div>
          <Badge variant="success">Shifrlangan Vebhuklar</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-[#090a0f] rounded-xl border border-[#272f42]">
            <span className="text-gray-400 block">Hamkor:</span>
            <strong className="text-white">Apex Insurance</strong>
          </div>
          <div className="p-3 bg-[#090a0f] rounded-xl border border-[#272f42]">
            <span className="text-gray-400 block">Shartnoma:</span>
            <strong className="text-emerald-400">Faol (#UZ-INS-881)</strong>
          </div>
          <div className="p-3 bg-[#090a0f] rounded-xl border border-[#272f42]">
            <span className="text-gray-400 block">Xavfsizlik:</span>
            <strong className="text-blue-400">HMAC-SHA256 Signed</strong>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Input
            value={claimVin}
            onChange={(e) => setClaimVin(e.target.value)}
            label="Avtomobil Raqami"
          />
          <Input
            value={claimAmount}
            onChange={(e) => setClaimAmount(e.target.value)}
            label="Sug'urta To'lovi (So'm)"
          />
          <div className="flex items-end">
            <Button variant="outline" onClick={handleSimulateWebhook} className="whitespace-nowrap w-full">
              Vebhukni Simulyatsiya Qilish
            </Button>
          </div>
        </div>

        {webhookStatus && (
          <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-xs text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{webhookStatus}</span>
          </div>
        )}
      </Card>
    </div>
  );
};
