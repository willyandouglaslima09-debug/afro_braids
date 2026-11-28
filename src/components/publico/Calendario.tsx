'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, Clock3 } from 'lucide-react';
import type { SlotOcupado, TipoBloqueio, Turno } from '@/types';
import { hojeISO, isDomingo } from '@/lib/datas';
import { verificarDisponibilidadeDia } from '@/lib/disponibilidade';
import { Pill } from '@/components/ui/Pill';

export interface CalendarioProps {
  tipoBloqueio: TipoBloqueio;
  slotsOcupados: SlotOcupado[];
  dataSelecionada: string | null;
  turnoSelecionado: Turno | null;
  onSelecionar: (dataISO: string, turno: Turno) => void;
}

const DIAS_SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

const LABEL_TURNO: Record<Turno, string> = {
  INTEGRAL: 'Dia inteiro (8h)',
  MANHA: 'Manhã',
  TARDE: 'Tarde',
};

function paraISO(ano: number, mes: number, dia: number): string {
  return `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

function dataLocalDeISO(dataISO: string): Date {
  const [ano, mes, dia] = dataISO.split('-').map(Number);
  return new Date(ano, mes - 1, dia, 12, 0, 0);
}

export function Calendario({
  tipoBloqueio,
  slotsOcupados,
  dataSelecionada,
  turnoSelecionado,
  onSelecionar,
}: CalendarioProps) {
  const hoje = hojeISO();
  const [mesVisivel, setMesVisivel] = useState(() => {
    const [ano, mes, dia] = hoje.split('-').map(Number);
    return new Date(ano, mes - 1, dia, 12, 0, 0);
  });

  useEffect(() => {
    if (dataSelecionada) setMesVisivel(dataLocalDeISO(dataSelecionada));
  }, [dataSelecionada]);

  const ano = mesVisivel.getFullYear();
  const mes = mesVisivel.getMonth();
  const tituloMes = useMemo(
    () =>
      new Intl.DateTimeFormat('pt-BR', {
        month: 'long',
        year: 'numeric',
        timeZone: 'America/Araguaina',
      }).format(mesVisivel),
    [mesVisivel]
  );

  const celulas = useMemo<(number | null)[]>(() => {
    const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
    const deslocamentoSegunda = (primeiroDiaSemana + 6) % 7;
    const quantidadeDias = new Date(ano, mes + 1, 0).getDate();
    return [
      ...Array.from({ length: deslocamentoSegunda }, () => null),
      ...Array.from({ length: quantidadeDias }, (_, indice) => indice + 1),
    ];
  }, [ano, mes]);

  const dataSelecionadaStatus = useMemo(() => {
    if (!dataSelecionada) return null;
    return verificarDisponibilidadeDia(dataSelecionada, tipoBloqueio, slotsOcupados);
  }, [dataSelecionada, tipoBloqueio, slotsOcupados]);

  const mesAtual = (() => {
    const [anoHoje, mesHoje] = hoje.split('-').map(Number);
    return ano < anoHoje || (ano === anoHoje && mes <= mesHoje - 1);
  })();

  function mudarMes(delta: number) {
    setMesVisivel((atual) => new Date(atual.getFullYear(), atual.getMonth() + delta, 1, 12));
  }

  function selecionarDia(dia: number) {
    const dataISO = paraISO(ano, mes, dia);
    const status = verificarDisponibilidadeDia(dataISO, tipoBloqueio, slotsOcupados);
    if (!status.disponivel || status.turnosLivres.length === 0) return;

    const turnoAtualAindaLivre = turnoSelecionado
      ? status.turnosLivres.includes(turnoSelecionado)
      : false;
    const turnoInicial: Turno = turnoAtualAindaLivre && turnoSelecionado
      ? turnoSelecionado
      : status.turnosLivres[0];
    onSelecionar(dataISO, turnoInicial);
  }

  return (
    <section aria-label="Seleção de data e turno" className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-areia-claro">
          <CalendarDays className="h-5 w-5 text-fogo" aria-hidden="true" />
          <h3 className="font-display text-xl font-bold capitalize">{tituloMes}</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => mudarMes(-1)}
            disabled={mesAtual}
            aria-label="Ver mês anterior"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-areia/15 bg-terra-fundo text-areia-claro transition hover:border-fogo/50 hover:bg-bordo/30 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => mudarMes(1)}
            aria-label="Ver próximo mês"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-areia/15 bg-terra-fundo text-areia-claro transition hover:border-fogo/50 hover:bg-bordo/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5" role="grid" aria-label={`Calendário de ${tituloMes}`}>
        {DIAS_SEMANA.map((dia) => (
          <div
            key={dia}
            role="columnheader"
            className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-areia/55"
          >
            {dia}
          </div>
        ))}

        {celulas.map((dia, indice) => {
          if (dia === null) {
            return <div key={`vazio-${indice}`} aria-hidden="true" className="min-h-11" />;
          }

          const dataISO = paraISO(ano, mes, dia);
          const status = verificarDisponibilidadeDia(dataISO, tipoBloqueio, slotsOcupados);
          const domingo = isDomingo(dataISO);
          const passado = dataISO < hoje;
          const selecionado = dataSelecionada === dataISO;
          const habilitado = status.disponivel && !domingo && !passado;
          const textoStatus = habilitado
            ? tipoBloqueio === 'DIA_INTEIRO'
              ? 'dia inteiro livre'
              : `${status.turnosLivres.map((turno) => LABEL_TURNO[turno]).join(' e ')} disponíveis`
            : domingo
              ? 'fechado aos domingos'
              : passado
                ? 'data passada'
                : status.motivoIndisponivel || 'indisponível';

          return (
            <div role="gridcell" key={dataISO}>
              <button
                type="button"
                disabled={!habilitado}
                onClick={() => selecionarDia(dia)}
                aria-label={`${dia} de ${tituloMes}, ${textoStatus}`}
                aria-pressed={selecionado}
                title={textoStatus}
                className={[
                  'flex min-h-11 w-full items-center justify-center rounded-xl border text-sm font-semibold transition',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo focus-visible:ring-offset-2 focus-visible:ring-offset-terra',
                  selecionado
                    ? 'border-fogo bg-fogo text-white shadow-md shadow-fogo/25'
                    : habilitado
                      ? 'border-liberdade/45 bg-liberdade/15 text-[#8BD7BA] hover:border-liberdade hover:bg-liberdade/25'
                      : 'cursor-not-allowed border-areia/10 bg-terra-fundo/50 text-areia/25',
                ].join(' ')}
              >
                {dia}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-areia/10 pt-3 text-[11px] font-medium text-areia/70">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-liberdade/60 bg-liberdade/25" />
          Disponível
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-areia/15 bg-terra-fundo/70" />
          Indisponível
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-fogo" />
          Selecionado
        </span>
      </div>

      {dataSelecionada && dataSelecionadaStatus?.disponivel && tipoBloqueio === 'TURNO' && (
        <div className="rounded-2xl border border-areia/15 bg-terra-fundo p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-areia-claro">
            <Clock3 className="h-4 w-4 text-fogo" aria-hidden="true" />
            Escolha o período disponível
          </div>
          <div className="flex flex-wrap gap-2">
            {dataSelecionadaStatus.turnosLivres.map((turno) => (
              <Pill
                key={turno}
                tone="liberdade"
                selected={turnoSelecionado === turno}
                onClick={() => onSelecionar(dataSelecionada, turno)}
              >
                {LABEL_TURNO[turno]}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {dataSelecionada && dataSelecionadaStatus?.disponivel && tipoBloqueio === 'DIA_INTEIRO' && (
        <p className="rounded-xl border border-liberdade/35 bg-liberdade/15 px-3 py-2 text-sm font-medium text-[#8BD7BA]">
          Dia inteiro (8h) disponível.
        </p>
      )}
    </section>
  );
}
