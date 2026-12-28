import test from 'node:test';
import assert from 'node:assert/strict';
import { vinService } from '../src/services/vinService.ts';

test('VIN normalizes case, spaces and separators', () => {
  const result = vinService.validate(' z7t-350lc0p1234567 ');
  assert.equal(result.isValid, true);
  assert.equal(result.normalizedVin, 'Z7T350LC0P1234567');
  assert.equal(result.region, 'Aniqlanmadi');
});

test('VIN rejects missing, short and forbidden characters', () => {
  for (const value of ['', '123', 'Z7T350LC0P12345I7', 'Z7T350LC0P12345O7', 'Z7T350LC0P12345Q7']) {
    assert.equal(vinService.validate(value).isValid, false);
  }
});

test('region requires a matching verified record', () => {
  const vin = 'Z7T350LC0P1234567';
  assert.equal(vinService.validate(vin, { vin, region: 'Andijon', source: 'registry', verified: true }).region, 'Andijon');
  assert.equal(vinService.validate(vin, { vin: 'OTHER', region: 'Andijon', source: 'registry', verified: true }).region, 'Aniqlanmadi');
  assert.equal(vinService.validate(vin, { vin, region: 'Andijon', source: '', verified: true }).region, 'Aniqlanmadi');
});
