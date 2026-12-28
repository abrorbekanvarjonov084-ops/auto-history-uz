export type UserRole = 
  | 'buyer' 
  | 'vehicle_owner' 
  | 'workshop_admin' 
  | 'workshop_employee' 
  | 'independent_expert' 
  | 'super_admin';

export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  role: UserRole;
  region: 'Fergana' | 'Andijan' | 'Namangan' | 'Tashkent' | 'Other';
  verified: boolean;
  avatarUrl?: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  vin: string;
  plateNumber: string;
  make: string;
  model: string;
  year: number;
  color: string;
  mileage: number;
  engineCapacity: string;
  fuelType: 'Benzin' | 'Metan' | 'Propan' | 'Elektromobil' | 'Gibrid';
  ownerName: string;
  region: string;
  safetyScore: number; // 0 - 100
  accidentCount: number;
  repairCount: number;
  lastInspectionDate: string;
  status: 'Toza' | 'Ta’mirlangan' | 'Avariyada bo‘lgan' | 'Tekshirilmoqda';
}

export type DataReliabilityLabel = 
  | 'OFFICIAL' 
  | 'VERIFIED' 
  | 'EXPERT_VERIFIED' 
  | 'USER_REPORTED' 
  | 'UNVERIFIED' 
  | 'DISPUTED' 
  | 'UNAVAILABLE';

export type TimelineEventCategory = 
  | 'REGISTRATION' 
  | 'MILEAGE' 
  | 'WORKSHOP' 
  | 'INSPECTION' 
  | 'ACCIDENT' 
  | 'RESTRICTION';

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  category: TimelineEventCategory;
  description: string;
  source: string;
  reliability: DataReliabilityLabel;
  mileage?: number;
  evidenceRef?: string;
  conflict?: boolean;
}

export type RiskSeverity = 'INFORMATION' | 'CAUTION' | 'HIGH_PRIORITY' | 'CRITICAL';

export interface RiskWarning {
  id: string;
  title: string;
  description: string;
  severity: RiskSeverity;
  sourceDate: string;
  source: string;
  recommendation: string;
  category: 'BODY_STRUCTURE' | 'AIRBAG' | 'MILEAGE' | 'REPAIR' | 'LEGAL';
}

export interface InspectionCheckItem {
  name: string;
  status: 'Passed' | 'Attention' | 'Defective';
  notes?: string;
  paintMicrons?: number;
}

export interface InspectionCategory {
  categoryName: string;
  categoryKey: 
    | 'exterior' 
    | 'body_structure' 
    | 'paint' 
    | 'engine' 
    | 'transmission' 
    | 'suspension' 
    | 'electrical' 
    | 'airbag' 
    | 'diagnostic_scan';
  status: 'Passed' | 'Attention' | 'Defective';
  items: InspectionCheckItem[];
}

export interface ExpertReport {
  id: string;
  vehicleId: string;
  vin: string;
  expertName: string;
  stationName: string;
  licenseNumber: string;
  date: string;
  version: string;
  status: 'COMPLETED' | 'DISPUTED' | 'VERIFIED';
  categories: InspectionCategory[];
  overallConclusion: string;
  limitations: string;
  hash: string;
}

export interface AuditEvent {
  id: string;
  actorId: string;
  actorRole: UserRole;
  organizationId: string;
  actionType: string;
  entityType: string;
  entityId: string;
  timestamp: string;
  previousHash: string;
  hash: string;
  reason?: string;
  metadata?: Record<string, any>;
}

export interface RepairRecord {
  id: string;
  vehicleId: string;
  workshopName: string;
  serviceType: string;
  mileage: number;
  date: string;
  costSum: number;
  partsReplaced: string[];
  status: 'Tasdiqlangan' | 'Kutish jarayonida';
}
