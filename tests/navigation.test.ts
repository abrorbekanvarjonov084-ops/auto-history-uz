import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLocation, locationHash, destination } from '../src/services/navigation.ts';

test('hash restores route and role on refresh', () => {
  const hash = locationHash('profile', 'workshop_admin');
  assert.deepEqual(parseLocation(hash), { route: 'profile', role: 'workshop_admin' });
  assert.deepEqual(parseLocation(''), { route: 'landing', role: 'buyer' });
});

test('role-specific routes and shared pages retain the intended layout', () => {
  assert.deepEqual(destination('expert', 'buyer'), { route: 'expert', role: 'independent_expert' });
  assert.deepEqual(destination('settings', 'independent_expert'), { route: 'settings', role: 'independent_expert' });
  assert.deepEqual(parseLocation('#/workshop?role=buyer'), { route: 'workshop', role: 'workshop_admin' });
});
