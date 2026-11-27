export type TipoBloqueio = 'DIA_INTEIRO' | 'TURNO';
export type Turno = 'INTEGRAL' | 'MANHA' | 'TARDE';
export type StatusAgendamento = 'PENDENTE' | 'CONFIRMADO' | 'CONCLUIDO' | 'CANCELADO';

export interface Categoria {
  id: string;
  nome: string;
  ordem: number;
  ativo: boolean;
}

export interface Servico {
  id: string;
  categoria_id: string;
  nome: string;
  variacao: string;
  preco_total: number;
  tipo_bloqueio: TipoBloqueio;
  foto_url: string;
  ativo: boolean;
}

export interface Agendamento {
  id: string;
  servico_id: string;
  cliente_nome: string;
  cliente_whatsapp: string;
  cor_fibra: string;
  data_agendamento: string; // YYYY-MM-DD
  turno: Turno;
  valor_total: number;
  valor_sinal: number;
  status: StatusAgendamento;
  forma_pagamento_restante?: string | null;
  material_separado: boolean;
  criado_em: string;
}

export interface BloqueioAgenda {
  id: string;
  data: string; // YYYY-MM-DD
  turno: Turno;
  motivo?: string | null;
}

export interface ConfiguracaoStudio {
  id: number;
  chave_pix: string;
  tipo_chave_pix: string;
  whatsapp_contato: string;
}

export interface SlotOcupado {
  data: string;
  turno: Turno;
  origem: 'AGENDAMENTO' | 'BLOQUEIO';
}