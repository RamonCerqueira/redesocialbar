'use client';

import React, { useEffect, useState } from 'react';
import { Crosshair, MapPin, ShieldCheck } from 'lucide-react';
import { apiRequest } from '@/lib/api';

interface GeofencePanelProps {
  slug: string;
}

interface UnitSettings {
  name: string;
  approxLatitude: number | null;
  approxLongitude: number | null;
  geofenceEnabled: boolean;
  geofenceRadiusMeters: number;
  locationCalibratedAt: string | null;
}

export function GeofencePanel({ slug }: GeofencePanelProps) {
  const [settings, setSettings] = useState<UnitSettings | null>(null);
  const [radius, setRadius] = useState(100);
  const [enabled, setEnabled] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    setStatus('');
    apiRequest<UnitSettings>(`/admin/${slug}/settings`)
      .then((data) => {
        setSettings(data);
        setEnabled(data.geofenceEnabled ?? true);
        setRadius(data.geofenceRadiusMeters ?? 100);
      })
      .catch(() => {});
  }, [slug]);

  async function saveRules(nextEnabled: boolean, nextRadius: number) {
    setBusy(true);
    setStatus('');
    try {
      const updated = await apiRequest<UnitSettings>(`/admin/${slug}/geofence`, {
        method: 'PUT',
        body: JSON.stringify({ geofenceEnabled: nextEnabled, geofenceRadiusMeters: nextRadius }),
      });
      setSettings((prev) => ({ ...(prev || updated), ...updated }));
      setEnabled(updated.geofenceEnabled);
      setRadius(updated.geofenceRadiusMeters);
      setStatus(updated.geofenceEnabled ? `Geofence ativo (${updated.geofenceRadiusMeters} m).` : 'Geofence desativado (modo demonstração remota).');
    } catch (err: unknown) {
      setStatus(err instanceof Error ? err.message : 'Erro ao salvar geofence.');
    } finally {
      setBusy(false);
    }
  }

  async function calibrateWithCurrentGps() {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setStatus('Seu navegador não suporta GPS.');
      return;
    }
    setBusy(true);
    setStatus('Capturando GPS de alta precisão…');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const updated = await apiRequest<UnitSettings>(`/admin/${slug}/calibrate-location`, {
            method: 'PUT',
            body: JSON.stringify({
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              accuracyMeters: Math.round(pos.coords.accuracy),
            }),
          });
          setSettings((prev) => ({ ...(prev || updated), ...updated }));
          setStatus(`Localização calibrada! (${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)} · precisão ±${Math.round(pos.coords.accuracy)}m)`);
        } catch (err: unknown) {
          setStatus(err instanceof Error ? err.message : 'Falha ao calibrar localização.');
        } finally {
          setBusy(false);
        }
      },
      () => {
        setStatus('Não foi possível obter o GPS. Verifique a permissão de localização.');
        setBusy(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    );
  }

  if (!settings) return null;

  return (
    <section className="admin-card" style={{ marginBottom: 22 }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <ShieldCheck size={18} /> Check-in por Geolocalização (Geofence)
      </h2>
      <p className="admin-muted" style={{ marginTop: 6 }}>
        Quando ativado, só quem estiver dentro do raio da unidade consegue marcar &ldquo;Estou aqui&rdquo;. Desative temporariamente se quiser demonstrar o check-in fora do bar.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginTop: 14 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={enabled}
            disabled={busy}
            onChange={(e) => {
              const next = e.target.checked;
              setEnabled(next);
              void saveRules(next, radius);
            }}
          />
          <strong>Exigir GPS dentro do bar</strong>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Raio (metros):</span>
          <input
            type="number"
            min={30}
            max={500}
            step={10}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            style={{ width: 90 }}
          />
        </label>

        <button type="button" className="admin-button" disabled={busy} onClick={() => void saveRules(enabled, radius)}>
          Salvar raio
        </button>

        <button type="button" className="admin-button" disabled={busy} onClick={() => void calibrateWithCurrentGps()}>
          <Crosshair size={15} style={{ marginRight: 6 }} />
          Calibrar pino com meu GPS agora
        </button>
      </div>

      <p className="admin-muted" style={{ marginTop: 10, fontSize: 12 }}>
        <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />
        Coordenadas atuais:{' '}
        {settings.approxLatitude != null && settings.approxLongitude != null
          ? `${settings.approxLatitude.toFixed(5)}, ${settings.approxLongitude.toFixed(5)}`
          : 'Não configuradas'}{' '}
        · {settings.locationCalibratedAt ? `Calibrado em ${new Date(settings.locationCalibratedAt).toLocaleString('pt-BR')}` : 'Ponto aproximado (use o botão acima estando no bar)'}
      </p>
      {status && (
        <p role="status" style={{ marginTop: 8, fontSize: 13, color: '#F5B82E', fontWeight: 600 }}>
          {status}
        </p>
      )}
    </section>
  );
}
