import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Shield, Wrench, CheckCircle2, AlertTriangle } from 'lucide-react';

export interface BodyPart {
  id: string;
  nameUz: string;
  category: 'exterior' | 'structural' | 'additional';
  status: 'FACTORY_PAINT_CONFIRMED' | 'REPAINTED' | 'PUTTIED' | 'REPLACED' | 'WELDED' | 'DAMAGED' | 'NOT_INSPECTED';
  paintMicrons?: number;
  notes?: string;
  date?: string;
}

interface VehicleBodyVisualizerProps {
  onPartSelect: (part: BodyPart) => void;
  showDemo?: boolean;
}

export const VehicleBodyVisualizer: React.FC<VehicleBodyVisualizerProps> = ({ onPartSelect, showDemo = true }) => {
  const [activeTab, setActiveTab] = useState<'exterior' | 'structural' | 'additional'>('exterior');
  
  const [parts, setParts] = useState<BodyPart[]>([
    { id: 'hood', nameUz: 'Old kapot', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 120 },
    { id: 'trunk', nameUz: 'Orqa yukxona qopqog‘i', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 115 },
    { id: 'front_bumper', nameUz: 'Old bufer', category: 'exterior', status: 'REPAINTED', paintMicrons: 180 },
    { id: 'rear_bumper', nameUz: 'Orqa bufer', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 130 },
    { id: 'left_front_fender', nameUz: 'Chap old qanot', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 120 },
    { id: 'right_front_fender', nameUz: 'O‘ng old qanot', category: 'exterior', status: 'REPAINTED', paintMicrons: 210 },
    { id: 'left_front_door', nameUz: 'Chap old eshik', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 125 },
    { id: 'right_front_door', nameUz: 'O‘ng old eshik', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 118 },
    { id: 'left_rear_door', nameUz: 'Chap orqa eshik', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 122 },
    { id: 'right_rear_door', nameUz: 'O‘ng orqa eshik', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 120 },
    { id: 'roof', nameUz: 'Tom (Krilsha)', category: 'exterior', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 110 },
    { id: 'left_a_pillar', nameUz: 'Chap A-ustun', category: 'structural', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 105 },
    { id: 'right_a_pillar', nameUz: 'O‘ng A-ustun', category: 'structural', status: 'FACTORY_PAINT_CONFIRMED', paintMicrons: 108 },
    { id: 'windshield', nameUz: 'Old oyna (Lobovoy)', category: 'additional', status: 'FACTORY_PAINT_CONFIRMED' },
    { id: 'headlights', nameUz: 'Old chiroqlar', category: 'additional', status: 'FACTORY_PAINT_CONFIRMED' },
  ]);

  const [selectedPartId, setSelectedPartId] = useState<string>('hood');

  const getStatusColor = (status: BodyPart['status']) => {
    switch (status) {
      case 'FACTORY_PAINT_CONFIRMED': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'REPAINTED': return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      case 'PUTTIED': return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'REPLACED': return 'bg-purple-500/20 text-purple-400 border-purple-500/40';
      case 'DAMAGED': return 'bg-red-500/20 text-red-400 border-red-500/40';
      default: return 'bg-gray-800 text-gray-300 border-gray-700';
    }
  };

  const filteredParts = (showDemo ? parts : []).filter(p => p.category === activeTab);

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#272f42] pb-4">
        <div>
          <h3 className="text-lg font-bold text-white">Avtomobil Kuzov Qismlari va Bo'yoq Xaritasi</h3>
          <p className="text-xs text-gray-400">Har bir qismning bo'yoq qalinligi (mkm) va holatini tekshiring</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={activeTab === 'exterior' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setActiveTab('exterior')}
          >
            Tashqi (Exterior)
          </Button>
          <Button 
            variant={activeTab === 'structural' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setActiveTab('structural')}
          >
            Konstruktiv (Structural)
          </Button>
          <Button 
            variant={activeTab === 'additional' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setActiveTab('additional')}
          >
            Qo'shimcha (Glass/Lights)
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Top-View Schematic Representation */}
        <div className="lg:col-span-1 bg-[#090a0f] p-6 rounded-2xl border border-[#272f42] flex flex-col items-center justify-center relative min-h-[300px]">
          <div className="absolute top-3 left-3">
            <Badge variant="accent">Top-View Sxema</Badge>
          </div>
          
          {/* Stylized Top-view Car SVG */}
          <div className="w-48 h-80 relative border-2 border-dashed border-gray-700 rounded-3xl p-4 flex flex-col justify-between items-center bg-[#12151c]/50">
            <div className="w-32 h-10 bg-blue-600/30 border border-blue-500/50 rounded-t-xl flex items-center justify-center text-[10px] text-blue-300 font-bold">
              Old Kapot
            </div>
            <div className="w-36 h-24 bg-gray-800/80 border border-gray-700 rounded-xl flex items-center justify-center text-[10px] text-gray-300 font-bold">
              Salon / Tom
            </div>
            <div className="w-32 h-10 bg-blue-600/30 border border-blue-500/50 rounded-b-xl flex items-center justify-center text-[10px] text-blue-300 font-bold">
              Orqa Yukxona
            </div>
          </div>
          <p className="text-[11px] text-gray-500 mt-4 text-center">Qismni tanlash uchun ro'yxatdan foydalaning</p>
        </div>

        {/* Parts List */}
        <div className="lg:col-span-2 space-y-3 max-h-[350px] overflow-y-auto pr-2">
          {filteredParts.length === 0 && <p className="text-gray-400">Kuzov ko‘rigi ma’lumotlari mavjud emas.</p>}
          {filteredParts.map((part) => (
            <div
              key={part.id}
              onClick={() => {
                setSelectedPartId(part.id);
                onPartSelect({
                  ...part,
                  date: part.date ?? '2026-11-15',
                  notes: part.notes ?? (part.status === 'REPAINTED' ? "Demo ko‘rikda qayta bo‘yalgan deb belgilangan." : "Demo ko‘rikda zavod holatida deb belgilangan.")
                });
              }}
              className={`p-4 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                selectedPartId === part.id 
                  ? 'bg-blue-600/10 border-blue-500 shadow-lg' 
                  : 'bg-[#12151c] border-[#272f42] hover:border-gray-600'
              }`}
            >
              <div className="space-y-1">
                <span className="text-sm font-bold text-white">{part.nameUz}</span>
                {part.paintMicrons && (
                  <p className="text-xs text-gray-400">Bo'yoq qalinligi: <strong className="text-blue-400">{part.paintMicrons} mkm</strong></p>
                )}
              </div>
              <Badge variant={part.status === 'FACTORY_PAINT_CONFIRMED' ? 'success' : 'warning'}>
                {part.status.replace(/_/g, ' ')}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
