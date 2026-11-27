'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, Banknote, RefreshCw, TrendingUp, Wallet } from 'lucide-react';
import { carregarPainelAdmin, type PainelAdminData } from '@/lib/repositorio-admin';
import { calcularCaixa5050, formatarBRL } from '@/lib/dinheiro';
import { hojeISO } from '@/lib/datas';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { Button } from '@/components/ui/Button';

export default function CaixaPage() {
  const [dados, setDados] = useState<PainelAdminData | null>(null);
  const [mes, setMes] = useState(hojeISO().slice(0, 7));
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const recarregar = useCallback(async () => {
    setCarregando(true); setErro(null);
    try { setDados(await carregarPainelAdmin()); }
    catch (error) { setErro(error instanceof Error ? error.message : 'Falha ao carregar caixa.'); }
    finally { setCarregando(false); }
  }, []);
  useEffect(() => { void recarregar(); }, [recarregar]);

  const doMes = (dados?.agendamentos || []).filter((item) => item.data_agendamento.startsWith(mes));
  const concluidos = doMes.filter((item) => item.status === 'CONCLUIDO');
  const confirmados = doMes.filter((item) => item.status === 'CONFIRMADO');
  const faturamento = concluidos.reduce((soma, item) => soma + item.valor_total, 0) + confirmados.reduce((soma, item) => soma + item.valor_sinal, 0);
  const receber = confirmados.reduce((soma, item) => soma + Math.max(0, item.valor_total - item.valor_sinal), 0);
  const caixa = calcularCaixa5050(faturamento);

  const ranking = useMemo(() => {
    const nomes = new Map((dados?.servicos || []).map((servico) => [servico.id, `${servico.nome} — ${servico.variacao}`]));
    const contagem = new Map<string, number>();
    [...concluidos, ...confirmados].forEach((item) => {
      const nome = nomes.get(item.servico_id) || 'Serviço';
      contagem.set(nome, (contagem.get(nome) || 0) + 1);
    });
    return [...contagem.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [dados?.servicos, concluidos, confirmados]);
  const maxRanking = Math.max(1, ...ranking.map((item) => item[1]));

  return (
    <>
      <AdminPageHeader modulo="Módulo 03 · Financeiro" titulo="Caixa 50/50" descricao="Acompanhe entradas confirmadas, valores a receber e a divisão do faturamento entre lucro e reserva de materiais.">
        <Button type="button" variant="outline" onClick={() => void recarregar()} loading={carregando} leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}>Atualizar</Button>
      </AdminPageHeader>

      <div className="mt-5 max-w-xs">
        <label htmlFor="mes-caixa" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.15em] text-areia/60">Mês de referência</label>
        <input id="mes-caixa" type="month" value={mes} onChange={(event) => setMes(event.target.value)} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" />
      </div>

      {erro && <p role="alert" className="mt-5 rounded-2xl border border-bordo/50 bg-bordo/25 p-4 text-sm text-areia">{erro}</p>}

      {carregando && !dados ? (
        <p role="status" className="mt-7 rounded-3xl border border-areia/10 bg-terra p-6 text-sm text-areia/55">Carregando movimentações financeiras...</p>
      ) : (
        <>
          <section className="padrao-losangos relative mt-6 overflow-hidden rounded-[2rem] border border-fogo/25 bg-bordo p-5 shadow-2xl shadow-black/20 sm:p-7">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-areia/75"><Wallet className="h-4 w-4 text-fogo" aria-hidden="true" /> Faturamento contabilizado</div>
              <p className="mt-3 font-display text-4xl font-bold text-areia-claro sm:text-6xl">{formatarBRL(faturamento)}</p>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-areia/65">Serviços concluídos pelo valor integral + sinais recebidos dos atendimentos confirmados no mês selecionado.</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-areia/20 pt-4">
                <div><p className="text-[10px] uppercase tracking-wider text-areia/55">Atendimentos concluídos</p><p className="mt-1 font-display text-2xl font-bold text-areia-claro">{concluidos.length}</p></div>
                <div><p className="text-[10px] uppercase tracking-wider text-areia/55">Sinais confirmados</p><p className="mt-1 font-display text-2xl font-bold text-areia-claro">{confirmados.length}</p></div>
              </div>
            </div>
          </section>

          <section className="mt-4 grid gap-3 sm:grid-cols-3" aria-label="Divisão financeira">
            <AdminStatCard label="A receber" value={formatarBRL(receber)} detail="Saldo dos serviços confirmados" icon={ArrowDownToLine} accent="fire" />
            <AdminStatCard label="50% · Lucro líquido" value={formatarBRL(caixa.lucroLiquido)} detail="Metade do faturamento contabilizado" icon={TrendingUp} accent="green" />
            <AdminStatCard label="50% · Reserva material" value={formatarBRL(caixa.reservaMaterial)} detail="Separação para reposição de materiais" icon={Banknote} accent="wine" />
          </section>

          <section className="mt-8">
            <div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Destaques do mês</p><h2 className="font-display text-2xl font-bold text-areia-claro">Top 3 modelos mais pedidos</h2><p className="mt-1 text-xs text-areia/50">Reservas confirmadas e concluídas no período escolhido.</p></div>
            {ranking.length === 0 ? (
              <p className="mt-4 rounded-3xl border border-dashed border-areia/20 bg-terra/60 p-5 text-sm text-areia/55">Ainda não há atendimentos contabilizados neste mês.</p>
            ) : (
              <ol className="mt-4 space-y-3">{ranking.map(([nome, quantidade], indice) => (
                <li key={nome} className="rounded-3xl border border-areia/12 bg-terra p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 text-sm"><span className="min-w-0 font-semibold text-areia-claro"><span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-bordo text-xs font-bold text-areia">{indice + 1}</span>{nome}</span><strong className="shrink-0 text-areia">{quantidade} atendimento(s)</strong></div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-terra-fundo"><div className="h-full rounded-full bg-gradient-to-r from-bordo via-fogo to-[#FF9A58]" style={{ width: `${(quantidade / maxRanking) * 100}%` }} /></div>
                </li>
              ))}</ol>
            )}
          </section>
        </>
      )}
    </>
  );
}
