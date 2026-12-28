import type { Vehicle, TimelineEvent } from '../types';
export const demoVehicle: Vehicle = {
    id: 'veh_01cobalt',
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
  };

export const demoEvents: TimelineEvent[] = [
    {
      id: 'evt_1',
      date: '2023-03-12',
      title: "Birinchi ro'yxatga olish (Yangi avtomobil)",
      category: 'REGISTRATION',
      description: "UzAuto Motors dileridan xarid qilingan va Farg'ona YHXXda birlamchi ro'yxatga olingan.",
      source: "Davlat Ro'yxati",
      reliability: 'OFFICIAL',
      mileage: 15
    },
    {
      id: 'evt_2',
      date: '2024-05-18',
      title: "Rejali 15,000 km texnik xizmati (TO-1)",
      category: 'WORKSHOP',
      description: "Dvigatel moyi, yog' filtri va salon filtrlari almashtirildi.",
      source: "Andijon Premium Auto",
      reliability: 'VERIFIED',
      mileage: 14800,
      evidenceRef: "Servis kvitansiyasi #AP-4402"
    },
    {
      id: 'evt_3',
      date: '2025-12-04',
      title: "Old qanot kosmetik bo'yash ishlari",
      category: 'WORKSHOP',
      description: "Avtoturargohdagi yengil tirnalish sababli o'ng old qanot lak-bo'yoq qatlami yangilandi.",
      source: "Andijon Premium Auto",
      reliability: 'VERIFIED',
      mileage: 26000,
      evidenceRef: "Bajarilgan ishlar dalolatnomasi"
    },
    {
      id: 'evt_4',
      date: '2026-09-10',
      title: "Muntazam texnik ko'rik va diagnostika",
      category: 'WORKSHOP',
      description: "Tormoz kolodkalari va shamlar almashtirildi. Xodovoy soz holatda.",
      source: "Farg‘ona Motors Servis",
      reliability: 'VERIFIED',
      mileage: 30000,
      evidenceRef: "Hisob-faktura #FM-9021"
    },
    {
      id: 'evt_5',
      date: '2026-11-15',
      title: "Mustaqil avtoekspert ko'rigi va mikrometr o'lchovi",
      category: 'INSPECTION',
      description: "9 ta asosiy tizim bo'yicha diagnostika o'tkazildi. Lonjeronlar va kuzov butunligi tasdiqlandi.",
      source: "Farg‘ona Mustaqil Diagnostika Markazi",
      reliability: 'EXPERT_VERIFIED',
      mileage: 34200,
      evidenceRef: "Sertifikat #EXP-UZ-7821"
    }
  ];

