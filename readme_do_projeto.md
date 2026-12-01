# Karleane Bezerra — Braids Afro

Plataforma web de agendamento online e gestão operacional desenvolvida para o estúdio **Karleane Bezerra | Braids Afro** (Miracema do Tocantins/TO). O sistema permite que clientes escolham estilos de tranças com material já incluso, consultem horários disponíveis e reservem vagas via sinal Pix, enquanto oferece um painel administrativo completo para controle de agenda, materiais e faturamento.

🌐 **Acesse online:** [afrobraids-green.vercel.app](https://afrobraids-green.vercel.app)

---

## Funcionalidades

### Vitrine Pública (Cliente)
* **Catálogo com Valores Transparentes:** Exibição dos serviços organizados por categoria (Box Braids, Gypsy Braids, Nagô, Boho Braids, Twist e outros) com duração média e indicação de material já incluso.
* **Agendamento Online em 3 Passos:** Seleção de data, turno disponível (segunda a sábado), cor da fibra desejada e dados de contato.
* **Reserva via Pix (Sinal 50%):** Exibição automática da chave Pix do estúdio e redirecionamento direto para envio do comprovante no WhatsApp.
* **Guia de Preparo:** Orientações pré-atendimento integradas à página para garantir durabilidade e qualidade na aplicação.

### Painel Administrativo (Estúdio)
* **Agenda & Bloqueios:** Visualização dos atendimentos confirmados, envio rápido de lembrete + guia via WhatsApp, baixa de pagamento restante e bloqueio de datas/turnos específicos.
* **Logística de Materiais:** Janela automática de separação de fibras (7 a 14 dias antes do atendimento) com checklist de itens pendentes e separados.
* **Caixa 50/50:** Controle financeiro mensal separando faturamento contabilizado (sinais recebidos + serviços concluídos) e valores a receber.
* **Gestão de Catálogo & Configurações:** Cadastro/edição de serviços, categorias, chave Pix e WhatsApp de contato do estúdio.

---

## Tecnologias Utilizadas

* **Frontend:** Next.js (App Router), React, TypeScript e Tailwind CSS
* **Ícones:** Lucide React
* **Banco de Dados & API:** Supabase (PostgreSQL + Row Level Security)
* **Hospedagem & Deploy:** Vercel

---

## Estrutura do Projeto

```text
src/
├── app/
│   ├── page.tsx              # Página principal (vitrine pública)
│   └── admin/                # Rotas do painel administrativo
├── components/
│   ├── publico/              # Hero, CatalogoGrid, AgendamentoModal, GuiaPreparo
│   ├── admin/                # Módulos de Agenda, Materiais, Caixa 50/50 e Catálogo
│   └── ui/                   # Componentes visuais reutilizáveis e grafismos
├── data/                     # Configurações iniciais e dados base
├── lib/                      # Cliente Supabase e repositório de consultas
└── types/                    # Tipagens TypeScript (Servico, Categoria, Agendamento)
```

---

## Como Rodar Localmente

### 1. Pré-requisitos
* Node.js 18+ instalado
* Conta e projeto configurados no [Supabase](https://supabase.com)

### 2. Instalação
```bash
git clone https://github.com/willyandouglaslima09-debug/afro_braids.git
cd afro_braids
npm install
```

### 3. Variáveis de Ambiente
Crie um arquivo `.env.local` na raiz do projeto com as chaves do seu projeto Supabase e a senha do painel administrativo:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase
ADMIN_PASSWORD=sua_senha_administrativa
```

### 4. Executar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000` no navegador.

---

## Banco de Dados (Supabase)

O projeto utiliza as seguintes tabelas principais no schema `public` com **Row Level Security (RLS)** habilitado:
* `categorias` — Categorias de estilos de tranças.
* `servicos` — Serviços, valores, durações e disponibilidade na vitrine.
* `configuracoes` — Chave Pix e número de WhatsApp do estúdio.
* `agendamentos` — Reservas de clientes, status de pagamento e separação de material.
* `bloqueios_agenda` — Datas e períodos bloqueados manualmente pelo estúdio.

---

## Licença

Projeto desenvolvido sob medida para **Karleane Bezerra — Braids Afro**. Todos os direitos reservados.