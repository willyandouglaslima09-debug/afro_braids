'use client';

import React, { useState } from 'react';
import { CalendarOff, X } from 'lucide-react';
import type { Turno } from '@/types';
import { hojeISO } from '@/lib/datas';
import { Button } from '@/components/ui/Button';

export function BloqueioDialog({ open, onClose, onSalvar, carregando = false }: {
  open: boolean; onClose: () => void; onSalvar: (dados: { data: string; turno: Turno; motivo: string }) => void; carregando?: boolean;
}) {
  const [data, setData] = useState(hojeISO());
  const [turno, setTurno] = useState<Turno>('INTEGRAL');
  const [motivo, setMotivo] = useState('Folga / compromisso');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="titulo-bloqueio" className="w-full max-w-md overflow-hidden rounded-t-[2rem] border border-areia/15 bg-terra shadow-2xl sm:rounded-[2rem]">
        <div className="bg-bordo/55 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fogo text-terra-fundo"><CalendarOff className="h-5 w-5" aria-hidden="true" /></span>
              <div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-areia/65">Agenda do estúdio</p><h2 id="titulo-bloqueio" className="mt-0.5 font-display text-2xl font-bold text-areia-claro">Bloquear data</h2></div>
            </div>
            <button type="button" onClick={onClose} aria-label="Fechar" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-areia/25 text-areia transition hover:border-fogo hover:text-fogo"><X className="h-5 w-5" /></button>
          </div>
        </div>
        <form className="space-y-4 p-5 sm:p-6" onSubmit={(event) => { event.preventDefault(); onSalvar({ data, turno, motivo: motivo.trim() }); }}>
          <div><label htmlFor="data-bloqueio" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/65">Data</label><input id="data-bloqueio" type="date" min={hojeISO()} value={data} onChange={(event) => setData(event.target.value)} required className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" /></div>
          <div><label htmlFor="turno-bloqueio" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/65">Período</label><select id="turno-bloqueio" value={turno} onChange={(event) => setTurno(event.target.value as Turno)} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20"><option value="INTEGRAL">Dia inteiro</option><option value="MANHA">Manhã</option><option value="TARDE">Tarde</option></select></div>
          <div><label htmlFor="motivo-bloqueio" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/65">Motivo (opcional)</label><input id="motivo-bloqueio" value={motivo} onChange={(event) => setMotivo(event.target.value)} maxLength={120} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" /></div>
          <div className="flex flex-col-reverse gap-2 border-t border-areia/10 pt-4 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={onClose}>Cancelar</Button><Button type="submit" loading={carregando}>Salvar bloqueio</Button></div>
        </form>
      </section>
    </div>
  );
}
