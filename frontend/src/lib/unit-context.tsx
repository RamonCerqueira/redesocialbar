'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from './api';
import { useAuth } from './auth-context';
import { CheckIn } from './types';

export interface BarUnit {
  id: string;
  slug: string;
  name: string;
  unitLabel: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  phone?: string;
  instagram?: string;
  coverUrl?: string;
  servesLunch?: boolean;
  geofenceEnabled?: boolean;
  geofenceRadiusMeters?: number;
  approxLatitude?: number | null;
  approxLongitude?: number | null;
  activePeopleCount?: number;
}

const DEFAULT_UNITS: BarUnit[] = [
  {
    id: 'unit-pituba',
    slug: 'pretobar',
    name: 'Preto Bar Pituba',
    unitLabel: 'Pituba',
    address: 'Rua Guillard Muniz, 771',
    neighborhood: 'Pituba',
    city: 'Salvador',
    state: 'BA',
    phone: '(71) 99706-5636',
    instagram: '@pretobar',
    coverUrl: '/hero-preto-bar.png',
    servesLunch: false,
    geofenceEnabled: true,
    geofenceRadiusMeters: 100,
    approxLatitude: -12.9915,
    approxLongitude: -38.4607,
  },
  {
    id: 'unit-patamares',
    slug: 'pretobar-patamares',
    name: 'Preto Bar Patamares',
    unitLabel: 'Patamares',
    address: 'Rua Bicuíba, 55',
    neighborhood: 'Patamares',
    city: 'Salvador',
    state: 'BA',
    phone: '(71) 99706-5636',
    instagram: '@pretobar',
    coverUrl: '/hero-preto-bar.png',
    servesLunch: true,
    geofenceEnabled: true,
    geofenceRadiusMeters: 100,
    approxLatitude: -12.9583,
    approxLongitude: -38.4045,
  },
];

export interface GeoCheckInResult {
  ok: boolean;
  checkIn?: CheckIn;
  error?: string;
  code?: string;
  distanceMeters?: number;
}

interface UnitContextValue {
  units: BarUnit[];
  activeSlug: string;
  activeUnit: BarUnit;
  setActiveSlug: (slug: string) => void;
  performGeoCheckIn: () => Promise<GeoCheckInResult>;
  refreshUnits: () => Promise<void>;
}

const STORAGE_KEY = 'tonopretobar_unit_slug';
const UnitContext = createContext<UnitContextValue | undefined>(undefined);

function getBrowserPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      reject(new Error('GEOLOCATION_UNSUPPORTED'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 0,
    });
  });
}

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const { activeCheckIn, setActiveCheckIn } = useAuth();
  const [units, setUnits] = useState<BarUnit[]>(DEFAULT_UNITS);
  const [activeSlug, setActiveSlugState] = useState<string>('pretobar');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pretobar' || saved === 'pretobar-patamares') setActiveSlugState(saved);
    } catch {}
  }, []);

  // Sincroniza a unidade exibida quando o usuário tem check-in ativo em uma unidade específica.
  useEffect(() => {
    const checkedSlug = activeCheckIn?.restaurant?.slug;
    if (checkedSlug && (checkedSlug === 'pretobar' || checkedSlug === 'pretobar-patamares')) {
      setActiveSlugState(checkedSlug);
    }
  }, [activeCheckIn?.restaurant?.slug]);

  const refreshUnits = useCallback(async () => {
    try {
      const rows = await apiRequest<BarUnit[]>('/restaurants');
      if (Array.isArray(rows) && rows.length > 0) {
        setUnits(
          rows.map((r) => ({
            ...r,
            unitLabel: r.unitLabel || r.neighborhood || r.name,
          })),
        );
      }
    } catch {}
  }, []);

  useEffect(() => {
    void refreshUnits();
  }, [refreshUnits]);

  const setActiveSlug = useCallback((slug: string) => {
    setActiveSlugState(slug);
    try {
      localStorage.setItem(STORAGE_KEY, slug);
    } catch {}
  }, []);

  const activeUnit = useMemo(
    () => units.find((u) => u.slug === activeSlug) || units[0] || DEFAULT_UNITS[0],
    [units, activeSlug],
  );

  const performGeoCheckIn = useCallback(async (): Promise<GeoCheckInResult> => {
    let payload: Record<string, unknown> = { restaurantSlug: activeUnit.slug };

    // Sempre tenta obter GPS de alta precisão; se a unidade estiver em modo demonstração (geofenceEnabled=false), permite fallback.
    try {
      const pos = await getBrowserPosition();
      payload = {
        restaurantSlug: activeUnit.slug,
        approxLatitude: pos.coords.latitude,
        approxLongitude: pos.coords.longitude,
        accuracyMeters: Math.round(pos.coords.accuracy),
        readingTimestamp: pos.timestamp || Date.now(),
      };
    } catch (geoErr: unknown) {
      if (activeUnit.geofenceEnabled !== false) {
        const err = geoErr as { code?: number; message?: string };
        if (err?.message === 'GEOLOCATION_UNSUPPORTED') {
          return {
            ok: false,
            code: 'GEOLOCATION_UNSUPPORTED',
            error: 'Seu navegador não suporta GPS. Abra o app no celular para confirmar presença no Preto Bar.',
          };
        }
        if (err?.code === 1) {
          return {
            ok: false,
            code: 'PERMISSION_DENIED',
            error: 'Permissão de localização negada. Ative o GPS nas configurações do navegador — só consultamos sua posição no momento do check-in.',
          };
        }
        return {
          ok: false,
          code: 'POSITION_UNAVAILABLE',
          error: 'Não conseguimos captar seu sinal de GPS agora. Aproxime-se de uma área aberta ou janela e tente novamente.',
        };
      }
    }

    try {
      const result = await apiRequest<CheckIn>('/check-ins', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setActiveCheckIn(result);
      if (result?.restaurant?.slug) setActiveSlug(result.restaurant.slug);
      try {
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(40);
      } catch {}
      void refreshUnits();
      return { ok: true, checkIn: result };
    } catch (apiErr: unknown) {
      const message = apiErr instanceof Error ? apiErr.message : 'Não foi possível confirmar sua presença no bar.';
      return { ok: false, error: message };
    }
  }, [activeUnit, setActiveCheckIn, setActiveSlug, refreshUnits]);

  const value = useMemo(
    () => ({ units, activeSlug, activeUnit, setActiveSlug, performGeoCheckIn, refreshUnits }),
    [units, activeSlug, activeUnit, setActiveSlug, performGeoCheckIn, refreshUnits],
  );

  return <UnitContext.Provider value={value}>{children}</UnitContext.Provider>;
}

export function useUnit() {
  const ctx = useContext(UnitContext);
  if (!ctx) throw new Error('useUnit deve ser usado dentro de UnitProvider');
  return ctx;
}
