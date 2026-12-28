import test from 'node:test';
import assert from 'node:assert/strict';
import { saveVehicle, selectVehicle, findSelectedVehicle, getSearches, reserveOrderNumber } from '../src/services/vehicleStore.ts';

const memory = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => { memory.set(key, String(value)); },
  removeItem: (key: string) => { memory.delete(key); },
  clear: () => memory.clear()
} });

test('reports resolve the selected saved vehicle by VIN or plate', () => {
  saveVehicle({ vehicle: { id: 'test', vin: 'XW7ZZZAE0NK889214', plateNumber: '10 F 333 UZ', make: 'Kia', model: 'K5', year: 2022 }, events: [] });
  selectVehicle('10 f 333 uz');
  assert.equal(findSelectedVehicle()?.vehicle.model, 'K5');
  selectVehicle('xw7zzz ae0nk889214');
  assert.equal(findSelectedVehicle()?.vehicle.id, 'test');
  assert.ok(getSearches().includes('10F333UZ'));
  assert.equal(JSON.parse(memory.get('ahu.selected') ?? 'null'), 'XW7ZZZAE0NK889214');
});

test('unknown searches never return an unrelated demo report', () => {
  selectVehicle('1FA12345678901234');
  assert.equal(findSelectedVehicle(), undefined);
  selectVehicle('40 A 777 BA');
  assert.equal(findSelectedVehicle()?.vehicle.model, 'Cobalt');
});

test('order numbers reserve a persistent sequence per year', async () => {
  const first = await reserveOrderNumber(new Date(2031, 0, 1));
  const second = await reserveOrderNumber(new Date(2031, 0, 1));
  assert.notEqual(first, second);
  assert.ok(first.startsWith('ORD-2031-'));
  assert.equal(JSON.parse(memory.get('ahu.orderSequences') ?? '{}')['2031'], 10001);
});
