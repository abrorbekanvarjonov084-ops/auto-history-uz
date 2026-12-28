export interface VINValidationResult {
  isValid: boolean;
  normalizedVin: string;
  manufacturer?: string;
  region?: string;
  errors: string[];
}

export interface VerifiedRegionRecord {
  vin: string;
  region: string;
  source: string;
  verified: true;
}

export const vinService = {
  normalize(rawVin: string): string {
    return rawVin.trim().toUpperCase().replace(/[\s-]/g, '');
  },

  validate(rawVin: string, verifiedRegion?: VerifiedRegionRecord): VINValidationResult {
    const normalizedVin = this.normalize(rawVin);
    const errors: string[] = [];

    if (!normalizedVin) {
      errors.push("VIN kod kiritilmadi.");
      return { isValid: false, normalizedVin, region: 'Aniqlanmadi', errors };
    }

    if (normalizedVin.length !== 17) {
      errors.push(`VIN kod 17 ta belgidan iborat bo'lishi kerak (hozirda ${normalizedVin.length} ta).`);
    }

    // Invalid characters: I, O, Q are not allowed in standard VIN
    if (/[IOQ]/.test(normalizedVin)) {
      errors.push("VIN koida 'I', 'O' va 'Q' harflari ishlatilmaydi.");
    }

    // Allowed characters: A-Z, 0-9
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(normalizedVin)) {
      errors.push("VIN kodda ruxsat etilmagan belgilar mavjud.");
    }

    let manufacturer = "Noma'lum ishlab chiqaruvchi";
    if (normalizedVin.startsWith('Z7T')) {
      manufacturer = "UzAuto Motors (Chevrolet Uzbekistan)";
    } else if (normalizedVin.startsWith('XW7')) {
      manufacturer = "Hyundai / Kia Motors";
    } else if (normalizedVin.startsWith('Y6D') || normalizedVin.startsWith('1FA')) {
      manufacturer = "Xalqaro avtomobil brendi";
    }

    return {
      isValid: errors.length === 0,
      normalizedVin,
      manufacturer,
      region: errors.length === 0 && verifiedRegion?.verified === true
        && this.normalize(verifiedRegion.vin) === normalizedVin
        && verifiedRegion.source.trim() && verifiedRegion.region.trim()
        ? verifiedRegion.region.trim() : 'Aniqlanmadi',
      errors
    };
  }
};
