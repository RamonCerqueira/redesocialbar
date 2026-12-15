export interface GeoUnit {
  id: string;
  slug: string;
  name: string;
  unitLabel?: string | null;
  approxLatitude: number | null;
  approxLongitude: number | null;
  geofenceEnabled: boolean;
  geofenceRadiusMeters: number;
  locationCalibratedAt: Date | null;
}

export interface GeoReading {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
}

export interface UnitDistance {
  unit: GeoUnit;
  distanceMeters: number;
  effectiveRadiusMeters: number;
  inside: boolean;
}

// Enquanto a posição da unidade não foi calibrada no local, o ponto cadastrado é aproximado.
export const UNCALIBRATED_RADIUS_METERS = 350;
// Precisão pior que isso torna a leitura inconclusiva.
export const MAX_ACCEPTED_ACCURACY_METERS = 150;
// A imprecisão do GPS pode compensar parte da distância, mas com teto (evita aceitar leituras ruins).
export const MAX_ACCURACY_ALLOWANCE_METERS = 40;
export const MAX_READING_AGE_MS = 2 * 60 * 1000;

export function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3;
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function evaluateUnits(units: GeoUnit[], reading: GeoReading): UnitDistance[] {
  const allowance = Math.min(Math.max(reading.accuracyMeters ?? 0, 0), MAX_ACCURACY_ALLOWANCE_METERS);
  return units
    .filter((unit) => unit.approxLatitude != null && unit.approxLongitude != null)
    .map((unit) => {
      const distanceMeters = haversineMeters(reading.latitude, reading.longitude, unit.approxLatitude!, unit.approxLongitude!);
      const baseRadius = unit.locationCalibratedAt ? unit.geofenceRadiusMeters : Math.max(unit.geofenceRadiusMeters, UNCALIBRATED_RADIUS_METERS);
      return { unit, distanceMeters, effectiveRadiusMeters: baseRadius, inside: distanceMeters - allowance <= baseRadius };
    })
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}

export function isValidCoordinate(lat: unknown, lng: unknown): boolean {
  return typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng)
    && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}
