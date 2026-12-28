import React, { useState } from 'react';
import { Car, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PassportOCRScanner } from '../components/automotive/PassportOCRScanner';
import type { Vehicle } from '../types';
import { saveVehicle } from '../services/vehicleStore';
import { vinService } from '../services/vinService';

interface VehicleRegistrationProps {
  onNavigate: (route: string) => void;
}

export const VehicleRegistration: React.FC<VehicleRegistrationProps> = ({ onNavigate }) => {
  const [step, setStep] = useState<'input_choice' | 'ocr_scan' | 'manual_form' | 'confirm' | 'success'>('input_choice');
  const [vehicleData, setVehicleData] = useState<{ vin: string; plateNumber: string; make: string; model: string; year: number; fuelType: Vehicle['fuelType'] }>({
    vin: '',
    plateNumber: '',
    make: 'Chevrolet',
    model: 'Cobalt',
    year: 2023,
    fuelType: 'Benzin'
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOCRComplete = (extracted: any) => {
    const validation = vinService.validate(extracted.vin);
    if (!validation.isValid) {
      setErrorMessage(validation.errors.join(' '));
      return;
    }
    setVehicleData(extracted);
    setStep('confirm');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = vinService.validate(vehicleData.vin);
    if (!validation.isValid) {
      setErrorMessage(validation.errors.join(' '));
      return;
    }
    setErrorMessage('');
    setStep('confirm');
  };

  const handleFinalSubmit = () => {
    try {
      const vin = vinService.normalize(vehicleData.vin);
      saveVehicle({
        vehicle: { ...vehicleData, vin, id: 'vehicle_' + vin, plateNumber: vehicleData.plateNumber.trim().toUpperCase() },
        events: []
      });
      setStep('success');
    } catch (error) {
      setErrorMessage(error instanceof Error && error.message.includes("avval qo") ? error.message : "Saqlash amalga oshmadi. Brauzer xotirasini tekshiring.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex w-12 h-12 rounded-2xl bg-blue-600 items-center justify-center text-white shadow-xl shadow-blue-600/30 mb-2">
          <Car className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-white">Avtomobilni Ro'yxatdan O'tkazish</h2>
        <p className="text-xs text-gray-400">Texnik pasport yoki VIN kod orqali hisobingizga mashina qo'shing</p>
      </div>

      {step === 'input_choice' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card 
            variant="glass" 
            hoverEffect 
            className="p-8 space-y-4 cursor-pointer text-center"
            onClick={() => setStep('ocr_scan')}
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mx-auto">
              <Car className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">Texnik Pasport Skanerlash (OCR)</h3>
            <p className="text-xs text-gray-400">
              Sintetik namunalar orqali tezkor va xatosiz ma'lumot kiritish.
            </p>
            <Button variant="primary" className="w-full mt-2">Skanerlashni Boshlash</Button>
          </Card>

          <Card 
            variant="glass" 
            hoverEffect 
            className="p-8 space-y-4 cursor-pointer text-center"
            onClick={() => setStep('manual_form')}
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">VIN Kod Orqali Qo'lda Kiritish</h3>
            <p className="text-xs text-gray-400">
              17 xonali VIN kod va davlat raqamini bevosita kiriting.
            </p>
            <Button variant="outline" className="w-full mt-2">Qo'lda Kiritish</Button>
          </Card>
        </div>
      )}

      {step === 'ocr_scan' && (
        <div className="space-y-4">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => setStep('input_choice')}
          >
            Orqaga
          </Button>
          <PassportOCRScanner onScanComplete={handleOCRComplete} />
          {errorMessage && (
            <div className="p-4 bg-red-950/30 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>
      )}

      {step === 'manual_form' && (
        <Card variant="glass" className="p-6 sm:p-8 space-y-6">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => setStep('input_choice')}
          >
            Orqaga
          </Button>

          <form onSubmit={handleManualSubmit} className="space-y-4">
            <Input
              label="VIN Kod (17 ta belgi)"
              placeholder="Masalan: Z7T350LC0P1234567"
              value={vehicleData.vin}
              onChange={(e) => setVehicleData({ ...vehicleData, vin: e.target.value })}
              required
              className="font-mono uppercase"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Marka" value={vehicleData.make} required onChange={e => setVehicleData({ ...vehicleData, make: e.target.value })} />
              <Input label="Model" value={vehicleData.model} required onChange={e => setVehicleData({ ...vehicleData, model: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Davlat Raqami"
                placeholder="01A777AA"
                value={vehicleData.plateNumber}
                onChange={(e) => setVehicleData({ ...vehicleData, plateNumber: e.target.value })}
                required
              />
              <Input
                label="Ishlab chiqarilgan yil"
                type="number"
                value={vehicleData.year}
                onChange={(e) => setVehicleData({ ...vehicleData, year: Number(e.target.value) })}
                required
              />
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full mt-2" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Ma'lumotlarni Tekshirish
            </Button>
          </form>
        </Card>
      )}

      {step === 'confirm' && (
        <Card variant="glass" className="p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <Badge variant="accent">Tasdiqlash</Badge>
            <h3 className="text-xl font-bold text-white">Aniqlangan Ma'lumotlarni Tekshiring</h3>
            <p className="text-xs text-gray-400">Ma'lumotlar to'g'ri bo'lsa, ro'yxatdan o'tkazishni yakunlang</p>
          </div>

          <div className="bg-[#090a0f] p-5 rounded-2xl border border-[#272f42] space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-[#272f42]">
              <span className="text-gray-400">Marka / Model:</span>
              <span className="font-bold text-white">{vehicleData.make} {vehicleData.model} ({vehicleData.year})</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#272f42]">
              <span className="text-gray-400">Davlat Raqami:</span>
              <span className="font-bold text-white">{vehicleData.plateNumber}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#272f42]">
              <span className="text-gray-400">Yoqilg'i Turi:</span>
              <span className="font-bold text-white">{vehicleData.fuelType}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">VIN Kod:</span>
              <span className="font-mono font-bold text-blue-400">{vehicleData.vin}</span>
            </div>
          </div>

          <div className="flex gap-4">
            {errorMessage && <p className="text-red-400">{errorMessage}</p>}
            <Button variant="outline" className="flex-1" onClick={() => setStep('input_choice')}>
              Qaytadan Kiritish
            </Button>
            <Button variant="primary" className="flex-1" isLoading={isSubmitting} onClick={handleFinalSubmit}>
              Tasdiqlash va Saqlash
            </Button>
          </div>
        </Card>
      )}

      {step === 'success' && (
        <Card variant="glass" className="p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">Avtomobil Muvaffaqiyatli Qo'shildi!</h3>
            <p className="text-sm text-gray-400 max-w-sm mx-auto">
              Sizning avtomobilingiz bazaga ulandi va endi uning tarixi va ta'mirlash holatini kuzatib borishingiz mumkin.
            </p>
          </div>
          <Button variant="primary" onClick={() => onNavigate('buyer')}>
            Kabinetga Qaytish
          </Button>
        </Card>
      )}
    </div>
  );
};
