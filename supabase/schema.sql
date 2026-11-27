-- 1. Tabela de Configurações do Studio
CREATE TABLE IF NOT EXISTS configuracoes_studio (
  id INTEGER PRIMARY KEY DEFAULT 1,
  chave_pix TEXT NOT NULL,
  tipo_chave_pix TEXT NOT NULL,
  whatsapp_contato TEXT NOT NULL
);

INSERT INTO configuracoes_studio (id, chave_pix, tipo_chave_pix, whatsapp_contato)
VALUES (1, '63985121403', 'Celular', '5563985121403')
ON CONFLICT (id) DO NOTHING;

-- 2. Tabela de Categorias
CREATE TABLE IF NOT EXISTS categorias (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  ordem INTEGER NOT NULL DEFAULT 1,
  ativo BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO categorias (id, nome, ordem, ativo) VALUES
  ('cat-1', 'Box Braids', 1, TRUE),
  ('cat-2', 'Knotless Braids', 2, TRUE),
  ('cat-3', 'Nagô / Cornrows', 3, TRUE),
  ('cat-4', 'Fulani Braids', 4, TRUE),
  ('cat-5', 'Boho Braids', 5, TRUE),
  ('cat-6', 'Gypsy Braids', 6, TRUE),
  ('cat-7', 'Twist', 7, TRUE),
  ('cat-8', 'Outros Estilos', 8, TRUE)
ON CONFLICT (id) DO NOTHING;

-- 3. Tabela de Serviços
CREATE TABLE IF NOT EXISTS servicos (
  id TEXT PRIMARY KEY,
  categoria_id TEXT NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  variacao TEXT NOT NULL,
  preco_total NUMERIC(10, 2) NOT NULL,
  tipo_bloqueio TEXT NOT NULL CHECK (tipo_bloqueio IN ('TURNO', 'DIA_INTEIRO')),
  foto_url TEXT,
  ativo BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO servicos (id, categoria_id, nome, variacao, preco_total, tipo_bloqueio, foto_url, ativo) VALUES
  ('srv-01', 'cat-1', 'Box Braids', 'Curta', 150, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),
  ('srv-02', 'cat-1', 'Box Braids', 'Média', 180, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),
  ('srv-03', 'cat-1', 'Box Braids', 'Longa', 220, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),
  ('srv-04', 'cat-1', 'Box Braids', 'Extra Longa', 280, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),

  ('srv-05', 'cat-2', 'Knotless Braids', 'Curta', 180, 'DIA_INTEIRO', '/fotos/boho-mel.jpeg', TRUE),
  ('srv-06', 'cat-2', 'Knotless Braids', 'Média', 220, 'DIA_INTEIRO', '/fotos/boho-mel.jpeg', TRUE),
  ('srv-07', 'cat-2', 'Knotless Braids', 'Longa', 280, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),
  ('srv-08', 'cat-2', 'Knotless Braids', 'Extra Longa', 350, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),

  ('srv-09', 'cat-3', 'Nagô / Cornrows', 'Nagô simples', 50, 'TURNO', '/fotos/nago-frontal.jpg', TRUE),
  ('srv-10', 'cat-3', 'Nagô / Cornrows', 'Nagô lateral', 60, 'TURNO', '/fotos/nago-frontal.jpg', TRUE),
  ('srv-11', 'cat-3', 'Nagô / Cornrows', 'Nagô com desenho', 80, 'DIA_INTEIRO', '/fotos/nago-posterior.jpg', TRUE),
  ('srv-12', 'cat-3', 'Nagô / Cornrows', 'Nagô cabeça toda', 100, 'DIA_INTEIRO', '/fotos/nago-posterior.jpg', TRUE),
  ('srv-13', 'cat-3', 'Nagô / Cornrows', 'Nagô com rabo de cavalo', 120, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),

  ('srv-14', 'cat-4', 'Fulani Braids', 'Fulani simples', 180, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),
  ('srv-15', 'cat-4', 'Fulani Braids', 'Fulani com desenho', 220, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),
  ('srv-16', 'cat-4', 'Fulani Braids', 'Fulani com cachos', 250, 'DIA_INTEIRO', '/fotos/boho-marsala.jpg', TRUE),

  ('srv-17', 'cat-5', 'Boho Braids', 'Curta', 220, 'DIA_INTEIRO', '/fotos/boho-marsala.jpg', TRUE),
  ('srv-18', 'cat-5', 'Boho Braids', 'Média', 280, 'DIA_INTEIRO', '/fotos/boho-marsala.jpg', TRUE),
  ('srv-19', 'cat-5', 'Boho Braids', 'Longa', 350, 'DIA_INTEIRO', '/fotos/boho-mel.jpeg', TRUE),
  ('srv-20', 'cat-5', 'Boho Braids', 'Extra Longa', 400, 'DIA_INTEIRO', '/fotos/boho-mel.jpeg', TRUE),

  ('srv-21', 'cat-6', 'Gypsy Braids', 'Curta', 220, 'DIA_INTEIRO', '/fotos/gypsy-marsal.jpeg', TRUE),
  ('srv-22', 'cat-6', 'Gypsy Braids', 'Média', 280, 'DIA_INTEIRO', '/fotos/gypsy-marsal.jpeg', TRUE),
  ('srv-23', 'cat-6', 'Gypsy Braids', 'Longa', 350, 'DIA_INTEIRO', '/fotos/gypsy-lateral.jpeg', TRUE),
  ('srv-24', 'cat-6', 'Gypsy Braids', 'Extra Longa', 400, 'DIA_INTEIRO', '/fotos/gypsy-lateral.jpeg', TRUE),

  ('srv-25', 'cat-7', 'Twist', 'Senegalese Twist', 180, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),
  ('srv-26', 'cat-7', 'Twist', 'Marley Twist', 200, 'DIA_INTEIRO', '/fotos/boho-mel.jpeg', TRUE),
  ('srv-27', 'cat-7', 'Twist', 'Passion Twist', 220, 'DIA_INTEIRO', '/fotos/boho-marsala.jpg', TRUE),
  ('srv-28', 'cat-7', 'Twist', 'Havana Twist', 220, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),

  ('srv-29', 'cat-8', 'Outros Estilos', 'Tranças infantis simples', 60, 'TURNO', '/fotos/nago-frontal.jpg', TRUE),
  ('srv-30', 'cat-8', 'Outros Estilos', 'Tranças infantis com desenhos', 80, 'DIA_INTEIRO', '/fotos/tranca-infantil.jpeg', TRUE),
  ('srv-31', 'cat-8', 'Outros Estilos', 'Tranças com miçangas (a partir de)', 80, 'DIA_INTEIRO', '/fotos/boho-marsala.jpg', TRUE),
  ('srv-32', 'cat-8', 'Outros Estilos', 'Rabo de cavalo trançado', 100, 'TURNO', '/fotos/box-braids.jpg', TRUE),
  ('srv-33', 'cat-8', 'Outros Estilos', 'Tranças com lã', 120, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE),
  ('srv-34', 'cat-8', 'Outros Estilos', 'Rasta', 180, 'DIA_INTEIRO', '/fotos/box-braids.jpg', TRUE),
  ('srv-35', 'cat-8', 'Outros Estilos', 'Tranças com linha', 180, 'DIA_INTEIRO', '/fotos/box-longa.jpeg', TRUE)
ON CONFLICT (id) DO NOTHING;

-- 4. Tabela de Agendamentos
CREATE TABLE IF NOT EXISTS agendamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  servico_id TEXT NOT NULL REFERENCES servicos(id),
  cliente_nome TEXT NOT NULL,
  cliente_whatsapp TEXT NOT NULL,
  cor_fibra TEXT NOT NULL,
  data_agendamento DATE NOT NULL,
  turno TEXT NOT NULL CHECK (turno IN ('MANHA', 'TARDE', 'INTEGRAL')),
  valor_total NUMERIC(10, 2) NOT NULL,
  valor_sinal NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDENTE' CHECK (status IN ('PENDENTE', 'CONFIRMADO', 'CONCLUIDO', 'CANCELADO')),
  material_separado BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);