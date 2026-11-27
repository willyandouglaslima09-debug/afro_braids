'use client';

import React, { useMemo, useState } from 'react';
import { CalendarDays, Check, ClipboardCopy, Clock3, MessageCircle, Palette, UserRound } from 'lucide-react';
import type { ConfiguracaoStudio, Servico, Turno } from '@/types';
import { calcularSinal, formatarBRL } from '@/lib/dinheiro';
import { formatarDataBR } from '@/lib/datas';
import { gerarLinkComprovanteCliente } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface PassoPixProps {
  servico: Servico;
  config: ConfiguracaoStudio;
  clienteNome: string;
  clienteWhatsapp: string;
  corFibra: string;
  dataISO: string;
  turno: Turno;
}

const LABEL_TURNO: Record<Turno, string> = {
  INTEGRAL: 'Dia inteiro (8h)',
  MANHA: 'Turno da manhã',
  TARDE: 'Turno da tarde',
};

async function copiarTexto(texto: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      // Continua para o método de compatibilidade abaixo.
    }
  }

  const campoTemporario = document.createElement('textarea');
  campoTemporario.value = texto;
  campoTemporario.setAttribute('readonly', '');
  campoTemporario.style.position = 'fixed';
  campoTemporario.style.opacity = '0';
  document.body.appendChild(campoTemporario);
  campoTemporario.select();

  let copiado = false;
  try {
    copiado = document.execCommand('copy');
  } catch {
    copiado = false;
  } finally {
    document.body.removeChild(campoTemporario);
  }
  return copiado;
}

export function PassoPix({
  servico,
  config,
  clienteNome,
  clienteWhatsapp,
  corFibra,
  dataISO,
  turno,
}: PassoPixProps) {
  const [estadoCopia, setEstadoCopia] = useState<'inicial' | 'copiado' | 'erro'>('inicial');
  const valorSinal = calcularSinal(servico.preco_total);

  const linkWhatsApp = useMemo(
    () =>
      gerarLinkComprovanteCliente({
        whatsappStudio: config.whatsapp_contato,
        clienteNome,
        modelo: servico.nome,
        variacao: servico.variacao,
        corFibra,
        dataISO,
        turno,
        valorTotal: servico.preco_total,
        valorSinal,
      }),
    [
      config.whatsapp_contato,
      clienteNome,
      servico.nome,
      servico.variacao,
      corFibra,
      dataISO,
      turno,
      servico.preco_total,
      valorSinal,
    ]
  );

  async function handleCopiarPix() {
    const sucesso = await copiarTexto(config.chave_pix);
    setEstadoCopia(sucesso ? 'copiado' : 'erro');
  }

  function handleAbrirWhatsApp() {
    const janela = window.open(linkWhatsApp, '_blank', 'noopener,noreferrer');
    if (janela) janela.opener = null;
  }

  return (
    <section className="space-y-5" aria-labelledby="titulo-passo-pix">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="fogo">Pré-agendamento pendente</Badge>
          <Badge tone="liberdade" icon={<Clock3 className="h-3.5 w-3.5" aria-hidden="true" />}>
            Vaga retida por 2 horas
          </Badge>
        </div>
        <h3 id="titulo-passo-pix" className="mt-3 font-display text-2xl font-bold text-terra">
          Faça o Pix do sinal para solicitar a confirmação
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-terra/75">
          Sua pré-reserva foi registrada como pendente. A vaga fica temporariamente reservada por até 2 horas enquanto você envia o comprovante.
        </p>
      </div>

      <div className="rounded-boutique border border-raiz bg-raiz p-5 text-areia-claro shadow-sm sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-areia-claro/70">Resumo da sua reserva</p>
        <div className="mt-3">
          <h4 className="font-display text-2xl font-bold leading-tight">{servico.nome}</h4>
          <p className="mt-0.5 text-sm text-areia-claro/80">{servico.variacao}</p>
        </div>

        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div><span className="block text-xs text-areia-claro/65">Cliente</span><strong>{clienteNome}</strong></div>
          </div>
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div><span className="block text-xs text-areia-claro/65">Data e período</span><strong>{formatarDataBR(dataISO)} • {LABEL_TURNO[turno]}</strong></div>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <Palette className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div><span className="block text-xs text-areia-claro/65">Cor da fibra</span><strong>{corFibra}</strong></div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-areia-claro/20 pt-4">
          <div>
            <span className="block text-xs text-areia-claro/70">Valor total</span>
            <strong className="mt-0.5 block text-lg">{formatarBRL(servico.preco_total)}</strong>
          </div>
          <div className="rounded-xl bg-areia-claro p-3 text-raiz">
            <span className="block text-[11px] font-bold uppercase tracking-wide">Sinal de 50%</span>
            <strong className="mt-0.5 block text-2xl">{formatarBRL(valorSinal)}</strong>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-terra/15 bg-areia-claro p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-raiz">Chave Pix do estúdio</p>
        <p className="mt-1 text-sm text-terra/70">Tipo de chave: {config.tipo_chave_pix || 'Não informado'}</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <code className="min-h-12 flex-1 break-all rounded-xl border border-terra/15 bg-white/60 px-3 py-3 text-sm font-semibold text-terra">
            {config.chave_pix || 'Chave Pix não configurada'}
          </code>
          <Button
            type="button"
            variant={estadoCopia === 'copiado' ? 'whatsapp' : 'outline'}
            onClick={handleCopiarPix}
            disabled={!config.chave_pix}
            leftIcon={estadoCopia === 'copiado' ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
          >
            {estadoCopia === 'copiado' ? 'Chave copiada!' : 'Copiar chave Pix'}
          </Button>
        </div>
        {estadoCopia === 'erro' && (
          <p role="alert" className="mt-2 text-xs font-semibold text-raiz">
            Não foi possível copiar automaticamente. Selecione e copie a chave acima.
          </p>
        )}
        {estadoCopia === 'copiado' && (
          <p role="status" aria-live="polite" className="mt-2 text-xs font-semibold text-liberdade">
            Chave copiada! Agora abra seu aplicativo bancário e faça o Pix.
          </p>
        )}
      </div>

      <div className="rounded-xl border border-fogo/25 bg-fogo/5 px-4 py-3 text-sm leading-relaxed text-terra">
        <strong>Importante:</strong> o pagamento ainda não foi verificado. Depois de realizar o Pix, envie o comprovante pelo WhatsApp. A confirmação do atendimento será feita após a conferência pela Karleane.
      </div>

      <Button
        type="button"
        variant="whatsapp"
        size="lg"
        fullWidth
        leftIcon={<MessageCircle className="h-5 w-5" aria-hidden="true" />}
        onClick={handleAbrirWhatsApp}
      >
        Enviar comprovante no WhatsApp
      </Button>
      <p className="text-center text-xs leading-relaxed text-terra/65">
        Ao abrir o WhatsApp, confira a mensagem preenchida e anexe o comprovante do Pix e uma foto de inspiração.
      </p>
      <p className="text-center text-xs text-terra/55">Contato cadastrado: {clienteWhatsapp}</p>
    </section>
  );
}
