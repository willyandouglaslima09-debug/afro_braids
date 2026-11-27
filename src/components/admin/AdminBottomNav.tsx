'use client';

import React from 'react';
import Link from 'next/link';
import { CalendarDays, PackageCheck, Wallet, SlidersHorizontal } from 'lucide-react';
import { usePathname } from 'next/navigation';

const itens = [
  { href: '/admin', label: 'Agenda', description: 'Reservas e bloqueios', icon: CalendarDays },
  { href: '/admin/materiais', label: 'Materiais', description: 'Separação e compras', icon: PackageCheck },
  { href: '/admin/caixa', label: 'Caixa 50/50', description: 'Entradas e divisão', icon: Wallet },
  { href: '/admin/catalogo', label: 'Catálogo', description: 'Serviços e configurações', icon: SlidersHorizontal },
];

export function AdminBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação administrativa"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-areia/15 bg-terra-fundo/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl md:static md:rounded-3xl md:border md:bg-terra/80 md:p-3 md:shadow-none"
    >
      <div className="mx-auto grid max-w-xl grid-cols-4 gap-1 md:max-w-none md:grid-cols-1 md:gap-2">
        {itens.map(({ href, label, description, icon: Icon }) => {
          const ativo = href === '/admin' ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={ativo ? 'page' : undefined}
              className={`group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo md:min-h-[62px] md:flex-row md:justify-start md:gap-3 md:px-3 md:text-left md:text-sm ${
                ativo
                  ? 'bg-bordo text-areia shadow-lg shadow-bordo/20'
                  : 'text-areia/65 hover:bg-areia/8 hover:text-areia'
              }`}
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-xl md:h-9 md:w-9 ${ativo ? 'bg-fogo/15 text-areia' : 'text-fogo group-hover:bg-fogo/10'}`}>
                <Icon className="h-4 w-4 md:h-[18px] md:w-[18px]" aria-hidden="true" />
              </span>
              <span className="leading-none md:flex-1">
                <span className="block">{label}</span>
                <span className={`mt-1 hidden text-[10px] font-normal md:block ${ativo ? 'text-areia/70' : 'text-areia/40'}`}>
                  {description}
                </span>
              </span>
              {ativo && <span className="hidden h-1.5 w-1.5 rounded-full bg-fogo md:ml-auto md:block" aria-hidden="true" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
