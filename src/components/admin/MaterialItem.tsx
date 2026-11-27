import React from 'react';
import { CalendarDays, Check, PackageCheck, Palette } from 'lucide-react';
import type { Agendamento, Servico } from '@/types';
import { formatarDataBR } from '@/lib/datas';
import { Button } from '@/components/ui/Button';

export function MaterialItem({ agendamento, servico, onToggle, carregando = false }: {
  agendamento: Agendamento; servico?: Servico; onToggle: () => void; carregando?: boolean;
}) {
  const turno = agendamento.turno === 'INTEGRAL' ? 'Dia inteiro' : agendamento.turno === 'MANHA' ? 'Manhã' : 'Tarde';

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-areia/12 bg-terra p-4 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex min-w-0 items-start gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${agendamento.material_separado ? 'bg-liberdade/20 text-[#80D4B5]' : 'bg-fogo/10 text-fogo'}`}>
          {agendamento.material_separado ? <Check className="h-5 w-5" aria-hidden="true" /> : <PackageCheck className="h-5 w-5" aria-hidden="true" />}
        </span>
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-fogo"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{formatarDataBR(agendamento.data_agendamento)} • {turno}</p>
          <h3 className="mt-1 font-display text-xl font-bold text-areia-claro">{servico ? `${servico.nome} — ${servico.variacao}` : 'Serviço'}</h3>
          <p className="mt-0.5 text-sm text-areia/65">{agendamento.cliente_nome}</p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-areia/55"><Palette className="h-3.5 w-3.5 text-fogo" aria-hidden="true" />Cor da fibra: {agendamento.cor_fibra}</p>
        </div>
      </div>
      <Button type="button" variant={agendamento.material_separado ? 'whatsapp' : 'outline'} loading={carregando} onClick={onToggle} leftIcon={agendamento.material_separado ? <Check className="h-4 w-4" /> : <PackageCheck className="h-4 w-4" />}>
        {agendamento.material_separado ? 'Material separado' : 'Marcar material separado'}
      </Button>
    </article>
  );
}
