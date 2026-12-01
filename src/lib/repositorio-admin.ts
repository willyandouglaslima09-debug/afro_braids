import { createClient } from '@/lib/supabase/client';
import type { Agendamento, BloqueioAgenda, Categoria, ConfiguracaoStudio, Servico } from '@/types';
import { INITIAL_CONFIG, SEED_AGENDAMENTOS_DEMO, SEED_CATEGORIAS, SEED_SERVICOS } from '@/data/mock';

const LS_KEY_AGENDAMENTOS = 'kb_braids_agendamentos_demo';
const LS_KEY_BLOQUEIOS = 'kb_braids_bloqueios_demo';
const LS_KEY_CONFIG = 'kb_braids_config_demo';
const LS_KEY_SERVICOS = 'kb_braids_servicos_demo';

export interface PainelAdminData {
  agendamentos: Agendamento[];
  bloqueios: BloqueioAgenda[];
  categorias: Categoria[];
  servicos: Servico[];
  config: ConfiguracaoStudio;
}

function lerLocal<T>(chave: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const valor = window.localStorage.getItem(chave);
    return valor ? (JSON.parse(valor) as T) : fallback;
  } catch {
    return fallback;
  }
}

function gravarLocal<T>(chave: string, valor: T): void {
  if (typeof window !== 'undefined') window.localStorage.setItem(chave, JSON.stringify(valor));
}

function novoId(prefixo: string): string {
  return `${prefixo}-${typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Date.now().toString(36)}`;
}

export async function carregarPainelAdmin(): Promise<PainelAdminData> {
  const supabase = createClient();
  if (supabase) {
    const [ag, bloq, cats, serv, cfg] = await Promise.all([
      supabase.from('agendamentos').select('*').order('data_agendamento', { ascending: true }),
      supabase.from('bloqueios_agenda').select('*').order('data', { ascending: true }),
      supabase.from('categorias').select('*').order('ordem', { ascending: true }),
      supabase.from('servicos').select('*').order('nome', { ascending: true }),
      supabase.from('configuracoes').select('*').eq('id', 1).single(),
    ]);
    const erro = ag.error || bloq.error || cats.error || serv.error || (cfg.error && cfg.error.code !== 'PGRST116' ? cfg.error : null);
    if (erro) throw new Error(`Falha ao carregar painel: ${erro.message}`);
    return {
      agendamentos: (ag.data || []) as Agendamento[],
      bloqueios: (bloq.data || []) as BloqueioAgenda[],
      categorias: (cats.data || []) as Categoria[],
      servicos: (serv.data || []) as Servico[],
      config: (cfg.data || INITIAL_CONFIG) as ConfiguracaoStudio,
    };
  }

  return {
    agendamentos: lerLocal(LS_KEY_AGENDAMENTOS, SEED_AGENDAMENTOS_DEMO),
    bloqueios: lerLocal<BloqueioAgenda[]>(LS_KEY_BLOQUEIOS, []),
    categorias: SEED_CATEGORIAS,
    servicos: lerLocal(LS_KEY_SERVICOS, SEED_SERVICOS),
    config: lerLocal(LS_KEY_CONFIG, INITIAL_CONFIG),
  };
}

export async function atualizarAgendamento(id: string, alteracoes: Partial<Pick<Agendamento, 'status' | 'forma_pagamento_restante' | 'material_separado'>>): Promise<void> {
  const supabase = createClient();
  if (supabase) {
    const { error } = await supabase.from('agendamentos').update(alteracoes).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const atuais = lerLocal(LS_KEY_AGENDAMENTOS, SEED_AGENDAMENTOS_DEMO);
  gravarLocal(LS_KEY_AGENDAMENTOS, atuais.map((item) => item.id === id ? { ...item, ...alteracoes } : item));
}

export async function criarBloqueioAgenda(novo: Omit<BloqueioAgenda, 'id'>): Promise<void> {
  const supabase = createClient();
  if (supabase) {
    const { error } = await supabase.from('bloqueios_agenda').insert(novo);
    if (error) throw new Error(error.message);
    return;
  }
  const atuais = ler
