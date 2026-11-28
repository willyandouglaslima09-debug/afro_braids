import { createClient } from './supabase/client';
import {
  SEED_CATEGORIAS,
  SEED_SERVICOS,
  INITIAL_CONFIG,
  SEED_AGENDAMENTOS_DEMO,
} from '@/data/mock';
import type {
  Agendamento,
  BloqueioAgenda,
  Categoria,
  ConfiguracaoStudio,
  Servico,
  SlotOcupado,
} from '@/types';

const LS_KEY_AGENDAMENTOS = 'kb_braids_agendamentos_demo';
const LS_KEY_BLOQUEIOS = 'kb_braids_bloqueios_demo';
const LS_KEY_CONFIG = 'kb_braids_config_demo';
const LS_KEY_SERVICOS = 'kb_braids_servicos_demo';

function lerLocal<T>(chave: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const valor = window.localStorage.getItem(chave);
    return valor ? (JSON.parse(valor) as T) : fallback;
  } catch {
    return fallback;
  }
}

function normalizarConfig(dados?: Partial<ConfiguracaoStudio> | null): ConfiguracaoStudio {
  return {
    ...INITIAL_CONFIG,
    ...(dados || {}),
    whatsapp: dados?.whatsapp || INITIAL_CONFIG.whatsapp || '',
    chave_pix: dados?.chave_pix || INITIAL_CONFIG.chave_pix || '',
    tipo_chave_pix: dados?.tipo_chave_pix || INITIAL_CONFIG.tipo_chave_pix || 'TELEFONE',
    nome_recebedor: dados?.nome_recebedor || INITIAL_CONFIG.nome_recebedor || 'Karleane Bezerra',
    cidade_recebedor: dados?.cidade_recebedor || INITIAL_CONFIG.cidade_recebedor || 'Miracema do Tocantins',
  };
}

export async function carregarCatalogoPublico(): Promise<{
  categorias: Categoria[];
  servicos: Servico[];
  config: ConfiguracaoStudio;
  slotsOcupados: SlotOcupado[];
}> {
  const supabase = createClient();

  if (supabase) {
    const [catRes, srvRes, cfgRes, dispRes] = await Promise.all([
      supabase.from('categorias').select('*').eq('ativo', true).order('ordem'),
      supabase.from('servicos').select('*').eq('ativo', true),
      supabase.from('configuracoes').select('*').eq('id', 1).maybeSingle(),
      supabase.from('disponibilidade_publica').select('*'),
    ]);

    if (!catRes.error && !srvRes.error) {
      const categoriasAtivas = (catRes.data && catRes.data.length > 0 ? catRes.data : SEED_CATEGORIAS)
        .filter((categoria) => categoria.ativo);
      const servicosAtivos = (srvRes.data && srvRes.data.length > 0 ? srvRes.data : SEED_SERVICOS)
        .filter((servico) => servico.ativo);

      return {
        categorias: categoriasAtivas,
        servicos: servicosAtivos,
        config: normalizarConfig(cfgRes.data),
        slotsOcupados: !dispRes.error && Array.isArray(dispRes.data)
          ? (dispRes.data as SlotOcupado[])
          : [],
      };
    }
  }

  // Fallback local/demo compartilhado com o painel administrativo.
  const agsLocal = lerLocal<Agendamento[]>(LS_KEY_AGENDAMENTOS, SEED_AGENDAMENTOS_DEMO);
  const bloqsLocal = lerLocal<BloqueioAgenda[]>(LS_KEY_BLOQUEIOS, []);
  const cfgLocal = normalizarConfig(lerLocal<ConfiguracaoStudio>(LS_KEY_CONFIG, INITIAL_CONFIG));
  const servicosLocal = lerLocal<Servico[]>(LS_KEY_SERVICOS, SEED_SERVICOS);

  const duasHorasAtras = Date.now() - 2 * 60 * 60 * 1000;
  const slotsOcupados: SlotOcupado[] = [
    ...agsLocal
      .filter(
        (agendamento) =>
          agendamento.status === 'CONFIRMADO' ||
          agendamento.status === 'CONCLUIDO' ||
          (agendamento.status === 'PENDENTE' &&
            new Date(agendamento.criado_em).getTime() > duasHorasAtras)
      )
      .map((agendamento) => ({
        data: agendamento.data_agendamento,
        turno: agendamento.turno,
        origem: 'AGENDAMENTO' as const,
      })),
    ...bloqsLocal.map((bloqueio) => ({
      data: bloqueio.data,
      turno: bloqueio.turno,
      origem: 'BLOQUEIO' as const,
    })),
  ];

  return {
    categorias: SEED_CATEGORIAS.filter((categoria) => categoria.ativo),
    servicos: servicosLocal.filter((servico) => servico.ativo),
    config: cfgLocal,
    slotsOcupados,
  };
}

export async function criarPreAgendamento(
  novo: Omit<Agendamento, 'id' | 'status' | 'material_separado' | 'criado_em'>
): Promise<{ ok: boolean; erro?: string }> {
  const supabase = createClient();

  if (supabase) {
    const { error } = await supabase.from('agendamentos').insert({
      ...novo,
      status: 'PENDENTE',
      material_separado: false,
    });

    if (error) return { ok: false, erro: error.message };
    return { ok: true };
  }

  if (typeof window !== 'undefined') {
    const atuais = lerLocal<Agendamento[]>(LS_KEY_AGENDAMENTOS, SEED_AGENDAMENTOS_DEMO);
    const criado: Agendamento = {
      ...novo,
      id: `ag-${Date.now()}`,
      status: 'PENDENTE',
      material_separado: false,
      criado_em: new Date().toISOString(),
    };
    localStorage.setItem(LS_KEY_AGENDAMENTOS, JSON.stringify([criado, ...atuais]));
  }

  return { ok: true };
}
