import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { vinService } from '../../services/vinService';
import { reserveOrderNumber } from '../../services/vehicleStore';
import { 
  Wrench, 
  Car, 
  CheckCircle2, 
  Camera, 
  DollarSign, 
  FileText, 
  UserCheck, 
  ArrowRight, 
  ArrowLeft,
  AlertTriangle,
  Lock
} from 'lucide-react';

export type RepairOrderStatus = 
  | 'DRAFT' 
  | 'RECEIVED' 
  | 'INSPECTION' 
  | 'WAITING_FOR_APPROVAL' 
  | 'IN_PROGRESS' 
  | 'COMPLETED' 
  | 'CUSTOMER_CONFIRMED' 
  | 'DISPUTED' 
  | 'CANCELLED';

export interface RepairOrder {
  id: string;
  orderNumber: string;
  workshopName: string;
  vin: string;
  plateNumber: string;
  vehicleModel: string;
  incomingMileage: number;
  complaintDescription: string;
  selectedParts: string[];
  laborCost: number;
  partsCost: number;
  totalCost: number;
  status: RepairOrderStatus;
  arrivalDate: string;
  completionDate?: string;
  initialEvidenceHash?: string;
  finalEvidenceHash?: string;
  customerConfirmed: boolean;
  version: number;
}

interface ElectronicRepairOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCreated: (order: RepairOrder) => void;
  workshopName?: string;
}

