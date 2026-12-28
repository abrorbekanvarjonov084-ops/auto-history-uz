export type IntegrationStatus = 'CONNECTED' | 'SIMULATING' | 'UNAVAILABLE';
export type GovernmentSourceType = 'DEMO' | 'OFFICIAL';

export interface GovernmentVehicleRecord {
  vin: string;
  plateNumber: string;
  make: string;
  model: string;
  manufactureYear: number;
  engineNumber: string;
  bodyNumber: string;
  registrationDate: string;
  restrictionStatus: 'NONE' | 'PLEDGED' | 'SEARCH' | 'ARREST';
  technicalInspectionDate: string;
  source: 'my.gov.uz' | 'YHXX / IIV Axborot Tizimi';
  retrievalTimestamp: string;
  isSandboxDemo: boolean;
  isDemo: boolean;
  sourceType: GovernmentSourceType;
}

export interface GovernmentDataResult {
  success: boolean;
  status: IntegrationStatus;
  isDemo: boolean;
  sourceType?: GovernmentSourceType;
  data?: GovernmentVehicleRecord;
  message?: string;
}

export type OfficialVehicleData = Omit<GovernmentVehicleRecord, 'isSandboxDemo' | 'isDemo' | 'sourceType'>;

export interface OfficialGovernmentProvider {
  fetchVehicleData(vin: string): Promise<OfficialVehicleData | null>;
}

export interface GovernmentDataProvider {
  getProviderName(): string;
  getStatus(): IntegrationStatus;
  setStatus(status: IntegrationStatus): void;
  fetchVehicleData(vin: string): Promise<GovernmentDataResult>;
}

class GovernmentDataService implements GovernmentDataProvider {
  private requestedStatus: IntegrationStatus = 'SIMULATING';
  private officialProvider?: OfficialGovernmentProvider;

  public getProviderName(): string {
    return 'O‘zbekiston YHXX / my.gov.uz Davlat Axborot Shlyuzi';
  }

  public setOfficialProvider(provider: OfficialGovernmentProvider | undefined): void {
    this.officialProvider = provider;
  }

  public getStatus(): IntegrationStatus {
    if (this.requestedStatus === 'CONNECTED' && !this.officialProvider) return 'SIMULATING';
    return this.requestedStatus;
  }

  public setStatus(status: IntegrationStatus): void {
    this.requestedStatus = status;
  }

  public async fetchVehicleData(rawVin: string): Promise<GovernmentDataResult> {
    const vin = rawVin.trim().toUpperCase();
    const status = this.getStatus();
    if (status === 'UNAVAILABLE') {
      return { success: false, status, isDemo: false, message: "Davlat axborot tizimi mavjud emas." };
    }
    if (status === 'CONNECTED' && this.officialProvider) {
      try {
        const result = await this.officialProvider.fetchVehicleData(vin);
        if (!result) return { success: false, status, isDemo: false, sourceType: 'OFFICIAL', message: "Rasmiy manbada avtomobil topilmadi." };
        if (result.vin.trim().toUpperCase() !== vin) {
          return { success: false, status, isDemo: false, sourceType: 'OFFICIAL', message: "Rasmiy javobdagi VIN so‘rovga mos kelmadi." };
        }
        return {
          success: true, status, isDemo: false, sourceType: 'OFFICIAL',
          data: { ...result, isDemo: false, isSandboxDemo: false, sourceType: 'OFFICIAL' }
        };
      } catch {
        return { success: false, status: 'UNAVAILABLE', isDemo: false, sourceType: 'OFFICIAL', message: "Rasmiy API so‘rovi bajarilmadi." };
      }
    }
    const data: GovernmentVehicleRecord = {
      vin,
      plateNumber: '40 A 777 BA',
      make: 'Chevrolet',
      model: 'Cobalt',
      manufactureYear: 2023,
      engineNumber: 'B15D2-889124',
      bodyNumber: vin,
      registrationDate: '2023-03-12',
      restrictionStatus: 'NONE',
      technicalInspectionDate: '2026-03-10',
      source: 'my.gov.uz',
      retrievalTimestamp: new Date().toISOString(),
      isSandboxDemo: true,
      isDemo: true,
      sourceType: 'DEMO'
    };
    return {
      success: true, status: 'SIMULATING', isDemo: true, sourceType: 'DEMO', data,
      message: this.requestedStatus === 'CONNECTED'
        ? "Rasmiy API ulanmagan. Demo ma’lumot qaytarildi."
        : "Demo rejim. Qaytarilgan ma’lumotlar sintetik."
    };
  }
}

export const governmentDataService = new GovernmentDataService();
