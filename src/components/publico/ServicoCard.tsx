'use client';

import React, { useState } from 'react';
import { CalendarPlus, Check, Clock } from 'lucide-react';
import { Servico } from '@/types';
import { formatarBRL, calcularSinal } from '@/lib/dinheiro';

export interface ServicoCardProps {
  tituloGrupo: string;
  variacoes: Servico[];
  onSelecionarServico: (servico: Servico) => void;
}

const GRADIENTES = ['gradiente-fogo', 'gradiente-liberdade', 'gradiente-bordo-fogo'];

const PILL_ATIVA =
  'min-h-9.5 rounded-full border border-areia bg-areia px-3.5 py-1 text-xs font-bold text-terra-fundo shadow-sm transition';

const PILL_INATIVA =
  'min-h-9.5 rounded-full border border-areia/40 bg-transparent px-3.5 py-1 text-xs font-medium text-areia transition hover:border-areia hover:bg-areia/10';

export function ServicoCard({
  tituloGrupo,
  variacoes,
  onSelecionarServico,
}: ServicoCardProps) {
  const [selecionadoId, setSelecionadoId] = useState<string>(variacoes[0]?.id ?? '');
  const [erroImagem, setErroImagem] = useState<boolean>(false);

  const servicoAtual =
    variacoes.find((item) => item.id === selecionadoId) ?? variacoes[0];

  if (!servicoAtual) return null;

  const indiceCor =
    tituloGrupo.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    GRADIENTES.length;
  const gradienteClasse = GRADIENTES[indiceCor];

  const valorSinal = calcularSinal(servicoAtual.preco_total);
  const labelBloqueio =
    servicoAtual.tipo_bloqueio === 'DIA_INTEIRO'
      ? 'Dia inteiro'
      : 'Manhã ou tarde';

  const temFotoValida = Boolean(servicoAtual.foto_url) && !erroImagem;

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-3xl border border-areia/15 bg-terra p-4 shadow-xl transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div
          className={`padrao-losangos ${gradienteClasse} relative flex aspect-square w-full flex-col justify-end rounded-2xl p-5`}
        >
          {temFotoValida && (
            <img
              src={servicoAtual.foto_url!}
              alt={`${tituloGrupo} — ${servicoAtual.variacao}`} loading="lazy" onError={() => setErroImagem(true)} className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-300 hover:scale-[1.02]" /> )}  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/70 via-black/30 to-transparent" aria-hidden="true" />  <h3 className="relative z-10 font-display text-2xl font-bold leading-tight text-areia-claro drop-shadow-sm"> {tituloGrupo} </h3> </div>  <div className="mt-4 flex flex-wrap items-center justify-between gap-2"> <span className="inline-flex items-center gap-1.5 rounded-full bg-liberdade px-3.5 py-1 text-xs font-semibold text-white"> <Check className="h-3.5 w-3.5" aria-hidden="true" /> Material incluso </span>  <span className="inline-flex items-center gap-1 text-xs font-medium text-areia/80"> <Clock className="h-3.5 w-3.5 text-fogo" aria-hidden="true" /> {labelBloqueio} </span> </div>  <div className="mt-4"> <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-areia/75"> {variacoes.length > 1 ? 'Escolha o tamanho / variação:' : 'Estilo:'} </span> <div role="group" aria-label={`Variações de ${tituloGrupo}`}
            className="flex flex-wrap gap-2"
          >
            {variacoes.map((item) => {
              const ativo = item.id === servicoAtual.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => {
                    setSelecionadoId(item.id);
                    setErroImagem(false);
                  }}
                  className={ativo ? PILL_ATIVA : PILL_INATIVA}
                >
                  {item.variacao}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-areia/15 pt-4">
        <p className="font-display text-3xl font-bold tracking-tight text-areia-claro">
          {formatarBRL(servicoAtual.preco_total)}
        </p>
        <p className="mt-0.5 text-xs text-areia/85">
          Sinal de 50%:{' '}
          <strong className="font-semibold text-areia-claro">
            {formatarBRL(valorSinal)}
          </strong>{' '}
          • {labelBloqueio}
        </p>

        <button
          type="button"
          onClick={() => onSelecionarServico(servicoAtual)}
          className="mt-4 inline-flex min-h-11.5 w-full items-center justify-center gap-2 rounded-full bg-fogo px-5 py-2.5 text-sm font-bold text-terra-fundo shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          Agendar este estilo
        </button>
      </div>
    </article>
  );
}