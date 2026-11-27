import React from 'react';
import { CalendarDays, Clock3, Palette, UserRound, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import type { Agendamento, Servico } from '@/types';
import { formatarBRL } from '@/lib/dinheiro';
import { formatarDataBR, tempoRestanteTrava2h } from '@/lib/datas';
import { Button } from '@/components/ui/Button';

export function PendenteCard({ agendamento, servico, onConfirmar, onRecusar, carregando = false }: {
  agendamento: Agendamento; servico?: Servico; onConfirmar: () => void; onRecusar: () => void; carregando?: boolean;
}) {
  const timer = tempoRestanteTrava2h(agendamento.criado_em);
  const turno = agendamento.turno === 'INTEGRAL' ? 'Dia inteiro • 8h' : agendamento.turno === 'MANHA' ? 'Manhã' : 'Tarde';

  return (
    <article className="overflow-hidden rounded-3xl border border-fogo/35 bg-terra shadow-xl shadow-black/10">
      <div className="flex items-center justify-between gap-3 bg-bordo/35 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-areia">
          <span className="h-2 w-2 animate-pulse rounded-full bg-fogo" /> Pix aguardando conferência
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-fogo/30 bg-fogo/10 px-2.5 py-1 text-[10px] font-bold text-areia">
          <Clock3 className="h-3.5 w-3.5 text-fogo" aria-hidden="true" /> {timer.texto}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-bordo text-areia">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-bold text-areia-claro">{agendamento.cliente_nome}</h3>
            <p className="mt-0.5 text-sm text-areia/60">{servico ? `${servico.nome} — ${servico.variacao}` : 'Serviço do catálogo'}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 rounded-2xl border border-areia/10 bg-terra-fundo/70 p-3 text-xs text-areia/75 sm:grid-cols-2">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-fogo" aria-hidden="true" />{formatarDataBR(agendamento.data_agendamento)} • {turno}</span>
          <span className="flex items-center gap-2"><Palette className="h-4 w-4 text-fogo" aria-hidden="true" />Fibra: {agendamento.cor_fibra}</span>
          <span className="flex items-center gap-2"><UserRound className="h-4 w-4 text-fogo" aria-hidden="true" />{agendamento.cliente_whatsapp}</span>
          <span className="font-bold text-areia">Sinal esperado: {formatarBRL(agendamento.valor_sinal)}</span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Button type="button" variant="whatsapp" fullWidth loading={carregando} onClick={onConfirmar} leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}>Confirmar Pix</Button>
          <Button type="button" variant="outline" fullWidth disabled={carregando} onClick={onRecusar} leftIcon={<XCircle className="h-4 w-4" aria-hidden="true" />}>Recusar / liberar vaga</Button>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-areia/45">Confirme somente depois de verificar o crédito do Pix na conta do estúdio.</p>
      </div>
    </article>
  );
}
