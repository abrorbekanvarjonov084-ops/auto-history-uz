import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Award, Star, MapPin, CheckCircle2 } from 'lucide-react';

interface WorkshopRankItem {
  id: string;
  name: string;
  region: string;
  qualityScore: number;
  priceScore: number;
  speedScore: number;
  overallRating: number;
  completedOrders: number;
}

export const WorkshopRankingList: React.FC = () => {
  const workshops: WorkshopRankItem[] = [
    {
      id: '1',
      name: 'Farg‘ona Motors Servis',
      region: 'Farg‘ona sh.',
      qualityScore: 4.9,
      priceScore: 4.8,
      speedScore: 4.9,
      overallRating: 4.9,
      completedOrders: 1420
    },
    {
      id: '2',
      name: 'Andijon Premium Auto',
      region: 'Andijon sh.',
      qualityScore: 4.8,
      priceScore: 4.7,
      speedScore: 4.8,
      overallRating: 4.8,
      completedOrders: 980
    },
    {
      id: '3',
      name: 'Namangan Master Diagnostika',
      region: 'Namangan sh.',
      qualityScore: 4.7,
      priceScore: 4.9,
      speedScore: 4.7,
      overallRating: 4.7,
      completedOrders: 850
    }
  ];

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Farg'ona Vodiysi Hamkor Ustaxonalari Reytingi</h3>
            <p className="text-xs text-gray-400">Sifat, narx, tezlik va ishonchlilik bo'yicha shaffof baholash</p>
          </div>
        </div>
        <Badge variant="success">Shaffof Metodologiya</Badge>
      </div>

      <div className="space-y-4">
        {workshops.map((ws, idx) => (
          <div key={ws.id} className="p-4 rounded-xl bg-[#090a0f] border border-[#272f42] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center text-sm shrink-0">
                #{idx + 1}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{ws.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gray-500" />
                  {ws.region} • {ws.completedOrders} ta bajarilgan buyurtma
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <div className="bg-[#12151c] px-3 py-2 rounded-lg border border-[#272f42] text-center">
                <span className="text-gray-400 block">Sifat</span>
                <span className="font-bold text-white">{ws.qualityScore}</span>
              </div>
              <div className="bg-[#12151c] px-3 py-2 rounded-lg border border-[#272f42] text-center">
                <span className="text-gray-400 block">Tezlik</span>
                <span className="font-bold text-white">{ws.speedScore}</span>
              </div>
              <div className="bg-blue-600/20 border border-blue-500/30 px-4 py-2 rounded-lg text-center">
                <span className="text-blue-300 block">Umumiy</span>
                <span className="font-extrabold text-blue-400">{ws.overallRating} ★</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
