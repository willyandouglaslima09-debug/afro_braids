import React from 'react';

/** Divisor oficial da marca com linha Laranja Fogo e 5 losangos centrais */
export function DivisorMarca({ className = '' }: { className?: string }) {
  return (
    <div className={`grafismo-losangos my-6 ${className}`} aria-hidden="true">
      <span className="h-1.5 w-1.5 rotate-45 bg-fogo/70" />
      <span className="h-2 w-2 rotate-45 bg-fogo" />
      <span className="h-2.5 w-2.5 rotate-45 bg-areia" />
      <span className="h-2 w-2 rotate-45 bg-fogo" />
      <span className="h-1.5 w-1.5 rotate-45 bg-fogo/70" />
    </div>
  );
}

/** Faixa decorativa geométrica afro para separar blocos da página */
export function FaixaAfro({ variante = 'padrao' }: { variante?: 'padrao' | 'tranca' }) {
  return (
    <div
      className={variante === 'tranca' ? 'grafismo-tranca' : 'faixa-padrao-afro'}
      aria-hidden="true"
    />
  );
}

/** Ícones de linha fina da identidade visual (Guia de Preparo e Destaques) */
export function IconeApoio({
  tipo,
  className = 'h-6 w-6',
}: {
  tipo: 'gota' | 'folhas' | 'brilho' | 'pente';
  className?: string;
}) {
  switch (tipo) {
    case 'gota':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={`text-liberdade ${className}`}>
          <path d="M12 2.5C12 2.5 5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5Z" />
        </svg>
      );
    case 'folhas':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={`text-areia ${className}`}>
          <path d="M12 20V10M12 13C7.5 13 5 9.5 5 5c4.5 0 7 2.5 7 8ZM12 11c4.5 0 7-3.5 7-8-4.5 0-7 2.5-7 8Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'brilho':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={`text-areia ${className}`}>
          <path d="M10 3l1.8 4.2L16 9l-4.2 1.8L10 15l-1.8-4.2L4 9l4.2-1.8L10 3ZM18 14l1 2.2L21 17l-2 .8L18 20l-1-2.2L15 17l2-.8L18 14Z" strokeLinejoin="round" />
        </svg>
      );
    case 'pente':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={`text-fogo ${className}`}>
          <path d="M9 3h6a2 2 0 0 1 2 2v5H7V5a2 2 0 0 1 2-2ZM7 10v9M10.3 10v9M13.7 10v9M17 10v9" strokeLinecap="round" />
        </svg>
      );
  }
}