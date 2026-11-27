import React from 'react';

export interface DivisorProps {
  variant?: 'losangos' | 'ziguezague';
  className?: string;
}

export function Divisor({ variant = 'losangos', className = '' }: DivisorProps) {
  if (variant === 'ziguezague') {
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden py-3 ${className}`}
      >
        <svg
          className="h-3 w-full text-terra/20"
          viewBox="0 0 600 12"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 10 L15 2 L30 10 L45 2 L60 10 L75 2 L90 10 L105 2 L120 10 L135 2 L150 10 L165 2 L180 10 L195 2 L210 10 L225 2 L240 10 L255 2 L270 10 L285 2 L300 10 L315 2 L330 10 L345 2 L360 10 L375 2 L390 10 L405 2 L420 10 L435 2 L450 10 L465 2 L480 10 L495 2 L510 10 L525 2 L540 10 L555 2 L570 10 L585 2 L600 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  // Ornamento central com losangos e pontos inspirado no Manual da Marca
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 py-4 ${className}`}
    >
      <span className="h-[1.5px] w-14 sm:w-24 bg-fogo/60 rounded-full" />
      <span className="h-1.5 w-1.5 rotate-45 bg-terra/60" />
      <span className="h-2 w-2 rotate-45 bg-fogo" />
      <span className="h-3 w-3 rotate-45 bg-raiz" />
      <span className="h-2 w-2 rotate-45 bg-fogo" />
      <span className="h-1.5 w-1.5 rotate-45 bg-terra/60" />
      <span className="h-[1.5px] w-14 sm:w-24 bg-fogo/60 rounded-full" />
    </div>
  );
}