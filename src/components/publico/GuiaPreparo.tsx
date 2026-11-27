'use client';

import React from 'react';
import {
  Droplets,
  Sparkles,
  CheckCircle2,
  Wind,
  Moon,
  Scissors,
  type LucideIcon,
} from 'lucide-react';

interface Orientacao {
  titulo: string;
  descricao: string;
  Icone: LucideIcon;
}

const preparo: Orientacao[] = [
  {
    titulo: 'Lave o couro cabeludo',
    descricao:
      'Faça uma boa lavagem para remover resíduos e preparar os fios para receber as tranças.',
    Icone: Droplets,
  },
  {
    titulo: 'Hidrate os fios',
    descricao:
      'Hidrate seu cabelo antes do procedimento para ajudar a manter os fios bem cuidados.',
    Icone: Sparkles,
  },
  {
    titulo: 'Enxágue completamente',
    descricao:
      'No dia seguinte, enxágue 100% do produto. Não deixe creme ou óleo acumulado no cabelo.',
    Icone: CheckCircle2,
  },
  {
    titulo: 'Venha com o cabelo seco',
    descricao:
      'No dia marcado, compareça ao atendimento com o cabelo completamente seco.',
    Icone: Wind,
  },
];

const cuidados: Orientacao[] = [
  {
    titulo: 'Lave com shampoo diluído',
    descricao:
      'Dilua o shampoo em água dentro de um borrifador. Aplique na raiz e massageie suavemente, sem esfregar com as unhas.',
    Icone: Droplets,
  },
  {
    titulo: 'Cuide da parte traseira',
    descricao:
      'Faça a lavagem da parte traseira do cabelo normalmente, mantendo a higiene dos fios.',
    Icone: CheckCircle2,
  },
  {
    titulo: 'Seque naturalmente',
    descricao:
      'Deixe o cabelo secar naturalmente. Não utilize secador.',
    Icone: Wind,
  },
  {
    titulo: 'Proteja durante a noite',
    descricao:
      'Utilize uma touca de cetim para proteger as tranças enquanto dorme.',
    Icone: Moon,
  },
  {
    titulo: 'Mantenha os cachos orgânicos',
    descricao:
      'Separe e puxe os cachos um por um. Quando houver pontas emboladas, corte-as cuidadosamente com uma tesoura.',
    Icone: Scissors,
  },
];

function CardOrientacoes({
  titulo,
  subtitulo,
  itens,
  numero,
}: {
  titulo: string;
  subtitulo: string;
  itens: Orientacao[];
  numero: string;
}) {
  return (
    <article className="rounded-3xl border border-areia/15 bg-terra p-6 shadow-xl sm:p-8">
      <div className="mb-6 flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-fogo/50 bg-bordo font-display text-xl font-bold text-areia-claro">
          {numero}
        </span>

        <div>
          <h3 className="font-display text-2xl font-bold text-areia-claro">
            {titulo}
          </h3>
          <p className="text-xs text-areia/75">{subtitulo}</p>
        </div>
      </div>

      <ul className="space-y-5">
        {itens.map((item) => {
          const Icone = item.Icone;

          return (
            <li key={item.titulo} className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fogo/35 bg-bordo/60 text-fogo">
                <Icone size={20} aria-hidden="true" />
              </span>

              <div>
                <h4 className="text-sm font-bold text-areia-claro">
                  {item.titulo}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-areia/85">
                  {item.descricao}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function GuiaPreparo() {
  return (
    <section
      id="guia-preparo"
      aria-labelledby="titulo-guia"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-fogo">
          Seu cuidado faz parte da beleza
        </span>

        <h2
          id="titulo-guia"
          className="mt-2 font-display text-4xl font-bold text-areia-claro sm:text-5xl"
        >
          Guia de Preparo e Cuidados
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-areia/85 sm:text-base">
          Algumas orientações importantes para preparar seus cabelos
          antes do atendimento e manter suas tranças bonitas por mais tempo.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CardOrientacoes
          numero="01"
          titulo="Antes do Atendimento"
          subtitulo="Prepare seus fios para receber as tranças."
          itens={preparo}
        />

        <CardOrientacoes
          numero="02"
          titulo="Depois do Atendimento"
          subtitulo="Cuide das suas tranças no dia a dia."
          itens={cuidados}
        />
      </div>

      <p className="mt-8 text-center text-xs text-areia/75">
        Karleane Bezerra Braids Afro • Beleza, ancestralidade e cuidado • Miracema do Tocantins/TO.
      </p>
    </section>
  );
}