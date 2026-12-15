'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, Beer, CheckCircle2, Sparkles } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

interface LoyaltyData {
  totalCheckIns: number;
  verifiedCheckIns: number;
  stamps: number;
  cycleSize: number;
  remainingForReward: number;
  completedCycles: number;
  rewardTitle: string;
  tier: { id: string; label: string; badge: string };
}

export function LoyaltyCard() {
  const { user, activeCheckIn } = useAuth();
  const [data, setData] = useState<LoyaltyData | null>(null);

  useEffect(() => {
    if (!user) {
      setData(null);
      return;
    }
    let active = true;
    apiRequest<LoyaltyData>('/check-ins/loyalty')
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user, activeCheckIn?.id]);

  const stamps = data?.stamps ?? 0;
  const cycleSize = data?.cycleSize ?? 10;
  const remaining = data?.remainingForReward ?? 10;

  return (
    <section
      aria-label="Cartão Fidelidade Meu Preto"
      className="relative overflow-hidden rounded-3xl border border-[#F5B82E]/25 bg-gradient-to-br from-[#141310] via-[#111113] to-[#0B0B0D] p-5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F5B82E]/10 blur-3xl" />
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F5B82E]">
            <Award size={13} /> CARTÃO FIDELIDADE · MEU PRETO
          </span>
          <h3 className="mt-1 font-display text-lg font-extrabold text-white">
            {user ? `${data?.tier.badge || '✨'} ${data?.tier.label || 'Chegando na Resenha'}` : '10 noites no Preto = Brinde da casa'}
          </h3>
          <p className="mt-1 text-xs text-stone-400">
            {user
              ? `Faltam ${remaining} ${remaining === 1 ? 'check-in verificado' : 'check-ins verificados'} para ganhar: ${data?.rewardTitle || 'Porção de Pastéis do Preto'}.`
              : 'Cada check-in confirmado por GPS na Pituba ou em Patamares carimba seu cartão.'}
          </p>
        </div>
        {user && (
          <div className="shrink-0 rounded-2xl border border-[#F5B82E]/25 bg-[#F5B82E]/10 px-3 py-2 text-center">
            <div className="font-display text-lg font-black text-[#F5B82E]">
              {stamps}/{cycleSize}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-stone-300">selos</div>
          </div>
        )}
      </div>

      {/* 10 Bolachas de Chopp */}
      <div className="relative z-10 mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
        {Array.from({ length: cycleSize }).map((_, idx) => {
          const filled = idx < stamps;
          const isRewardSlot = idx === cycleSize - 1;
          return (
            <div
              key={idx}
              className={`flex aspect-square items-center justify-center rounded-full border text-xs font-bold transition-all ${
                filled
                  ? 'border-[#F5B82E] bg-[#F5B82E]/20 text-[#F5B82E] shadow-[0_0_12px_rgba(245,184,46,0.3)]'
                  : isRewardSlot
                    ? 'border-dashed border-[#F5B82E]/50 bg-white/[0.03] text-[#F5B82E]/70'
                    : 'border-white/10 bg-white/[0.02] text-stone-600'
              }`}
              title={filled ? `Selo ${idx + 1} conquistado` : isRewardSlot ? 'Brinde da casa!' : `Selo ${idx + 1}`}
            >
              {filled ? <CheckCircle2 size={15} /> : isRewardSlot ? <Sparkles size={14} /> : <Beer size={13} />}
            </div>
          );
        })}
      </div>

      {!user && (
        <div className="relative z-10 mt-4">
          <Link
            href="/cadastro"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5B82E] px-4 py-2 text-xs font-extrabold text-[#070708] transition hover:bg-[#FFD15C]"
          >
            Ativar meu cartão Meu Preto
          </Link>
        </div>
      )}
    </section>
  );
}
