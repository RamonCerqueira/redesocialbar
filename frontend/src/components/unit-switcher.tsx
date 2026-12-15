'use client';

import React from 'react';
import { MapPin, UtensilsCrossed } from 'lucide-react';
import { useUnit } from '@/lib/unit-context';
import { useAuth } from '@/lib/auth-context';

export function UnitSwitcher({ compact = false }: { compact?: boolean }) {
  const { units, activeSlug, setActiveSlug } = useUnit();
  const { activeCheckIn } = useAuth();

  if (units.length <= 1) return null;

  return (
    <div
      role="tablist"
      aria-label="Escolher unidade do Preto Bar"
      className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#111113]/90 p-1 backdrop-blur-md ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
    >
      {units.map((unit) => {
        const selected = unit.slug === activeSlug;
        const checkedHere = activeCheckIn?.restaurant?.slug === unit.slug;
        return (
          <button
            key={unit.slug}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setActiveSlug(unit.slug)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
              selected
                ? 'bg-[#F5B82E] text-[#070708] shadow-[0_0_16px_rgba(245,184,46,0.35)]'
                : 'text-stone-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            {checkedHere ? (
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" title="Você está aqui" />
            ) : unit.servesLunch ? (
              <UtensilsCrossed size={12} />
            ) : (
              <MapPin size={12} />
            )}
            <span>{unit.unitLabel || unit.neighborhood}</span>
            {!compact && typeof unit.activePeopleCount === 'number' && unit.activePeopleCount > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  selected ? 'bg-black/20 text-[#070708]' : 'bg-white/10 text-amber-300'
                }`}
              >
                {unit.activePeopleCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
