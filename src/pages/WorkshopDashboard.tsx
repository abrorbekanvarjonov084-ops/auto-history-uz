import React, { useState } from 'react';
import { Wrench, Plus, CheckCircle2, Building2, Users, FileText, Lock, Calendar, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { DataTable } from '../components/ui/DataTable';
import { getOrders, saveOrder } from '../services/vehicleStore';
import { ElectronicRepairOrderModal, RepairOrder } from '../components/workshop/ElectronicRepairOrderModal';

interface WorkshopDashboardProps {
  onNavigate: (route: string) => void;
}

export const WorkshopDashboard: React.FC<WorkshopDashboardProps> = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'history'>('orders');

  const [repairs, setRepairs] = useState<RepairOrder[]>(() => [...getOrders(),
    {
      id: 'ord_1',
      orderNumber: `ORD-${new Date().getFullYear()}-9021`,
      workshopName: "Farg'ona Motors Servis",
      vin: 'Z7T350LC0P1234567',
      plateNumber: '40 A 777 BA',
      vehicleModel: 'Chevrolet Cobalt (2023)',
      incomingMileage: 30000,
      complaintDescription: 'Rejali texnik ko‘rik, moy almashtirish va tormoz kolodkalari',
      selectedParts: ['Motor moyi 5W-30', 'Moy filtri', 'Old tormoz kolodkalari'],
      laborCost: 150000,
      partsCost: 380000,
      totalCost: 530000,
      status: 'CUSTOMER_CONFIRMED',
      arrivalDate: '2026-09-10',
      completionDate: '2026-09-10',
      customerConfirmed: true,
      version: 1
    },
    {
      id: 'ord_2',
      orderNumber: `ORD-${new Date().getFullYear()}-8812`,
      workshopName: "Farg'ona Motors Servis",
      vin: 'XW7ZZZAE0NK889214',
      plateNumber: '10 F 333 UZ',
      vehicleModel: 'Kia K5 (2022)',
      incomingMileage: 48000,
      complaintDescription: 'Old amortizator va tayanch podshipniklarini yangilash',
      selectedParts: ['Amortizatorlar', 'Old stabilizator stoykalari'],
      laborCost: 220000,
      partsCost: 850000,
      totalCost: 1070000,
      status: 'CUSTOMER_CONFIRMED',
      arrivalDate: '2026-12-18',
      completionDate: '2026-12-18',
      customerConfirmed: true,
      version: 1
    }
  ]);

  const handleOrderCreated = (newOrder: RepairOrder) => {
    saveOrder(newOrder);
    setRepairs(previous => [newOrder, ...previous]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      {/* Top Welcome Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-emerald-900/30 to-[#12151c] p-6 sm:p-8 rounded-3xl border border-emerald-500/20">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="success">Ustaxona Boshqaruvi</Badge>
            <Badge variant="accent">Prompt 20: Elektron Buyurtma</Badge>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Farg'ona Motors Servis</h2>
          <p className="text-sm text-gray-300">
            Avtomobillarga bajarilgan ta'mirlash ishlarini rasmiy elektron buyurtma orqali kiritish va mijoz tasdig'ini olish.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
          className="shadow-xl shadow-emerald-600/25 bg-emerald-600 hover:bg-emerald-500"
        >
          Yangi Buyurtma Ochish
        </Button>
      </div>

      {/* Quick Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Jami Buyurtmalar</p>
          <p className="text-3xl font-extrabold text-white">{repairs.length} ta</p>
          <p className="text-xs text-emerald-400">100% rasmiy tasdiqlangan</p>
        </Card>
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Faol Ustalar</p>
          <p className="text-3xl font-extrabold text-blue-400">6 nafar</p>
          <p className="text-xs text-gray-400">Sertifikatlangan mutaxassislar</p>
        </Card>
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Oylik Aylanma</p>
          <p className="text-3xl font-extrabold text-white font-mono">24.8 mln</p>
          <p className="text-xs text-gray-400">UZS (Xizmatlar & Ehtiyot qismlar)</p>
        </Card>
        <Card variant="glass" className="p-6 space-y-2">
          <p className="text-xs text-gray-400 uppercase font-semibold">Ustaxona Reytingi</p>
          <p className="text-3xl font-extrabold text-amber-400">4.9 ★</p>
          <p className="text-xs text-gray-400">Mijozlar bahosi (Farg'ona)</p>
        </Card>
      </div>

      {/* Orders Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#272f42] pb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-emerald-400" />
            Ustaxonaning Rasmiy Ta'mirlash Buyurtmalari
          </h3>
          <span className="text-xs text-gray-400">
            Faqat mazkur ustaxonaga tegishli buyurtmalar aks ettiriladi (RLS Izolyatsiya)
          </span>
        </div>

        <DataTable
          columns={[
            { header: 'Order Raqami', accessor: (row: RepairOrder) => <span className="font-mono text-xs font-bold text-blue-400">{row.orderNumber}</span> },
            { header: 'Avtomobil', accessor: (row: RepairOrder) => <span>{row.vehicleModel} ({row.plateNumber})</span> },
            { header: 'VIN Kod', accessor: (row: RepairOrder) => <span className="font-mono text-xs text-gray-300">{row.vin}</span> },
            { header: 'Probeg', accessor: (row: RepairOrder) => <span className="font-mono text-emerald-400">{row.incomingMileage.toLocaleString()} km</span> },
            { header: 'Jami Narx', accessor: (row: RepairOrder) => <span className="font-mono text-white font-bold">{row.totalCost.toLocaleString()} UZS</span> },
            { header: 'Sana', accessor: 'arrivalDate' },
            { 
              header: 'Holati', 
              accessor: (row: RepairOrder) => (
                <Badge variant={row.status === 'CUSTOMER_CONFIRMED' ? 'success' : 'warning'}>
                  {row.status === 'CUSTOMER_CONFIRMED' ? 'Mijoz Tasdiqlagan' : row.status}
                </Badge>
              ) 
            }
          ]}
          data={repairs}
          keyExtractor={(row) => row.id}
        />
      </div>

      {/* Electronic Repair Order Modal */}
      <ElectronicRepairOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onOrderCreated={handleOrderCreated}
      />
    </div>
  );
};
