import test from 'node:test';
import assert from 'node:assert/strict';
import { riskEngine, type RiskTimelineEvent } from '../src/services/riskEngine.ts';
import { demoVehicle } from '../src/services/vehicleDemo.ts';

function event(id: string, date: string, mileage?: number): RiskTimelineEvent {
  return { id, date, mileage, title: 'Ko‘rik', description: '', source: 'test', category: 'INSPECTION', reliability: 'USER_REPORTED' };
}

test('mileage is checked in chronological order without mutating input', () => {
  const events = [event('new', '2025-02-01', 90), event('old', '2024-01-01', 100), event('bad', 'invalid', 0)];
  const warnings = riskEngine.evaluateVehicle(demoVehicle, events);
  assert.equal(warnings.filter(w => w.category === 'MILEAGE').length, 1);
  assert.equal(warnings.find(w => w.category === 'MILEAGE')?.sourceDate, '2025-02-01');
  assert.equal(events[0].id, 'new');
});

test('paint and repair warnings use structured conditions only', () => {
  const painted = { ...event('paint', '2025-01-01'), bodyConditions: ['PAINTED', 'PUTTY', 'WELDED', 'REPLACED', 'FACTORY', 'UNKNOWN'] as NonNullable<RiskTimelineEvent['bodyConditions']> };
  const textOnly = { ...event('text', '2024-01-01'), title: "bo'yalgan" };
  const warnings = riskEngine.evaluateVehicle(demoVehicle, [painted, textOnly]);
  assert.equal(warnings.filter(w => w.category === 'BODY_STRUCTURE').length, 4);
  assert.ok(warnings.some(w => w.id.endsWith('_PAINTED')));
  assert.ok(!warnings.some(w => w.id.includes('_text_')));
  assert.ok(warnings.some(w => w.category === 'LEGAL'));
});

test('zero mileage is a valid reading', () => {
  const warnings = riskEngine.evaluateVehicle(demoVehicle, [event('a', '2024-01-01', 10), event('b', '2025-01-01', 0)]);
  assert.equal(warnings.filter(w => w.category === 'MILEAGE').length, 1);
});
