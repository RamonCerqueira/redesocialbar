'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Beer, CalendarHeart, MapPin, Tv, UtensilsCrossed, ArrowUpRight } from 'lucide-react';
import { useUnit } from '@/lib/unit-context';

export function BarAtmosphereBar() {
  const { activeUnit } = useUnit();

  const atmosphere = useMemo(() => {
    const now = new Date();
    const bahiaParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bahia',
      weekday: 'short',
      hour: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
    const weekday = bahiaParts.find((p) => p.type === 'weekday')?.value || 'Fri';
    const hour = Number(bahiaParts.find((p) => p.type === 'hour')?.value || 19);

    const isPatamares = activeUnit.slug === 'pretobar-patamares';
    const isWeekend = ['Fri', 'Sat', 'Sun'].includes(weekday);
    const isLunchWindow = isPatamares && isWeekend && hour >= 11 && hour < 16;
    const isHappyHour = ['Tue', 'Wed', 'Thu', 'Fri'].includes(weekday) && hour >= 17 && hour < 23;

    if (isLunchWindow) {
      return {
        kicker: 'ALMOÇO DO PRETINHO · PATAMARES',
        headline: 'Feijoada, Moqueca e Da Roça no ar-condicionado',
        detail: 'Menu especial de sexta a domingo a partir das 12h assinado pelo Chef Jamil Máximo · Comanda individual.',
        ctaLabel: 'Ver cardápio do almoço',
        ctaHref: `/restaurante/${activeUnit.slug}`,
        icon: UtensilsCrossed,
      };
    }

    if (isHappyHour) {
      return {
        kicker: `HAPPY HOUR · ${activeUnit.unitLabel.toUpperCase()}`,
        headline: 'Chopp Amstel R$ 4,90 & Pastel de Coração saindo quente',
        detail: isPatamares
          ? 'Ambiente 100% climatizado na Rua Bicuíba, 55 com comanda individual e Drinks do Pretinho.'
          : 'Mesas na calçada da Guillard Muniz, 771, telão ligado e chopp trincando na pressão.',
        ctaLabel: 'Ver cupons do bar',
        ctaHref: '/promocoes',
        icon: Beer,
      };
    }

    return {
      kicker: isPatamares ? 'PRETO PATAMARES · CLIMATIZADO' : 'PRETO PITUBA · DESDE 2010',
      headline: isPatamares
        ? 'Comanda individual, Chef Jamil e resenha na Rua Bicuíba'
        : 'Telão ligado, chopp gelado e a melhor calçada da Pituba',
      detail: isPatamares
        ? 'Ter–Qui 17h–00h · Sex–Sáb 12h–01h · Dom 12h–00h (Almoço Sex a Dom).'
        : 'Ter–Qua 18h–00h · Qui 14h–01h · Sex–Sáb 18h–02h · Dom 17h–23h.',
      ctaLabel: 'Ver cardápio & horários',
      ctaHref: `/restaurante/${activeUnit.slug}`,
      icon: Tv,
    };
  }, [activeUnit]);

  const Icon = atmosphere.icon;
  const isPatamares = activeUnit.slug === 'pretobar-patamares';
  const whatsappUrl = isPatamares
    ? 'https://wa.me/5571997065636?text=Ol%C3%A1!%20Quero%20reservar%20uma%20mesa%20no%20Preto%20Bar%20Patamares.'
    : 'https://wa.me/5571997065636?text=Ol%C3%A1!%20Quero%20reservar%20a%20sala%20climatizada%20para%20anivers%C3%A1rio%20no%20Preto%20Bar%20Pituba.';

  return (
    <section aria-label="Clima do bar agora" className="grid gap-3 sm:grid-cols-2">
      <Link
        href={atmosphere.ctaHref}
        className="group flex flex-col justify-between rounded-2xl border border-[#F5B82E]/20 bg-[#12110F]/90 p-4 transition hover:border-[#F5B82E]/45"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#F5B82E]">
            <Icon size={13} /> {atmosphere.kicker}
          </span>
          <h3 className="mt-1.5 text-sm font-bold text-white">{atmosphere.headline}</h3>
          <p className="mt-1 text-xs leading-relaxed text-stone-400">{atmosphere.detail}</p>
        </div>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#F5B82E] group-hover:underline">
          {atmosphere.ctaLabel} <ArrowUpRight size={14} />
        </span>
      </Link>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111113]/90 p-4 transition hover:border-emerald-400/40"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-400">
            <CalendarHeart size={13} /> {isPatamares ? 'RESERVAS · PATAMARES' : 'ANIVERSÁRIOS · SALA PRIVATIVA'}
          </span>
          <h3 className="mt-1.5 text-sm font-bold text-white">
            {isPatamares ? 'Garanta sua mesa no Almoço ou Happy Hour' : 'Sala climatizada exclusiva para até 35 pessoas'}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-stone-400">
            {isPatamares
              ? 'Rua Bicuíba, 55 · Comanda individual e atendimento personalizado para grupos.'
              : '30 m² privativos com TV na Rua Guillard Muniz, 771. Ideal para comemorar seu aniversário.'}
          </p>
        </div>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-400 group-hover:underline">
          <MapPin size={13} /> Reservar pelo WhatsApp (71) 99706-5636 <ArrowUpRight size={14} />
        </span>
      </a>
    </section>
  );
}
