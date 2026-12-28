export interface FraudAlert {
  id: string;
  ruleId: string;
  ruleName: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  entityType: 'WORKSHOP' | 'VEHICLE' | 'EXPERT' | 'USER';
  entityId: string;
  entityName: string;
  reason: string;
  evidenceSummary: string;
  status: 'NEW' | 'UNDER_INVESTIGATION' | 'RESOLVED_VALID' | 'DISMISSED_FALSE_POSITIVE';
  detectedAt: string;
  appealNotes?: string;
}

class FraudDetectionService {
  private alerts: FraudAlert[] = [
    {
      id: 'frd_001',
      ruleId: 'RULE_4_MILEAGE_ROLLBACK',
      ruleName: "Probegni Orqaga Qaytarish (Rollback)",
      severity: 'CRITICAL',
      entityType: 'VEHICLE',
      entityId: 'veh_02k5',
      entityName: 'Kia K5 (10 F 333 UZ)',
      reason: "2026-10-20 sanasida 48,000 km qayd etilgan, biroq 2026-12-15 da 31,000 km kiritilgan.",
      evidenceSummary: "Servis kvitansiyasi #AP-8812 va YHXX ma'lumotlaridagi 17,000 km ziddiyat.",
      status: 'UNDER_INVESTIGATION',
      detectedAt: '2026-12-26 09:15:00'
    },
    {
      id: 'frd_002',
      ruleId: 'RULE_6_REPEATED_EVIDENCE_HASH',
      ruleName: "Takroriy Dalil Xeshi (Duplicate Evidence)",
      severity: 'HIGH',
      entityType: 'WORKSHOP',
      entityId: 'ws_namangan_09',
      entityName: "Namangan Tezkor Avto Servis",
      reason: "Boshqa avtomobilga yuklangan mikrometr fotosurati ushbu buyurtmaga ham aynan qayta yuklangan.",
      evidenceSummary: "SHA-256 xesh mosligi: a9b8c7d6e5... oldingi ish buyurtmasi #ORD-7712 bilan bir xil.",
      status: 'NEW',
      detectedAt: '2026-12-27 04:30:12'
    },
    {
      id: 'frd_003',
      ruleId: 'RULE_7_ABNORMAL_WORKSHOP_ACTIVITY',
      ruleName: "G'ayritabiiy Faollik Spayki (Spike in activity)",
      severity: 'MEDIUM',
      entityType: 'WORKSHOP',
      entityId: 'ws_andijon_04',
      entityName: "Andijon Motors Tuning",
      reason: "Bir sutka ichida birdaniga 45 ta avtomobil uchun ta'mirlash yakunlangani qayd etildi.",
      evidenceSummary: "Odatdagi kunlik ko'rsatkichdan 7 barobar yuqori bo'lgan yozuvlar oqimi.",
      status: 'UNDER_INVESTIGATION',
      detectedAt: '2026-12-26 18:00:00',
      appealNotes: "Ustaxona ma'muriyati: Oxirgi oyda yig'ilib qolgan qog'oz jurnallari ommaviy kiritilgan."
    },
    {
      id: 'frd_004',
      ruleId: 'RULE_8_POST_FINALIZATION_ATTEMPT',
      ruleName: "Yopilgan Buyurtmani O'zgartirishga Urinish",
      severity: 'HIGH',
      entityType: 'USER',
      entityId: 'usr_mech_88',
      entityName: "Usta: Bobur R. (Farg'ona)",
      reason: "Mijoz tomonidan tasdiqlangan va yopilgan buyurtma #ORD-9021 dagi probegni o'zgartirishga urinish to'xtatildi.",
      evidenceSummary: "Tizim RLS va audit jurnali tomonidan ruxsatsiz PUT so'rovi bloklandi.",
      status: 'RESOLVED_VALID',
      detectedAt: '2026-12-25 11:22:04'
    }
  ];

  public getAlerts(): FraudAlert[] {
    return [...this.alerts];
  }

  public updateAlertStatus(
    alertId: string, 
    newStatus: FraudAlert['status'], 
    notes?: string
  ): void {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.status = newStatus;
      if (notes) alert.appealNotes = notes;
    }
  }

  public triggerSyntheticScan(): { scannedRecords: number; newAlerts: number } {
    return {
      scannedRecords: 342,
      newAlerts: 0
    };
  }
}

export const fraudDetectionService = new FraudDetectionService();
