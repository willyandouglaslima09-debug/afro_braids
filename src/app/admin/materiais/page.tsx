'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarRange, PackageCheck, RefreshCw, ShoppingBag } from 'lucide-react';
import type { Agendamento } from '@/types';
import { carregarPainelAdmin, atualizarAgendamento, type PainelAdminData } from '@/lib/repositorio-admin';
import { hojeISO } from '@/lib/datas';
import { MaterialItem } from '@/components/admin/MaterialItem';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { Button } from '@/components/ui/Button';
import { Toast, type ToastType } from '@/components/ui/Toast';

function somarDiasISO(iso: string, dias: number): string {
  const [ano, mes, dia] = iso.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia + dias, 12);
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`;
}

export default function MateriaisPage() {
  const [dados, setDados] = useState<PainelAdminData | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [acaoId, setAcaoId] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string; type: ToastType }>({ open: false, message: '', type: 'success' });

  const recarregar = useCallback(async () => {
    setCarregando(true); setErro(null);
    try { setDados(await carregarPainelAdmin()); }
    catch (error) { setErro(error instanceof Error ? error.message : 'Falha ao carregar materiais.'); }
    finally { setCarregando(false); }
  }, []);
  useEffect(() => { void recarregar(); }, [recarregar]);

  const inicio = somarDiasISO(hojeISO(), 7);
  const fim = somarDiasISO(hojeISO(), 14);
  const servicos = useMemo(() => new Map((dados?.servicos || []).map((servico) => [servico.id, servico])), [dados?.servicos]);
  const lista = (dados?.agendamentos || [])
    .filter((item) => item.status === 'CONFIRMADO' && item.data_agendamento >= inicio && item.data_agendamento <= fim)
    .sort((a, b) => a.data_agendamento.localeCompare(b.data_agendamento));

  async function alternar(item: Agendamento) {
    setAcaoId(item.id);
    try {
      await atualizarAgendamento(item.id, { material_separado: !item.material_separado });
      await recarregar();
      setToast({ open: true, message: 'Checklist de material atualizado.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível atualizar.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  const pendentes = lista.filter((item) => !item.material_separado).length;
  const separados = lista.length - pendentes;

  return (
    <>
      <AdminPageHeader modulo="Módulo 02 · Preparação" titulo="Logística de materiais" descricao="Organize a compra e a separação das fibras com antecedência, sem perder nenhum atendimento confirmado.">
        <Button type="button" variant="outline" onClick={() => void recarregar()} loading={carregando} leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}>Atualizar</Button>
      </AdminPageHeader>

      <section className="mt-5 grid gap-3 sm:grid-cols-3" aria-label="Resumo dos materiais">
        <AdminStatCard label="Na janela de separação" value={lista.length} detail="Atendimentos entre 7 e 14 dias" icon={CalendarRange} accent="wine" />
        <AdminStatCard label="Pendentes" value={pendentes} detail="Itens que ainda precisam ser separados" icon={ShoppingBag} accent="fire" />
        <AdminStatCard label="Já separados" value={separados} detail="Checklist concluído" icon={PackageCheck} accent="green" />
      </section>

      {erro && <p role="alert" className="mt-5 rounded-2xl border border-bordo/50 bg-bordo/25 p-4 text-sm text-areia">{erro}</p>}

      <section className="mt-8" aria-label="Checklist de materiais">
        <div className="mb-4"><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Janela de compra</p><h2 className="font-display text-2xl font-bold text-areia-claro">Próximas separações</h2><p className="mt-1 text-xs text-areia/50">Atendimentos confirmados de {inicio.split('-').reverse().join('/')} a {fim.split('-').reverse().join('/')}.</p></div>
        {carregando && !dados ? (
          <p role="status" className="rounded-3xl border border-areia/10 bg-terra p-5 text-sm text-areia/55">Carregando checklist...</p>
        ) : lista.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-areia/20 bg-terra/60 p-6 text-sm text-areia/55">Não há atendimentos confirmados nesta janela. A lista considera o período de 7 a 14 dias.</div>
        ) : (
          <div className="space-y-3">{lista.map((item) => <MaterialItem key={item.id} agendamento={item} servico={servicos.get(item.servico_id)} carregando={acaoId === item.id} onToggle={() => void alternar(item)} />)}</div>
        )}
      </section>

      <Toast open={toast.open} message={toast.message} type={toast.type} onClose={() => setToast((atual) => ({ ...atual, open: false }))} />
    </>
  );
}
