import { AuditEvent, UserRole } from '../types';

// Simple deterministic hash simulation for audit chain blocks
function computeBlockHash(data: string): string {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  const hexPart = Math.abs(hash).toString(16).padStart(8, '0');
  return `sha256_${hexPart}_${Date.now().toString(16)}`;
}

class AuditLoggerService {
  private events: AuditEvent[] = [
    {
      id: 'aud_init_001',
      actorId: 'system_core',
      actorRole: 'super_admin',
      organizationId: 'autohistory_hq',
      actionType: 'GENESIS_BLOCK',
      entityType: 'AUDIT_TRAIL',
      entityId: 'trail_root',
      timestamp: '2026-01-01T00:00:00.000Z',
      previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
      hash: 'sha256_genesis_8a92b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0',
      reason: 'Platform Audit Logging Initialized'
    },
    {
      id: 'aud_usr_002',
      actorId: 'usr_jamshid_01',
      actorRole: 'buyer',
      organizationId: 'public_portal',
      actionType: 'VEHICLE_LOOKUP',
      entityType: 'VEHICLE',
      entityId: 'veh_01cobalt',
      timestamp: '2026-12-20T10:15:30.000Z',
      previousHash: 'sha256_genesis_8a92b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0',
      hash: 'sha256_lookup_1192837482910abcedef0123456789abcdef0123',
      reason: 'Authorized VIN search query'
    },
    {
      id: 'aud_exp_003',
      actorId: 'exp_nodirbek_01',
      actorRole: 'independent_expert',
      organizationId: 'exp_station_fergana',
      actionType: 'CERTIFIED_INSPECTION_SIGN',
      entityType: 'INSPECTION_REPORT',
      entityId: 'EXP-REP-98124',
      timestamp: '2026-12-25T14:40:00.000Z',
      previousHash: 'sha256_lookup_1192837482910abcedef0123456789abcdef0123',
      hash: 'sha256_cert_99887766554433221100aabbccddeeff00112233',
      reason: 'Signed 9-system diagnostic verification report'
    }
  ];

  public getEvents(): AuditEvent[] {
    return [...this.events].reverse();
  }

  public logEvent(
    actorId: string,
    actorRole: UserRole,
    organizationId: string,
    actionType: string,
    entityType: string,
    entityId: string,
    reason?: string
  ): AuditEvent {
    const lastEvent = this.events[this.events.length - 1];
    const previousHash = lastEvent ? lastEvent.hash : '00000000000000000000000000000000';
    const timestamp = new Date().toISOString();
    
    const payload = `${previousHash}:${actorId}:${actionType}:${entityId}:${timestamp}`;
    const hash = computeBlockHash(payload);

    const newEvent: AuditEvent = {
      id: `aud_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      actorId,
      actorRole,
      organizationId,
      actionType,
      entityType,
      entityId,
      timestamp,
      previousHash,
      hash,
      reason
    };

    // Append-only constraint: cannot overwrite existing entries
    this.events.push(newEvent);
    return newEvent;
  }

  public verifyChainIntegrity(): { isValid: boolean; checkedBlocks: number } {
    for (let i = 1; i < this.events.length; i++) {
      if (this.events[i].previousHash !== this.events[i - 1].hash) {
        return { isValid: false, checkedBlocks: i };
      }
    }
    return { isValid: true, checkedBlocks: this.events.length };
  }
}

export const auditLogger = new AuditLoggerService();
