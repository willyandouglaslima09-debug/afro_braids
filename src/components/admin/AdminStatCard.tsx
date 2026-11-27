import React from 'react';
import type { LucideIcon } from 'lucide-react';

const accents = {
  fire: 'border-fogo/30 bg-fogo/10 text-fogo',
  green: 'border-liberdade/40 bg-liberdade/15 text-[#69C6A4]',
  wine: 'border-bordo/60 bg-bordo/35 text-areia',
  sand: 'border-areia/20 bg-areia/5 text-areia',
};

export function AdminStatCard({
  label,
  value,
  detail,
  icon: Icon,
  accent = 'sand',
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon: LucideIcon;
  accent?: keyof typeof accents;
}) {
  return (
    <article className="min-w-0 rounded-3xl border border-areia/12 bg-terra p-4 shadow-xl shadow-black/10 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-areia/55">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold leading-none text-areia-claro sm:text-4xl">{value}</p>
        </div>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${accents[accent]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {detail && <p className="mt-3 text-[11px] leading-relaxed text-areia/50">{detail}</p>}
    </article>
  );
}
