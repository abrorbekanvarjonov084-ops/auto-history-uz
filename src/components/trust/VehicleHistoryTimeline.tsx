import React, { useState } from 'react';
import { TimelineEvent, TimelineEventCategory } from '../../types';
import { ReliabilityBadge } from './ReliabilityBadge';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { 
  Clock, 
  Calendar, 
  Wrench, 
  Award, 
  AlertTriangle, 
  Car, 
  Gauge, 
  ShieldCheck, 
  FileText,
  Filter,
  ExternalLink
} from 'lucide-react';

interface VehicleHistoryTimelineProps {
  events: TimelineEvent[];
}

export const VehicleHistoryTimeline: React.FC<VehicleHistoryTimelineProps> = ({ events }) => {
  const [selectedCategory, setSelectedCategory] = useState<TimelineEventCategory | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: { key: TimelineEventCategory | 'ALL'; label: string; icon: any }[] = [
    { key: 'ALL', label: 'Barchasi', icon: Clock },
    { key: 'REGISTRATION', label: 'Ro‘yxatga olish', icon: Car },
    { key: 'WORKSHOP', label: 'Ta‘mirlash', icon: Wrench },
    { key: 'INSPECTION', label: 'Ekspertiza', icon: Award },
    { key: 'MILEAGE', label: 'Probeg', icon: Gauge },
    { key: 'ACCIDENT', label: 'Avariya / YTH', icon: AlertTriangle },
  ];

  const getEventIcon = (category: TimelineEventCategory) => {
    switch (category) {
      case 'REGISTRATION': return <Car className="w-4 h-4 text-emerald-400" />;
      case 'WORKSHOP': return <Wrench className="w-4 h-4 text-blue-400" />;
      case 'INSPECTION': return <Award className="w-4 h-4 text-indigo-400" />;
      case 'MILEAGE': return <Gauge className="w-4 h-4 text-sky-400" />;
      case 'ACCIDENT': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const filteredEvents = events.filter((evt) => {
    const matchesCategory = selectedCategory === 'ALL' || evt.category === selectedCategory;
    const matchesSearch = evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.source.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#272f42] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Xronologik Avtomobil Tarixi</h3>
          </div>
          <p className="text-xs text-gray-400">
            Barcha tasdiqlangan hodisalar, probeg ko'rsatkichlari va ustaxona qaydlari
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-[#12151c] text-gray-400 hover:text-white border border-[#272f42]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline items list */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#272f42]">
        {filteredEvents.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-xs">
            Tanlangan parametr bo'yicha tarixiy voqea topilmadi.
          </div>
        ) : (
          filteredEvents.map((evt, idx) => (
            <div key={evt.id} className="relative group">
              {/* Circle Marker */}
              <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-[#12151c] border-2 border-blue-500 flex items-center justify-center shadow">
                {getEventIcon(evt.category)}
              </div>

              {/* Event Content Box */}
              <div className="bg-[#090a0f] border border-[#272f42] rounded-2xl p-4 sm:p-5 space-y-3 transition hover:border-gray-600">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-blue-400">{evt.date}</span>
                      {evt.conflict && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Ziddiyatli qayd
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white">{evt.title}</h4>
                  </div>
                  <ReliabilityBadge label={evt.reliability} />
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {evt.description}
                </p>

                <div className="pt-2 border-t border-[#272f42] flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-400">
                  <div className="flex items-center gap-3">
                    <span>Manba: <strong className="text-gray-200">{evt.source}</strong></span>
                    {evt.mileage && (
                      <span className="font-mono text-emerald-400">
                        Probeg: {evt.mileage.toLocaleString()} km
                      </span>
                    )}
                  </div>

                  {evt.evidenceRef && (
                    <span className="text-blue-400 hover:underline flex items-center gap-1 cursor-pointer">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{evt.evidenceRef}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 bg-[#090a0f] border border-[#272f42] rounded-xl text-xs text-gray-400 text-center">
        Eslatma: Mavjud bo'lmagan yillar uchun ma'lumotlar avariya yo'qligini anglatmaydi, balki ushbu davr uchun yozuv topilmaganini ko'rsatadi.
      </div>
    </Card>
  );
};
