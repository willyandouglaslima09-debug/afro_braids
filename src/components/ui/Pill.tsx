'use client';

import React from 'react';

export interface PillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  tone?: 'terra' | 'fogo' | 'liberdade';
}

export function Pill({
  selected = false,
  tone = 'terra',
  className = '',
  children,
  ...props
}: PillProps) {
  const activeStyle =
    tone === 'fogo'
      ? 'bg-fogo text-white border-fogo shadow-sm'
      : tone === 'liberdade'
        ? 'bg-liberdade text-white border-liberdade shadow-sm'
        : 'bg-terra text-areia-claro border-terra shadow-sm';

  const inactiveStyle =
    'bg-areia-claro text-terra border-terra/25 hover:border-terra hover:bg-areia';

  return (
    <button
      type="button"
      aria-pressed={selected}
      className={[
        'inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo focus-visible:ring-offset-2 focus-visible:ring-offset-areia',
        'disabled:cursor-not-allowed disabled:opacity-45',
        selected ? activeStyle : inactiveStyle,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}