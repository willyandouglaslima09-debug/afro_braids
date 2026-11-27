'use client';

import React, { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { Categoria, Servico } from '@/types';
import { ServicoCard } from './ServicoCard';

export interface CatalogoGridProps {
  categorias: Categoria[];
  servicos: Servico[];
  onSelecionarServico: (servico: Servico) => void;
}

interface GrupoCard {
  chave: string;
  titulo: string;
  categoriaId: string;
  variacoes: Servico[];
}

const PILL_FILTRO_ATIVA =
  'min-h-10 rounded-full border border-areia bg-areia px-4 py-1.5 text-sm font-bold text-terra-fundo shadow-sm transition';

const PILL_FILTRO_INATIVA =
  'min-h-10 rounded-full border border-areia/40 bg-transparent px-4 py-1.5 text-sm font-medium text-areia transition hover:border-areia hover:bg-areia/10';

export function CatalogoGrid({
  categorias,
  servicos,
  onSelecionarServico,
}: CatalogoGridProps) {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>('TODOS');

  const gruposFiltrados = useMemo<GrupoCard[]>(() => {
    const categoriasOrdenadas = [...categorias].sort((a, b) => a.ordem - b.ordem);
    const idsPermitidos =
      categoriaAtiva === 'TODOS'
        ? categoriasOrdenadas.map((c) => c.id)
        : [categoriaAtiva];

    const grupos: GrupoCard[] = [];

    for (const catId of idsPermitidos) {
      const servicosDaCat = servicos.filter(
        (s) => s.ativo && s.categoria_id === catId
      );
      if (servicosDaCat.length === 0) continue;

      const porNome = new Map<string, Servico[]>();
      for (const srv of servicosDaCat) {
        const lista = porNome.get(srv.nome) ?? [];
        lista.push(srv);
        porNome.set(srv.nome, lista);
      }

      for (const [nomeEstilo, lista] of porNome.entries()) {
        if (nomeEstilo === 'Outros Estilos') {
          lista.forEach((itemIndividual) => {
            grupos.push({
              chave: itemIndividual.id,
              titulo: itemIndividual.variacao,
              categoriaId: catId,
              variacoes: [itemIndividual],
            });
          });
        } else {
          grupos.push({
            chave: `${catId}-${nomeEstilo}`,
            titulo: nomeEstilo,
            categoriaId: catId,
            variacoes: lista,
          });
        }
      }
    }

    return grupos;
  }, [categorias, servicos, categoriaAtiva]);

  return (
    <section
      id="catalogo"
      aria-labelledby="titulo-catalogo"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-fogo">
            Tabela Transparente
          </span>
          <h2
            id="titulo-catalogo"
            className="mt-1.5 font-display text-4xl font-bold text-areia-claro sm:text-5xl"
          >
            Catálogo de Estilos e Preços
          </h2>
        </div>
        <p className="text-sm text-areia/85">
          Selecione o modelo e o tamanho para ver o valor total e o sinal de 50%.
        </p>
      </div>

      {/* Filtro por categorias */}
      <div
        role="tablist"
        aria-label="Filtrar catálogo por categoria"
        className="mt-7 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={categoriaAtiva === 'TODOS'}
          onClick={() => setCategoriaAtiva('TODOS')}
          className={
            categoriaAtiva === 'TODOS' ? PILL_FILTRO_ATIVA : PILL_FILTRO_INATIVA
          }
        >
          Todos os estilos
        </button>

        {categorias
          .slice()
          .sort((a, b) => a.ordem - b.ordem)
          .map((cat) => {
            const selecionada = categoriaAtiva === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selecionada}
                onClick={() => setCategoriaAtiva(cat.id)}
                className={
                  selecionada ? PILL_FILTRO_ATIVA : PILL_FILTRO_INATIVA
                }
              >
                {cat.nome}
              </button>
            );
          })}
      </div>

      {/* Grade de cards */}
      {gruposFiltrados.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-areia/15 bg-terra p-8 text-center text-sm text-areia/85">
          Nenhum estilo disponível nesta categoria no momento.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gruposFiltrados.map((grupo) => (
            <ServicoCard
              key={grupo.chave}
              tituloGrupo={grupo.titulo}
              variacoes={grupo.variacoes}
              onSelecionarServico={onSelecionarServico}
            />
          ))}
        </div>
      )}

      {/* Nota obrigatória abaixo da tabela */}
      <div className="mt-9 flex items-start gap-3 rounded-2xl border border-areia/20 bg-terra px-5 py-4 text-xs text-areia/90 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-fogo" aria-hidden="true" />
        <p className="italic">
          Os valores podem sofrer alterações conforme comprimento, volume e complexidade do
          penteado.
        </p>
      </div>
    </section>
  );
}