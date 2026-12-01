'use client';

import React, { useMemo, useRef, useState } from 'react';
import { CalendarDays, CalendarPlus, Check, ClipboardCopy, Clock3, Download, MessageCircle, Palette, UserRound } from 'lucide-react';
import type { ConfiguracaoStudio, Servico, Turno } from '@/types';
import { calcularSinal, formatarBRL } from '@/lib/dinheiro';
import { formatarDataBR } from '@/lib/datas';
import { gerarLinkComprovanteCliente } from '@/lib/whatsapp';
import { baixarArquivoICS, gerarUrlGoogleCalendar, type DadosEventoAgenda } from '@/lib/calendario';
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
  const inputChaveRef = useRef<HTMLInputElement>(null);

  const valorTotal = Number(servico?.preco_total ?? 0);
  const valorSinal = calcularSinal(valorTotal);
  const chavePixSegura = String(config?.chave_pix || '').trim();
  const tipoChaveSeguro = String(config?.tipo_chave_pix || 'Não informado').trim();
  const whatsappSeguro = String(config?.whatsapp_contato || '').trim();

  const dadosEventoAgenda = useMemo<DadosEventoAgenda>(
    () => ({
      titulo: `Tranças: ${servico.nome} (${servico.variacao}) — Karleane Bezerra`,
      descricao: `Atendimento de ${servico.nome} (${servico.variacao})\nCliente: ${clienteNome}\nCor da fibra: ${corFibra}\nPeríodo: ${LABEL_TURNO[turno]}\nValor total: ${formatarBRL(valorTotal)} (Sinal: ${formatarBRL(valorSinal)})\n\nLembre-se de vir com o cabelo lavado e seco.`,
      data: dataISO,
      turno,
    }),
    [servico.nome, servico.variacao, clienteNome, corFibra, turno, valorTotal, valorSinal, dataISO]
  );

  const urlGoogleCalendar = useMemo(
    () => gerarUrlGoogleCalendar(dadosEventoAgenda),
    [dadosEventoAgenda]
  );

  const linkWhatsApp = useMemo(() => {
    try {
      return gerarLinkComprovanteCliente({
        whatsappStudio: whatsappSeguro,
        clienteNome,
        modelo: servico.nome,
        variacao: servico.variacao,
        corFibra,
        dataISO,
        turno,
        valorTotal,
        valorSinal,
      });
    } catch {
      const texto = encodeURIComponent(
        `Olá! Fiz minha pré-reserva para ${servico.nome} (${servico.variacao}) no dia ${formatarDataBR(dataISO)} e estou enviando o comprovante do sinal.`
      );
      const numero = whatsappSeguro.replace(/\D/g, '');
      return numero ? `https://wa.me/${numero}?text=${texto}` : `https://wa.me/?text=${texto}`;
    }
  }, [
    whatsappSeguro,
    clienteNome,
    servico.nome,
    servico.variacao,
    corFibra,
    dataISO,
    turno,
    valorTotal,
    valorSinal,
  ]);

  async function handleCopiarPix() {
    if (!chavePixSegura) return;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(chavePixSegura);
        setEstadoCopia('copiado');
        return;
      }
    } catch {
      // Segue para seleção direta do input abaixo sem alterar o DOM
    }

    try {
      const campo = inputChaveRef.current;
      if (campo) {
        campo.focus();
        campo.select();
        campo.setSelectionRange(0, chavePixSegura.length);
        const ok = document.execCommand('copy');
        setEstadoCopia(ok ? 'copiado' : 'erro');
      } else {
        setEstadoCopia('erro');
      }
    } catch {
      setEstadoCopia('erro');
    }
  }

  function handleAbrirWhatsApp() {
    const janela = window.open(linkWhatsApp, '_blank', 'noopener,noreferrer');
    if (janela) janela.opener = null;
  }

  function handleAbrirGoogleCalendar() {
    const janela = window.open(urlGoogleCalendar, '_blank', 'noopener,noreferrer');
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
        <h3 id="titulo-passo-pix" className="mt-3 font-display text-2xl font-bold text-areia-claro">
          Faça o Pix do sinal para solicitar a confirmação
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-areia/75">
          Sua pré-reserva foi registrada como pendente. A vaga fica temporariamente reservada por até 2 horas enquanto você envia o comprovante.
        </p>
      </div>

      <div className="rounded-boutique border border-bordo/60 bg-raiz p-5 text-areia-claro shadow-sm sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-areia-claro/70">Resumo da sua reserva</p>
        <div className="mt-3">
          <h4 className="font-display text-2xl font-bold leading-tight">{servico.nome}</h4>
          <p className="mt-0.5 text-sm text-areia-claro/80">{servico.variacao}</p>
        </div>

        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div>
              <span className="block text-xs text-areia-claro/65">Cliente</span>
              <strong>{clienteNome}</strong>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div>
              <span className="block text-xs text-areia-claro/65">Data e período</span>
              <strong>{formatarDataBR(dataISO)} • {LABEL_TURNO[turno]}</strong>
            </div>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <Palette className="mt-0.5 h-4 w-4 shrink-0 text-areia-claro/75" aria-hidden="true" />
            <div>
              <span className="block text-xs text-areia-claro/65">Cor da fibra</span>
              <strong>{corFibra}</strong>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-areia-claro/20 pt-4">
          <div>
            <span className="block text-xs text-areia-claro/70">Valor total</span>
            <strong className="mt-0.5 block text-lg">{formatarBRL(valorTotal)}</strong>
          </div>
          <div className="rounded-xl bg-areia-claro p-3 text-raiz">
            <span className="block text-[11px] font-bold uppercase tracking-wide">Sinal de 50%</span>
            <strong className="mt-0.5 block text-2xl">{formatarBRL(valorSinal)}</strong>
          </div>
        </div>

        <div className="mt-4 border-t border-areia-claro/20 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-areia-claro/75">
            Salvar lembrete na sua agenda
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              fullWidth
              leftIcon={<CalendarPlus className="h-4 w-4" aria-hidden="true" />}
              onClick={handleAbrirGoogleCalendar}
            >
              Google Agenda (Android / Web)
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              fullWidth
              leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
              onClick={() => baixarArquivoICS(dadosEventoAgenda)}
            >
              Apple iOS / Outlook (.ics)
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-areia/15 bg-terra p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fogo">Chave Pix do estúdio</p>
        <p className="mt-1 text-sm text-areia/75">Tipo de chave: {tipoChaveSeguro}</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            ref={inputChaveRef}
            type="text"
            readOnly
            aria-label="Chave Pix do estúdio"
            value={chavePixSegura || 'Chave Pix não configurada'}
            onFocus={(e) => e.currentTarget.select()}
            className="min-h-12 flex-1 rounded-xl border border-areia/15 bg-terra-fundo px-3 py-3 font-mono text-sm font-semibold text-areia-claro focus:outline-none focus:ring-2 focus:ring-fogo"
          />
          <Button
            type="button"
            variant={estadoCopia === 'copiado' ? 'whatsapp' : 'outline'}
            onClick={() => void handleCopiarPix()}
            disabled={!chavePixSegura}
            leftIcon={estadoCopia === 'copiado' ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
          >
            {estadoCopia === 'copiado' ? 'Chave copiada!' : 'Copiar chave Pix'}
          </Button>
        </div>
        {estadoCopia === 'erro' && (
          <p role="alert" className="mt-2 text-xs font-semibold text-fogo">
            Toque sobre a chave acima para selecionar e copiar manualmente.
          </p>
        )}
        {estadoCopia === 'copiado' && (
          <p role="status" aria-live="polite" className="mt-2 text-xs font-semibold text-[#8BD7BA]">
            Chave copiada! Agora abra seu aplicativo bancário e faça o Pix.
          </p>
        )}
      </div>

      <div className="rounded-xl border border-fogo/30 bg-fogo/10 px-4 py-3 text-sm leading-relaxed text-areia-claro">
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
      <p className="text-center text-xs leading-relaxed text-areia/65">
        Ao abrir o WhatsApp, confira a mensagem preenchida e anexe o comprovante do Pix e uma foto de inspiração.
      </p>
      <p className="text-center text-xs text-areia/50">Contato cadastrado: {clienteWhatsapp}</p>
    </section>
  );
}
