'use client';

import React, { useState } from 'react';
import { CalendarDays, CheckCheck, MessageCircle, Palette, CircleDollarSign } from 'lucide-react';
import type { Agendamento, Servico } from '@/types';
import { formatarBRL } from '@/lib/dinheiro';
import { formatarDataBR } from '@/lib/datas';
import { gerarLinkLembreteAdmin } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

type Pagamento = 'PIX' | 'DEBITO' | 'CREDITO' | 'DINHEIRO';

export function AgendaCard({ agendamento, servico, onConcluir, carregando = false }: {
  agendamento: Agendamento; servico?: Servico; onConcluir: (forma: Pagamento) => void; carregando?: boolean;
}) {
  const [forma, setForma] = useState<Pagamento>('PIX');
  const linkLembrete = gerarLinkLembreteAdmin({
    clienteWhatsapp: agendamento.cliente_whatsapp,
    clienteNome: agendamento.cliente_nome,
    modelo: servico?.nome || 'Tranças',
    variacao: servico?.variacao || '',
    dataISO: agendamento.data_agendamento,
    turno: agendamento.turno,
  });
  const turno = agendamento.turno === 'INTEGRAL' ? 'Dia inteiro • 8h' : agendamento.turno === 'MANHA' ? 'Manhã' : 'Tarde';

  return (
    <article className="rounded-3xl border border-areia/12 bg-terra p-4 shadow-xl shadow-black/10 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-liberdade/20 text-[#71C9A8]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold text-areia-claro">{agendamento.cliente_nome}</h3>
            <p className="text-xs text-areia/55">{servico ? `${servico.nome} — ${servico.variacao}` : 'Serviço'}</p>
          </div>
        </div>
        <span className={`rounded-full border px-3 py-1 text-[10px] font-bold ${agendamento.material_separado ? 'border-liberdade/40 bg-liberdade/15 text-[#8BD7BA]' : 'border-fogo/30 bg-fogo/10 text-areia'}`}>
          {agendamento.material_separado ? 'Material separado' : 'Material pendente'}
        </span>
      </div>

      <div className="mt-4 grid gap-3 rounded-2xl border border-areia/10 bg-terra-fundo/70 p-3 text-xs text-areia/70 sm:grid-cols-2">
        <span>{formatarDataBR(agendamento.data_agendamento)} • {turno}</span>
        <span className="flex items-center gap-2"><Palette className="h-4 w-4 text-fogo" aria-hidden="true" />Fibra: {agendamento.cor_fibra}</span>
        <span className="flex items-center gap-2"><CircleDollarSign className="h-4 w-4 text-fogo" aria-hidden="true" />Total: <strong className="text-areia">{formatarBRL(agendamento.valor_total)}</strong></span>
        <span>Restante: <strong className="text-areia">{formatarBRL(Math.max(0, agendamento.valor_total - agendamento.valor_sinal))}</strong></span>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <a href={linkLembrete} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-liberdade px-4 text-xs font-bold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Enviar lembrete + guia
        </a>
        <div className="flex gap-2">
          <select aria-label={`Forma de pagamento restante de ${agendamento.cliente_nome}`} value={forma} onChange={(event) => setForma(event.target.value as Pagamento)} className="min-h-12 min-w-0 flex-1 rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-xs text-areia outline-none placeholder:text-areia/40 focus:border-fogo focus:ring-2 focus:ring-fogo/20">
            <option value="PIX">Pix</option><option value="DEBITO">Débito</option><option value="CREDITO">Crédito</option><option value="DINHEIRO">Dinheiro</option>
          </select>
          <Button type="button" size="md" loading={carregando} onClick={() => onConcluir(forma)} leftIcon={<CheckCheck className="h-4 w-4" aria-hidden="true" />}>
            <span className="hidden sm:inline">Concluir</span><span className="sm:hidden">Baixar</span>
          </Button>
        </div>
      </div>
      <p className="mt-3 text-[10px] text-areia/45">Registre a conclusão somente após receber o valor restante.</p>
    </article>
  );
}
