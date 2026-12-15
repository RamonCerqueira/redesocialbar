import { describe, expect, it, vi } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import { evaluateUnits, GeoUnit, haversineMeters, UNCALIBRATED_RADIUS_METERS } from '../src/check-ins/geofence';
import { CheckInsService } from '../src/check-ins/check-ins.service';

const pituba: GeoUnit = {
  id: 'u-pituba',
  slug: 'pretobar',
  name: 'Preto Bar Pituba',
  unitLabel: 'Pituba',
  approxLatitude: -12.9915,
  approxLongitude: -38.4607,
  geofenceEnabled: true,
  geofenceRadiusMeters: 100,
  locationCalibratedAt: new Date('2026-12-01T20:00:00Z'),
};

const patamares: GeoUnit = {
  id: 'u-patamares',
  slug: 'pretobar-patamares',
  name: 'Preto Bar Patamares',
  unitLabel: 'Patamares',
  approxLatitude: -12.9583,
  approxLongitude: -38.4045,
  geofenceEnabled: true,
  geofenceRadiusMeters: 100,
  locationCalibratedAt: new Date('2026-12-01T20:00:00Z'),
};

describe('Geofence multi-unidade do Preto Bar', () => {
  it('calcula distância em metros entre Pituba e Patamares', () => {
    const dist = haversineMeters(-12.9915, -38.4607, -12.9583, -38.4045);
    expect(dist).toBeGreaterThan(6000);
    expect(dist).toBeLessThan(8000);
  });

  it('identifica automaticamente Pituba quando usuário está a ~20m da calçada', () => {
    const ranked = evaluateUnits([pituba, patamares], { latitude: -12.99165, longitude: -38.46075, accuracyMeters: 12 });
    expect(ranked[0].unit.slug).toBe('pretobar');
    expect(ranked[0].inside).toBe(true);
    expect(ranked[1].inside).toBe(false);
  });

  it('identifica automaticamente Patamares quando usuário está na Rua Bicuíba', () => {
    const ranked = evaluateUnits([pituba, patamares], { latitude: -12.9584, longitude: -38.4045, accuracyMeters: 15 });
    expect(ranked[0].unit.slug).toBe('pretobar-patamares');
    expect(ranked[0].inside).toBe(true);
  });

  it('rejeita quando usuário está longe das duas unidades (ex: Barra)', () => {
    const ranked = evaluateUnits([pituba, patamares], { latitude: -13.0102, longitude: -38.5326, accuracyMeters: 10 });
    expect(ranked.every((r) => !r.inside)).toBe(true);
  });

  it('usa raio estendido enquanto a unidade não foi calibrada no local', () => {
    const uncalibrated = { ...pituba, locationCalibratedAt: null };
    const ranked = evaluateUnits([uncalibrated], { latitude: -12.9935, longitude: -38.4607, accuracyMeters: 10 });
    expect(ranked[0].effectiveRadiusMeters).toBe(UNCALIBRATED_RADIUS_METERS);
    expect(ranked[0].inside).toBe(true);
  });

  it('bloqueia check-in no serviço quando está fora do raio e informa distância', async () => {
    const prisma: any = {
      restaurant: {
        findUnique: vi.fn().mockResolvedValue({ ...pituba, brandSlug: 'pretobar', isActive: true }),
        findMany: vi.fn().mockResolvedValue([
          { ...pituba, brandSlug: 'pretobar', isActive: true },
          { ...patamares, brandSlug: 'pretobar', isActive: true },
        ]),
      },
    };
    const service = new CheckInsService(prisma);
    await expect(
      service.checkIn('user-1', {
        restaurantSlug: 'pretobar',
        approxLatitude: -13.0102,
        approxLongitude: -38.5326,
        accuracyMeters: 15,
        readingTimestamp: Date.now(),
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('redireciona o check-in automaticamente para Patamares se o GPS estiver lá', async () => {
    const createdCheckIn = { id: 'chk-1', restaurantId: patamares.id, verifiedByGeofence: true };
    const prisma: any = {
      restaurant: {
        findUnique: vi.fn().mockResolvedValue({ ...pituba, brandSlug: 'pretobar', isActive: true }),
        findMany: vi.fn().mockResolvedValue([
          { ...pituba, brandSlug: 'pretobar', isActive: true },
          { ...patamares, brandSlug: 'pretobar', isActive: true },
        ]),
      },
      $transaction: vi.fn().mockImplementation(async (fn: any) =>
        fn({
          profile: { update: vi.fn() },
          checkIn: { updateMany: vi.fn(), create: vi.fn().mockResolvedValue(createdCheckIn) },
        }),
      ),
    };
    const service = new CheckInsService(prisma);
    const result = await service.checkIn('user-1', {
      restaurantSlug: 'pretobar',
      approxLatitude: -12.9583,
      approxLongitude: -38.4045,
      accuracyMeters: 10,
      readingTimestamp: Date.now(),
    });
    expect(result.verifiedByGeofence).toBe(true);
    expect(result.restaurantId).toBe(patamares.id);
  });

  it('rejeita leitura de GPS muito imprecisa (> 150m)', async () => {
    const prisma: any = {
      restaurant: {
        findUnique: vi.fn().mockResolvedValue({ ...pituba, brandSlug: 'pretobar', isActive: true }),
        findMany: vi.fn().mockResolvedValue([{ ...pituba, brandSlug: 'pretobar', isActive: true }]),
      },
    };
    const service = new CheckInsService(prisma);
    await expect(
      service.checkIn('user-1', {
        restaurantSlug: 'pretobar',
        approxLatitude: -12.9915,
        approxLongitude: -38.4607,
        accuracyMeters: 280,
        readingTimestamp: Date.now(),
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('permite check-in sem GPS quando geofence está desativado (modo demonstração)', async () => {
    const demoUnit = { ...pituba, geofenceEnabled: false, brandSlug: 'pretobar', isActive: true };
    const prisma: any = {
      restaurant: {
        findUnique: vi.fn().mockResolvedValue(demoUnit),
        findMany: vi.fn().mockResolvedValue([demoUnit]),
      },
      $transaction: vi.fn().mockImplementation(async (fn: any) =>
        fn({
          profile: { update: vi.fn() },
          checkIn: { updateMany: vi.fn(), create: vi.fn().mockResolvedValue({ id: 'chk-demo', verifiedByGeofence: false }) },
        }),
      ),
    };
    const service = new CheckInsService(prisma);
    const result = await service.checkIn('user-1', { restaurantSlug: 'pretobar' });
    expect(result.verifiedByGeofence).toBe(false);
  });
});
