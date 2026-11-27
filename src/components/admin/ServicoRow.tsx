'use client';

import React, { useState } from 'react';
import { ImagePlus, Save, ToggleLeft } from 'lucide-react';
import type { Servico } from '@/types';
import { formatarBRL } from '@/lib/dinheiro';
import { Button } from '@/components/ui/Button';

export function ServicoRow({ servico, onSalvar, onUpload, carregando = false }: {
  servico: Servico; onSalvar: (alteracoes: { preco_total: number; ativo: boolean; foto_url: string }) => void;
  onUpload: (arquivo: File) => void; carregando?: boolean;
}) {
  const [preco, setPreco] = useState(String(servico.preco_total));
  const [ativo, setAtivo] = useState(servico.ativo);
  const [foto, setFoto] = useState(servico.foto_url || '');
  const precoNumero = Number(preco.replace(',', '.'));

  return (
    <article className="rounded-3xl border border-areia/12 bg-terra p-4 shadow-xl shadow-black/10 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-fogo">{servico.tipo_bloqueio === 'DIA_INTEIRO' ? 'Atendimento integral' : 'Atendimento por turno'}</p>
          <h3 className="mt-1 font-display text-xl font-bold text-areia-claro">{servico.nome}</h3>
          <p className="text-xs text-areia/55">{servico.variacao} • Atual: {formatarBRL(servico.preco_total)}</p>
        </div>
        <label className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-areia/15 px-3 text-[10px] font-bold text-areia/75">
          <input type="checkbox" checked={ativo} onChange={(event) => setAtivo(event.target.checked)} className="h-4 w-4 accent-[#00563F]" />
          {ativo ? 'Ativo' : 'Pausado'}
          <ToggleLeft className="h-4 w-4 text-fogo" aria-hidden="true" />
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[9rem_1fr]">
        <div>
          <label htmlFor={`preco-${servico.id}`} className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/60">Preço (R$)</label>
          <input id={`preco-${servico.id}`} inputMode="decimal" value={preco} onChange={(event) => setPreco(event.target.value)} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" />
        </div>
        <div>
          <label htmlFor={`foto-${servico.id}`} className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/60">Caminho ou URL da foto</label>
          <div className="flex gap-2">
            <input id={`foto-${servico.id}`} value={foto} onChange={(event) => setFoto(event.target.value)} placeholder="/fotos/estilo.jpg ou URL pública" className="min-h-12 min-w-0 flex-1 rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-xs text-areia outline-none placeholder:text-areia/40 focus:border-fogo focus:ring-2 focus:ring-fogo/20" />
            <label className="inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center rounded-2xl border border-areia/20 bg-terra-fundo text-fogo transition hover:border-fogo" title="Enviar foto para Storage">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
              <input type="file" accept="image/*" className="sr-only" onChange={(event) => { const arquivo = event.target.files?.[0]; if (arquivo) onUpload(arquivo); event.currentTarget.value = ''; }} />
            </label>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col-reverse gap-3 border-t border-areia/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[10px] text-areia/45">A alteração será refletida no catálogo público.</p>
        <Button type="button" size="md" disabled={!Number.isFinite(precoNumero) || precoNumero < 0} loading={carregando} onClick={() => onSalvar({ preco_total: Number(precoNumero.toFixed(2)), ativo, foto_url: foto.trim() })} leftIcon={<Save className="h-4 w-4" aria-hidden="true" />}>Salvar serviço</Button>
      </div>
    </article>
  );
}
