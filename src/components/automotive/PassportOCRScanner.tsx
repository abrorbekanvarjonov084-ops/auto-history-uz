import React, { useState } from 'react';
import { Camera, FileText, CheckCircle2, AlertCircle, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { vinService } from '../../services/vinService';

interface PassportOCRScannerProps {
  onScanComplete: (extractedData: {
    vin: string;
    plateNumber: string;
    make: string;
    model: string;
    year: number;
    fuelType: string;
  }) => void;
}

interface PresetSample {
  id: string;
  name: string;
  data: {
    vin: string;
    plateNumber: string;
    make: string;
    model: string;
    year: number;
    fuelType: string;
  };
}

export const PassportOCRScanner: React.FC<PassportOCRScannerProps> = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<any | null>(null);

  const presets: PresetSample[] = [
    {
      id: 'cobalt',
      name: 'Chevrolet Cobalt (2023)',
      data: {
        vin: 'Z7T350LC0P1234567',
        plateNumber: '40 A 777 BA',
        make: 'Chevrolet',
        model: 'Cobalt',
        year: 2023,
        fuelType: 'Benzin'
      }
    },
    {
      id: 'kia',
      name: 'Kia K5 (2022)',
      data: {
        vin: 'XW7ZZZAE0NK889214',
        plateNumber: '10 F 333 UZ',
        make: 'Kia',
        model: 'K5',
        year: 2022,
        fuelType: 'Benzin'
      }
    },
    {
      id: 'byd',
      name: 'BYD Song Plus (2024)',
      data: {
        vin: '1FACP43N8WF109823',
        plateNumber: '30 Z 999 AA',
        make: 'BYD',
        model: 'Song Plus',
        year: 2024,
        fuelType: 'Elektromobil'
      }
    }
  ];

  const handleSimulateScan = (preset: PresetSample) => {
    setScanning(true);
    setScannedResult(null);
    setTimeout(() => {
      setScanning(false);
      setScannedResult(preset.data);
    }, 1200);
  };

  const handleConfirm = () => {
    if (scannedResult) {
      onScanComplete(scannedResult);
    }
  };

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Texnik Pasport OCR Skaneri</h3>
            <p className="text-xs text-gray-400">Sintetik namunalar yordamida tezkor ma'lumot olish</p>
          </div>
        </div>
        <Badge variant="warning">DEMO REJIM</Badge>
      </div>

      <p role="note" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">Faqat tayyor namunalar tanlanadi. Haqiqiy hujjatlar skanerlanmaydi.</p>
      <div className="bg-[#090a0f] p-4 rounded-xl border border-[#272f42] space-y-3 text-xs text-amber-300 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
        <p>
          <strong>Maxfiylik eslatmasi:</strong> O'zbekiston qonunchiligiga muvofiq, JSHSHIR va shaxsiy pasport raqamlari OCR orqali o'qilmaydi va saqlanmaydi. Faqat avtomobil texnik ma'lumotlari ajratib olinadi.
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Test uchun namunali texnik pasportni tanlang:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSimulateScan(preset)}
              disabled={scanning}
              className="p-4 rounded-xl bg-[#12151c] border border-[#272f42] hover:border-blue-500/50 text-left transition space-y-2 group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <FileText className="w-4 h-4 text-blue-400 group-hover:scale-110 transition" />
                <span className="text-[10px] text-gray-400">Namunaviy</span>
              </div>
              <p className="text-sm font-bold text-white">{preset.name}</p>
              <p className="text-xs font-mono text-gray-400 truncate">{preset.data.vin}</p>
            </button>
          ))}
        </div>
      </div>

      {scanning && (
        <div className="p-8 text-center space-y-3 bg-[#090a0f] rounded-xl border border-[#272f42] animate-pulse">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-white">Texnik pasport skanerlanmoqda...</p>
          <p className="text-xs text-gray-400">VIN va avtomobil parametrlari ajratib olinmoqda</p>
        </div>
      )}

      {scannedResult && !scanning && (
        <div className="p-5 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-4 animate-fadeIn">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Ma'lumotlar muvaffaqiyatli aniqlandi!</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-[#090a0f] p-4 rounded-lg border border-[#272f42]">
            <div>
              <span className="text-gray-400 block">Marka va Model</span>
              <span className="font-bold text-white">{scannedResult.make} {scannedResult.model}</span>
            </div>
            <div>
              <span className="text-gray-400 block">Ishlab chiqarilgan yil</span>
              <span className="font-bold text-white">{scannedResult.year}</span>
            </div>
            <div>
              <span className="text-gray-400 block">Davlat Raqami</span>
              <span className="font-bold text-white">{scannedResult.plateNumber}</span>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <span className="text-gray-400 block">VIN Kod</span>
              <span className="font-mono font-bold text-blue-400">{scannedResult.vin}</span>
            </div>
          </div>

          <Button variant="primary" className="w-full" onClick={handleConfirm}>
            Ushbu ma'lumotlarni tasdiqlash va ro'yxatdan o'tkazish
          </Button>
        </div>
      )}
    </Card>
  );
};
