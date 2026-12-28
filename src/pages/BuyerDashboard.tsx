import React, { useState } from 'react';
import { Search, Car, FileText, Bookmark, ShieldCheck, ArrowRight, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { DataTable } from '../components/ui/DataTable';
import { Vehicle } from '../types';

interface BuyerDashboardProps {
  onNavigate: (route: string) => void;
}

export const BuyerDashboard: React.FC<BuyerDashboardProps> = ({ onNavigate }) => {
  const [recentSearches] = useState<Vehicle[]>([
    {
      id: '1',
      vin: 'Z7T350LC0P1234567',
      plateNumber: '40 A 777 BA',
      make: 'Chevrolet',
      model: 'Cobalt',
      year: 2023,
      color: 'Oq',
      mileage: 34200,
      engineCapacity: '1.5 l',
      fuelType: 'Benzin',
      ownerName: 'Anvar S.',
      region: 'Farg‘ona',
      safetyScore: 92,
      accidentCount: 0,
      repairCount: 2,
      lastInspectionDate: '2026-11-15',
      status: 'Toza'
    },
    {
      id: '2',
      vin: 'XW7ZZZAE0NK889214',
      plateNumber: '10 F 333 UZ',
      make: 'Kia',
      model: 'K5',
      year: 2022,
      color: 'Qora',
      mileage: 48000,
      engineCapacity: '2.0 l',
      fuelType: 'Benzin',
      ownerName: 'Bozor M.',
      region: 'Andijon',
      safetyScore: 78,
      accidentCount: 1,
      repairCount: 5,
      lastInspectionDate: '2026-10-20',
      status: 'Ta’mirlangan'
    }
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-900/30 to-[#12151c] p-6 sm:p-8 rounded-3xl border border-blue-500/20">
        <div className="space-y-2">
          <Badge variant="accent">Xaridor Kabineti</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Xush kelibsiz!</h2>
          <p className="text-sm text-gray-300">
            Farg'ona vodiysi bo'ylab ishonchli avtomobil qidiring va to'liq tarixini tekshiring.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => onNavigate('register-vehicle')}
          >
            Mashina Qo'shish
          </Button>
          <Button 
            variant="primary" 
            onClick={() => onNavigate('search')}
            leftIcon={<Search className="w-4 h-4" />}
          >
            Yangi VIN Tekshirish
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="glass" className="p-6 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-semibold">Qilingan So'rovlar</span>
            <Search className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">14 ta</p>
          <p className="text-xs text-gray-400">Oxirgi 30 kun ichida</p>
        </Card>

        <Card variant="glass" className="p-6 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-semibold">Saqlangan Mashinalar</span>
            <Bookmark className="w-5 h-5 text-indigo-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">3 ta</p>
          <p className="text-xs text-gray-400">Tanlangan e'lonlar</p>
        </Card>

        <Card variant="glass" className="p-6 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-semibold">Ishonch Reytingi</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-400">Yuqori</p>
          <p className="text-xs text-gray-400">Tasdiqlangan manbalar</p>
        </Card>
      </div>

      {/* Recent Searches Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            Oxirgi Tekshirilgan Avtomobillar
          </h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('search')}>
            Barchasini ko'rish
          </Button>
        </div>

        <DataTable
          columns={[
            { header: 'Avtomobil', accessor: (row: Vehicle) => `${row.make} ${row.model} (${row.year})` },
            { header: 'Davlat Raqami', accessor: 'plateNumber' },
            { header: 'VIN Kod', accessor: (row: Vehicle) => <span className="font-mono text-xs text-gray-300">{row.vin}</span> },
            { header: 'Probeg', accessor: (row: Vehicle) => `${row.mileage.toLocaleString()} km` },
            { header: 'Hudud', accessor: 'region' },
            { 
              header: 'Holati', 
              accessor: (row: Vehicle) => (
                <Badge variant={row.status === 'Toza' ? 'success' : 'warning'}>
                  {row.status}
                </Badge>
              ) 
            }
          ]}
          data={recentSearches}
          keyExtractor={(row) => row.id}
          onRowClick={() => onNavigate('report')}
        />
      </div>
    </div>
  );
};
