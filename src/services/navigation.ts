import type { UserRole } from '../types';

const roles: UserRole[] = ['buyer', 'vehicle_owner', 'workshop_admin', 'workshop_employee', 'independent_expert', 'super_admin'];
const routeRoles: Record<string, UserRole> = {
  buyer: 'buyer', owner: 'vehicle_owner', workshop: 'workshop_admin',
  expert: 'independent_expert', admin: 'super_admin',
  landing: 'buyer', login: 'buyer', register: 'buyer'
};
export interface AppLocation { route: string; role: UserRole }

export function parseLocation(hash: string): AppLocation {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const route = path || 'landing';
  const requestedRole = new URLSearchParams(query).get('role');
  const role = roles.find(value => value === requestedRole);
  return { route, role: routeRoles[route] ?? role ?? 'buyer' };
}

export function locationHash(route: string, role: UserRole): string {
  return '#/' + encodeURIComponent(route) + '?role=' + encodeURIComponent(role);
}

export function destination(route: string, currentRole: UserRole, override?: UserRole): AppLocation {
  return { route, role: routeRoles[route] ?? override ?? currentRole };
}
