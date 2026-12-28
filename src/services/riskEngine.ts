import type { RiskWarning, TimelineEvent, Vehicle } from '../types';

export type BodyCondition = 'PAINTED' | 'PUTTY' | 'REPLACED' | 'WELDED' | 'FACTORY' | 'UNKNOWN';

export interface RiskTimelineEvent extends TimelineEvent {
  bodyConditions?: BodyCondition[];
}

const conditionDetails: Partial<Record<BodyCondition, { title: string; description: string }>> = {
  PAINTED: { title: "Kuzovda bo‘yoq ishlari qayd etilgan", description: "Kuzov detalida qayta bo‘yash qayd etilgan." },
  PUTTY: { title: "Kuzovda shpaklyovka qayd etilgan", description: "Kuzov detalida shpaklyovka mavjudligi qayd etilgan." },
  REPLACED: { title: "Kuzov detali almashtirilgan", description: "Kuzov detalining almashtirilgani qayd etilgan." },
  WELDED: { title: "Kuzovda payvandlash qayd etilgan", description: "Kuzov detalida payvandlash ishlari qayd etilgan." }
};

export const riskEngine = {
  evaluateVehicle(vehicle: Vehicle, timelineEvents: RiskTimelineEvent[]): RiskWarning[] {
    const warnings: RiskWarning[] = [];
    const datedEvents = timelineEvents
      .map(event => ({ event, time: Date.parse(event.date) }))
      .filter(item => Number.isFinite(item.time))
      .sort((a, b) => a.time - b.time)
      .map(item => item.event);

    let previousMileage: number | undefined;
    for (const event of datedEvents) {
      const mileage = event.mileage;
      if (mileage == null || !Number.isFinite(mileage) || mileage < 0) continue;
      if (previousMileage !== undefined && mileage < previousMileage) {
        warnings.push({
          id: 'risk_mileage_rollback_' + event.id,
          title: "Probeg mos kelmasligi (Ehtimoliy orqaga burish)",
          description: event.date + " sanasidagi probeg (" + mileage.toLocaleString() + " km) oldingi qayd (" + previousMileage.toLocaleString() + " km) dan kam.",
          severity: 'CRITICAL',
          sourceDate: event.date,
          source: event.source,
          recommendation: "Spidometr va elektron blokni mustaqil ekspert tekshiruvidan o'tkazing.",
          category: 'MILEAGE'
        });
      }
      previousMileage = mileage;
    }

    if (vehicle.accidentCount > 0) {
      warnings.push({
        id: 'risk_accident_structural',
        title: "Tarixda yo'l-transport hodisasi (YTH) qayd etilgan",
        description: "Avtomobil " + vehicle.accidentCount + " marta YTHda qatnashgan. Kuzov geometriyasini tekshiring.",
        severity: 'HIGH_PRIORITY',
        sourceDate: vehicle.lastInspectionDate || 'Aniqlanmadi',
        source: 'Sug‘urta va Ustaxona qaydlari',
        recommendation: "Kuzov lonjeronlari va xavfsizlik yostiqchalarini diagnostika qildiring.",
        category: 'BODY_STRUCTURE'
      });
    }

    for (const event of timelineEvents) {
      for (const condition of new Set(event.bodyConditions ?? [])) {
        const details = conditionDetails[condition];
        if (!details) continue;
        warnings.push({
          id: 'risk_body_' + event.id + '_' + condition,
          title: details.title,
          description: details.description,
          severity: condition === 'WELDED' || condition === 'PUTTY' ? 'HIGH_PRIORITY' : 'CAUTION',
          sourceDate: event.date || 'Aniqlanmadi',
          source: event.source,
          recommendation: "Kuzov detalini va ko‘rik dalillarini mustaqil ekspert bilan tekshiring.",
          category: 'BODY_STRUCTURE'
        });
      }
    }

    warnings.push({
      id: 'risk_missing_data_disclosure',
      title: "Ma'lumotlar to'liqligi bo'yicha rasmiy eslatma",
      description: "Tarixda yozuv yo‘qligi avtomobil hech qachon avariyaga uchramaganini anglatmaydi. Faqat mavjud qaydlar aks ettirilgan.",
      severity: 'INFORMATION',
      sourceDate: 'Hozirgi holat',
      source: 'AUTO HISTORY UZ Ishonch Standarti',
      recommendation: "Xarid qilishdan oldin mustaqil ekspert ko'rigidan foydalanish tavsiya etiladi.",
      category: 'LEGAL'
    });
    return warnings;
  }
};
