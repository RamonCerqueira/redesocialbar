'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Crown, ShieldCheck, Store, User, LogIn, LogOut, Loader2, MapPin, EyeOff } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { useUnit } from '@/lib/unit-context';
import { User as AppUser } from '@/lib/types';

interface DemoAccount {
  id: string;
  roleLabel: string;
  name: string;
  email: string;
  password: string;
  unitSlug: 'pretobar' | 'pretobar-patamares';
  redirectTo: string;
  description: string;
  badgeColor: string;
  icon: React.ComponentType<{ size?: number }>;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'superadmin',
    roleLabel: 'SUPERADMIN (PROPRIETÁRIO + EQUIPE)',
    name: 'Ramon · Superadmin',
    email: 'ramon@pretobartobar.com',
    password: '',
    unitSlug: 'pretobar',
    redirectTo: '/admin',
    description: 'Acesso total ao painel, equipe @pretobartobar.com, geofence e moderação das 2 unidades. (Senha inicial: Acesso@123)',
    badgeColor: 'text-amber-300 border-amber-400/40 bg-amber-400/10',
    icon: Crown,
  },
  {
    id: 'owner',
    roleLabel: 'ADMIN DO BAR (PITUBA + PATAMARES)',
    name: 'Preto Bar Oficial',
    email: 'equipe.preto@tonopretobar.com.br',
    password: '',
    unitSlug: 'pretobar',
    redirectTo: '/admin',
    description: 'Entra direto no Painel /admin (sem troca obrigatória de senha) para gerir cardápio, promoções, banners, cupons e geofence.',
    badgeColor: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/10',
    icon: ShieldCheck,
  },
  {
    id: 'manager',
    roleLabel: 'GESTOR + CLIENTE VIP (PITUBA)',
    name: 'Ramon Valente',
    email: 'ramon@tonopretobar.com.br',
    password: '',
    unitSlug: 'pretobar',
    redirectTo: '/',
    description: 'Acesso ao app social + painel admin, check-in ativo na Pituba, cupom resgatado e selos no Cartão Meu Preto.',
    badgeColor: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
    icon: Store,
  },
  {
    id: 'client-pituba',
    roleLabel: 'CLIENTE · UNIDADE PITUBA',
    name: 'Carolina Mendes',
    email: 'carolina.mendes@tonopretobar.com.br',
    password: '',
    unitSlug: 'pretobar',
    redirectTo: '/',
    description: 'Experiência completa de cliente na matriz da Rua Guillard Muniz (check-in ativo, feed, paquera, cupons e fidelidade).',
    badgeColor: 'text-pink-300 border-pink-400/40 bg-pink-400/10',
    icon: User,
  },
  {
    id: 'client-patamares',
    roleLabel: 'CLIENTE · UNIDADE PATAMARES',
    name: 'Beatriz Silva',
    email: 'beatriz.silva@tonopretobar.com.br',
    password: '',
    unitSlug: 'pretobar-patamares',
    redirectTo: '/',
    description: 'Experiência completa na nova unidade da Rua Bicuíba (Almoço do Pretinho, ambiente climatizado e comanda individual).',
    badgeColor: 'text-purple-300 border-purple-400/40 bg-purple-400/10',
    icon: MapPin,
  },
];

const DEFAULT_DEMO_PASSWORDS: Record<string, string> = {
  superadmin: 'Acesso@123',
  owner: 'PretoBar@2026',
  manager: 'PretoBar@2026',
  'client-pituba': 'PretoBar@2026',
  'client-patamares': 'PretoBar@2026',
};

export default function DemoAccessPage() {
  const router = useRouter();
  const { user, login, logout } = useAuth();
  const { setActiveSlug } = useUnit();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [superadminPass, setSuperadminPass] = useState(DEFAULT_DEMO_PASSWORDS.superadmin);

  async function autoLogin(account: DemoAccount) {
    setBusyId(account.id);
    setError('');
    try {
      const password = account.id === 'superadmin' ? superadminPass : DEFAULT_DEMO_PASSWORDS[account.id];
      const data = await apiRequest<{ token?: string; accessToken?: string; user: AppUser }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: account.email, password }),
      });
      const authToken = data.token || data.accessToken;
      if (!authToken) throw new Error('Token de acesso não retornado pela API.');
      setActiveSlug(account.unitSlug);
      login(authToken, data.user);
      if (data.user.mustChangePassword) {
        router.push('/primeiro-acesso');
      } else {
        router.push(account.redirectTo);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar nesta conta.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-8 pb-28">
      <header className="rounded-3xl border border-[#F5B82E]/30 bg-[#12110F] p-6">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#F5B82E]">
          <EyeOff size={13} /> ROTA PRIVADA DE DEMONSTRAÇÃO
        </span>
        <h1 className="mt-1 font-display text-2xl font-black text-white">Acesso Rápido · Tô no Preto Bar</h1>
        <p className="mt-1.5 text-xs leading-relaxed text-stone-400">
          Esta página não aparece nos menus nem nos buscadores. Escolha qualquer perfil abaixo para demonstrar a experiência real aos sócios com 1 clique.
        </p>

        {user && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs">
            <div>
              <span className="text-stone-400">Sessão atual: </span>
              <strong className="text-white">{user.profile?.name}</strong>{' '}
              <span className="text-amber-300">({user.email})</span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-1.5 font-bold text-red-300 hover:bg-red-500/20"
            >
              <LogOut size={13} /> Sair
            </button>
          </div>
        )}
      </header>

      {error && (
        <div role="alert" className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-xs font-semibold text-red-200">
          {error}
        </div>
      )}

      <div className="space-y-3">
        {DEMO_ACCOUNTS.map((acc) => {
          const Icon = acc.icon;
          const isBusy = busyId === acc.id;
          return (
            <article
              key={acc.id}
              className="rounded-2xl border border-white/10 bg-[#111113] p-4 transition hover:border-[#F5B82E]/35"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-black tracking-wider ${acc.badgeColor}`}>
                    <Icon size={12} /> {acc.roleLabel}
                  </span>
                  <h2 className="font-display text-base font-bold text-white">{acc.name}</h2>
                  <p className="text-xs text-stone-400">{acc.description}</p>
                  <p className="font-mono text-[11px] text-stone-300">
                    {acc.email} · senha:{' '}
                    <span className="text-[#F5B82E]">
                      {acc.id === 'superadmin' ? superadminPass : DEFAULT_DEMO_PASSWORDS[acc.id]}
                    </span>
                  </p>
                  {acc.id === 'superadmin' && (
                    <input
                      type="text"
                      value={superadminPass}
                      onChange={(e) => setSuperadminPass(e.target.value)}
                      aria-label="Senha do superadmin"
                      placeholder="Senha do superadmin"
                      className="mt-1.5 w-full max-w-xs rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 text-xs text-white"
                    />
                  )}
                </div>

                <button
                  type="button"
                  disabled={busyId !== null}
                  onClick={() => void autoLogin(acc)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F5B82E] px-4 py-2.5 text-xs font-black text-[#070708] transition hover:bg-[#FFD15C] disabled:opacity-50"
                >
                  {isBusy ? <Loader2 size={15} className="animate-spin" /> : <LogIn size={15} />}
                  <span>{isBusy ? 'Entrando…' : 'Entrar agora'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
