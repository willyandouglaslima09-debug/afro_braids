import React from 'react';
import type { ReactNode } from 'react';

export function AdminPageHeader({
  modulo,
  titulo,
  descricao,
  children,
}: {
  modulo: string;
  titulo: string;
  descricao: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-areia/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-fogo">
          <span className="h-px w-6 bg-fogo/70" /> {modulo}
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold leading-tight text-areia-claro sm:text-4xl">{titulo}</h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-areia/60">{descricao}</p>
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
    </div>
  );
}
