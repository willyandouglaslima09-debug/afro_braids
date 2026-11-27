'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export interface HeroProps {
  onExplorarCatalogo?: () => void;
}

export function Hero({ onExplorarCatalogo }: HeroProps) {
  const [erroLogo, setErroLogo] = useState(false);

  function handleExplorar(event: React.MouseEvent<HTMLAnchorElement>) {
    if (onExplorarCatalogo) {
      event.preventDefault();
      onExplorarCatalogo();
    }
  }

  return (
    <section className="border-b border-areia/15 bg-bordo text-areia">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 lg:pb-24 lg:pt-10">
        {/* Cabeçalho com a Logo integrada e ampliada */}
        <header className="mb-12 flex flex-wrap items-center justify-between gap-6 border-b border-areia/15 pb-8">
          <div className="flex items-center gap-5 sm:gap-7">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-fogo/70 bg-bordo shadow-xl sm:h-36 sm:w-36">
              {!erroLogo ? (
                <img
                  src="/logo/logo.png"
                  alt="Logo Karleane Bezerra Braids Afro"
                  onError={() => setErroLogo(true)}
                  className="h-full w-full scale-110 object-cover"
                />
              ) : (
                <Sparkles className="h-10 w-10 text-fogo" aria-hidden="true" />
              )}
            </div>

            <div>
              <p className="font-display text-3xl font-bold leading-none text-areia-claro sm:text-5xl">
                Braids Afro
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="h-px w-7 bg-fogo" />
                <span className="h-2 w-2 rotate-45 bg-fogo" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-fogo sm:text-sm">
                  Karleane Bezerra
                </span>
              </div>
            </div>
          </div>

          <span className="rounded-full border border-areia/35 bg-terra-fundo/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-areia">
            Miracema do Tocantins/TO
          </span>
        </header>

        {/* Conteúdo Principal */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-areia/90">
              KARLEANE BEZERRA BRAIDS AFRO • MIRACEMA DO TOCANTINS/TO
            </p>

            <h1 className="font-display text-5xl font-bold leading-[1.02] text-areia-claro sm:text-6xl lg:text-[4.25rem]">
              Tranças que valorizam sua beleza e sua história
            </h1>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                'Acabamento impecável',
                'Material incluso',
                'Atendimento personalizado',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex min-h-10 items-center rounded-full border border-areia/50 px-4 py-1.5 text-xs font-medium text-areia sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#catalogo"
                onClick={handleExplorar}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-fogo px-7 py-3 text-sm font-bold text-terra-fundo shadow-lg transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia"
              >
                Ver catálogo e agendar
              </a>
            </div>
          </div>

          {/* Coluna Direita — Card com a foto da Karleane */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="padrao-losangos gradiente-fogo relative flex h-[400px] w-full max-w-[360px] flex-col justify-end overflow-hidden rounded-3xl border border-areia/25 p-7 shadow-2xl">
              <img
                src="/fotos/tranca-infantil.jpeg"
                alt="Karleane Bezerra realizando tranças afro"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-terra-fundo/95 via-terra-fundo/55 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-fogo">
                  Karleane Bezerra
                </p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight text-areia-claro drop-shadow-sm">
                  Ancestralidade
                  <br />
                  contemporânea
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}