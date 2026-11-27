'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import type { Categoria, ConfiguracaoStudio, Servico } from '@/types';
import { carregarCatalogoPublico } from '@/lib/repositorio';
import { INITIAL_CONFIG } from '@/data/mock';
import { Hero } from '@/components/publico/Hero';
import { CatalogoGrid } from '@/components/publico/CatalogoGrid';
import { AgendamentoModal } from '@/components/publico/AgendamentoModal';
import { GuiaPreparo } from '@/components/publico/GuiaPreparo';
import { Divisor } from '@/components/ui/Divisor';

export default function HomePage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [config, setConfig] = useState<ConfiguracaoStudio>(INITIAL_CONFIG);
  const [servicoSelecionado, setServicoSelecionado] = useState<Servico | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await carregarCatalogoPublico();
      setCategorias(dados.categorias);
      setServicos(dados.servicos);
      setConfig(dados.config || INITIAL_CONFIG);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível carregar o catálogo.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  function explorarCatalogo() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const whatsapp = config.whatsapp_contato.replace(/\D/g, '');

  return (
    <main id="topo" className="min-h-screen bg-terra-fundo text-areia">
      <Hero onExplorarCatalogo={explorarCatalogo} />

      <div className="faixa-padrao-afro" aria-hidden="true" />

      <section aria-label="Catálogo de serviços" className="scroll-mt-4 bg-terra-fundo">
        {carregando ? (
          <div
            className="mx-auto flex min-h-64 max-w-6xl items-center justify-center px-4 text-sm font-medium text-areia/85"
            role="status"
          >
            Carregando catálogo...
          </div>
        ) : erro ? (
          <div className="mx-auto my-10 max-w-3xl rounded-2xl border border-fogo/40 bg-terra p-6 text-center">
            <p className="text-sm font-semibold text-areia-claro">
              Não foi possível carregar os serviços.
            </p>
            <p className="mt-1 text-sm text-areia/80">{erro}</p>
            <button
              type="button"
              onClick={() => void carregar()}
              className="mt-4 min-h-11 rounded-full bg-fogo px-6 text-sm font-bold text-terra-fundo transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia"
            >
              Tentar novamente
            </button>
          </div>
        ) : (
          <CatalogoGrid
            categorias={categorias}
            servicos={servicos}
            onSelecionarServico={setServicoSelecionado}
          />
        )}
      </section>

      <div className="grafismo-tranca" aria-hidden="true" />

      <GuiaPreparo />

      <footer className="border-t border-areia/15 bg-terra px-4 py-12 text-areia sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Divisor className="opacity-90" />

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-bold text-areia-claro">
                Karleane Bezerra Braids Afro
              </p>
              <p className="mt-1 text-sm text-areia/90">
                Tranças que valorizam sua beleza e sua história • Miracema do Tocantins/TO
              </p>
            </div>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-liberdade px-6 text-sm font-bold text-white shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia sm:self-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Falar pelo WhatsApp
            </a>
          </div>

          <p className="mt-8 border-t border-areia/15 pt-5 text-center text-xs text-areia/75">
            © {new Date().getFullYear()} Karleane Bezerra Braids Afro • Miracema do Tocantins/TO. Todos os direitos reservados.
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href="#topo"
              onClick={(event) => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Voltar ao topo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-areia/35 text-areia transition hover:border-areia hover:bg-areia/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-areia"
            >
              <ArrowUp className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>

      <AgendamentoModal
        open={Boolean(servicoSelecionado)}
        servico={servicoSelecionado}
        onClose={() => setServicoSelecionado(null)}
      />
    </main>
  );
}