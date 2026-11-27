import {
  Agendamento,
  Categoria,
  ConfiguracaoStudio,
  Servico,
} from '@/types';

export const INITIAL_CONFIG: ConfiguracaoStudio = {
  id: 1,
  chave_pix: '63985121403',
  tipo_chave_pix: 'Celular',
  whatsapp_contato: '5563985121403',
};

export const SEED_CATEGORIAS: Categoria[] = [
  { id: 'cat-1', nome: 'Box Braids', ordem: 1, ativo: true },
  { id: 'cat-2', nome: 'Knotless Braids', ordem: 2, ativo: true },
  { id: 'cat-3', nome: 'Nagô / Cornrows', ordem: 3, ativo: true },
  { id: 'cat-4', nome: 'Fulani Braids', ordem: 4, ativo: true },
  { id: 'cat-5', nome: 'Boho Braids', ordem: 5, ativo: true },
  { id: 'cat-6', nome: 'Gypsy Braids', ordem: 6, ativo: true },
  { id: 'cat-7', nome: 'Twist', ordem: 7, ativo: true },
  { id: 'cat-8', nome: 'Outros Estilos', ordem: 8, ativo: true },
];

export const SEED_SERVICOS: Servico[] = [
  // 1. Box Braids
  { id: 'srv-01', categoria_id: 'cat-1', nome: 'Box Braids', variacao: 'Curta', preco_total: 150, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-02', categoria_id: 'cat-1', nome: 'Box Braids', variacao: 'Média', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-03', categoria_id: 'cat-1', nome: 'Box Braids', variacao: 'Longa', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },
  { id: 'srv-04', categoria_id: 'cat-1', nome: 'Box Braids', variacao: 'Extra Longa', preco_total: 280, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },

  // 2. Knotless Braids
  { id: 'srv-05', categoria_id: 'cat-2', nome: 'Knotless Braids', variacao: 'Curta', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-mel.jpeg', ativo: true },
  { id: 'srv-06', categoria_id: 'cat-2', nome: 'Knotless Braids', variacao: 'Média', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-mel.jpeg', ativo: true },
  { id: 'srv-07', categoria_id: 'cat-2', nome: 'Knotless Braids', variacao: 'Longa', preco_total: 280, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },
  { id: 'srv-08', categoria_id: 'cat-2', nome: 'Knotless Braids', variacao: 'Extra Longa', preco_total: 350, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },

  // 3. Nagô / Cornrows
  { id: 'srv-09', categoria_id: 'cat-3', nome: 'Nagô / Cornrows', variacao: 'Nagô simples', preco_total: 50, tipo_bloqueio: 'TURNO', foto_url: '/fotos/nago-frontal.jpg', ativo: true },
  { id: 'srv-10', categoria_id: 'cat-3', nome: 'Nagô / Cornrows', variacao: 'Nagô lateral', preco_total: 60, tipo_bloqueio: 'TURNO', foto_url: '/fotos/nago-frontal.jpg', ativo: true },
  { id: 'srv-11', categoria_id: 'cat-3', nome: 'Nagô / Cornrows', variacao: 'Nagô com desenho', preco_total: 80, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/nago-posterior.jpg', ativo: true },
  { id: 'srv-12', categoria_id: 'cat-3', nome: 'Nagô / Cornrows', variacao: 'Nagô cabeça toda', preco_total: 100, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/nago-posterior.jpg', ativo: true },
  { id: 'srv-13', categoria_id: 'cat-3', nome: 'Nagô / Cornrows', variacao: 'Nagô com rabo de cavalo', preco_total: 120, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },

  // 4. Fulani Braids
  { id: 'srv-14', categoria_id: 'cat-4', nome: 'Fulani Braids', variacao: 'Fulani simples', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-15', categoria_id: 'cat-4', nome: 'Fulani Braids', variacao: 'Fulani com desenho', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-16', categoria_id: 'cat-4', nome: 'Fulani Braids', variacao: 'Fulani com cachos', preco_total: 250, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-marsala.jpg', ativo: true },

  // 5. Boho Braids
  { id: 'srv-17', categoria_id: 'cat-5', nome: 'Boho Braids', variacao: 'Curta', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-marsala.jpg', ativo: true },
  { id: 'srv-18', categoria_id: 'cat-5', nome: 'Boho Braids', variacao: 'Média', preco_total: 280, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-marsala.jpg', ativo: true },
  { id: 'srv-19', categoria_id: 'cat-5', nome: 'Boho Braids', variacao: 'Longa', preco_total: 350, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-mel.jpeg', ativo: true },
  { id: 'srv-20', categoria_id: 'cat-5', nome: 'Boho Braids', variacao: 'Extra Longa', preco_total: 400, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-mel.jpeg', ativo: true },

  // 6. Gypsy Braids
  { id: 'srv-21', categoria_id: 'cat-6', nome: 'Gypsy Braids', variacao: 'Curta', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/gypsy-marsal.jpeg', ativo: true },
  { id: 'srv-22', categoria_id: 'cat-6', nome: 'Gypsy Braids', variacao: 'Média', preco_total: 280, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/gypsy-marsal.jpeg', ativo: true },
  { id: 'srv-23', categoria_id: 'cat-6', nome: 'Gypsy Braids', variacao: 'Longa', preco_total: 350, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/gypsy-lateral.jpeg', ativo: true },
  { id: 'srv-24', categoria_id: 'cat-6', nome: 'Gypsy Braids', variacao: 'Extra Longa', preco_total: 400, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/gypsy-lateral.jpeg', ativo: true },

  // 7. Twist
  { id: 'srv-25', categoria_id: 'cat-7', nome: 'Twist', variacao: 'Senegalese Twist', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },
  { id: 'srv-26', categoria_id: 'cat-7', nome: 'Twist', variacao: 'Marley Twist', preco_total: 200, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-mel.jpeg', ativo: true },
  { id: 'srv-27', categoria_id: 'cat-7', nome: 'Twist', variacao: 'Passion Twist', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-marsala.jpg', ativo: true },
  { id: 'srv-28', categoria_id: 'cat-7', nome: 'Twist', variacao: 'Havana Twist', preco_total: 220, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },

  // 8. Outros Estilos
  { id: 'srv-29', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Tranças infantis simples', preco_total: 60, tipo_bloqueio: 'TURNO', foto_url: '/fotos/nago-frontal.jpg', ativo: true },
  { id: 'srv-30', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Tranças infantis com desenhos', preco_total: 80, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/nago-posterior.jpg', ativo: true },
  { id: 'srv-31', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Tranças com miçangas (a partir de)', preco_total: 80, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/boho-marsala.jpg', ativo: true },
  { id: 'srv-32', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Rabo de cavalo trançado', preco_total: 100, tipo_bloqueio: 'TURNO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-33', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Tranças com lã', preco_total: 120, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },
  { id: 'srv-34', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Rasta', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-braids.jpg', ativo: true },
  { id: 'srv-35', categoria_id: 'cat-8', nome: 'Outros Estilos', variacao: 'Tranças com linha', preco_total: 180, tipo_bloqueio: 'DIA_INTEIRO', foto_url: '/fotos/box-longa.jpeg', ativo: true },
];

export const CORES_FIBRA_SUGESTOES = [
  'Preto 1',
  'Castanho 2',
  'Castanho 4',
  'Mel/Loira 27',
  'Ruivo/Marsala',
  'Ombré',
  'Outra',
] as const;

export const SEED_AGENDAMENTOS_DEMO: Agendamento[] = [
  {
    id: 'ag-demo-1',
    servico_id: 'srv-18',
    cliente_nome: 'Mariana Oliveira',
    cliente_whatsapp: '63992114455',
    cor_fibra: 'Ruivo/Marsala',
    data_agendamento: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    turno: 'INTEGRAL',
    valor_total: 280,
    valor_sinal: 140,
    status: 'PENDENTE',
    material_separado: false,
    criado_em: new Date(Date.now() - 25 * 60000).toISOString(),
  },
  {
    id: 'ag-demo-2',
    servico_id: 'srv-02',
    cliente_nome: 'Camila Santos',
    cliente_whatsapp: '63984332211',
    cor_fibra: 'Castanho 2',
    data_agendamento: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
    turno: 'INTEGRAL',
    valor_total: 180,
    valor_sinal: 90,
    status: 'CONFIRMADO',
    material_separado: false,
    criado_em: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];