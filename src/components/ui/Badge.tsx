import React from 'react';

export type BadgeTone = 'liberdade' | 'fogo' | 'raiz' | 'terra' | 'areia';

export interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  icon?: React.ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  liberdade: 'bg-liberdade text-white border-liberdade',
  fogo: 'bg-fogo text-white border-fogo',
  raiz: 'bg-raiz text-areia-claro border-raiz',
  terra: 'bg-terra/10 text-terra border-terra/20',
  areia: 'bg-areia-claro text-terra border-terra/15',
};

export function Badge({
  children,
  tone = 'liberdade',
  icon,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-none tracking-wide',
        TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}