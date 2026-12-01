'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshCw, Save, SlidersHorizontal } from 'lucide-react';
import type { ConfiguracaoStudio, Servico } from '@/types';
import { carregarPainelAdmin, salvarConfiguracaoStudio, salvarServico, removerServico, enviarFotoServico, type PainelAdminData } from '@/lib/repositorio-admin';
import { Button } from '@/components/ui/Button';
import { ServicoRow } from '@/components/admin/ServicoRow';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { Toast, type ToastType } from '@/components/ui/Toast';

export default function CatalogoAdminPage() {
  const [dados, setDados] = useState<PainelAdminData | null>(null);
  const [config, setConfig] = useState<ConfiguracaoStudio | null>(null);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('TODOS');
  const [carregando, setCarregando] = useState(true);
  const [acaoId, setAcaoId] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string; type: ToastType }>({ open: false, message: '', type: 'success' });

  const recarregar = useCallback(async () => {
    setCarregando(true); setErro(null);
    try {
      const snapshot = await carregarPainelAdmin();
      setDados(snapshot); setConfig(snapshot.config); setServicos(snapshot.servicos);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Falha ao carregar configurações.');
    } finally { setCarregando(false); }
  }, []);
  useEffect(() => { void recarregar(); }, [recarregar]);

  const categorias = dados?.categorias || [];
  const filtrados = useMemo(() => servicos.filter((servico) => categoriaAtiva === 'TODOS' || servico.categoria_id === categoriaAtiva), [servicos, categoriaAtiva]);

  async function salvarConfig(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config) return;
    setAcaoId('config');
    try {
      await salvarConfiguracaoStudio(config);
      setToast({ open: true, message: 'Pix e contato atualizados.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível salvar.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  async function atualizarServico(id: string, alteracoes: { preco_total: number; ativo: boolean; foto_url: string }) {
    setAcaoId(id);
    try {
      await salvarServico(id, alteracoes);
      setServicos((atuais) => atuais.map((servico) => servico.id === id ? { ...servico, ...alteracoes } : servico));
      setToast({ open: true, message: 'Serviço atualizado.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível salvar o serviço.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  async function excluirServico(id: string) {
    setAcaoId(id);
    try {
      await removerServico(id);
      setServicos((atuais) => atuais.filter((servico) => servico.id !== id));
      setToast({ open: true, message: 'Modelo removido do catálogo.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Não foi possível excluir o serviço.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  async function upload(id: string, arquivo: File) {
    setAcaoId(id);
    try {
      const url = await enviarFotoServico(id, arquivo);
      setServicos((atuais) => atuais.map((servico) => servico.id === id ? { ...servico, foto_url: url } : servico));
      setToast({ open: true, message: 'Foto enviada e vinculada ao serviço.', type: 'success' });
    } catch (error) {
      setToast({ open: true, message: error instanceof Error ? error.message : 'Falha no upload.', type: 'error' });
    } finally { setAcaoId(null); }
  }

  return (
    <>
      <AdminPageHeader modulo="Módulo 04 · Configuração" titulo="Catálogo & configurações" descricao="Gerencie valores, disponibilidade dos estilos, chave Pix e WhatsApp que aparecem na experiência da cliente.">
        <Button type="button" variant="outline" onClick={() => void recarregar()} loading={carregando} leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}>Atualizar</Button>
      </AdminPageHeader>

      {erro && <p role="alert" className="mt-5 rounded-2xl border border-bordo/50 bg-bordo/25 p-4 text-sm text-areia">{erro}</p>}

      {config && (
        <section className="mt-6 overflow-hidden rounded-3xl border border-areia/12 bg-terra shadow-xl shadow-black/10">
          <div className="flex items-center gap-3 border-b border-areia/10 bg-bordo/25 p-4 sm:p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-fogo/10 text-fogo"><SlidersHorizontal className="h-5 w-5" aria-hidden="true" /></span>
            <div><h2 className="font-display text-2xl font-bold text-areia-claro">Pix e contato do estúdio</h2><p className="text-xs text-areia/50">Dados usados nas reservas e mensagens de WhatsApp.</p></div>
          </div>
          <form onSubmit={salvarConfig} className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
            <div><label htmlFor="tipo-pix" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/60">Tipo de chave Pix</label><select id="tipo-pix" value={config.tipo_chave_pix} onChange={(event) => setConfig({ ...config, tipo_chave_pix: event.target.value })} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20"><option>Celular</option><option>CPF</option><option>E-mail</option><option>Aleatória</option></select></div>
            <div><label htmlFor="chave-pix" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/60">Chave Pix</label><input id="chave-pix" value={config.chave_pix} onChange={(event) => setConfig({ ...config, chave_pix: event.target.value })} required maxLength={160} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" /></div>
            <div className="sm:col-span-2"><label htmlFor="whatsapp-studio" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/60">WhatsApp oficial (com DDI e DDD)</label><input id="whatsapp-studio" inputMode="tel" value={config.whatsapp_contato} onChange={(event) => setConfig({ ...config, whatsapp_contato: event.target.value.replace(/\D/g, '').slice(0, 13) })} required minLength={12} maxLength={13} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" /></div>
            <div className="flex flex-col gap-2 border-t border-areia/10 pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10px] text-areia/45">Confira a chave Pix antes de salvar. Ela será exibida às clientes.</p>
              <Button type="submit" loading={acaoId === 'config'} leftIcon={<Save className="h-4 w-4" aria-hidden="true" />}>Salvar configurações</Button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-fogo">Serviços publicados</p><h2 className="font-display text-2xl font-bold text-areia-claro sm:text-3xl">Serviços e preços</h2><p className="mt-1 text-xs text-areia/50">Desative estilos temporariamente quando faltar material. O preço é editado em reais.</p></div>
          <span className="rounded-full border border-areia/15 bg-terra px-3 py-1.5 text-[10px] font-bold text-areia/60">{servicos.length} serviços</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Filtrar serviços por categoria">
          <button type="button" onClick={() => setCategoriaAtiva('TODOS')} aria-pressed={categoriaAtiva === 'TODOS'} className={`min-h-11 rounded-full border px-4 text-xs font-bold transition ${categoriaAtiva === 'TODOS' ? 'border-fogo bg-bordo text-areia' : 'border-areia/20 bg-terra text-areia/65 hover:border-areia/50'}`}>Todos</button>
          {categorias.map((categoria) => (
            <button key={categoria.id} type="button" aria-pressed={categoriaAtiva === categoria.id} onClick={() => setCategoriaAtiva(categoria.id)} className={`min-h-11 rounded-full border px-4 text-xs font-bold transition ${categoriaAtiva === categoria.id ? 'border-fogo bg-bordo text-areia' : 'border-areia/20 bg-terra text-areia/65 hover:border-areia/50'}`}>{categoria.nome}</button>
          ))}
        </div>

        {carregando && !dados ? (
          <p role="status" className="mt-5 rounded-3xl border border-areia/10 bg-terra p-5 text-sm text-areia/55">Carregando catálogo...</p>
        ) : filtrados.length === 0 ? (
          <p className="mt-5 rounded-3xl border border-dashed border-areia/20 p-5 text-sm text-areia/50">Nenhum serviço nesta categoria.</p>
        ) : (
          <div className="mt-4 grid gap-3 xl:grid-cols-2">
            {filtrados.map((servico) => (
              <ServicoRow
                key={servico.id}
                servico={servico}
                carregando={acaoId === servico.id}
                onSalvar={(alteracoes) => void atualizarServico(servico.id, alteracoes)}
                onUpload={(arquivo) => void upload(servico.id, arquivo)}
                onExcluir={() => void excluirServico(servico.id)}
              />
            ))}
          </div>
        )}
      </section>

      <Toast open={toast.open} message={toast.message} type={toast.type} onClose={() => setToast((atual) => ({ ...atual, open: false }))} />
    </>
  );
}
