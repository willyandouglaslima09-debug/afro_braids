'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarPlus, CalendarCheck, Clock3, RefreshCw, ShieldAlert } from 'lucide-react';
import type { Agendamento, Turno } from '@/types';
import { carregarPainelAdmin, atualizarAgendamento, criarBloqueioAgenda, removerBloqueioAgenda, type PainelAdminData } from '@/lib/repositorio-admin';
import { formatarDataBR, hojeISO, tempoRestanteTrava2h } from '@/lib/datas';
import { PendenteCard } from '@/components/admin/PendenteCard';
import { AgendaCard } from '@/components/admin/AgendaCard';
import { BloqueioDialog } from '@/components/admin/BloqueioDialog';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { Button } from '@/components/ui/Button';
import { Toast, type ToastType } from '@/components/ui/Toast';

export default function AdminAgendaPage() {
  const [dados, setDados] = useState<PainelAdminData | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [acaoId, setAcaoId] = useState<string | null>(null);
  const [bloqueioAberto, setBloqueioAberto] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; message: string; type: ToastType }>({ open: false, message: '', type: 'success' });
  const [agora, setAgora] = useState(Date.now());

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try { setDados(await carregarPainelAdmin()); }
    catch (error) { setErro(error instanceof Error ? error.message : 'Falha ao carregar os dados do painel.'); }
    finally { setCarregando(false); }
  }, []);

  useEffect(() => { void recarregar(); }, [recarregar]);
  useEffect(() => {
    const timer = window.setInterval(() => setAgora(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const servicoPorId = useMemo(() => new Map((dados?.servicos || []).map((item) => [item.id, item])), [dados?.servicos]);
  const pendentes = useMemo(
    () => (dados?.agendamentos || [])
      .filter((item) => item.status === 'PENDENTE' && !tempoRestanteTrava2h(item.criado_em).expirado)
      .sort((a, b) => a.criado_em.localeCompare(b.criado_em)),
    [dados?.agendamentos, agora],
  );
  const confirmados = useMemo(
    () => (dados?.agendamentos || [])
      .filter((item) => item.status === 'CONFIRMADO' && item.data_agendamento >= hojeISO())
      .sort((a, b) => a.data_agendamento.localeCompare(b.data_agendamento)),
    [dados?.agendamentos],
  );

  async function executar(id: string, alteracoes: Partial<Pick<Agendamento, 'status' | 'forma_pagamento_restante'>>) {
    setAcaoId(id);
    try {
      await atualizarAgendamento(id, alteracoes);
      await recarregar();
      setToast({ open: true, message: 'Agenda atualizada com sucesso.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível atualizar.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  async function removerBloqueio(id: string) {
    setAcaoId(`remover-${id}`);
    try {
      await removerBloqueioAgenda(id);
      await recarregar();
      setToast({ open: true, message: 'Bloqueio removido da agenda.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível remover o bloqueio.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  async function salvarBloqueio(info: { data: string; turno: Turno; motivo: string }) {
    setAcaoId('bloqueio');
    try {
      await criarBloqueioAgenda(info);
      setBloqueioAberto(false);
      await recarregar();
      setToast({ open: true, message: 'Data bloqueada na agenda.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível bloquear a data.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  const bloqueios = dados?.bloqueios || [];

  return (
    <>
      <AdminPageHeader modulo="Módulo 01 · Operação" titulo="Aprovações & agenda" descricao={`Organize as reservas, confira os sinais Pix e acompanhe os próximos atendimentos. Hoje: ${formatarDataBR(hojeISO())}.`}>
        <Button type="button" variant="outline" onClick={() => void recarregar()} loading={carregando} leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}>Atualizar</Button>
        <Button type="button" onClick={() => setBloqueioAberto(true)} leftIcon={<CalendarPlus className="h-4 w-4" aria-hidden="true" />}>Bloquear data</Button>
      </AdminPageHeader>

      <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Resumo da agenda">
        <AdminStatCard label="Aguardando Pix" value={pendentes.length} detail="Pré-reservas dentro do prazo de duas horas" icon={Clock3} accent="fire" />
        <AdminStatCard label="Próximos atendimentos" value={confirmados.length} detail="Reservas confirmadas a partir de hoje" icon={CalendarCheck} accent="green" />
        <AdminStatCard label="Folgas e bloqueios" value={bloqueios.length} detail="Períodos indisponíveis cadastrados" icon={ShieldAlert} accent="wine" />
      </section>

      {erro && <p role="alert" className="mt-5 rounded-2xl border border-bordo/60 bg-bordo/30 p-4 text-sm text-areia">{erro}</p>}

      {carregando && !dados ? (
        <div role="status" className="mt-8 rounded-3xl border border-areia/10 bg-terra p-6 text-sm text-areia/60">Carregando agenda do estúdio...</div>
      ) : (
        <div className="mt-8 space-y-8">
          <section aria-labelledby="titulo-pendentes">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Ação necessária</p><h2 id="titulo-pendentes" className="font-display text-2xl font-bold text-areia-claro sm:text-3xl">Reservas pendentes</h2></div>
              <span className="rounded-full border border-fogo/30 bg-fogo/10 px-3 py-1.5 text-[10px] font-bold text-areia">{pendentes.length} aguardando</span>
            </div>
            {pendentes.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-areia/20 bg-terra/60 p-6 text-sm text-areia/55">Nenhuma pré-reserva ativa aguardando conferência de Pix.</div>
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">{pendentes.map((item) => <PendenteCard key={item.id} agendamento={item} servico={servicoPorId.get(item.servico_id)} carregando={acaoId === item.id} onConfirmar={() => void executar(item.id, { status: 'CONFIRMADO' })} onRecusar={() => void executar(item.id, { status: 'CANCELADO' })} />)}</div>
            )}
            <p className="mt-3 text-[10px] leading-relaxed text-areia/40">Pré-reservas com mais de duas horas deixam de bloquear a disponibilidade. Confira o crédito na conta antes de confirmar.</p>
          </section>

          <section aria-labelledby="titulo-confirmados">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-liberdade">Agenda confirmada</p><h2 id="titulo-confirmados" className="font-display text-2xl font-bold text-areia-claro sm:text-3xl">Próximos atendimentos</h2></div>
              <span className="rounded-full border border-liberdade/40 bg-liberdade/15 px-3 py-1.5 text-[10px] font-bold text-[#8BD7BA]">{confirmados.length} confirmados</span>
            </div>
            {confirmados.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-areia/20 bg-terra/60 p-6 text-sm text-areia/55">Nenhum atendimento confirmado futuro.</div>
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">{confirmados.map((item) => <AgendaCard key={item.id} agendamento={item} servico={servicoPorId.get(item.servico_id)} carregando={acaoId === item.id} onConcluir={(forma) => void executar(item.id, { status: 'CONCLUIDO', forma_pagamento_restante: forma })} />)}</div>
            )}
          </section>

          <section aria-labelledby="titulo-bloqueios" className="rounded-3xl border border-areia/10 bg-terra/70 p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2"><div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Disponibilidade</p><h2 id="titulo-bloqueios" className="font-display text-2xl font-bold text-areia-claro">Folgas e bloqueios</h2></div><span className="text-[10px] font-semibold text-areia/45">{bloqueios.length} cadastrados</span></div>
            {bloqueios.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-areia/15 p-4 text-sm text-areia/50">Nenhuma folga ou bloqueio cadastrado.</p>
            ) : (
              <ul className="space-y-2">{bloqueios.slice().sort((a, b) => a.data.localeCompare(b.data)).map((item) => (
                <li key={item.id} className="flex flex-col gap-3 rounded-2xl border border-areia/10 bg-terra-fundo/80 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div><p className="text-sm font-bold text-areia-claro">{formatarDataBR(item.data)} • {item.turno === 'INTEGRAL' ? 'Dia inteiro' : item.turno === 'MANHA' ? 'Manhã' : 'Tarde'}</p><p className="mt-0.5 text-xs text-areia/50">{item.motivo || 'Sem motivo informado'}</p></div>
                  <Button type="button" variant="outline" size="md" loading={acaoId === `remover-${item.id}`} onClick={() => void removerBloqueio(item.id)}>Remover bloqueio</Button>
                </li>
              ))}</ul>
            )}
          </section>
        </div>
      )}

      <BloqueioDialog open={bloqueioAberto} onClose={() => setBloqueioAberto(false)} onSalvar={(info) => void salvarBloqueio(info)} carregando={acaoId === 'bloqueio'} />
      <Toast open={toast.open} message={toast.message} type={toast.type} onClose={() => setToast((atual) => ({ ...atual, open: false }))} />
    </>
  );
}
