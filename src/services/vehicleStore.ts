import type { Vehicle, TimelineEvent } from '../types';
import type { RepairOrder } from '../components/workshop/ElectronicRepairOrderModal';
import { demoVehicle, demoEvents } from './vehicleDemo.ts';

export type ReportVehicle = Partial<Vehicle> & Pick<Vehicle, 'id' | 'vin' | 'plateNumber' | 'make' | 'model' | 'year'>;
export interface VehicleRecord {
  vehicle: ReportVehicle;
  events: TimelineEvent[];
  isDemo?: boolean;
}
const keys = { vehicles: 'ahu.vehicles', searches: 'ahu.searches', orders: 'ahu.orders', selected: 'ahu.selected' };
function readList<T>(key: string): T[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value as T[] : [];
  } catch { return []; }
}
function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}
export const normalizeIdentifier = (value: string) => value.toUpperCase().replace(/[\s-]/g, '');
export const getVehicles = () => readList<VehicleRecord>(keys.vehicles);
export const getSearches = () => readList<string>(keys.searches);
export const getOrders = () => readList<RepairOrder>(keys.orders);
const orderSequenceKey = 'ahu.orderSequences';

export async function reserveOrderNumber(now = new Date()): Promise<string> {
  const year = now.getFullYear();
  const reserve = () => {
    let counters: Record<string, number> = {};
    const raw = localStorage.getItem(orderSequenceKey);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) counters = parsed as Record<string, number>;
    }
    const stored = counters[String(year)];
    let highest = Number.isSafeInteger(stored) && stored >= 0 ? Math.max(stored, 9999) : 9999;
    for (const order of getOrders()) {
      const match = /^ORD-(\d{4})-(\d+)(?:-[a-f0-9]+)?$/.exec(order.orderNumber);
      if (match && Number(match[1]) === year) highest = Math.max(highest, Number(match[2]));
    }
    const next = highest + 1;
    if (!Number.isSafeInteger(next)) throw new Error('Buyurtma hisoblagichi chegarasiga yetildi.');
    localStorage.setItem(orderSequenceKey, JSON.stringify({ ...counters, [year]: next }));
    return 'ORD-' + year + '-' + String(next).padStart(4, '0');
  };
  if (typeof navigator !== 'undefined' && navigator.locks) {
    return navigator.locks.request('ahu-order-sequence', reserve);
  }
  // A random suffix separates simultaneous tabs where Web Locks are unavailable.
  const number = reserve();
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return number + '-' + Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}
let selected = '';
export function selectVehicle(query: string) {
  selected = normalizeIdentifier(query);
  write(keys.selected, selected);
  write(keys.searches, [selected, ...getSearches().filter(q => q !== selected)].slice(0, 20));
}
const sampleRecords: VehicleRecord[] = [
  { vehicle: demoVehicle, events: demoEvents, isDemo: true },
  { vehicle: { id: 'demo_kia', vin: 'XW7ZZZAE0NK889214', plateNumber: '10 F 333 UZ', make: 'Kia', model: 'K5', year: 2022 }, events: [], isDemo: true },
  { vehicle: { id: 'demo_byd', vin: '1FACP43N8WF109823', plateNumber: '30 Z 999 AA', make: 'BYD', model: 'Song Plus', year: 2024 }, events: [], isDemo: true }
];
export function findSelectedVehicle(): VehicleRecord | undefined {
  let query = selected;
  if (!query) {
    try { query = JSON.parse(localStorage.getItem(keys.selected) ?? '""'); } catch { return undefined; }
  }
  const matches = (r: VehicleRecord) => [r.vehicle.vin, r.vehicle.plateNumber].some(v => normalizeIdentifier(v) === query);
  return getVehicles().find(matches) ?? sampleRecords.find(matches);
}
export function saveVehicle(record: VehicleRecord) {
  const vin = normalizeIdentifier(record.vehicle.vin);
  const existing = getVehicles().find(r => normalizeIdentifier(r.vehicle.vin) === vin);
  if (existing) throw new Error('Avtomobil avval qo‘shilgan.');
  write(keys.vehicles, [record, ...getVehicles().filter(r => normalizeIdentifier(r.vehicle.vin) !== vin)]);
  selectVehicle(vin);
}
export function saveOrder(order: RepairOrder) {
  write(keys.orders, [order, ...getOrders().filter(o => o.id !== order.id)]);
}
