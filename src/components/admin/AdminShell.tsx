'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Crown, ShieldCheck, Sparkles } from 'lucide-react';
import { AdminBottomNav } from '@/components/admin/AdminBottomNav';

const titulos: Record<string, string> = {
  '/admin': 'Aprovações & agenda',
  '/admin/materiais': 'Logística de materiais',
  '/admin/caixa': 'Caixa 50/50',
  '/admin/catalogo': 'Catálogo & configurações',
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [erroLogo, setErroLogo] = useState(false);
  const isLogin = pathname === '/admin/login';
  const titulo = titulos[pathname] || 'Painel de controle';

  if (isLogin) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-terra-fundo px-4 py-10 text-areia">
        <div className="padrao-losangos pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-bordo/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fogo/10 blur-3xl" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-md">{children}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-terra-fundo text-areia">
      <header className="sticky top-0 z-30 border-b border-areia/10 bg-terra-fundo/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-fogo/60 bg-bordo shadow-lg shadow-bordo/20">
              {!erroLogo ? (
                <img
                  src="/logo/logo.png"
                  alt="Logo Karleane Bezerra Braids Afro"
                  onError={() => setErroLogo(true)}
                  className="h-full w-full scale-110 object-cover"
                />
              ) : (
                <Sparkles className="h-5 w-5 text-fogo" aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-xl font-bold leading-none text-areia-claro sm:text-2xl">Braids Afro</span>
              <span className="mt-1 block truncate text-[9px] font-bold uppercase tracking-[0.24em] text-fogo sm:text-[10px]">Karleane Bezerra</span>
            </span>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-liberdade/35 bg-liberdade/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-areia/85 sm:flex">
            <ShieldCheck className="h-4 w-4 text-liberdade" aria-hidden="true" />
            Ambiente administrativo
          </div>

          <a
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-areia/20 px-3.5 text-xs font-semibold text-areia/80 transition hover:border-fogo hover:text-areia focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo sm:px-4"
          >
            <span className="hidden sm:inline">Ver vitrine</span>
            <span className="sm:hidden">Vitrine</span>
            <ArrowUpRight className="h-4 w-4 text-fogo" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="faixa-padrao-afro h-2 opacity-80" aria-hidden="true" />

      <div className="mx-auto flex max-w-[1440px] gap-5 px-3 pb-28 pt-5 sm:px-5 md:gap-7 md:px-6 md:pb-10 md:pt-7 lg:px-8">
        <aside className="hidden w-60 shrink-0 md:block">
          <div className="sticky top-28 space-y-4">
            <div className="px-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-fogo">Gestão do estúdio</p>
              <p className="mt-1 font-display text-lg font-semibold text-areia">Seu espaço de controle</p>
            </div>
            <AdminBottomNav />
            <div className="padrao-losangos rounded-2xl border border-areia/10 bg-terra p-4">
              <div className="relative z-10 flex items-center gap-2 text-fogo">
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Braids Afro</span>
              </div>
              <p className="relative z-10 mt-2 text-xs leading-relaxed text-areia/60">Beleza ancestral, identidade e conexão.</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-areia/10 pb-4 md:hidden">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Painel administrativo</p>
              <p className="mt-0.5 font-display text-xl font-bold text-areia-claro">{titulo}</p>
            </div>
            <span className="rounded-full border border-liberdade/30 bg-liberdade/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-areia/80">Ativo</span>
          </div>
          <div className="min-h-[70vh]">{children}</div>
        </main>
      </div>

      <div className="md:hidden">
        <AdminBottomNav />
      </div>
    </div>
  );
}
