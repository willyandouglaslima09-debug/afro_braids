'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Palette, Phone, ShieldCheck, User } from 'lucide-react';
import { CORES_FIBRA_SUGESTOES } from '@/data/mock';
import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';

export interface DadosClienteForm {
  clienteNome: string;
  clienteWhatsapp: string;
  corFibra: string;
  consentimentoLgpd: boolean;
}

export interface PassoDadosProps {
  dadosIniciais: DadosClienteForm;
  carregando?: boolean;
  erroGeral?: string | null;
  onVoltar: () => void;
  onAvancar: (dados: DadosClienteForm) => void;
}

function formatarTelefoneBR(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 11);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

export function PassoDados({
  dadosIniciais,
  carregando = false,
  erroGeral,
  onVoltar,
  onAvancar,
}: PassoDadosProps) {
  const [clienteNome, setClienteNome] = useState(dadosIniciais.clienteNome);
  const [clienteWhatsapp, setClienteWhatsapp] = useState(dadosIniciais.clienteWhatsapp);
  const [corFibra, setCorFibra] = useState(dadosIniciais.corFibra);
  const [consentimentoLgpd, setConsentimentoLgpd] = useState(dadosIniciais.consentimentoLgpd);
  const [erros, setErros] = useState<Record<string, string>>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const novosErros: Record<string, string> = {};
    const nomeLimpo = clienteNome.trim().replace(/\s+/g, ' ');
    const digitosWhatsapp = clienteWhatsapp.replace(/\D/g, '');
    const corLimpa = corFibra.trim();

    if (nomeLimpo.length < 3 || nomeLimpo.split(' ').length < 2) {
      novosErros.clienteNome = 'Informe seu nome e sobrenome completos.';
    }

    if (digitosWhatsapp.length < 10 || digitosWhatsapp.length > 11) {
      novosErros.clienteWhatsapp = 'Informe um WhatsApp válido com DDD.';
    }

    if (corLimpa.length < 2) {
      novosErros.corFibra = 'Informe ou selecione a cor desejada para o material.';
    }

    if (!consentimentoLgpd) {
      novosErros.consentimentoLgpd =
        'É necessário autorizar o uso dos dados para organizar o pré-agendamento.';
    }

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    onAvancar({
      clienteNome: nomeLimpo,
      clienteWhatsapp: digitosWhatsapp,
      corFibra: corLimpa,
      consentimentoLgpd,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h3 className="font-display text-2xl font-bold text-areia-claro">Seus dados para reserva</h3>
        <p className="mt-1 text-sm leading-relaxed text-areia/75">
          Usamos essas informações para organizar seu atendimento, preparar o material e entrar em contato sobre a reserva.
        </p>
      </div>

      {erroGeral && (
        <p role="alert" className="rounded-xl border border-bordo/60 bg-bordo/30 px-3 py-2.5 text-sm font-medium text-areia-claro">
          {erroGeral}
        </p>
      )}

      <div>
        <label
          htmlFor="campo-nome-cliente"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-areia-claro"
        >
          <User aria-hidden="true" className="h-4 w-4 text-fogo" />
          Nome completo
        </label>
        <input
          id="campo-nome-cliente"
          type="text"
          autoComplete="name"
          required
          maxLength={120}
          placeholder="Ex.: Maria Clara Souza"
          value={clienteNome}
          onChange={(event) => setClienteNome(event.target.value)}
          aria-invalid={Boolean(erros.clienteNome)}
          aria-describedby={erros.clienteNome ? 'erro-nome-cliente' : undefined}
          className="min-h-12 w-full rounded-2xl border border-areia/15 bg-terra px-4 text-sm text-areia-claro outline-none transition placeholder:text-areia/40 focus:border-fogo focus:ring-2 focus:ring-fogo/25"
        />
        {erros.clienteNome && <p id="erro-nome-cliente" className="mt-1.5 text-xs font-semibold text-fogo">{erros.clienteNome}</p>}
      </div>

      <div>
        <label
          htmlFor="campo-whatsapp-cliente"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-areia-claro"
        >
          <Phone aria-hidden="true" className="h-4 w-4 text-fogo" />
          WhatsApp com DDD
        </label>
        <input
          id="campo-whatsapp-cliente"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          required
          maxLength={16}
          placeholder="(63) 98512-1403"
          value={formatarTelefoneBR(clienteWhatsapp)}
          onChange={(event) => setClienteWhatsapp(event.target.value.replace(/\D/g, '').slice(0, 11))}
          aria-invalid={Boolean(erros.clienteWhatsapp)}
          aria-describedby={erros.clienteWhatsapp ? 'erro-whatsapp-cliente' : 'ajuda-whatsapp-cliente'}
          className="min-h-12 w-full rounded-2xl border border-areia/15 bg-terra px-4 text-sm text-areia-claro outline-none transition placeholder:text-areia/40 focus:border-fogo focus:ring-2 focus:ring-fogo/25"
        />
        <p id="ajuda-whatsapp-cliente" className="mt-1.5 text-xs text-areia/60">Somente números brasileiros com DDD.</p>
        {erros.clienteWhatsapp && <p id="erro-whatsapp-cliente" className="mt-1.5 text-xs font-semibold text-fogo">{erros.clienteWhatsapp}</p>}
      </div>

      <div>
        <label
          htmlFor="campo-cor-fibra"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-areia-claro"
        >
          <Palette aria-hidden="true" className="h-4 w-4 text-fogo" />
          Cor da fibra/cabelo desejada
        </label>
        <input
          id="campo-cor-fibra"
          type="text"
          required
          maxLength={80}
          placeholder="Ex.: Preto 1, Castanho 2, Marsala..."
          value={corFibra}
          onChange={(event) => setCorFibra(event.target.value)}
          aria-invalid={Boolean(erros.corFibra)}
          aria-describedby={erros.corFibra ? 'erro-cor-fibra' : 'ajuda-cor-fibra'}
          className="min-h-12 w-full rounded-2xl border border-areia/15 bg-terra px-4 text-sm text-areia-claro outline-none transition placeholder:text-areia/40 focus:border-fogo focus:ring-2 focus:ring-fogo/25"
        />
        <p id="ajuda-cor-fibra" className="mb-2 mt-1.5 text-xs text-areia/60">Sugestões rápidas — você também pode digitar outra cor.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sugestões de cores de fibra">
          {CORES_FIBRA_SUGESTOES.map((cor) => (
            <Pill key={cor} selected={corFibra === cor} onClick={() => setCorFibra(cor)}>
              {cor}
            </Pill>
          ))}
        </div>
        {erros.corFibra && <p id="erro-cor-fibra" className="mt-1.5 text-xs font-semibold text-fogo">{erros.corFibra}</p>}
      </div>

      <div className="rounded-2xl border border-areia/15 bg-terra p-4">
        <label htmlFor="consentimento-lgpd" className="flex cursor-pointer items-start gap-3">
          <input
            id="consentimento-lgpd"
            type="checkbox"
            checked={consentimentoLgpd}
            onChange={(event) => setConsentimentoLgpd(event.target.checked)}
            aria-invalid={Boolean(erros.consentimentoLgpd)}
            aria-describedby={erros.consentimentoLgpd ? 'erro-consentimento-lgpd' : 'texto-consentimento-lgpd'}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-areia/30 accent-liberdade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo focus-visible:ring-offset-2 focus-visible:ring-offset-terra"
          />
          <span className="text-sm leading-relaxed text-areia-claro">
            <span className="flex items-center gap-1.5 font-bold">
              <ShieldCheck className="h-4 w-4 text-[#8BD7BA]" aria-hidden="true" />
              Consentimento para uso dos dados
            </span>
            <span id="texto-consentimento-lgpd" className="mt-1 block text-xs text-areia/75">
              Autorizo o uso do meu nome e WhatsApp para registrar este pré-agendamento, preparar o material e tratar do atendimento.
            </span>
          </span>
        </label>
        {erros.consentimentoLgpd && <p id="erro-consentimento-lgpd" className="mt-2 text-xs font-semibold text-fogo">{erros.consentimentoLgpd}</p>}
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-areia/10 pt-4 sm:flex-row sm:justify-between">
        <Button type="button" variant="outline" onClick={onVoltar} leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Voltar ao calendário
        </Button>
        <Button type="submit" size="lg" loading={carregando} disabled={carregando} rightIcon={<ArrowRight className="h-4 w-4" />}>
          Continuar para o Pix
        </Button>
      </div>
    </form>
  );
}