export const ElectronicRepairOrderModal: React.FC<ElectronicRepairOrderModalProps> = ({
  isOpen,
  onClose,
  onOrderCreated,
  workshopName = "Farg'ona Motors Servis"
}) => {
  const [step, setStep] = useState<number>(1);
  const [vin, setVin] = useState('Z7T350LC0P1234567');
  const [plateNumber, setPlateNumber] = useState('40 A 777 BA');
  const [vehicleModel, setVehicleModel] = useState('Chevrolet Cobalt (2023)');
  const [incomingMileage, setIncomingMileage] = useState(34200);
  const [complaint, setComplaint] = useState("Dvigatel moyi va filtrlarini rejali almashtirish hamda old xodovoy qismida yengil taqillash");
  const [selectedParts, setSelectedParts] = useState<string[]>(['Moy filtri', 'Motor moyi 5W-30', 'Old stabilizator stoykalari']);
  const [laborCost, setLaborCost] = useState(150000);
  const [partsCost, setPartsCost] = useState(380000);
  const [customerApproved, setCustomerApproved] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vinError, setVinError] = useState('');

  const partsList = [
    'Motor moyi 5W-30',
    'Moy filtri',
    'Havo filtri',
    'Salon filtri',
    'Old tormoz kolodkalari',
    'Orqa tormoz kolodkalari',
    'Old stabilizator stoykalari',
    'Amortizatorlar',
    'Rul tyagasi',
    'Shamlar (Svecha)'
  ];

  const handleTogglePart = (part: string) => {
    if (selectedParts.includes(part)) {
      setSelectedParts(selectedParts.filter(p => p !== part));
    } else {
      setSelectedParts([...selectedParts, part]);
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      const validation = vinService.validate(vin);
      if (!validation.isValid) {
        setVinError(validation.errors.join(' '));
        return;
      }
      setVinError('');
    }
    setStep(step + 1);
  };

  const handleFinalizeOrder = () => {
    setIsSubmitting(true);
    setTimeout(async () => {
      try {
      const orderNumber = await reserveOrderNumber();
      const newOrder: RepairOrder = {
        id: 'ord_' + orderNumber,
        orderNumber,
        workshopName,
        vin,
        plateNumber,
        vehicleModel,
        incomingMileage: Number(incomingMileage),
        complaintDescription: complaint,
        selectedParts,
        laborCost: Number(laborCost),
        partsCost: Number(partsCost),
        totalCost: Number(laborCost) + Number(partsCost),
        status: 'CUSTOMER_CONFIRMED',
        arrivalDate: new Date().toISOString().split('T')[0],
        completionDate: new Date().toISOString().split('T')[0],
        initialEvidenceHash: 'sha256_e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2',
        finalEvidenceHash: 'sha256_f2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3',
        customerConfirmed: true,
        version: 1
      };
      onOrderCreated(newOrder);
      setIsSubmitting(false);
      onClose();
      } catch {
        setVinError("Buyurtmani saqlab bo‘lmadi. Brauzer xotirasini tekshiring.");
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Elektron Buyurtma Ochish — ${workshopName}`}
      maxWidth="lg"
    >
      <div className="space-y-6 text-sm text-gray-200">
        {step === 3 && vinError && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-950/30 p-3 text-red-400">{vinError}</p>}
        {/* Step Indicator */}
        <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'
            }`}>1</span>
            <span className={`text-xs ${step >= 1 ? 'text-white font-bold' : 'text-gray-500'}`}>Transport & Probeg</span>
          </div>
          <div className="w-8 h-0.5 bg-[#272f42]" />
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'
            }`}>2</span>
            <span className={`text-xs ${step >= 2 ? 'text-white font-bold' : 'text-gray-500'}`}>Qismlar & Narx</span>
          </div>
          <div className="w-8 h-0.5 bg-[#272f42]" />
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'
            }`}>3</span>
            <span className={`text-xs ${step >= 3 ? 'text-white font-bold' : 'text-gray-500'}`}>Mijoz Tasdig'i & Yopish</span>
          </div>
        </div>

        {/* STEP 1: VIN, Vehicle, Mileage & Complaint */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-3 bg-blue-950/20 border border-blue-500/30 rounded-xl text-xs text-blue-300">
              1-bosqich: Avtomobilning 17 xonali VIN kodini va qabul qilingan paytdagi probegini kiriting.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="VIN Kod"
                value={vin}
                onChange={(e) => setVin(e.target.value.toUpperCase())}
                placeholder="Z7T350LC0P1234567"
                className="font-mono uppercase"
              />
              <Input
                label="Davlat Raqami"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                placeholder="40 A 777 BA"
              />
            </div>

            {vinError && (
              <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{vinError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Avtomobil Modeli"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
              />
              <Input
                label="Kirish Probegi (km)"
                type="number"
                value={incomingMileage}
                onChange={(e) => setIncomingMileage(Number(e.target.value))}
                min={0}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-400">
                Mijoz Shikoyati / Talabi
              </label>
              <textarea
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                rows={3}
                className="w-full rounded-xl bg-[#12151c] border border-[#272f42] text-gray-100 text-xs p-3 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" onClick={handleNextStep} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Keyingi: Qismlar va Narx
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Selected Parts, Evidence & Cost */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-3 bg-blue-950/20 border border-blue-500/30 rounded-xl text-xs text-blue-300">
              2-bosqich: Ta'mirlanadigan yoki almashtiriladigan qismlarni belgilang va hisoblangan smetani kiriting.
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-gray-400">
                Tegishli Ehtiyot Qismlar:
              </label>
              <div className="flex flex-wrap gap-2">
                {partsList.map((part) => {
                  const isSelected = selectedParts.includes(part);
                  return (
                    <button
                      key={part}
                      type="button"
                      onClick={() => handleTogglePart(part)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                        isSelected 
                          ? 'bg-blue-600 text-white shadow' 
                          : 'bg-[#12151c] text-gray-400 border border-[#272f42] hover:text-white'
                      }`}
                    >
                      {part} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Evidence Photo Upload Simulation */}
            <div className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <Camera className="w-4 h-4 text-blue-400" />
                  Boshlang'ich Foto Dalillar (Befor Repair)
                </span>
                <Badge variant="success" size="sm">Biriktirilgan (SHA-256)</Badge>
              </div>
              <p className="text-[11px] text-gray-400">
                Xesh: <span className="font-mono text-gray-300">sha256_e1a2b3c4d5e6f7a8b9c0...</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Ehtiyot Qismlar Narxi (So'm)"
                type="number"
                value={partsCost}
                onChange={(e) => setPartsCost(Number(e.target.value))}
                min={0}
              />
              <Input
                label="Ish Haqi (Usta xizmati, So'm)"
                type="number"
                value={laborCost}
                onChange={(e) => setLaborCost(Number(e.target.value))}
                min={0}
              />
            </div>

            <div className="p-3 bg-[#12151c] rounded-xl border border-[#272f42] flex justify-between items-center text-sm">
              <span className="text-gray-400 font-semibold">Jami Hisoblangan Qiymat:</span>
              <span className="text-base font-extrabold text-emerald-400 font-mono">
                {(Number(laborCost) + Number(partsCost)).toLocaleString()} UZS
              </span>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Orqaga
              </Button>
              <Button variant="primary" onClick={handleNextStep} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Keyingi: Mijoz Tasdig'i
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Customer Authorization & Finalization */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Buyurtma Yakuniy Bosqichda</span>
              </div>
              <div className="text-xs space-y-1.5 text-gray-300">
                <p>Transport: <strong className="text-white">{vehicleModel}</strong> ({plateNumber})</p>
                <p>Qabul probegi: <strong className="text-white font-mono">{incomingMileage.toLocaleString()} km</strong></p>
                <p>Jami smeta: <strong className="text-emerald-400 font-mono">{(Number(laborCost) + Number(partsCost)).toLocaleString()} UZS</strong></p>
                <p>Ustaxona: <strong className="text-white">{workshopName}</strong></p>
              </div>
            </div>

            {/* Customer Approval Check */}
            <div className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customerApproved}
                  onChange={(e) => setCustomerApproved(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded mt-0.5"
                />
                <div className="text-xs">
                  <span className="font-bold text-white block">Mijoz roziligi va ishni qabul qilish tasdiqlandi</span>
                  <span className="text-gray-400">
                    Mijoz SMS orqali yoki shaxsan buyurtma shartlarini va bajarilgan ishlarni tasdiqlagan.
                  </span>
                </div>
              </label>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-300 flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0 text-amber-400" />
              <span>
                Qoida (Prompt 20): Buyurtma yopilgach, unga sukut saqlab o'zgartirish kiritib bo'lmaydi. Har qanday tuzatish audit jurnali bilan yangi versiyada yoziladi.
              </span>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(2)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Orqaga
              </Button>
              <Button
                variant="primary"
                onClick={handleFinalizeOrder}
                isLoading={isSubmitting}
                disabled={!customerApproved}
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
              >
                Elektron Buyurtmani Yopish & Tarixga Yozish
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
